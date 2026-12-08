import type {
	KamusContoh,
	KamusEntri,
	KamusSumber,
	KamusTingkat
} from '../../src/lib/content/kamus/types.js';
import { kunci, rapikan } from './bentuk.js';

const gabungDaftar = <T>(a: T[] | undefined, b: T[] | undefined, id: (x: T) => string): T[] => {
	const hasil = [...(a ?? [])];
	const ada = new Set(hasil.map(id));
	for (const x of b ?? []) if (!ada.has(id(x))) hasil.push(x);
	return hasil;
};

const serumpun = (a: string | undefined, b: string | undefined) => !a || !b || a === b;

function sama(a: KamusEntri, b: KamusEntri): boolean {
	return a.tingkat === b.tingkat && serumpun(a.kelas, b.kelas);
}

function lebur(ke: KamusEntri, dari: KamusEntri): void {
	ke.indonesia = gabungDaftar(ke.indonesia, dari.indonesia, kunci);
	ke.inggris = gabungDaftar(ke.inggris, dari.inggris, kunci);
	ke.kelas ??= dari.kelas;
	ke.tingkatAsli ??= dari.tingkatAsli;
	ke.contoh = gabungDaftar<KamusContoh>(ke.contoh, dari.contoh, (c) => kunci(c.sunda));
	ke.catatan = gabungDaftar(ke.catatan, dari.catatan, kunci);
	ke.padanan = { ...(dari.padanan ?? {}), ...(ke.padanan ?? {}) };
	ke.sumber = [...new Set([...ke.sumber, ...dari.sumber])] as KamusSumber[];
}

/**
 * Gabungkan entri beberapa sumber. Entri sumber berbeda dengan bentuk Sunda, tingkat dan kelas
 * yang sama dilebur menjadi satu. Dua entri dari sumber yang sama tidak pernah dilebur
 * (tiap arti di sumber tetap terpisah). Urutan `daftarSumber` menentukan siapa yang
 * dipertahankan sebagai dasar (isian yang sudah ada tidak ditimpa).
 */
export function gabung(daftarSumber: KamusEntri[][]): KamusEntri[] {
	const kelompok = new Map<string, KamusEntri[]>();
	for (const entriSumber of daftarSumber) {
		for (const entri of entriSumber) {
			const k = kunci(entri.sunda);
			const isi = kelompok.get(k) ?? [];
			kelompok.set(k, isi);
			const asal = entri.sumber[0];
			const target = isi.find((x) => !(asal && x.sumber.includes(asal)) && sama(x, entri));
			if (target) lebur(target, structuredClone(entri));
			else isi.push(structuredClone(entri));
		}
	}
	return [...kelompok.values()]
		.flat()
		.map(rapikan)
		.sort(
			(a, b) =>
				a.sunda.localeCompare(b.sunda, 'su') || (a.tingkat ?? '').localeCompare(b.tingkat ?? '')
		);
}

/** Tingkat yang bisa dibandingkan: lemes dan turunannya dianggap serumpun. */
export const rumpunTingkat = (t: KamusTingkat | undefined): string | undefined =>
	t === 'lemesSorangan' || t === 'lemesBatur' ? 'lemes' : t;

export type Bentrokan = {
	jenis: string;
	sunda: string;
	rincian: string;
};

/** Bentuk Sunda yang diberi tingkat berbeda oleh dua sumber atau lebih. */
export function bentrokanAntarSumber(semua: KamusEntri[][]): Bentrokan[] {
	const peta = new Map<string, Map<KamusSumber, Set<string>>>();
	for (const entriSumber of semua) {
		for (const e of entriSumber) {
			const r = rumpunTingkat(e.tingkat);
			if (!r || r === 'lainnya') continue;
			const k = kunci(e.sunda);
			const m = peta.get(k) ?? new Map<KamusSumber, Set<string>>();
			peta.set(k, m);
			const asal = e.sumber[0];
			if (!asal) continue;
			const s = m.get(asal) ?? new Set<string>();
			s.add(r);
			m.set(asal, s);
		}
	}
	const hasil: Bentrokan[] = [];
	for (const [sunda, m] of peta) {
		if (m.size < 2) continue;
		const semuaTingkat = new Set([...m.values()].flatMap((s) => [...s]));
		if (semuaTingkat.size < 2) continue;
		const rincian = [...m].map(([sumber, s]) => `${sumber}: ${[...s].join('/')}`).join('; ');
		hasil.push({ jenis: 'tingkat berbeda antarsumber', sunda, rincian });
	}
	return hasil;
}
