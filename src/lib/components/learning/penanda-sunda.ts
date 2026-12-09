/**
 * Inline markup for Sundanese words inside Indonesian prose: `*téh*` marks a Sundanese span.
 * The content fields `explanation`, `note`, `pitfalls`, `why` and `function` carry it; the
 * components (`Penjelasan`, `Catatan`, `TeksCampur`) render each span through `Su.svelte`, so it
 * always carries `lang="su"`. Text without markup renders as is. Anywhere else that shows the
 * text as plain text must call `tanpaPenanda` first. Spans never contain `*` or a line break.
 */
export type Potongan = { teks: string; sunda: boolean };

const POLA = /\*([^*\n]+)\*/g;

export function uraiPenanda(teks: string): Potongan[] {
	const hasil: Potongan[] = [];
	let akhir = 0;
	for (const cocok of teks.matchAll(POLA)) {
		const awal = cocok.index ?? 0;
		if (awal > akhir) hasil.push({ teks: teks.slice(akhir, awal), sunda: false });
		hasil.push({ teks: cocok[1] ?? '', sunda: true });
		akhir = awal + cocok[0].length;
	}
	if (akhir < teks.length) hasil.push({ teks: teks.slice(akhir), sunda: false });
	return hasil;
}

/**
 * The same text without the markers: `*téh*` becomes `téh`. Use it wherever text is not rendered
 * through `TeksCampur` (search indexes, JSON files, `title` or `aria-label` attributes, meta
 * descriptions), so nobody finds a stray asterisk. A lone `*` stays as it is.
 */
export function tanpaPenanda(teks: string): string {
	return teks.replace(POLA, '$1');
}

/** `tanpaPenanda` on every string inside `nilai` (arrays and objects), for data written as JSON. */
export function tanpaPenandaDalam<T>(nilai: T): T {
	if (typeof nilai === 'string') return tanpaPenanda(nilai) as T;
	if (Array.isArray(nilai)) return nilai.map((x) => tanpaPenandaDalam(x)) as T;
	if (nilai && typeof nilai === 'object') {
		return Object.fromEntries(
			Object.entries(nilai).map(([k, v]) => [k, tanpaPenandaDalam(v)])
		) as T;
	}
	return nilai;
}
