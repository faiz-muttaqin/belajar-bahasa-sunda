import type { LevelEntry } from '../../src/lib/content/types.js';
import type { KamusEntri, KamusTingkat } from '../../src/lib/content/kamus/types.js';
import { kunci } from './bentuk.js';
import { rumpunTingkat, type Bentrokan } from './gabung.js';

export { bentrokanAntarSumber } from './gabung.js';

/** "kuring, urang" / "abdi/sim kuring" / "x (catatan)" -> bentuk tunggal huruf kecil. */
export function pecahBentuk(teks?: string): string[] {
	return (teks ?? '')
		.split(/[,/;]/)
		.map((t) => kunci(t.replace(/\([^)]*\)/g, '')))
		.filter(Boolean);
}

const KOLOM: [keyof LevelEntry, KamusTingkat][] = [
	['loma', 'loma'],
	['lemesSorangan', 'lemesSorangan'],
	['lemesBatur', 'lemesBatur'],
	['kasar', 'kasar']
];

export type RingkasLevels = {
	bentukDiLevels: number;
	adaDiImpor: number;
	tidakAdaDiImpor: number;
	tingkatSama: number;
	tingkatBeda: number;
	tanpaTingkatDiImpor: number;
};

/**
 * Bandingkan tiap bentuk di levels.ts dan undak-usuk/kamus-*.ts dengan entri impor.
 * Bentuk yang ada di impor dengan tingkat bertanda tapi berbeda dari kolom di tabel
 * dihitung bentrokan. Label "lainnya" (sedeng, panengah, lemes dusun) selalu dianggap
 * berbeda karena tidak ada padanannya di tabel.
 */
export function bandingkanDenganLevels(
	entri: KamusEntri[],
	tabel: LevelEntry[]
): { ringkas: RingkasLevels; bentrokan: Bentrokan[] } {
	const peta = new Map<string, KamusEntri[]>();
	for (const e of entri) {
		const k = kunci(e.sunda);
		peta.set(k, [...(peta.get(k) ?? []), e]);
	}
	const ringkas: RingkasLevels = {
		bentukDiLevels: 0,
		adaDiImpor: 0,
		tidakAdaDiImpor: 0,
		tingkatSama: 0,
		tingkatBeda: 0,
		tanpaTingkatDiImpor: 0
	};
	const bentrokan: Bentrokan[] = [];
	for (const baris of tabel) {
		for (const [kolom, tingkat] of KOLOM) {
			for (const bentuk of pecahBentuk(baris[kolom] as string | undefined)) {
				ringkas.bentukDiLevels++;
				const cocok = peta.get(bentuk);
				if (!cocok) {
					ringkas.tidakAdaDiImpor++;
					continue;
				}
				ringkas.adaDiImpor++;
				const bertanda = cocok.filter((e) => e.tingkat);
				if (!bertanda.length) {
					ringkas.tanpaTingkatDiImpor++;
					continue;
				}
				// Sama bila tingkatnya cocok, atau bila padanan entri itu menyebut bentuk ini di kolom
				// yang sama (kata yang dipakai di dua tingkat sekaligus, mis. baju).
				const cocokTingkat = bertanda.some(
					(e) =>
						rumpunTingkat(e.tingkat) === rumpunTingkat(tingkat) ||
						[tingkat, ...(rumpunTingkat(tingkat) === 'lemes' ? (['lemes'] as const) : [])].some(
							(t) => e.padanan?.[t]?.map(kunci).includes(bentuk)
						)
				);
				if (cocokTingkat) {
					ringkas.tingkatSama++;
					continue;
				}
				ringkas.tingkatBeda++;
				bentrokan.push({
					jenis: 'tingkat beda dari tabel',
					sunda: bentuk,
					rincian: `tabel (${baris.id}): ${tingkat}; impor: ${bertanda
						.map(
							(e) =>
								`${e.tingkat}${e.tingkatAsli && e.tingkat === 'lainnya' ? ` (${e.tingkatAsli})` : ''} [${e.sumber.join('+')}]`
						)
						.join(', ')}`
				});
			}
		}
	}
	return { ringkas, bentrokan };
}
