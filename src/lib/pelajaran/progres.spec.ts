import { describe, expect, it } from 'vitest';
import {
	INTERVAL_HARI,
	bacaProgres,
	batalHafal,
	batalSelesai,
	MAKS_BERKAS,
	bukaPelajaran,
	butirJatuhTempo,
	catatLatihan,
	eksporProgres,
	hitungKotak,
	imporProgres,
	jawabButir,
	jumlahJatuhTempo,
	lanjutan,
	progresKosong,
	ringkasan,
	tandaiHafal,
	tandaiSelesai
} from './progres.js';

const hariIni = new Date(2026, 11, 8, 12);
const urutan = ['d01', 'd02', 'd03'];

describe('bacaProgres', () => {
	it('treats missing storage as empty', () => {
		expect(bacaProgres(null)).toEqual({ status: 'kosong', progres: progresKosong() });
	});

	it('refuses unreadable or foreign-version data so it is never overwritten', () => {
		expect(bacaProgres('{rusak').status).toBe('asing');
		expect(bacaProgres(JSON.stringify({ v: 2, selesai: {} })).status).toBe('asing');
		expect(bacaProgres('[]').status).toBe('asing');
	});

	it('keeps valid fields and drops malformed ones', () => {
		const raw = JSON.stringify({
			v: 1,
			selesai: { d01: '2026-12-08', d02: 5 },
			terakhir: 'd02',
			butir: {
				'l:makan': { kotak: 2, jatuhTempo: '2026-12-10', dilihat: 3 },
				'l:rusak': { kotak: 9, jatuhTempo: '2026-12-10' }
			},
			latihan: { a: 'benar', b: 'mungkin' }
		});
		const { status, progres } = bacaProgres(raw);
		expect(status).toBe('ok');
		expect(progres.selesai).toEqual({ d01: '2026-12-08' });
		expect(progres.terakhir).toBe('d02');
		expect(Object.keys(progres.butir)).toEqual(['l:makan']);
		expect(progres.latihan).toEqual({ a: 'benar' });
	});
});

describe('Leitner boxes', () => {
	it('uses 1, 3, 7, 14 and 30 days', () => {
		expect(Object.values(INTERVAL_HARI)).toEqual([1, 3, 7, 14, 30]);
	});

	it('"sudah hafal" puts an item in box 1, due tomorrow, and does not reset a known item', () => {
		const p = tandaiHafal(progresKosong(), 'l:makan', hariIni);
		expect(p.butir['l:makan']).toEqual({ kotak: 1, jatuhTempo: '2026-12-09', dilihat: 0 });
		const naik = jawabButir(p, 'l:makan', true, hariIni);
		expect(tandaiHafal(naik, 'l:makan', hariIni)).toBe(naik);
		expect(batalHafal(p, 'l:makan').butir).toEqual({});
	});

	it('moves up one box on a right answer, to box 1 on a wrong one, and stops at box 5', () => {
		let p = tandaiHafal(progresKosong(), 'p:atuh', hariIni);
		p = jawabButir(p, 'p:atuh', true, hariIni);
		expect(p.butir['p:atuh']).toMatchObject({ kotak: 2, jatuhTempo: '2026-12-11', dilihat: 1 });
		for (let i = 0; i < 6; i++) p = jawabButir(p, 'p:atuh', true, hariIni);
		expect(p.butir['p:atuh']?.kotak).toBe(5);
		p = jawabButir(p, 'p:atuh', false, hariIni);
		expect(p.butir['p:atuh']?.kotak).toBe(1);
	});

	it('counts items due on or before today', () => {
		let p = tandaiHafal(progresKosong(), 'l:makan', hariIni);
		expect(jumlahJatuhTempo(p, hariIni)).toBe(0);
		expect(jumlahJatuhTempo(p, new Date(2026, 11, 9))).toBe(1);
		p = tandaiHafal(p, 'l:tidur', new Date(2026, 11, 1));
		expect(jumlahJatuhTempo(p, hariIni)).toBe(1);
	});
});

describe('lessons', () => {
	it('marks done and undone, remembers the last opened lesson and exercise results', () => {
		let p = tandaiSelesai(progresKosong(), 'd01', hariIni);
		expect(p.selesai).toEqual({ d01: '2026-12-08' });
		p = batalSelesai(p, 'd01');
		expect(p.selesai).toEqual({});
		expect(bukaPelajaran(p, 'd02').terakhir).toBe('d02');
		expect(catatLatihan(p, 'ex-damang', false).latihan).toEqual({ 'ex-damang': 'salah' });
	});
});

