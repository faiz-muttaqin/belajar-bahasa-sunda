import type { KamusContoh, KamusEntri, KamusTingkat } from '../../src/lib/content/kamus/types.js';
import { adaHurufLatin, kelasIndonesia, normal } from './bentuk.js';

type Contoh = { text?: string; translation?: string; english?: string };
type Kategori = { name: string };
type Arti = {
	glosses?: string[];
	raw_glosses?: string[];
	examples?: Contoh[];
	categories?: Kategori[];
	tags?: string[];
};
export type BarisKaikki = { word: string; pos: string; senses?: Arti[] };

const TINGKAT_KATEGORI: Record<string, [KamusTingkat, string]> = {
	Loma: ['loma', 'loma'],
	Lemes: ['lemes', 'lemes'],
	'Lemes ka batur': ['lemesBatur', 'lemes ka batur'],
	Cohag: ['kasar', 'cohag']
};

const BUANG_KELAS = new Set(['character']);

/** Satu arti Wiktionary Inggris menjadi satu entri; glosa Inggris, tingkat dari kategori. */
export function dariKaikki(baris: BarisKaikki[]): KamusEntri[] {
	const hasil: KamusEntri[] = [];
	for (const b of baris) {
		const sunda = normal(b.word);
		if (!adaHurufLatin(sunda) || BUANG_KELAS.has(b.pos)) continue;
		for (const arti of b.senses ?? []) {
			const inggris = (arti.glosses ?? []).map(normal).filter(Boolean);
			if (!inggris.length) continue;
			const kat = (arti.categories ?? []).map((c) => TINGKAT_KATEGORI[c.name]).find(Boolean);
			const contoh: KamusContoh[] = [];
			for (const c of arti.examples ?? []) {
				const teks = normal(c.text ?? '');
				if (!teks || teks.startsWith('For synonyms')) continue;
				const terjemahan = normal(c.translation ?? c.english ?? '');
				contoh.push({ sunda: teks, ...(terjemahan ? { inggris: terjemahan } : {}) });
			}
			const catatan = (arti.tags ?? []).filter((t) => !['alt-of', 'form-of'].includes(t));
			hasil.push({
				sunda,
				indonesia: [],
				inggris,
				...(kelasIndonesia(b.pos) ? { kelas: kelasIndonesia(b.pos) } : {}),
				...(kat ? { tingkat: kat[0], tingkatAsli: kat[1] } : {}),
				...(contoh.length ? { contoh } : {}),
				...(catatan.length ? { catatan } : {}),
				sumber: ['kaikki']
			});
		}
	}
	return hasil;
}
