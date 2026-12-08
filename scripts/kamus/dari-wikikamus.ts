import type { KamusContoh, KamusEntri, KamusTingkat } from '../../src/lib/content/kamus/types.js';
import { adaHurufLatin, kelasIndonesia, normal } from './bentuk.js';

/** Label tingkat Wikikamus (urutan penting: yang lebih panjang dulu). */
const LABEL: [string, KamusTingkat][] = [
	['lemes pisan', 'lemes'],
	['lemes dusun', 'lainnya'],
	['lemes', 'lemes'],
	['loma', 'loma'],
	['cohag', 'kasar'],
	['sedeng', 'lainnya'],
	['panengah', 'lainnya']
];

/** Parameter {{suword}} ke tingkat padanan. */
const PARAM_SUWORD: Record<string, KamusTingkat> = {
	l: 'loma',
	h: 'lemes',
	hs: 'lemesSorangan',
	hb: 'lemesBatur',
	ch: 'kasar'
};

/** Kode bagian kelas kata. Bagian lain (lafal, sinonim, ...) tidak berisi arti. */
const BAGIAN_KELAS = new Set([
	'n',
	'v',
	'adj',
	'a',
	'adv',
	'pron',
	'p',
	'num',
	'prep',
	'conj',
	'intj',
	'art',
	'ptcl',
	'pref'
]);

