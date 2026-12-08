/**
 * Content contract for the Sundanese material. Every item points at at least one
 * source from `sources.ts` by id. Material is research-based (internet sources),
 * not from a teacher, so every item stays `draft` until checked by a native speaker.
 */

/** Speech level (undak-usuk basa). */
export type Register = 'loma' | 'lemes' | 'kasar' | 'netral';

export type Source = {
	id: string;
	title: string;
	url: string;
	/** Who wrote or published it, if known. */
	author?: string;
	/** What it was used for, in one short Indonesian sentence. */
	note?: string;
};

/** One Sundanese sentence with its Indonesian meaning. */
export type Example = {
	su: string;
	id: string;
	/** Optional word-by-word or literal reading, e.g. "ini TÉH kopi". */
	literal?: string;
	/** Optional short remark (why, nuance). */
	note?: string;
};

/** Expressive particles and discourse words (kecap panganteb, partikel fatis). */
export type Particle = {
	id: string;
	word: string;
	/** Closest Indonesian (or Jakarta colloquial) equivalent, e.g. "tuh", "sih", "dong". */
	idEquivalent: string;
	/** What it does, in plain Indonesian. */
	function: string;
	register: Register;
	examples: Example[];
	/** Common traps for Indonesian speakers (e.g. "téh" is not tea). */
	pitfalls?: string[];
	sources: string[];
};

/** One meaning expressed at each speech level. */
export type LevelEntry = {
	id: string;
	/** Indonesian meaning. */
	meaning: string;
	loma: string;
	/** Lemes, used for yourself (lemes keur ka sorangan). */
	lemesSorangan?: string;
	/** Lemes, used for the other person (lemes keur ka batur). */
	lemesBatur?: string;
	kasar?: string;
	note?: string;
	sources: string[];
};

/**
 * Where a piece of material comes from in the school and study path.
 * `dasar` is everyday survival material; the others follow the Sundanese
 * muatan lokal curriculum (SD, SMP, SMA) and university Sundanese linguistics.
 */
export type Level = 'dasar' | 'sd' | 'smp' | 'sma' | 'kuliah';

/** A grammar point: sentence patterns, affixes, questions, negation. */
export type GrammarPoint = {
	id: string;
	title: string;
	/** Short explanation in Indonesian, compared with Indonesian grammar where useful. */
	explanation: string;
	/** Optional pattern, e.g. "S + P (+ O) (+ K)". */
	pattern?: string;
	examples: Example[];
	/** Defaults to `dasar` when absent. */
	level?: Level;
	sources: string[];
};

/** Word class, in the Sundanese school terms (kecap barang = noun, etc.). */
export type WordClass =
	| 'barang'
	| 'pagawéan'
	| 'sipat'
	| 'bilangan'
	| 'gaganti'
	| 'katerangan'
	| 'panganteur'
	| 'anteuran'
	| 'sambung'
	| 'pangantét'
	| 'ungkapan';

export type VocabItem = {
	su: string;
	id: string;
	register: Register;
	/** The other level form, if the word has one, e.g. lemes for a loma word. */
	alt?: string;
	/** Word class, when the source gives it or it is unambiguous. */
	class?: WordClass;
	/** One short sentence using the word. */
	example?: Example;
	note?: string;
};

export type VocabTheme = {
	id: string;
	title: string;
	/** Defaults to `dasar` when absent. */
	level?: Level;
	/** One sentence on what the theme covers or where it comes from. */
	description?: string;
	items: VocabItem[];
	sources: string[];
};

/** Fixed expressions: babasan (idiom) and paribasa (proverb). */
export type Idiom = {
	id: string;
	kind: 'babasan' | 'paribasa';
	su: string;
	/** Indonesian meaning of the whole expression. */
	meaning: string;
	/** Word-by-word reading, so the image behind it is clear. */
	literal?: string;
	example?: Example;
	level?: Level;
	note?: string;
	sources: string[];
};

/** One unit of the school or university path (e.g. "Kelas IV: sisindiran"). */
export type CurriculumUnit = {
	id: string;
	level: Exclude<Level, 'dasar'>;
	/** Class or semester as the source names it, e.g. "Kelas IV" or "Mata kuliah Morfologi". */
	grade: string;
	title: string;
	/** What the learner can do after it, in plain Indonesian. */
	summary: string;
	/** Sub-topics or competencies from the source. */
	topics: string[];
	/** Ids of vocab themes, grammar points and idioms on this site that cover it. */
	vocabThemeIds?: string[];
	grammarIds?: string[];
	idiomIds?: string[];
	sources: string[];
};

export type DialogueLine = {
	speaker: string;
	su: string;
	id: string;
	note?: string;
};

export type Dialogue = {
	id: string;
	title: string;
	/** Who talks to whom and where, which decides loma or lemes. */
	situation: string;
	register: Register;
	lines: DialogueLine[];
	sources: string[];
};

/** "Understand and reply": a prompt line and reply choices, one or more correct. */
export type ReplyExercise = {
	id: string;
	prompt: Example;
	context: string;
	choices: { su: string; id: string; correct: boolean; why: string }[];
	sources: string[];
};
