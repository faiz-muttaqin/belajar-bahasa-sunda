import type { Level, Register } from './types.js';

/**
 * Small constants and helpers for labels. They live apart from `index.ts` so a component that only
 * needs a label (a badge, a heading) does not pull the whole body of material into its bundle.
 */
export const REGISTER_LABELS: Record<Register, string> = {
	loma: 'Loma (akrab)',
	lemes: 'Lemes (halus)',
	kasar: 'Kasar',
	netral: 'Umum'
};

export const LEVELS: readonly Level[] = ['dasar', 'sd', 'smp', 'sma', 'kuliah'];

export const LEVEL_LABELS: Record<Level, string> = {
	dasar: 'Sehari-hari',
	sd: 'SD',
	smp: 'SMP',
	sma: 'SMA',
	kuliah: 'Kuliah'
};

export const LEVEL_SUMMARIES: Record<Level, string> = {
	dasar: 'Kosakata dan ungkapan untuk percakapan sehari-hari, termasuk bahasa chat.',
	sd: 'Muatan lokal Kelas I sampai VI: kakawihan, kaulinan barudak, sisindiran, dongéng, aksara.',
	smp: 'Kelas VII sampai IX: paguneman, biantara, warta, carpon, sajak, pupuh, drama.',
	sma: 'Kelas X sampai XII: sastra, sawala, artikel, budaya, adat dan kasenian.',
	kuliah: 'Linguistik Sunda: fonologi, morfologi (rarangkén), sintaksis, semantik, dialék.'
};

export function levelOf(item: { level?: Level }): Level {
	return item.level ?? 'dasar';
}
