/**
 * Lesson progress: pure functions over a plain object (design section 5.5). The reactive store
 * that reads and writes `localStorage` is `progres.svelte.ts`. No personal data is stored.
 */

export const PROGRES_KEY = 'sunda:progres:v1';

export type Kotak = 1 | 2 | 3 | 4 | 5;

/** Days until review for Leitner boxes 1 to 5. Own judgement, not research (design 5.5, decision 5). */
export const INTERVAL_HARI: Record<Kotak, number> = { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30 };

export type Butir = { kotak: Kotak; jatuhTempo: string; dilihat: number };

export type Progres = {
	v: 1;
	/** Lesson id to the ISO date it was marked done. */
	selesai: Record<string, string>;
	/** Last lesson opened, for "Lanjutkan". */
	terakhir?: string;
	/** Memorised items. Key: 'v:sapaan/Hatur nuhun', 'l:makan', 'p:atuh', 'b:bp-amis-budi'. */
	butir: Record<string, Butir>;
	/** Exercise id to the result of the last attempt. */
	latihan: Record<string, 'benar' | 'salah'>;
};

export const progresKosong = (): Progres => ({ v: 1, selesai: {}, butir: {}, latihan: {} });

const isRecord = (x: unknown): x is Record<string, unknown> =>
	!!x && typeof x === 'object' && !Array.isArray(x);

export type HasilBaca =
	| { status: 'kosong'; progres: Progres }
	| { status: 'ok'; progres: Progres }
	/** Stored data is unreadable or from a version this code does not know: never overwrite it. */
	| { status: 'asing'; progres: Progres };

/** Parse what `localStorage` returned. Anything unexpected is dropped field by field. */
export function bacaProgres(raw: string | null): HasilBaca {
	if (raw === null) return { status: 'kosong', progres: progresKosong() };
	let data: unknown;
	try {
		data = JSON.parse(raw);
	} catch {
		return { status: 'asing', progres: progresKosong() };
	}
	if (!isRecord(data) || data.v !== 1) return { status: 'asing', progres: progresKosong() };

	const p = progresKosong();
	if (isRecord(data.selesai))
		for (const [id, tgl] of Object.entries(data.selesai))
			if (typeof tgl === 'string') p.selesai[id] = tgl;
	if (typeof data.terakhir === 'string') p.terakhir = data.terakhir;
	if (isRecord(data.butir))
		for (const [key, b] of Object.entries(data.butir)) {
			if (!isRecord(b)) continue;
			const kotak = b.kotak;
			if (kotak !== 1 && kotak !== 2 && kotak !== 3 && kotak !== 4 && kotak !== 5) continue;
			if (typeof b.jatuhTempo !== 'string') continue;
			p.butir[key] = {
				kotak,
				jatuhTempo: b.jatuhTempo,
				dilihat: typeof b.dilihat === 'number' ? b.dilihat : 0
			};
		}
	if (isRecord(data.latihan))
		for (const [id, hasil] of Object.entries(data.latihan))
			if (hasil === 'benar' || hasil === 'salah') p.latihan[id] = hasil;
	return { status: 'ok', progres: p };
}

