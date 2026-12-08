import type {
	KamusBerkas,
	KamusEntri,
	KamusSumber,
	KamusTingkat
} from '#lib/content/kamus/types.js';

/**
 * The dictionary page (`/kamus/`) exists: lessons link a word to `/kamus/?q=<kata>`. The query
 * string is read in the browser only; prerendered pages never depend on it.
 */
export const KAMUS_AKTIF = true;

export type KamusArah = 'su' | 'id';

/**
 * `/kamus/?q=<kata>`. Only the first word of a phrase is searched. `arah: 'id'` searches from
 * Indonesian to Sundanese (`&arah=id`); the default is Sundanese to Indonesian.
 */
export function kamusHref(kata: string, arah: KamusArah = 'su'): string {
	const first = kata.trim().split(/\s+/)[0] ?? '';
	return '/kamus/?q=' + encodeURIComponent(first) + (arah === 'id' ? '&arah=id' : '');
}

/* ---------------------------------------------------------------------------------------------
 * Labels
 * ------------------------------------------------------------------------------------------- */

export const SUMBER_LABELS: Record<KamusSumber, string> = {
	hibersunda: 'hibersunda',
	wikikamus: 'Wikikamus',
	kaikki: 'Wiktionary Inggris (kaikki.org)'
};

/** Label shown in a badge, per level in the data. `lainnya` shows the source's own label. */
export const TINGKAT_LABELS: Record<KamusTingkat, string> = {
	loma: 'Loma',
	lemes: 'Lemes',
	lemesSorangan: 'Lemes untuk diri sendiri',
	lemesBatur: 'Lemes untuk orang lain',
	kasar: 'Kasar',
	lainnya: 'Label lain'
};

/** Order in which the forms of one meaning (`padanan`) are listed. */
export const TINGKAT_URUTAN: readonly KamusTingkat[] = [
	'loma',
	'lemes',
	'lemesSorangan',
	'lemesBatur',
	'kasar',
	'lainnya'
];

/** Level families: the two lemes kinds count as lemes when comparing sources. */
function rumpun(t: KamusTingkat): 'loma' | 'lemes' | 'kasar' | undefined {
	if (t === 'loma' || t === 'kasar') return t;
	if (t === 'lemes' || t === 'lemesSorangan' || t === 'lemesBatur') return 'lemes';
	return undefined;
}

export type KeteranganLabel = {
	/** Plain sentence, taken from the cited source. */
	teks: string;
	sumber: { judul: string; url: string };
};

/**
 * Finer labels that Wikikamus puts on a word (`tingkatAsli`). They are shown as they are, not
 * forced into loma or lemes. Every explanation restates a source this site already cites
 * (`uuRuleSources` in `content/undak-usuk/aturan.ts`, `kuliah-sudaryat-2005`); where the sources do
 * not explain a label, the text says so. Research: docs/research/kamus-impor.md.
 */
export const KETERANGAN_LABEL: Record<string, KeteranganLabel> = {
	sedeng: {
		teks: 'Kata untuk merendahkan diri sendiri, misalnya neda, mondok dan rorompok. Dalam tabel Undak-usuk di situs ini kata seperti itu ditaruh di "lemes untuk diri sendiri".',
		sumber: {
			judul: 'Kata sedeng (Wikipedia bahasa Indonesia)',
			url: 'https://id.wikipedia.org/wiki/Kata_sedeng'
		}
	},
	panengah: {
		teks: 'Sebutan dari pembagian lama: loma terdiri atas panengah, kasar dan kasar pisan. Wikikamus memberi label ini pada kata seperti dahar, sedangkan pelajaran dan tabel Undak-usuk di situs ini menaruh dahar di loma.',
		sumber: {
			judul: 'Loma (Wikipedia bahasa Indonesia)',
			url: 'https://id.wikipedia.org/wiki/Loma'
		}
	},
	'lemes pisan': {
		teks: 'Kata untuk bangsawan, raja dan Tuhan pada zaman feodal; sekarang jarang dipakai.',
		sumber: {
			judul: 'Kata lemes pisan (Wikipedia bahasa Indonesia)',
			url: 'https://id.wikipedia.org/wiki/Kata_lemes_pisan'
		}
	},
	'lemes dusun': {
		teks: 'Ragam halus buatan setempat: bentuk lemes yang dibuat dengan meniru pola, misalnya agama menjadi agami.',
		sumber: {
			judul: 'Kamus Élmuning Basa Sunda (Sudaryat, 2005)',
			url: 'https://archive.org/details/kamus-elmuning-basa-2005'
		}
	},
	cohag: {
		teks: 'Kata kasar: dipakai saat marah, bertengkar atau kepada hewan. Jangan dipakai kepada orang tua.',
		sumber: {
			judul: 'Tatakrama basa Sunda (Wikipédia basa Sunda)',
			url: 'https://su.wikipedia.org/wiki/Tatakrama_basa_Sunda'
		}
	}
};

