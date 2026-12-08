import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { KamusBerkas } from '#lib/content/kamus/types.js';
import {
	bentrokTingkat,
	buatIndeks,
	cari,
	KAMUS_AKTIF,
	kamusHref,
	KETERANGAN_LABEL,
	keteranganLabel,
	lipat
} from './kamus.js';

const berkas = JSON.parse(readFileSync('static/data/kamus.json', 'utf8')) as KamusBerkas;
const indeks = buatIndeks(berkas.entri);

describe('kamusHref', () => {
	it('is on: the dictionary page exists', () => {
		expect(KAMUS_AKTIF).toBe(true);
	});

	it('encodes the query and links a phrase by its first word', () => {
		expect(kamusHref('  téh ')).toBe('/kamus/?q=t%C3%A9h');
		expect(kamusHref('Hatur nuhun')).toBe('/kamus/?q=Hatur');
	});

	it('can ask for the Indonesian to Sundanese direction', () => {
		expect(kamusHref('makan', 'id')).toBe('/kamus/?q=makan&arah=id');
	});
});

describe('lipat', () => {
	it('drops accents, case and extra spaces', () => {
		expect(lipat('  Kénca  ')).toBe('kenca');
		expect(lipat('NEMBÉ')).toBe('nembe');
		expect(lipat('téu  eu')).toBe('teu eu');
	});

	it('is the same for NFC and NFD input', () => {
		expect(lipat('é')).toBe(lipat('é'));
	});
});

describe('Sundanese to Indonesian', () => {
	it('finds a word with and without the accent, with the same result', () => {
		const dengan = cari(indeks, 'kénca', 'su').map((h) => h.kelompok.sunda);
		const tanpa = cari(indeks, 'kenca', 'su').map((h) => h.kelompok.sunda);
		expect(dengan[0]).toBe('kénca');
		// Data also has a plain "kenca" headword; both are exact matches once folded.
		expect(tanpa.slice(0, 3)).toContain('kénca');
		expect(tanpa).toEqual(expect.arrayContaining(dengan));
	});

	it('matches eu and e with an accent without needing the accent', () => {
		expect(cari(indeks, 'teu', 'su').some((h) => h.kelompok.sunda === 'teu')).toBe(true);
		expect(cari(indeks, 'nembe', 'su')[0]?.kelompok.sunda).toBe('nembé');
	});

	it('puts the exact word first, then words that start with it', () => {
		const hasil = cari(indeks, 'dahar', 'su');
		expect(hasil[0]?.kelompok.sunda).toBe('dahar');
		const prefiks = hasil.findIndex((h) => h.kelompok.sunda !== 'dahar' && !h.lewatPadanan);
		expect(prefiks).toBeGreaterThan(0);
	});

	it('lists the Indonesian meaning of kuring before the old English-only ones', () => {
		const kuring = cari(indeks, 'kuring', 'su')[0];
		expect(kuring?.kelompok.sunda).toBe('kuring');
		const pertama = kuring?.entri[0];
		expect(pertama?.indonesia).toContain('saya');
		const slave = kuring?.entri.findIndex((e) => e.inggris?.includes('slave; servant')) ?? -1;
		expect(slave).toBeGreaterThan(0);
		expect(kuring?.entri[slave]?.indonesia).toEqual([]);
	});

	it('finds a word listed as another form of the same meaning', () => {
		const hasil = cari(indeks, 'barang hakan', 'su');
		expect(hasil.length).toBeGreaterThan(0);
		expect(hasil.every((h) => h.lewatPadanan || h.kelompok.lipat.includes('barang hakan'))).toBe(
			true
		);
	});

	it('gives nothing for an empty query', () => {
		expect(cari(indeks, '   ', 'su')).toEqual([]);
	});
});

describe('Indonesian to Sundanese', () => {
	it('finds the Sundanese words for makan, with their levels', () => {
		const hasil = cari(indeks, 'makan', 'id');
		const kata = hasil.map((h) => h.kelompok.sunda);
		expect(kata).toEqual(expect.arrayContaining(['dahar', 'neda', 'tuang']));
		const tuang = hasil.find((h) => h.kelompok.sunda === 'tuang');
		expect(tuang?.entri.some((e) => e.tingkat === 'lemesBatur')).toBe(true);
	});

	it('shows only the entries that match, not every sense of the word', () => {
		const neda = cari(indeks, 'saya', 'id').find((h) => h.kelompok.sunda === 'kuring');
		expect(neda?.entri.every((e) => e.indonesia.includes('saya'))).toBe(true);
	});

	it('ranks an exact meaning above a phrase that only contains the word', () => {
		const hasil = cari(indeks, 'makan', 'id');
		const pertama = hasil[0];
		expect(pertama?.entri.some((e) => e.indonesia.includes('makan'))).toBe(true);
		expect(pertama?.peringkat).toBe(0);
	});

	it('puts English-only matches after every Indonesian one, flagged', () => {
		const hasil = cari(indeks, 'eat', 'id');
		const pertamaInggris = hasil.findIndex((h) => h.lewatInggris);
		expect(pertamaInggris).toBeGreaterThanOrEqual(0);
		expect(hasil.slice(pertamaInggris).every((h) => h.lewatInggris)).toBe(true);
	});

	it('finds a phrase: terima kasih', () => {
		expect(cari(indeks, 'terima kasih', 'id').map((h) => h.kelompok.sunda)).toContain(
			'hatur nuhun'
		);
	});
});

describe('level labels', () => {
	it('explains every finer Wikikamus label with a source URL', () => {
		for (const k of Object.values(KETERANGAN_LABEL)) {
			expect(k.teks.length).toBeGreaterThan(20);
			expect(k.sumber.url).toMatch(/^https:\/\//);
		}
		const labels = new Set(berkas.entri.map((e) => e.tingkatAsli).filter(Boolean));
		for (const wajib of ['sedeng', 'panengah', 'lemes pisan', 'lemes dusun', 'cohag']) {
			expect(labels.has(wajib), wajib).toBe(true);
			expect(KETERANGAN_LABEL[wajib], wajib).toBeDefined();
		}
	});

	it('finds the explanation for an entry by its original label', () => {
		const sedeng = berkas.entri.find((e) => e.tingkatAsli === 'sedeng');
		expect(sedeng && keteranganLabel(sedeng)?.label).toBe('sedeng');
		const loma = berkas.entri.find((e) => e.tingkatAsli === 'loma');
		expect(loma && keteranganLabel(loma)).toBeUndefined();
	});

	it('reports sources that disagree about a level, and nothing when they agree', () => {
		const nembe = cari(indeks, 'nembé', 'su')[0];
		const b = nembe && bentrokTingkat(nembe.entri);
		expect(b?.map((x) => x.rumpun).sort()).toEqual(['loma', 'lemes'].sort());
		const dahar = cari(indeks, 'dahar', 'su')[0];
		expect(
			dahar && bentrokTingkat(dahar.entri.filter((e) => e.tingkat === 'loma'))
		).toBeUndefined();
	});
});
