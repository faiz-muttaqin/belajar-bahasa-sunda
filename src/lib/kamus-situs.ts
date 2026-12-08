import type { LevelEntry } from '#lib/content/types.js';
import { levels } from '#lib/content/levels.js';
import { uuOtherLevels } from '#lib/content/undak-usuk/kamus-lain.js';
import { uuVerbLevels } from '#lib/content/undak-usuk/kamus-pagawean.js';
import type { KamusEntri, KamusTingkat } from '#lib/content/kamus/types.js';

/**
 * The speech level of a word according to this site's own table (`/undak-usuk/`, verified), not
 * according to a dictionary source. The dictionary shows it as the main label; the label of the
 * source (Wikikamus "panengah", hibersunda "loma" and so on) stays as an extra, sourced note.
 *
 * - `loma`, `lemesSorangan`, `lemesBatur`, `kasar`: the form sits in that column.
 * - `lemes`: the form sits in both lemes columns and not in loma (lemes without a target).
 * - `sama`: the same word is written in loma and in a lemes column of one row, because the table
 *   has no separate lemes word (for example taun). The word is used at both levels.
 */
export type SitusKind = 'loma' | 'lemesSorangan' | 'lemesBatur' | 'lemes' | 'kasar' | 'sama';

export type SitusInfo = {
	kind: SitusKind[];
	/** Indonesian meanings of the table rows that contain the form. */
	arti: string[];
};

/** Same cleaning as the import report: split at , / ; and drop text in brackets. */
function pecah(teks?: string): string[] {
	return (teks ?? '')
		.split(/[,/;]/)
		.map((t) =>
			t
				.replace(/\([^)]*\)/g, '')
				.normalize('NFC')
				.replace(/\s+/g, ' ')
				.trim()
				.toLowerCase()
		)
		.filter(Boolean);
}

const URUTAN: SitusKind[] = ['loma', 'sama', 'lemes', 'lemesSorangan', 'lemesBatur', 'kasar'];

function bangun(): Map<string, { kind: Set<SitusKind>; arti: Set<string> }> {
	const peta = new Map<string, { kind: Set<SitusKind>; arti: Set<string> }>();
	const baris: LevelEntry[] = [...levels, ...uuVerbLevels, ...uuOtherLevels];
	for (const b of baris) {
		const kolom = {
			loma: pecah(b.loma),
			sorangan: pecah(b.lemesSorangan),
			batur: pecah(b.lemesBatur),
			kasar: pecah(b.kasar)
		};
		const semua = new Set([...kolom.loma, ...kolom.sorangan, ...kolom.batur, ...kolom.kasar]);
		for (const f of semua) {
			const l = kolom.loma.includes(f);
			const s = kolom.sorangan.includes(f);
			const t = kolom.batur.includes(f);
			const k = kolom.kasar.includes(f);
			const jenis: SitusKind[] = [];
			if (l && (s || t)) jenis.push('sama');
			else if (l) jenis.push('loma');
			else if (s && t) jenis.push('lemes');
			else if (s) jenis.push('lemesSorangan');
			else if (t) jenis.push('lemesBatur');
			if (k) jenis.push('kasar');
			const isi = peta.get(f) ?? { kind: new Set<SitusKind>(), arti: new Set<string>() };
			for (const j of jenis) isi.kind.add(j);
			isi.arti.add(b.meaning);
			peta.set(f, isi);
		}
	}
	return peta;
}

let peta: ReturnType<typeof bangun> | undefined;

/** Level(s) of a Sundanese form in the site table, or `undefined` when the table lacks it. */
export function tingkatSitus(sunda: string): SitusInfo | undefined {
	peta ??= bangun();
	const isi = peta.get(sunda.normalize('NFC').trim().toLowerCase());
	if (!isi) return undefined;
	// "lemes" (both lemes columns) already covers the two single lemes kinds from other rows.
	const kind = URUTAN.filter(
		(k) =>
			isi.kind.has(k) && !(isi.kind.has('lemes') && (k === 'lemesSorangan' || k === 'lemesBatur'))
	);
	return {
		kind,
		arti: [...isi.arti]
	};
}

const lipatArti = (s: string) =>
	s
		.normalize('NFC')
		.toLowerCase()
		.split(/[,;/]/)
		.map((x) => x.trim())
		.filter(Boolean);

/**
 * The table level that applies to one dictionary entry, or `undefined` (the entry keeps its
 * source label). A form can be several words: bumi is "rumah" (a table row) but also "earth". The
 * table label is used only when the source itself marks the entry with a speech level, or when the
 * entry's Indonesian meaning is one of the meanings of a table row that holds the form.
 */
export function situsUntukEntri(entri: KamusEntri): SitusInfo | undefined {
	const info = tingkatSitus(entri.sunda);
	if (!info) return undefined;
	if (entri.tingkat) return info;
	const arti = new Set(info.arti.flatMap(lipatArti));
	return entri.indonesia.flatMap(lipatArti).some((a) => arti.has(a)) ? info : undefined;
}

const RUMPUN: Record<SitusKind, ('loma' | 'lemes' | 'kasar')[]> = {
	loma: ['loma'],
	lemes: ['lemes'],
	lemesSorangan: ['lemes'],
	lemesBatur: ['lemes'],
	kasar: ['kasar'],
	sama: ['loma', 'lemes']
};

function rumpunSumber(t: KamusTingkat): 'loma' | 'lemes' | 'kasar' | undefined {
	if (t === 'loma' || t === 'kasar') return t;
	if (t === 'lainnya') return undefined;
	return 'lemes';
}

/**
 * How the label of the source relates to the table. `beda`: the source puts the word at another
 * level than the table. `rinci`: a finer label (sedeng, panengah, lemes pisan, lemes dusun,
 * cohag) that the table has no column for. Either way the entry shows the source label as an
 * extra note below the table level. A plain label that agrees with the table adds nothing, so it
 * returns `undefined`.
 */
export function sumberBedaDariSitus(
	entri: KamusEntri,
	info: SitusInfo
): 'beda' | 'rinci' | undefined {
	if (!entri.tingkat) return undefined;
	const r = rumpunSumber(entri.tingkat);
	if (r === undefined) return 'rinci';
	if (!info.kind.some((k) => RUMPUN[k].includes(r))) return 'beda';
	return entri.tingkatAsli !== undefined &&
		!['loma', 'lemes', 'lemes ka batur'].includes(entri.tingkatAsli)
		? 'rinci'
		: undefined;
}
