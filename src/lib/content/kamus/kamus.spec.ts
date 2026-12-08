import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { dariHibersunda } from '../../../../scripts/kamus/dari-hibersunda.js';
import { dariKaikki } from '../../../../scripts/kamus/dari-kaikki.js';
import { dariHalaman } from '../../../../scripts/kamus/dari-wikikamus.js';
import { gabung } from '../../../../scripts/kamus/gabung.js';
import { buatBerkas } from '../../../../scripts/kamus/impor.js';
import type { KamusBerkas, KamusSumber } from './types.js';

const berkas = JSON.parse(readFileSync('static/data/kamus.json', 'utf8')) as KamusBerkas;
const SUMBER: KamusSumber[] = ['hibersunda', 'kaikki', 'wikikamus'];

describe('hasil impor kamus (static/data/kamus.json)', () => {
	it('memuat entri dari ketiga sumber dengan jumlah yang tercatat', () => {
		for (const s of SUMBER) {
			const jumlah = berkas.entri.filter((e) => e.sumber.includes(s)).length;
			expect(jumlah).toBe(berkas.jumlahPerSumber[s]);
		}
		// Batas bawah dari data mentah: 412 baris hibersunda, 2.822 lema Wikikamus, 3.414 baris kaikki.
		expect(berkas.jumlahPerSumber.hibersunda).toBeGreaterThan(412);
		expect(berkas.jumlahPerSumber.wikikamus).toBeGreaterThan(2800);
		expect(berkas.jumlahPerSumber.kaikki).toBeGreaterThan(3300);
	});

	it('tidak ada entri tanpa sumber, tanpa bentuk Sunda, atau tanpa arti', () => {
		for (const e of berkas.entri) {
			expect(e.sumber.length, e.sunda).toBeGreaterThan(0);
			for (const s of e.sumber) expect(SUMBER, e.sunda).toContain(s);
			expect(e.sunda.trim(), 'sunda kosong').not.toBe('');
			expect(e.indonesia.length + (e.inggris?.length ?? 0), e.sunda).toBeGreaterThan(0);
		}
	});

	it('ejaan dinormalkan: NFC, é satu titik kode, tanpa spasi ganda atau apostrof tipografis', () => {
		for (const e of berkas.entri) {
			expect(e.sunda, e.sunda).toBe(e.sunda.normalize('NFC'));
			expect(e.sunda, e.sunda).not.toMatch(/́|\s{2,}|^\s|\s$|[‘’]/);
		}
		expect(berkas.entri.some((e) => e.sunda === 'awéwé')).toBe(true);
		expect(berkas.entri.some((e) => e.sunda === 'manéh')).toBe(true);
	});

	it('tingkat memakai nilai yang dikenal', () => {
		const ok = new Set(['loma', 'lemes', 'lemesSorangan', 'lemesBatur', 'kasar', 'lainnya']);
		for (const e of berkas.entri) if (e.tingkat) expect(ok.has(e.tingkat), e.sunda).toBe(true);
	});

	it('kata kunci undak-usuk ada dengan tingkat yang benar', () => {
		const tingkat = (sunda: string) =>
			berkas.entri.filter((e) => e.sunda === sunda).map((e) => e.tingkat);
		expect(tingkat('tuang')).toContain('lemesBatur');
		expect(tingkat('neda')).toContain('lemesSorangan');
		expect(tingkat('dahar')).toContain('loma');
	});

	it('sama dengan hasil impor ulang dari data mentah (jalankan bun scripts/kamus/impor.ts)', () => {
		const baru = buatBerkas(berkas.dibuat).berkas;
		expect(baru.jumlahPerSumber).toEqual(berkas.jumlahPerSumber);
		expect(baru.entri.length).toBe(berkas.entri.length);
		expect(baru.entri).toEqual(berkas.entri);
	});
});