/** Local calendar date as `YYYY-MM-DD`. */
export function tanggal(d: Date): string {
	const pad = (n: number) => String(n).padStart(2, '0');
	return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function tambahHari(d: Date, n: number): Date {
	const out = new Date(d);
	out.setDate(out.getDate() + n);
	return out;
}

/** "Sudah hafal": the item enters box 1 and is due after one day. Already known items are kept. */
export function tandaiHafal(p: Progres, key: string, sekarang: Date): Progres {
	if (p.butir[key]) return p;
	return {
		...p,
		butir: {
			...p.butir,
			[key]: { kotak: 1, jatuhTempo: tanggal(tambahHari(sekarang, INTERVAL_HARI[1])), dilihat: 0 }
		}
	};
}

export function batalHafal(p: Progres, key: string): Progres {
	if (!p.butir[key]) return p;
	const butir = { ...p.butir };
	delete butir[key];
	return { ...p, butir };
}

/** Right answer: up one box (at most 5). Wrong answer: back to box 1 (used by the review page, task `jalur-lanjut`). */
export function jawabButir(p: Progres, key: string, benar: boolean, sekarang: Date): Progres {
	const b = p.butir[key];
	if (!b) return p;
	const kotak: Kotak = benar ? (Math.min(5, b.kotak + 1) as Kotak) : 1;
	return {
		...p,
		butir: {
			...p.butir,
			[key]: {
				kotak,
				jatuhTempo: tanggal(tambahHari(sekarang, INTERVAL_HARI[kotak])),
				dilihat: b.dilihat + 1
			}
		}
	};
}

export function tandaiSelesai(p: Progres, id: string, sekarang: Date): Progres {
	return { ...p, selesai: { ...p.selesai, [id]: tanggal(sekarang) } };
}

export function batalSelesai(p: Progres, id: string): Progres {
	if (!(id in p.selesai)) return p;
	const selesai = { ...p.selesai };
	delete selesai[id];
	return { ...p, selesai };
}

export function bukaPelajaran(p: Progres, id: string): Progres {
	return p.terakhir === id ? p : { ...p, terakhir: id };
}

export function catatLatihan(p: Progres, id: string, benar: boolean): Progres {
	return { ...p, latihan: { ...p.latihan, [id]: benar ? 'benar' : 'salah' } };
}

/** Number of items due on or before `sekarang`. */
export function jumlahJatuhTempo(p: Progres, sekarang: Date): number {
	const hari = tanggal(sekarang);
	return Object.values(p.butir).filter((b) => b.jatuhTempo <= hari).length;
}

export type Lanjutan =
	{ mode: 'mulai'; id: string } | { mode: 'lanjut'; id: string } | { mode: 'selesai' };

/**
 * What the home button offers. Nothing opened and nothing done: start at the first lesson.
 * Otherwise continue with the last opened lesson if it is not done, else the first lesson not done.
 * `urutan` is the lesson ids in path order.
 */
export function lanjutan(p: Progres, urutan: readonly string[]): Lanjutan {
	const first = urutan[0];
	if (first === undefined) return { mode: 'selesai' };
	// Only lessons of this path count: opening an enrichment lesson does not move "Lanjutkan".
	const adaProgres =
		(p.terakhir !== undefined && urutan.includes(p.terakhir)) ||
		Object.keys(p.selesai).some((id) => urutan.includes(id));
	if (!adaProgres) return { mode: 'mulai', id: first };
	if (p.terakhir && urutan.includes(p.terakhir) && !(p.terakhir in p.selesai))
		return { mode: 'lanjut', id: p.terakhir };
	const belum = urutan.find((id) => !(id in p.selesai));
	return belum ? { mode: 'lanjut', id: belum } : { mode: 'selesai' };
}

/** Keys of memorised items due on or before `sekarang`: oldest due date first, then lower box. */
export function butirJatuhTempo(p: Progres, sekarang: Date): string[] {
	const hari = tanggal(sekarang);
	return Object.entries(p.butir)
		.filter(([, b]) => b.jatuhTempo <= hari)
		.sort(
			([ka, a], [kb, b]) =>
				a.jatuhTempo.localeCompare(b.jatuhTempo) || a.kotak - b.kotak || ka.localeCompare(kb)
		)
		.map(([key]) => key);
}

/** How many memorised items sit in each Leitner box. */
export function hitungKotak(p: Progres): Record<Kotak, number> {
	const out: Record<Kotak, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
	for (const b of Object.values(p.butir)) out[b.kotak]++;
	return out;
}

export type Ringkasan = { selesai: number; butir: number; latihan: number };

export function ringkasan(p: Progres): Ringkasan {
	return {
		selesai: Object.keys(p.selesai).length,
		butir: Object.keys(p.butir).length,
		latihan: Object.keys(p.latihan).length
	};
}

/** The backup file is the stored object itself, so it can be validated with `bacaProgres`. */
export function eksporProgres(p: Progres): string {
	return JSON.stringify(p, null, 2) + '\n';
}

/** Largest backup file accepted (a real progress file is a few kilobytes). */
export const MAKS_BERKAS = 1_000_000;

export type HasilImpor = { ok: true; progres: Progres } | { ok: false; alasan: string };

/** Validate the text of a backup file. Anything that is not a version 1 progress object is refused. */
export function imporProgres(teks: string): HasilImpor {
	if (teks.length > MAKS_BERKAS)
		return { ok: false, alasan: 'Berkas terlalu besar untuk berkas progres.' };
	const hasil = bacaProgres(teks);
	if (hasil.status !== 'ok')
		return {
			ok: false,
			alasan:
				'Berkas ini bukan berkas progres yang dikenal (harus JSON dengan "v": 1). Tidak ada yang diubah.'
		};
	return { ok: true, progres: hasil.progres };
}
