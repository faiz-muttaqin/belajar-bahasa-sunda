import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { KamusBerkas, KamusEntri } from '#lib/content/kamus/types.js';
import { situsUntukEntri as situsUntukEntriDari, sumberBedaDariSitus } from './kamus-situs.js';
import { bangunTabelSitus, tingkatSitus } from './server/kamus-situs.js';

const berkas = JSON.parse(readFileSync('static/data/kamus.json', 'utf8')) as KamusBerkas;
const tabel = bangunTabelSitus();
const situsUntukEntri = (e: KamusEntri) => situsUntukEntriDari(e, tabel);
const entriDari = (sunda: string) => berkas.entri.filter((e) => e.sunda === sunda);

describe('tingkat menurut tabel situs', () => {
	it.each([
		['dahar', ['loma']],
		['neda', ['lemesSorangan']],
		['tuang', ['lemesBatur']],
		['imah', ['loma']],
		['bumi', ['lemesBatur']],
		['sim kuring', ['lemesSorangan']],
		['kuring', ['loma']]
	])('%s: %j', (kata, kind) => {
		expect(tingkatSitus(kata)?.kind).toEqual(kind);
	});

	it('same word at loma and lemes in one row is "sama"; both lemes columns is "lemes"', () => {
		expect(tingkatSitus('taun')?.kind).toContain('sama');
		expect(tingkatSitus('ngaleueut')?.kind).toEqual(['lemes']);
		// ...and one specific lemes kind from another row is already covered by "lemes".
	});

	it('words outside the table have no table level', () => {
		expect(tingkatSitus('ambu')).toBeUndefined();
		expect(tingkatSitus('dahar')?.kind).toBeDefined();
	});
});

describe('which entries take the table level', () => {
	it.each(['dahar', 'neda', 'tuang', 'imah', 'bumi', 'sim kuring'])(
		'every entry of %s that carries a source level also carries the table level',
		(kata) => {
			const bertingkat = entriDari(kata).filter((e) => e.tingkat);
			expect(bertingkat.length).toBeGreaterThan(0);
			for (const e of bertingkat) expect(situsUntukEntri(e), `${kata} ${e.sumber}`).toBeDefined();
		}
	);

	it('dahar: Wikikamus panengah is no longer the main label, it is a finer source note', () => {
		const wiki = entriDari('dahar').find((e) => e.tingkatAsli === 'panengah');
		expect(wiki).toBeDefined();
		const situs = wiki && situsUntukEntri(wiki);
		expect(situs?.kind).toEqual(['loma']);
		expect(wiki && situs && sumberBedaDariSitus(wiki, situs)).toBe('rinci');
		const hiber = entriDari('dahar').find((e) => e.sumber.includes('hibersunda'));
		expect(
			hiber && situsUntukEntri(hiber) && sumberBedaDariSitus(hiber, situsUntukEntri(hiber)!)
		).toBe(undefined);
	});

	it('sim kuring: hibersunda loma disagrees with the table, which says lemes for yourself', () => {
		const hiber = entriDari('sim kuring').find((e) => e.sumber.includes('hibersunda'));
		const situs = hiber && situsUntukEntri(hiber);
		expect(situs?.kind).toEqual(['lemesSorangan']);
		expect(hiber && situs && sumberBedaDariSitus(hiber, situs)).toBe('beda');
	});

	it('an entry with another sense of a table word is left alone (bumi as "earth")', () => {
		const bumi: KamusEntri = {
			sunda: 'bumi',
			indonesia: [],
			inggris: ['earth'],
			sumber: ['kaikki']
		};
		expect(situsUntukEntri(bumi)).toBeUndefined();
		// An English-only entry with no level mark is not matched to a table row by meaning either.
		const rumah: KamusEntri = { sunda: 'bumi', indonesia: ['rumah'], sumber: ['wikikamus'] };
		expect(situsUntukEntri(rumah)?.kind).toEqual(['lemesBatur']);
	});

	it('words outside the table keep their source label', () => {
		const luar = berkas.entri.filter((e) => e.tingkat && !tingkatSitus(e.sunda));
		expect(luar.length).toBeGreaterThan(500);
		for (const e of luar) expect(situsUntukEntri(e)).toBeUndefined();
	});
});
