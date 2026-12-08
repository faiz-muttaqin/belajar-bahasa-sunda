import type { KamusEntri, KamusTingkat } from '../../src/lib/content/kamus/types.js';
import { normal } from './bentuk.js';

export type BarisHibersunda = {
	sorangan: string;
	batur: string;
	loma: string;
	bindo: string;
	english: string;
};

/** "suka(tentang makan)" -> arti "suka", catatan "tentang makan". */
function pisahArti(bindo: string): { arti: string; catatan?: string } {
	const m = /^([^(]*)\(([^)]*)\)\s*$/.exec(bindo);
	if (!m) return { arti: normal(bindo) };
	return { arti: normal(m[1] ?? ''), catatan: normal(m[2] ?? '') };
}

const daftar = (teks: string) => teks.split(',').map(normal).filter(Boolean);

/**
 * Satu baris (loma, lemes sorangan, lemes batur, arti) menjadi satu entri per bentuk Sunda.
 * Bila kolom sorangan dan batur berisi kata yang sama, kata itu muncul sebagai lemes tanpa
 * pembeda sasaran (tingkat "lemes"), dengan padanan lengkap di semua entri. Kata yang juga
 * ada di kolom loma pada baris yang sama dipakai di semua tingkat (mis. baju, awéwé); entrinya
 * hanya satu, bertingkat loma, bukan lemes.
 */
export function dariHibersunda(baris: BarisHibersunda[]): KamusEntri[] {
	const hasil: KamusEntri[] = [];
	for (const b of baris) {
		const { arti, catatan } = pisahArti(b.bindo);
		const loma = daftar(b.loma);
		const sorangan = daftar(b.sorangan);
		const batur = daftar(b.batur);
		const padanan: KamusEntri['padanan'] = {
			loma,
			lemesSorangan: sorangan,
			lemesBatur: batur
		};
		const inggris = b.english ? [normal(b.english)] : undefined;
		const tambah = (bentuk: string, tingkat: KamusTingkat) => {
			hasil.push({
				sunda: bentuk,
				indonesia: [arti],
				...(inggris ? { inggris } : {}),
				tingkat,
				padanan,
				...(catatan ? { catatan: [catatan] } : {}),
				sumber: ['hibersunda']
			});
		};
		for (const k of loma) tambah(k, 'loma');
		for (const k of new Set([...sorangan, ...batur])) {
			if (loma.includes(k)) continue;
			const diSorangan = sorangan.includes(k);
			const diBatur = batur.includes(k);
			tambah(k, diSorangan && diBatur ? 'lemes' : diSorangan ? 'lemesSorangan' : 'lemesBatur');
		}
	}
	return hasil;
}
