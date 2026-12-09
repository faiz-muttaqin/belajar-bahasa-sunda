import type { LevelEntry } from '#lib/content/types.js';
import { levels } from '#lib/content/levels.js';
import { uuOtherLevels } from '#lib/content/undak-usuk/kamus-lain.js';
import { uuVerbLevels } from '#lib/content/undak-usuk/kamus-pagawean.js';
import type { SitusInfo, SitusKind, TabelSitus } from '#lib/kamus-situs.js';

/** Server only: see `$lib/server/materi.ts`. Builds the table written to `/kamus/situs.json`. */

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

/** Every form in the tables with its level(s), keyed by the form (lower case, NFC). */
export function bangunTabelSitus(): TabelSitus {
	const tabel: TabelSitus = {};
	for (const [bentuk, isi] of bangun()) {
		// "lemes" (both lemes columns) already covers the two single lemes kinds from other rows.
		const kind = URUTAN.filter(
			(k) =>
				isi.kind.has(k) && !(isi.kind.has('lemes') && (k === 'lemesSorangan' || k === 'lemesBatur'))
		);
		tabel[bentuk] = { kind, arti: [...isi.arti] };
	}
	return tabel;
}

/** Level(s) of one Sundanese form in the site table (for tests and one-off lookups). */
export function tingkatSitus(sunda: string): SitusInfo | undefined {
	return bangunTabelSitus()[sunda.normalize('NFC').trim().toLowerCase()];
}
