/**
 * Open the closed `details` around the element that `#id` points to, then scroll to it.
 * Chromium does this by itself for a browser-made fragment navigation; this covers SvelteKit's
 * own scroll after a client-side navigation and browsers that do not do it. Call it after load
 * and on `hashchange`. Does nothing when the hash is empty or the target is not inside a `details`.
 */
export function bukaSasaran(): void {
	const id = decodeURIComponent(location.hash.slice(1));
	if (!id) return;
	const sasaran = document.getElementById(id);
	if (!sasaran) return;
	let ditutup = false;
	for (let el = sasaran.parentElement; el; el = el.parentElement) {
		if (el instanceof HTMLDetailsElement && !el.open) {
			el.open = true;
			ditutup = true;
		}
	}
	if (ditutup) sasaran.scrollIntoView();
}
