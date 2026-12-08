/**
 * Inline markup for Sundanese words inside Indonesian prose: `*téh*` marks a Sundanese span.
 * Content fields (explanation, note, pitfalls) can use it; the components render each span
 * through `Su.svelte`, so it always carries `lang="su"`. Text without markup renders as is.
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
