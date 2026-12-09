/**
 * Check internal references in the prerendered site: every `href` and `src` that points at this
 * site must resolve to a file in build/, and every `#fragment` must match an `id` in the target
 * page. Static check, no browser and no network.
 *
 *   bun run build && node scripts/cek-tautan.mjs
 *   node scripts/cek-tautan.mjs --dir build --json hasil.json
 *
 * Exit code 1 when a broken reference is found. External links (http, https, mailto) are only
 * counted, not fetched.
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const option = (name, fallback) => {
	const index = args.indexOf(name);
	return index === -1 ? fallback : args[index + 1];
};
const build = resolve(root, option('--dir', 'build'));
const jsonOut = option('--json', '');

const walk = (dir) =>
	readdirSync(dir).flatMap((name) => {
		const path = join(dir, name);
		return statSync(path).isDirectory() ? walk(path) : [path];
	});

const files = walk(build);
const pages = files.filter((f) => f.endsWith('.html'));
const routeOf = (file) => '/' + relative(build, file).replace(/index\.html$/, '');

const idCache = new Map();
const idsOf = (file) => {
	if (!idCache.has(file)) {
		const html = readFileSync(file, 'utf8');
		idCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
	}
	return idCache.get(file);
};

/** Map a site path to a file in build/, following the adapter-static layout. */
const fileFor = (path) => {
	const clean = decodeURIComponent(path.split('?')[0]);
	const candidates = clean.endsWith('/')
		? [join(build, clean, 'index.html')]
		: [join(build, clean), join(build, clean + '.html'), join(build, clean, 'index.html')];
	return candidates.find((c) => existsSync(c) && statSync(c).isFile());
};

const problems = [];
let internal = 0;
let external = 0;
let fragments = 0;
const noSlash = new Map();

for (const page of pages) {
	const html = readFileSync(page, 'utf8');
	const from = routeOf(page);
	const refs = [...html.matchAll(/\s(?:href|src)="([^"]*)"/g)].map((m) => m[1]);
	for (const raw of refs) {
		const ref = raw.replace(/&amp;/g, '&');
		if (!ref || ref.startsWith('data:') || ref.startsWith('javascript:')) continue;
		if (/^(https?:|mailto:|tel:|\/\/)/.test(ref)) {
			external++;
			continue;
		}
		internal++;
		const base = new URL(from, 'http://site.test');
		const url = new URL(ref, base);
		const target = fileFor(url.pathname);
		if (!target) {
			problems.push({ from, ref, kind: 'berkas tidak ada' });
			continue;
		}
		if (
			!url.pathname.endsWith('/') &&
			target.endsWith('index.html') &&
			!/\.\w+$/.test(url.pathname)
		) {
			noSlash.set(`${from} -> ${ref}`, true);
		}
		if (url.hash.length > 1 && target.endsWith('.html')) {
			fragments++;
			const id = decodeURIComponent(url.hash.slice(1));
			if (!idsOf(target).has(id)) problems.push({ from, ref, kind: 'id tujuan tidak ada' });
		}
	}
}

// Pages that nothing links to (excluding 404).
const linked = new Set();
for (const page of pages) {
	const html = readFileSync(page, 'utf8');
	for (const m of html.matchAll(/\shref="([^"]*)"/g)) {
		const url = new URL(m[1].replace(/&amp;/g, '&'), new URL(routeOf(page), 'http://site.test'));
		if (url.host === 'site.test') linked.add(url.pathname);
	}
}
const orphans = pages.map(routeOf).filter((r) => r !== '/404.html' && r !== '/' && !linked.has(r));

const unique = [...new Map(problems.map((p) => [`${p.from}|${p.ref}|${p.kind}`, p])).values()];
console.log(
	`Halaman: ${pages.length}, rujukan internal: ${internal}, ke id: ${fragments}, luar situs: ${external}`
);
console.log(`Rujukan rusak: ${unique.length}`);
for (const p of unique.slice(0, 60)) console.log(`  ${p.kind}: ${p.from} -> ${p.ref}`);
if (unique.length > 60) console.log(`  ... ${unique.length - 60} lagi`);
console.log(`Tautan tanpa garis miring akhir (trailingSlash 'always'): ${noSlash.size}`);
for (const k of [...noSlash.keys()].slice(0, 10)) console.log(`  ${k}`);
console.log(`Halaman tanpa tautan masuk: ${orphans.length}`);
for (const o of orphans.slice(0, 20)) console.log(`  ${o}`);

if (jsonOut) {
	writeFileSync(
		jsonOut,
		JSON.stringify(
			{ pages: pages.length, internal, fragments, external, problems: unique, orphans },
			null,
			2
		)
	);
}
process.exit(unique.length ? 1 : 0);
