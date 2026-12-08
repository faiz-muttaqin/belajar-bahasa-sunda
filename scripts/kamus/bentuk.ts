import type { KamusEntri, KamusTingkat } from '../../src/lib/content/kamus/types.js';

/** NFC, spasi rapi, apostrof tipografis jadi lurus. Huruf é tetap é (gabungan e + aksen disatukan). */
export function normal(teks: string): string {
	return teks.normalize('NFC').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
}

/** Kunci pencarian: huruf kecil NFC. */
export const kunci = (teks: string) => normal(teks).toLowerCase();

const KELAS: Record<string, string> = {
	n: 'nomina',
	noun: 'nomina',
	v: 'verba',
	verb: 'verba',
	a: 'adjektiva',
	adj: 'adjektiva',
	adv: 'adverbia',
	pron: 'pronomina',
	num: 'numeralia',
	prep: 'preposisi',
	conj: 'konjungsi',
	intj: 'interjeksi',
	art: 'artikel',
	article: 'artikel',
	ptcl: 'partikel',
	particle: 'partikel',
	pref: 'prefiks',
	prefix: 'prefiks',
	name: 'nama',
	morpheme: 'morfem',
	phrase: 'frasa',
	proverb: 'peribahasa',
	suffix: 'sufiks',
	infix: 'infiks',
	det: 'determinan'
};

/**
 * Kelas kata sumber ke nama Indonesia. Kode yang belum dikenal dikembalikan apa adanya,
 * kecuali "p" di Wikikamus yang artinya tidak jelas (dipetakan ke undefined).
 */
export function kelasIndonesia(kode: string | undefined): string | undefined {
	if (!kode) return undefined;
	const k = kode.trim().toLowerCase();
	if (k === 'p') return undefined;
	return KELAS[k] ?? k;
}

/** Entri dengan bagian tingkat/padanan kosong dibuang supaya JSON ringkas. */
export function rapikan(e: KamusEntri): KamusEntri {
	const hasil: KamusEntri = { sunda: e.sunda, indonesia: e.indonesia, sumber: e.sumber };
	if (e.inggris?.length) hasil.inggris = e.inggris;
	if (e.kelas) hasil.kelas = e.kelas;
	if (e.tingkat) hasil.tingkat = e.tingkat;
	if (e.tingkatAsli) hasil.tingkatAsli = e.tingkatAsli;
	const padanan = Object.entries(e.padanan ?? {}).filter(([, v]) => v && v.length);
	if (padanan.length) hasil.padanan = Object.fromEntries(padanan) as KamusEntri['padanan'];
	if (e.contoh?.length) hasil.contoh = e.contoh;
	if (e.catatan?.length) hasil.catatan = e.catatan;
	return hasil;
}

export const adaHurufLatin = (teks: string) => /[a-zA-Zé]/u.test(teks);

export type { KamusTingkat };
