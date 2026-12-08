/**
 * Link to the dictionary page (`/kamus/?q=<kata>`). The page does not exist yet: the dictionary is
 * being imported (task `kamus-impor`) and the page comes with `kamus-halaman`. Until that is
 * merged `KAMUS_AKTIF` stays `false`, so no lesson shows a dead link. The query string is read in
 * the browser only; prerendered pages never depend on it.
 */
export const KAMUS_AKTIF = false;

/** `/kamus/?q=<kata>`. Only the first word of a phrase is searched. */
export function kamusHref(kata: string): string {
	const first = kata.trim().split(/\s+/)[0] ?? '';
	return '/kamus/?q=' + encodeURIComponent(first);
}
