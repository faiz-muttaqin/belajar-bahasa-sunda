import { describe, expect, it } from 'vitest';
import { lessons } from './pelajaran/index.js';
import {
	KATEGORI,
	KODE_PELAJARAN,
	PETA_PELAJARAN,
	embedUrl,
	kanal,
	kodeDariId,
	semuaVideo,
	terapkanTinjauan,
	videoUntukPelajaran,
	videos,
	watchUrl,
	yangTampil,
	type Tinjauan
} from './video.js';

const tanggal = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

describe('videos', () => {
	it('are the 41 researched videos, each with a unique 11 character id and code', () => {
		expect(semuaVideo).toHaveLength(41);
		expect(new Set(semuaVideo.map((v) => v.id)).size).toBe(41);
		expect(new Set(semuaVideo.map((v) => v.kode)).size).toBe(41);
		for (const v of semuaVideo) {
			expect(v.id, v.kode).toMatch(/^[A-Za-z0-9_-]{11}$/);
			expect(v.kode).toMatch(/^V\d\d$/);
		}
	});

	it('keep oEmbed titles and channels', () => {
		for (const v of semuaVideo) {
			expect(v.title.length, v.kode).toBeGreaterThan(5);
			expect(v.channel.length, v.kode).toBeGreaterThan(1);
			expect(v.duration, v.kode).toMatch(/^(\d+:)?\d{1,2}:\d{2}$/);
			expect(v.note.length, v.kode).toBeGreaterThan(10);
			expect(KATEGORI).toContain(v.kategori);
		}
	});

	it('have valid check dates and lesson codes', () => {
		for (const v of semuaVideo) {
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
				const v = semuaVideo.find((x) => x.kode === k);
				expect(v, `${code} -> ${k}`).toBeDefined();
				expect(v?.lessons, `${k} lists ${code}`).toContain(code);
			}
		}
		for (const v of semuaVideo)
			for (const code of v.lessons)
				expect(PETA_PELAJARAN[code], `${v.kode} in ${code}`).toContain(v.kode);
	});

	it('maps lesson page ids to map codes', () => {
		expect(kodeDariId('d04')).toBe('D04');
		expect(kodeDariId('s02')).toBe('S02');
		expect(kodeDariId('m01')).toBe('M01');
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

describe('review status', () => {
	const mentah = semuaVideo.slice(0, 3).map((v) => ({ ...v }));
	const [a, b, c] = mentah.map((v) => v.kode) as [string, string, string];
	const contoh: Record<string, Tinjauan> = {
		[a]: { status: 'dipakai', catatan: 'ucapan jelas', tanggal: '2026-12-20' },
		[b]: { status: 'dibuang', catatan: 'terlalu cepat', tanggal: '2026-12-20' }
	};
	const hasil = terapkanTinjauan(mentah, contoh);

	it('gives a video without a verdict the status belum-ditinjau', () => {
		expect(hasil.find((v) => v.kode === c)?.review).toEqual({ status: 'belum-ditinjau' });
	});

	it('keeps a used video, with the note and date', () => {
		expect(hasil.find((v) => v.kode === a)?.review).toEqual(contoh[a]);
		expect(yangTampil(hasil).map((v) => v.kode)).toContain(a);
	});

	it('hides a dropped video', () => {
		expect(hasil.find((v) => v.kode === b)?.review.status).toBe('dibuang');
		expect(yangTampil(hasil).map((v) => v.kode)).not.toContain(b);
		expect(yangTampil(hasil)).toHaveLength(2);
	});

	it('the real verdicts name existing videos, valid dates, and dropped ones are never shown', () => {
		for (const v of semuaVideo) {
			expect(['belum-ditinjau', 'dipakai', 'dibuang']).toContain(v.review.status);
			if (v.review.status !== 'belum-ditinjau') expect(tanggal(v.review.tanggal ?? '')).toBe(true);
		}
		const dibuang = semuaVideo.filter((v) => v.review.status === 'dibuang').map((v) => v.kode);
		expect(videos.map((v) => v.kode).filter((k) => dibuang.includes(k))).toEqual([]);
		for (const code of Object.keys(PETA_PELAJARAN))
			for (const v of videoUntukPelajaran(code)) expect(dibuang).not.toContain(v.kode);
	});
});
