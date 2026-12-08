#!/usr/bin/env bash
set -euo pipefail

state_dir=${STATE_DIRECTORY:-/var/lib/belajar-bahasa-sunda}
source_dir="$state_dir/source"
releases_dir=${RELEASES_DIR:-/srv/belajar-bahasa-sunda-releases}
host=${SMOKE_HOST:-belajar-bahasa-sunda.faizmuttaqin.com}

exec 9>"$state_dir/deploy.lock"
flock -n 9 || exit 0
cd "$source_dir"

GIT_TERMINAL_PROMPT=0 timeout 120 git fetch --quiet origin main
sha=$(git rev-parse FETCH_HEAD)
previous=$(readlink "$releases_dir/current" || true)
failed=$(cat "$state_dir/failed-sha" 2>/dev/null || true)
if [[ ${FORCE:-0} != 1 ]]; then
	if [[ $previous == "$sha"-* && -s $releases_dir/current/index.html ]]; then
		exit 0
	fi
	if [[ $failed == "$sha" ]]; then
		printf 'Commit %.7s gagal dibangun. Menunggu commit baru atau FORCE=1.\n' "$sha"
		exit 0
	fi
fi

printf 'Membangun commit %.7s\n' "$sha"
git checkout --quiet --detach "$sha"
expected_node="v$(<.nvmrc)"
actual_node=$(node --version)
if [[ $actual_node != "$expected_node" ]]; then
	printf 'Proyek perlu Node %s, server memakai %s.\n' "$expected_node" "$actual_node" >&2
	exit 1
fi
bun install --frozen-lockfile
if ! bun run build || [[ ! -s build/index.html || ! -s build/404.html ]]; then
	printf '%s\n' "$sha" >"$state_dir/failed-sha"
	printf 'Build %.7s gagal.\n' "$sha" >&2
	exit 1
fi

staging=$(mktemp -d "$releases_dir/.deploy.XXXXXX")
trap 'rm -rf -- "$staging"' EXIT
release="$releases_dir/$sha-${staging##*.}"
mkdir -m 0755 "$staging/release"
cp -R build/. "$staging/release/"
mv -T -- "$staging/release" "$release"

switch_release() {
	ln -s -- "$1" "$staging/current"
	mv -Tf -- "$staging/current" "$releases_dir/current"
}

switch_release "${release##*/}"
status=$(curl --silent --show-error --fail --location --max-redirs 1 --max-time 20 \
	--noproxy '*' --resolve "$host:80:127.0.0.1" --resolve "$host:443:127.0.0.1" \
	--output "$staging/index.html" --write-out '%{http_code}' "http://$host/") || status=000
if [[ $status != 200 ]] || ! cmp -s "$release/index.html" "$staging/index.html"; then
	if [[ -n $previous ]]; then
		switch_release "$previous"
	else
		rm -- "$releases_dir/current"
	fi
	rm -rf -- "$release"
	printf 'Uji Nginx gagal untuk %.7s (HTTP %s). Rilis dibatalkan.\n' "$sha" "$status" >&2
	exit 1
fi

rm -f -- "$state_dir/failed-sha"
printf 'Commit %.7s tayang di %s.\n' "$sha" "$host"

find "$releases_dir" -regextype posix-extended -mindepth 1 -maxdepth 1 -type d \
	-regex '.*/[a-f0-9]{40}-[[:alnum:]]{6}' -printf '%T@ %p\n' |
	sort -nr | tail -n +4 | cut -d ' ' -f 2- | while IFS= read -r old; do
		if [[ $old != "$release" ]]; then
			rm -rf -- "$old"
		fi
	done