/** Labels in `KETERANGAN_LABEL` that are worth explaining on an entry (not plain loma or lemes). */
export function keteranganLabel(
	entri: KamusEntri
): (KeteranganLabel & { label: string }) | undefined {
	const label = entri.tingkatAsli?.toLowerCase();
	const k = label ? KETERANGAN_LABEL[label] : undefined;
	return label && k ? { label, ...k } : undefined;
}

/* ---------------------------------------------------------------------------------------------
 * Search
 * ------------------------------------------------------------------------------------------- */

/**
 * Fold a string for matching: lower case, no diacritics (é, è, ê, ö and so on become plain
 * letters), typographic apostrophes straightened, spaces collapsed. "eu" is already plain ASCII,
 * so a search for "teu" finds "téu" and "kenca" finds "kénca".
 */
export function lipat(teks: string): string {
	return teks
		.normalize('NFD')
		.replace(/\p{M}+/gu, '')
		.toLowerCase()
		.replace(/[’‘`]/g, "'")
		.replace(/\s+/g, ' ')
		.trim();
}

/** All entries that share one Sundanese form, Indonesian meanings first. */
export type KamusKelompok = {
	sunda: string;
	/** Folded headword. */
	lipat: string;
	entri: KamusEntri[];
	/** Entry meanings folded, one array per entry (same order as `entri`). */
	arti: string[][];
	/** English meanings folded, one array per entry. */
	inggris: string[][];
	/** Folded forms in `padanan` of every entry. */
	padanan: string[];
	/** True when at least one entry has an Indonesian meaning. */
	punyaIndonesia: boolean;
	/** Number of distinct sources over all entries. */
	jumlahSumber: number;
};

export type KamusIndeks = { kelompok: KamusKelompok[]; jumlahEntri: number };

function bagi(glosa: string): string[] {
	const penuh = lipat(glosa);
	const bagian = penuh
		.split(/[;,]/)
		.map((s) => s.trim())
		.filter(Boolean);
	return bagian.length > 1 ? [penuh, ...bagian] : [penuh];
}

/** Build the search index once after the data is loaded. */
export function buatIndeks(entri: readonly KamusEntri[]): KamusIndeks {
	const peta = new Map<string, KamusEntri[]>();
	for (const e of entri) {
		const daftar = peta.get(e.sunda);
		if (daftar) daftar.push(e);
		else peta.set(e.sunda, [e]);
	}
	const kelompok: KamusKelompok[] = [];
	for (const [sunda, daftar] of peta) {
		// Indonesian meanings first (stable otherwise), so "kuring: saya" is above "kuring: slave".
		const urut = daftar
			.map((e, i) => ({ e, i }))
			.sort(
				(a, b) =>
					Number(a.e.indonesia.length === 0) - Number(b.e.indonesia.length === 0) || a.i - b.i
			)
			.map((x) => x.e);
		kelompok.push({
			sunda,
			lipat: lipat(sunda),
			entri: urut,
			arti: urut.map((e) => e.indonesia.flatMap(bagi)),
			inggris: urut.map((e) => (e.inggris ?? []).flatMap(bagi)),
			padanan: [
				...new Set(urut.flatMap((e) => Object.values(e.padanan ?? {}).flatMap((p) => p.map(lipat))))
			],
			punyaIndonesia: urut.some((e) => e.indonesia.length > 0),
			jumlahSumber: new Set(urut.flatMap((e) => e.sumber)).size
		});
	}
	return { kelompok, jumlahEntri: entri.length };
}

export type KamusHasil = {
	kelompok: KamusKelompok;
	/** Entries to show: all of them (Sunda to Indonesia) or only those that match (the other way). */
	entri: KamusEntri[];
	/** 0 is the best match. */
	peringkat: number;
	/** The group was found through a form listed under `padanan`, not through its own headword. */
	lewatPadanan: boolean;
	/** The match is on an English meaning only. */
	lewatInggris: boolean;
};

/** 0 exact, 1 starts with, 2 starts a word inside a phrase, 3 contains; `undefined` no match. */
function tingkatCocok(teks: string, q: string): number | undefined {
	if (teks === q) return 0;
	if (teks.startsWith(q)) return 1;
	if (teks.includes(' ' + q)) return 2;
	if (teks.includes(q)) return 3;
	return undefined;
}

/** Whole-word match of `q` inside a longer text. */
function kataUtuh(teks: string, q: string): boolean {
	return (' ' + teks + ' ').replace(/[^\p{L}\p{N}' ]+/gu, ' ').includes(' ' + q + ' ');
}

function bandingkan(a: KamusHasil, b: KamusHasil): number {
	return (
		a.peringkat - b.peringkat ||
		b.kelompok.jumlahSumber - a.kelompok.jumlahSumber ||
		a.kelompok.lipat.length - b.kelompok.lipat.length ||
		(a.kelompok.lipat < b.kelompok.lipat ? -1 : a.kelompok.lipat > b.kelompok.lipat ? 1 : 0)
	);
}

/**
 * Sundanese to Indonesian. Ranking: the headword itself (exact, prefix, word in a phrase, contains),
 * then words that list the query as another form of the same meaning. Groups with an Indonesian
 * meaning come before groups that only have an English one, except exact matches, which stay on top.
 */
function cariSunda(indeks: KamusIndeks, q: string, mentah: string): KamusHasil[] {
	const hasil: KamusHasil[] = [];
	for (const k of indeks.kelompok) {
		let peringkat = tingkatCocok(k.lipat, q);
		let lewatPadanan = false;
		if (peringkat === undefined) {
			const p = k.padanan.map((f) => tingkatCocok(f, q)).filter((n) => n !== undefined);
			if (p.length === 0) continue;
			peringkat = 4 + Math.min(...p);
			lewatPadanan = true;
		}
		// Typed with the accent (é): same-spelling matches come first.
		const persis = mentah.length > 0 && k.sunda.toLowerCase().includes(mentah) ? 0 : 1;
		const bahasa = peringkat === 0 ? 0 : k.punyaIndonesia ? 1 : 2;
		hasil.push({
			kelompok: k,
			entri: k.entri,
			peringkat: bahasa * 100 + peringkat * 10 + persis,
			lewatPadanan,
			lewatInggris: false
		});
	}
	return hasil.sort(bandingkan);
}

/**
 * Indonesian to Sundanese. Matches the Indonesian meanings first (whole meaning, whole word in a
 * short meaning, start of a word, anywhere); English meanings only after all of those, labelled.
 */
function cariIndonesia(indeks: KamusIndeks, q: string): KamusHasil[] {
	const hasil: KamusHasil[] = [];
	for (const k of indeks.kelompok) {
		const cocok: { entri: KamusEntri; peringkat: number; inggris: boolean }[] = [];
		k.entri.forEach((e, n) => {
			let terbaik: number | undefined;
			for (const g of k.arti[n] ?? []) {
				let p: number | undefined;
				if (g === q) p = 0;
				else if (kataUtuh(g, q)) p = g.split(' ').length <= 3 ? 1 : 2;
				else if (g.startsWith(q) || g.includes(' ' + q)) p = 3;
				else if (g.includes(q)) p = 4;
				if (p !== undefined && (terbaik === undefined || p < terbaik)) terbaik = p;
			}
			if (terbaik !== undefined) {
				cocok.push({ entri: e, peringkat: terbaik, inggris: false });
				return;
			}
			for (const g of k.inggris[n] ?? []) {
				const p = g === q ? 0 : kataUtuh(g, q) ? 1 : undefined;
				if (p !== undefined && (terbaik === undefined || p < terbaik)) terbaik = p;
			}
			if (terbaik !== undefined) cocok.push({ entri: e, peringkat: 10 + terbaik, inggris: true });
		});
		if (cocok.length === 0) continue;
		cocok.sort((a, b) => a.peringkat - b.peringkat);
		hasil.push({
			kelompok: k,
			entri: cocok.map((c) => c.entri),
			peringkat: cocok[0]?.peringkat ?? 99,
			lewatPadanan: false,
			lewatInggris: cocok.every((c) => c.inggris)
		});
	}
	return hasil.sort(bandingkan);
}

/** Search the index. An empty query gives no results. */
export function cari(indeks: KamusIndeks, kueri: string, arah: KamusArah): KamusHasil[] {
	const q = lipat(kueri);
	if (!q) return [];
	return arah === 'su'
		? cariSunda(indeks, q, kueri.trim().toLowerCase().normalize('NFC'))
		: cariIndonesia(indeks, q);
}

/** Level families on which sources disagree about one word, e.g. hibersunda loma vs Wikikamus lemes. */
export function bentrokTingkat(
	entri: readonly KamusEntri[]
): { rumpun: 'loma' | 'lemes' | 'kasar'; sumber: KamusSumber[] }[] | undefined {
	const peta = new Map<'loma' | 'lemes' | 'kasar', Set<KamusSumber>>();
	for (const e of entri) {
		const r = e.tingkat ? rumpun(e.tingkat) : undefined;
		if (!r) continue;
		const s = peta.get(r) ?? new Set<KamusSumber>();
		for (const x of e.sumber) s.add(x);
		peta.set(r, s);
	}
	if (peta.size < 2) return undefined;
	return [...peta].map(([r, s]) => ({ rumpun: r, sumber: [...s] }));
}

let dimuat: Promise<KamusIndeks> | undefined;

/**
 * Fetch `kamus.json` once and build the index. The promise is kept, so coming back to the page
 * (or a second search) does not download the file again; a failed download is forgotten so the
 * "coba lagi" button can try again.
 */
export function muatKamus(url: string, ambil: typeof fetch = fetch): Promise<KamusIndeks> {
	dimuat ??= ambil(url)
		.then((r) => {
			if (!r.ok) throw new Error(`HTTP ${r.status}`);
			return r.json() as Promise<KamusBerkas>;
		})
		.then((berkas) => buatIndeks(berkas.entri))
		.catch((e: unknown) => {
			dimuat = undefined;
			throw e;
		});
	return dimuat;
}

/** Where the dictionary data comes from, shown on `/kamus/` and `/tentang/`. */
export const SUMBER_KAMUS: readonly {
	id: KamusSumber;
	nama: string;
	url: string;
	lisensi: string;
	lisensiUrl: string;
	catatan: string;
}[] = [
	{
		id: 'wikikamus',
		nama: 'Wikikamus bahasa Indonesia, lema bahasa Sunda',
		url: 'https://id.wiktionary.org/wiki/Kategori:su:Lema',
		lisensi: 'CC BY-SA 4.0',
		lisensiUrl: 'https://creativecommons.org/licenses/by-sa/4.0/deed.id',
		catatan:
			'Arti Indonesia, kelas kata, contoh kalimat dan label tingkat. Pengarang tiap lema ada di riwayat halamannya di id.wiktionary.org.'
	},
	{
		id: 'kaikki',
		nama: 'Wiktionary bahasa Inggris, lewat kaikki.org (wiktextract)',
		url: 'https://kaikki.org/dictionary/Sundanese/index.html',
		lisensi: 'CC BY-SA 4.0 dan GFDL',
		lisensiUrl: 'https://creativecommons.org/licenses/by-sa/4.0/deed.id',
		catatan:
			'Arti dalam bahasa Inggris dan contoh kalimat. Pengarang tiap entri ada di riwayat halamannya di en.wiktionary.org.'
	},
	{
		id: 'hibersunda',
		nama: 'hibersunda, undakUsukBasa.json (Rumah Inovasi Hiberin Digital)',
		url: 'https://github.com/hiberin/hibersunda',
		lisensi: 'Kode: MIT. Data: lisensi tidak jelas',
		lisensiUrl: 'https://opensource.org/license/mit',
		catatan:
			'Kata dengan bentuk loma, lemes untuk diri sendiri dan lemes untuk orang lain. Kata-katanya dikutip pembuatnya dari sundapedia.com; lisensi data itu tidak jelas, jadi di sini dipakai untuk belajar pribadi.'
	}
];