/** Ambil bagian bahasa Sunda dari wikitext halaman. */
export function bagianSunda(wikitext: string): string | undefined {
	const m = /^==\{\{bahasa\|su\}\}==[ \t]*$([\s\S]*?)(?=^==\{\{bahasa\||(?![\s\S]))/m.exec(
		wikitext
	);
	return m?.[1];
}

/** Bersihkan markup wiki: tautan, huruf tebal/miring, templat, tag HTML. */
export function bersihkan(teks: string): string {
	let t = teks;
	for (let i = 0; i < 3; i++) t = t.replace(/\{\{[^{}]*\}\}/g, '');
	t = t
		.replace(/<ref[^>]*>[\s\S]*?<\/ref>/g, '')
		.replace(/<[^>]+>/g, '')
		.replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1')
		.replace(/'{2,}/g, '');
	return normal(t);
}

/** Pisahkan pada "|" yang tidak berada di dalam [[...]] atau {{...}}. */
function pisahParameter(teks: string): string[] {
	const bagian: string[] = [];
	let dalam = 0;
	let awal = 0;
	for (let i = 0; i < teks.length; i++) {
		const dua = teks.slice(i, i + 2);
		if (dua === '[[' || dua === '{{') {
			dalam++;
			i++;
		} else if (dua === ']]' || dua === '}}') {
			dalam--;
			i++;
		} else if (teks[i] === '|' && dalam === 0) {
			bagian.push(teks.slice(awal, i));
			awal = i + 1;
		}
	}
	bagian.push(teks.slice(awal));
	return bagian;
}

export function bacaSuword(baris: string): Partial<Record<KamusTingkat, string[]>> & {
	tidakDikenal?: string[];
} {
	const isi = /^\{\{suword\|(.*)\}\}\s*$/.exec(baris.trim())?.[1];
	if (isi === undefined) return {};
	const hasil: Partial<Record<KamusTingkat, string[]>> & { tidakDikenal?: string[] } = {};
	for (const p of pisahParameter(isi)) {
		const sama = p.indexOf('=');
		if (sama < 0) continue;
		const nama = p.slice(0, sama).trim();
		const nilai = bersihkan(p.slice(sama + 1))
			.split(',')
			.map(normal)
			.filter(Boolean);
		if (!nilai.length) continue;
		const tingkat = PARAM_SUWORD[nama];
		if (tingkat) hasil[tingkat] = nilai;
		else (hasil.tidakDikenal ??= []).push(`${nama}=${nilai.join(', ')}`);
	}
	return hasil;
}

type Bagian = { kode: string; suword: ReturnType<typeof bacaSuword>; baris: string[] };

/** Satu halaman -> entri untuk bagian bahasa Sunda; satu entri per baris arti. */
export function dariHalaman(judul: string, wikitext: string): KamusEntri[] {
	const sunda = normal(judul);
	if (!adaHurufLatin(sunda)) return [];
	const isi = bagianSunda(wikitext);
	if (!isi) return [];
	const bagian: Bagian[] = [];
	let sekarang: Bagian | undefined;
	for (const baris of isi.split('\n')) {
		const kepala = /^\{\{-([\w-]+)-\|su\}\}\s*$/.exec(baris);
		if (kepala) {
			const kode = kepala[1] ?? '';
			sekarang = BAGIAN_KELAS.has(kode) ? { kode, suword: {}, baris: [] } : undefined;
			if (sekarang) bagian.push(sekarang);
			continue;
		}
		if (!sekarang) continue;
		if (baris.startsWith('{{suword|')) sekarang.suword = bacaSuword(baris);
		else sekarang.baris.push(baris);
	}

	const hasil: KamusEntri[] = [];
	for (const b of bagian) {
		let terakhir: { entri: KamusEntri; contoh?: KamusContoh } | undefined;
		for (const baris of b.baris) {
			const arti = /^#(?![:*#])\s*(.*)$/.exec(baris);
			if (arti) {
				const mentah = arti[1] ?? '';
				const templat = [...mentah.matchAll(/\{\{([^{}|]+)(?:\|[^{}]*)?\}\}/g)].map((m) =>
					(m[1] ?? '').trim()
				);
				const label = LABEL.find(([nama]) => templat.includes(nama));
				const glosa = bersihkan(mentah).split(';').map(normal).filter(Boolean);
				terakhir = undefined;
				if (!glosa.length) continue;
				const catatan = templat
					.filter((t) => t.startsWith('wewengkon') || t === 'basa budak' || t === 'basa pantun')
					.map((t) => (t.startsWith('wewengkon/') ? `wilayah: ${t.slice(10)}` : t));
				let tingkat = label?.[1];
				if (label?.[0] === 'lemes') {
					// Persempit lemes memakai {{suword}} halaman yang sama (hs = sorangan, hb = batur).
					const diSorangan = b.suword.lemesSorangan?.includes(sunda);
					const diBatur = b.suword.lemesBatur?.includes(sunda);
					if (diSorangan && !diBatur) tingkat = 'lemesSorangan';
					else if (diBatur && !diSorangan) tingkat = 'lemesBatur';
				}
				const { tidakDikenal: _t, ...padananMentah } = b.suword;
				void _t;
				const padanan = Object.keys(padananMentah).length ? padananMentah : undefined;
				const entri: KamusEntri = {
					sunda,
					indonesia: glosa,
					...(kelasIndonesia(b.kode) ? { kelas: kelasIndonesia(b.kode) } : {}),
					...(tingkat ? { tingkat, tingkatAsli: label![0] } : {}),
					...(padanan ? { padanan } : {}),
					...(catatan.length ? { catatan } : {}),
					sumber: ['wikikamus']
				};
				hasil.push(entri);
				terakhir = { entri };
				continue;
			}
			if (!terakhir) continue;
			const contoh = /^#:(?![:*])\s*(.*)$/.exec(baris);
			if (contoh) {
				const teks = bersihkan(contoh[1] ?? '');
				if (!teks) continue;
				const c: KamusContoh = { sunda: teks };
				(terakhir.entri.contoh ??= []).push(c);
				terakhir.contoh = c;
				continue;
			}
			const terjemahan = /^#::\s*(.*)$/.exec(baris);
			if (terjemahan && terakhir.contoh) {
				const teks = bersihkan(terjemahan[1] ?? '');
				if (teks) terakhir.contoh.indonesia = teks;
			}
		}
	}
	return hasil;
}

export function dariWikikamus(halaman: Record<string, string>): KamusEntri[] {
	return Object.entries(halaman).flatMap(([judul, teks]) => dariHalaman(judul, teks));
}