describe('lanjutan (home button)', () => {
	it('starts at the first lesson when nothing has happened', () => {
		expect(lanjutan(progresKosong(), urutan)).toEqual({ mode: 'mulai', id: 'd01' });
	});

	it('continues with the last opened lesson while it is not done', () => {
		expect(lanjutan(bukaPelajaran(progresKosong(), 'd02'), urutan)).toEqual({
			mode: 'lanjut',
			id: 'd02'
		});
	});

	it('moves to the first lesson not done once the last opened one is done', () => {
		let p = bukaPelajaran(progresKosong(), 'd01');
		p = tandaiSelesai(p, 'd01', hariIni);
		expect(lanjutan(p, urutan)).toEqual({ mode: 'lanjut', id: 'd02' });
	});

	it('ignores lessons outside the path (enrichment) when deciding where to continue', () => {
		const p = bukaPelajaran(tandaiSelesai(progresKosong(), 's01', hariIni), 's02');
		expect(lanjutan(p, urutan)).toEqual({ mode: 'mulai', id: 'd01' });
	});

	it('reports finished when every lesson is done, and ignores unknown ids', () => {
		let p = progresKosong();
		for (const id of urutan) p = tandaiSelesai(p, id, hariIni);
		expect(lanjutan(p, urutan)).toEqual({ mode: 'selesai' });
		expect(lanjutan({ ...progresKosong(), terakhir: 'x99' }, urutan)).toEqual({
			mode: 'mulai',
			id: 'd01'
		});
	});
});

describe('review queue', () => {
	it('lists due items oldest first, then by lower box', () => {
		let p = progresKosong();
		p = tandaiHafal(p, 'l:makan', new Date(2026, 11, 1));
		p = tandaiHafal(p, 'p:atuh', new Date(2026, 11, 3));
		p = tandaiHafal(p, 'l:tidur', new Date(2026, 11, 1));
		p = jawabButir(p, 'l:tidur', true, new Date(2026, 11, 1));
		p = tandaiHafal(p, 'b:bp-amis-budi', new Date(2026, 11, 20));
		// l:makan due 2026-12-02 (box 1), l:tidur due 2026-12-04 (box 2), p:atuh due 2026-12-04 (box 1)
		expect(butirJatuhTempo(p, hariIni)).toEqual(['l:makan', 'p:atuh', 'l:tidur']);
		expect(butirJatuhTempo(p, new Date(2026, 11, 2))).toEqual(['l:makan']);
	});

	it('counts items per box', () => {
		let p = tandaiHafal(progresKosong(), 'l:makan', hariIni);
		p = tandaiHafal(p, 'l:tidur', hariIni);
		p = jawabButir(p, 'l:tidur', true, hariIni);
		expect(hitungKotak(p)).toEqual({ 1: 1, 2: 1, 3: 0, 4: 0, 5: 0 });
	});

	it('a wrong answer sends the item back to box 1 and it is due again tomorrow', () => {
		let p = tandaiHafal(progresKosong(), 'l:makan', hariIni);
		for (let i = 0; i < 3; i++) p = jawabButir(p, 'l:makan', true, hariIni);
		expect(p.butir['l:makan']?.kotak).toBe(4);
		p = jawabButir(p, 'l:makan', false, hariIni);
		expect(p.butir['l:makan']).toMatchObject({ kotak: 1, jatuhTempo: '2026-12-09' });
	});
});

describe('backup file', () => {
	it('exports and imports to the same data', () => {
		let p = tandaiSelesai(progresKosong(), 'd01', hariIni);
		p = tandaiHafal(p, 'v:sapaan/Hatur nuhun', hariIni);
		p = catatLatihan(p, 'pola:nasal-nyapu', true);
		p = bukaPelajaran(p, 'd02');
		const hasil = imporProgres(eksporProgres(p));
		expect(hasil.ok).toBe(true);
		if (hasil.ok) expect(hasil.progres).toEqual(p);
		expect(ringkasan(p)).toEqual({ selesai: 1, butir: 1, latihan: 1 });
	});

	it('refuses files that are not version 1 progress', () => {
		for (const teks of ['', 'bukan json', '[]', '{"v":2}', '{"selesai":{}}', 'null', '42']) {
			const hasil = imporProgres(teks);
			expect(hasil.ok, teks).toBe(false);
		}
		expect(imporProgres('x'.repeat(MAKS_BERKAS + 1)).ok).toBe(false);
	});

	it('drops malformed fields from an otherwise valid file', () => {
		const hasil = imporProgres(
			JSON.stringify({ v: 1, selesai: { d01: 3 }, butir: { 'l:x': { kotak: 8 } }, latihan: {} })
		);
		expect(hasil.ok).toBe(true);
		if (hasil.ok) expect(ringkasan(hasil.progres)).toEqual({ selesai: 0, butir: 0, latihan: 0 });
	});
});
