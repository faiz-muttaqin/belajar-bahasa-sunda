import { describe, expect, it } from 'vitest';
import { lessons } from './pelajaran/index.js';
import {
	KATEGORI,
	KODE_PELAJARAN,
	PETA_PELAJARAN,
	embedUrl,
	kanal,
	kodeDariId,
	videoUntukPelajaran,
	videos,
	watchUrl
} from './video.js';

const tanggal = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

describe('videos', () => {
	it('are the 41 researched videos, each with a unique 11 character id and code', () => {
		expect(videos).toHaveLength(41);
		expect(new Set(videos.map((v) => v.id)).size).toBe(41);
		expect(new Set(videos.map((v) => v.kode)).size).toBe(41);
		for (const v of videos) {
			expect(v.id, v.kode).toMatch(/^[A-Za-z0-9_-]{11}$/);
			expect(v.kode).toMatch(/^V\d\d$/);
		}
	});

	it('keep oEmbed titles and channels, and are all marked as not reviewed', () => {
		for (const v of videos) {
			expect(v.title.length, v.kode).toBeGreaterThan(5);
			expect(v.channel.length, v.kode).toBeGreaterThan(1);
			expect(v.review, v.kode).toBe('belum-ditinjau');
			expect(v.duration, v.kode).toMatch(/^(\d+:)?\d{1,2}:\d{2}$/);
			expect(v.note.length, v.kode).toBeGreaterThan(10);
			expect(KATEGORI).toContain(v.kategori);
		}
	});

	it('have valid check dates and lesson codes', () => {
		for (const v of videos) {
			expect(tanggal(v.checkedOn), `${v.kode} ${v.checkedOn}`).toBe(true);
			for (const code of v.lessons) expect(code, v.kode).toMatch(KODE_PELAJARAN);
		}
	});

	it('every kategori has at least one video', () => {
		for (const k of KATEGORI)
			expect(
				videos.some((v) => v.kategori === k),
				k
			).toBe(true);
	});
});

describe('channels', () => {
	it('are the four researched channels with an example video', () => {
		expect(kanal.map((k) => k.name)).toEqual([
			'RIFIRDUS',
			'FIKSI AUNUROFIK',
			'Rais Nada',
			'Ridwan Remin'
		]);
		for (const k of kanal) {
			expect(k.contoh.id).toMatch(/^[A-Za-z0-9_-]{11}$/);
			expect(tanggal(k.checkedOn)).toBe(true);
		}
	});
});

describe('lesson map', () => {
	it('matches the research note for D01 to D12', () => {
		const kode = (c: string) => videoUntukPelajaran(c).map((v) => v.kode);
		expect(kode('D01')).toEqual(['V01', 'V03', 'V04', 'V12']);
		expect(kode('D02')).toEqual(['V06', 'V07', 'V16']);
		expect(kode('D03')).toEqual(['V01', 'V08']);
		expect(kode('D04')).toEqual(['V05', 'V25', 'V21']);
		expect(kode('D05')).toEqual([]);
		expect(kode('D06')).toEqual(['V09', 'V10', 'V35']);
		expect(kode('D07')).toEqual(['V23', 'V38', 'V28']);
		expect(kode('D08')).toEqual(['V14', 'V15', 'V23']);
		expect(kode('D09')).toEqual([]);
		expect(kode('D10')).toEqual([]);
		expect(kode('D11')).toEqual([]);
		expect(kode('D12')).toEqual(['V11', 'V26', 'V30', 'V33']);
	});

	it('agrees with each video`s own lesson list, both ways', () => {
		for (const [code, list] of Object.entries(PETA_PELAJARAN)) {
			expect(code).toMatch(KODE_PELAJARAN);
			expect(list.length, code).toBeLessThanOrEqual(4);
			for (const k of list) {
				const v = videos.find((x) => x.kode === k);
				expect(v, `${code} -> ${k}`).toBeDefined();
				expect(v?.lessons, `${k} lists ${code}`).toContain(code);
			}
		}
		for (const v of videos)
			for (const code of v.lessons)
				expect(PETA_PELAJARAN[code], `${v.kode} in ${code}`).toContain(v.kode);
	});

	it('maps lesson page ids to map codes', () => {
		expect(kodeDariId('d04')).toBe('D04');
		expect(kodeDariId('s02')).toBe('S');
		expect(kodeDariId('m01')).toBe('M');
		expect(lessons.every((l) => KODE_PELAJARAN.test(kodeDariId(l.id)))).toBe(true);
	});
});

describe('addresses', () => {
	it('link to youtube.com and embed only from youtube-nocookie.com', () => {
		const v = videos[0]!;
		expect(watchUrl(v)).toBe(`https://www.youtube.com/watch?v=${v.id}`);
		expect(embedUrl(v)).toMatch(
			new RegExp(`^https://www\\.youtube-nocookie\\.com/embed/${v.id}\\?rel=0`)
		);
		expect(embedUrl({ id: 'abcdefghijk', startSeconds: 30 })).toContain('start=30');
		expect(watchUrl({ id: 'abcdefghijk', startSeconds: 30 })).toContain('&t=30s');
	});
});
