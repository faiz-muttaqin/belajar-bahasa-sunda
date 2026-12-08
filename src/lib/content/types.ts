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

/** A grammar point: sentence patterns, affixes, questions, negation. */
export type GrammarPoint = {
	id: string;
	title: string;
	/** Short explanation in Indonesian, compared with Indonesian grammar where useful. */
	explanation: string;
	/** Optional pattern, e.g. "S + P (+ O) (+ K)". */
	pattern?: string;
	examples: Example[];
	sources: string[];
};

export type VocabItem = {
	su: string;
	id: string;
	register: Register;
	/** The other level form, if the word has one, e.g. lemes for a loma word. */
	alt?: string;
	note?: string;
};

export type VocabTheme = {
	id: string;
	title: string;
	items: VocabItem[];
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
