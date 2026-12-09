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

/**
 * Table level by form. Built at build time from the tables (`$lib/server/kamus-situs.ts`) and
 * fetched as `/kamus/situs.json`, so the tables themselves never reach the browser.
 */
export type TabelSitus = Record<string, SitusInfo>;

let dimuat: Promise<TabelSitus> | undefined;

/** Fetch the table level file once; a failed download is forgotten so "coba lagi" can retry. */
export function muatSitus(url: string, ambil: typeof fetch = fetch): Promise<TabelSitus> {
	dimuat ??= ambil(url)
		.then((r) => {
			if (!r.ok) throw new Error(`HTTP ${r.status}`);
			return r.json() as Promise<TabelSitus>;
		})
		.catch((e: unknown) => {
			dimuat = undefined;
			throw e;
		});
	return dimuat;
}

/** Level(s) of a Sundanese form in the site table, or `undefined` when the table lacks it. */
export function tingkatSitus(sunda: string, tabel: TabelSitus): SitusInfo | undefined {
	return tabel[sunda.normalize('NFC').trim().toLowerCase()];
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
export function situsUntukEntri(entri: KamusEntri, tabel: TabelSitus): SitusInfo | undefined {
	const info = tingkatSitus(entri.sunda, tabel);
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
