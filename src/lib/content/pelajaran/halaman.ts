import type { CurriculumUnit, Dialogue, Level, ReplyExercise } from '../types.js';
import type { Video } from '../video.js';
import type { PatternDrill } from './types.js';
import type { ResolvedItem, ResolvedPola, ResolvedTheme } from './index.js';

/**
 * What the lesson page and the lesson list show, worked out at build time by the page's server
 * `load` (`$lib/server/pelajaran.ts`). The page receives these and never imports the lessons or
 * the material they point at, so a lesson page ships only its own lesson.
 */

/** One line of a lesson list or a link to another lesson. */
export type RingkasPelajaran = {
	id: string;
	/** `D04`. */
	kode: string;
	title: string;
	stage: Level;
	seq: number;
	/** First three "kamu bisa" lines, for the card. */
	canDo: string[];
	pengayaan: boolean;
	/** Items to memorise (`hafal` blocks only). */
	jumlahHafal: number;
	jumlahTema: number;
	jumlahUnit: number;
	jumlahPola: number;
};

export type HafalTampil = {
	title: string;
	baris: ResolvedItem[];
	/** The supplement rows (loma and lemes forms of the same items). */
	lengkap: ResolvedItem[];
};

export type KenalTampil = { title: string; baris: ResolvedItem[] };

export type PolaTampil = ResolvedPola;

export type DrillTampil = PatternDrill & { href: 'undak-usuk/' | 'tata-basa/' };

export type HalamanPelajaran = {
	id: string;
	kode: string;
	title: string;
	stage: Level;
	seq: number;
	canDo: string[];
	note?: string;
	review: { from: string[]; mixed?: boolean };
	pengayaan: boolean;
	/** Lessons to finish first, with their title for the link. */
	syarat: { id: string; kode: string; title: string }[];
	berikutnya?: { id: string; kode: string; title: string };
	ulasan: ResolvedItem[];
	hafal: HafalTampil[];
	pola: PolaTampil[];
	latihPola: DrillTampil[];
	units: CurriculumUnit[];
	temas: ResolvedTheme[];
	kenal: KenalTampil[];
	dialog: Dialogue[];
	soal: ReplyExercise[];
	video: Video[];
	/** Source ids of the lesson itself (the blocks carry their own). */
	sumberPelajaran: string[];
};