describe('konversi per sumber', () => {
	it('hibersunda: satu entri per bentuk, arti dalam kurung jadi catatan', () => {
		const hasil = dariHibersunda([
			{ sorangan: 'neda', batur: 'tuang', loma: 'dahar', bindo: 'makan', english: 'eat' },
			{
				sorangan: 'bungah',
				batur: 'bungah',
				loma: 'bungah',
				bindo: 'senang(hati)',
				english: 'happy'
			}
		]);
		expect(hasil.map((e) => [e.sunda, e.tingkat])).toEqual([
			['dahar', 'loma'],
			['neda', 'lemesSorangan'],
			['tuang', 'lemesBatur'],
			['bungah', 'loma']
		]);
		expect(hasil[3]?.indonesia).toEqual(['senang']);
		expect(hasil[3]?.catatan).toEqual(['hati']);
		expect(hasil[0]?.padanan?.lemesBatur).toEqual(['tuang']);
	});

	it('hibersunda: kata lemes yang sama di dua kolom menjadi "lemes"', () => {
		const hasil = dariHibersunda([
			{ sorangan: 'lebet', batur: 'lebet', loma: 'asup', bindo: 'masuk', english: 'enter' }
		]);
		expect(hasil.find((e) => e.sunda === 'lebet')?.tingkat).toBe('lemes');
	});

	it('wikikamus: arti, kelas, tingkat, contoh dan padanan dari {{suword}}', () => {
		const wikitext = [
			'=={{bahasa|id}}==',
			'{{-v-|id}}',
			'# {{cak}} makan; santap',
			'=={{bahasa|su}}==',
			'{{-v-|su}}',
			'{{suword|hb=[[tuang]]|hs=[[neda]]|l=[[dahar]], [[barang hakan]]|ch=[[nyatu]]}}',
			'# {{lemes}} [[makan]]',
			"#: ''Anjeunna nuju '''tuang''' sareng sangu.''",
			'#:: Dia sedang makan dengan nasi.',
			'',
			'=={{bahasa|jv}}==',
			'# bukan Sunda'
		].join('\n');
		const [e, ...sisa] = dariHalaman('tuang', wikitext);
		if (!e) throw new Error('entri tidak ditemukan');
		expect(sisa).toEqual([]);
		expect(e.indonesia).toEqual(['makan']);
		expect(e.kelas).toBe('verba');
		expect(e.tingkat).toBe('lemesBatur');
		expect(e.contoh).toEqual([
			{ sunda: 'Anjeunna nuju tuang sareng sangu.', indonesia: 'Dia sedang makan dengan nasi.' }
		]);
		expect(e.padanan?.loma).toEqual(['dahar', 'barang hakan']);
		expect(e.padanan?.kasar).toEqual(['nyatu']);
	});

	it('wikikamus: halaman tanpa bagian Sunda dan judul beraksara Sunda dilewati', () => {
		expect(dariHalaman('mata', '=={{bahasa|id}}==\n{{-n-|id}}\n# mata')).toEqual([]);
		expect(dariHalaman('ᮃᮘ᮪ᮓᮤ', '=={{bahasa|su}}==\n{{-pron-|su}}\n# saya')).toEqual([]);
	});

	it('kaikki: glosa Inggris, tingkat dari kategori, aksara dibuang', () => {
		const hasil = dariKaikki([
			{
				word: 'dahar',
				pos: 'verb',
				senses: [{ glosses: ['to eat'], categories: [{ name: 'Loma' }] }]
			},
			{ word: 'ᮓᮠᮁ', pos: 'verb', senses: [{ glosses: ['to eat'] }] },
			{ word: 'a', pos: 'character', senses: [{ glosses: ['letter'] }] }
		]);
		expect(hasil).toHaveLength(1);
		expect(hasil[0]).toMatchObject({
			sunda: 'dahar',
			inggris: ['to eat'],
			kelas: 'verba',
			tingkat: 'loma',
			sumber: ['kaikki']
		});
	});
});

describe('gabung', () => {
	it('meleburkan entri sumber berbeda dengan bentuk, tingkat dan kelas sama', () => {
		const a = dariHibersunda([
			{ sorangan: 'neda', batur: 'tuang', loma: 'dahar', bindo: 'makan', english: 'eat' }
		]);
		const b = dariKaikki([
			{
				word: 'dahar',
				pos: 'verb',
				senses: [{ glosses: ['to eat'], categories: [{ name: 'Loma' }] }]
			}
		]);
		const hasil = gabung([a, b]);
		const dahar = hasil.filter((e) => e.sunda === 'dahar');
		expect(dahar).toHaveLength(1);
		expect(dahar[0]?.sumber).toEqual(['hibersunda', 'kaikki']);
		expect(dahar[0]?.indonesia).toEqual(['makan']);
		expect(dahar[0]?.inggris).toEqual(expect.arrayContaining(['eat', 'to eat']));
	});

	it('tidak meleburkan dua entri dari sumber yang sama', () => {
		const dua = dariKaikki([
			{ word: 'tuang', pos: 'verb', senses: [{ glosses: ['to eat'] }] },
			{ word: 'tuang', pos: 'verb', senses: [{ glosses: ['to pour'] }] }
		]);
		expect(gabung([dua])).toHaveLength(2);
	});
});
