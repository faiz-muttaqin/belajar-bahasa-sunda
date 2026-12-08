/**
 * Contract for the tiered lesson path (docs/plans/jalur-pelajaran.md, section 5.1).
 * A lesson only points at material that already exists; it never copies it. The unit test in
 * `pelajaran.spec.ts` resolves every pointer.
 */
import type { Example, Level } from '../types.js';

/** How a part of a lesson is learnt. */
export type Cara = 'hafal' | 'pola' | 'kenal';

export const CARA_LABELS: Record<Cara, string> = {
	hafal: 'Hafalkan',
	pola: 'Pahami polanya',
	kenal: 'Kenali'
};

/** Short Indonesian reading of each marker, shown as text so colour is never the only cue. */
export const CARA_PENJELASAN: Record<Cara, string> = {
	hafal: 'harus diingat, tidak bisa ditebak',
	pola: 'aturan yang berlaku untuk kata lain, cukup dipahami sekali',
	kenal: 'cukup dikenali saat membaca atau mendengar, tidak perlu diucapkan'
};

/** Pointer to an item that already exists. Lessons do not copy material. */
export type ItemRef =
	/** `words` are `VocabItem.su` exactly, inside theme `theme`. */
	| { type: 'vocab'; theme: string; words: string[] }
	/** `LevelEntry.id` (a loma and lemes pair). */
	| { type: 'level'; id: string }
	/** `Particle.id`. */
	| { type: 'particle'; id: string }
	/** `Idiom.id`. */
	| { type: 'idiom'; id: string }
	/**
	 * Words that exist only inside the explanation of a grammar point (no vocabulary theme yet,
	 * gap G1). Each pair must appear as "su = id" in that point's explanation; a unit test checks it.
	 */
	| { type: 'grammar'; id: string; words: { su: string; id: string }[] };

/** A part that is memorised or only recognised. */
export type HafalBlock = {
	cara: Exclude<Cara, 'pola'>;
	title: string;
	items: ItemRef[];
	/** Other forms of the same item; not counted as new items. */
	supplements?: ItemRef[];
};

/** An exception to a pattern that has to be memorised. Cited by the block's own sources. */
export type Exception = { su: string; id: string; note?: string };

/** A pattern part: points at grammar points, speech-level rules or particles. */
export type PolaBlock = {
	cara: 'pola';
	title: string;
	/** `GrammarPoint.id` from `allGrammar`, or a `uuRules` id (they never collide; tested). */
	grammarIds: string[];
	/** `Particle.id` explained as part of the pattern (for example `teh-vs-mah`). */
	particleIds?: string[];
	/** Vocabulary items that serve as the pattern's examples. */
	exampleRefs?: ItemRef[];
	/** Short own examples where no existing material fits; must be cited by `sources`. */
	examples?: Example[];
	/** One sentence in Indonesian. Every linguistic claim needs `sources`. */
	rule: string;
	exceptions?: Exception[];
	/** Shown after the rule when the claim rests on a single source or is still being checked. */
	tentative?: string;
	sources: string[];
};

export type Lesson = {
	/** 'd01', 's03', 'k05'. Lower case, used in the URL. */
	id: string;
	stage: Level;
	/** Order across the whole path, from 1. */
	seq: number;
	title: string;
	/** Short sentences starting with a verb, read after "Setelah ini kamu bisa". */
	canDo: string[];
	/** Lesson ids that should be done first. */
	requires: string[];
	hafal: HafalBlock[];
	pola: PolaBlock[];
	dialogueIds: string[];
	exerciseIds: string[];
	/** Lessons reviewed at the start. `mixed` marks a combined review of several lessons. */
	review: { from: string[]; mixed?: boolean };
	/** School and university stages: curriculum units covered. */
	unitIds?: string[];
	/** Whole vocabulary themes (not single items), for the school stages. */
	themeIds?: string[];
	/** A remark that belongs to the lesson, with its reason (for example why all items are lemes). */
	note?: string;
	/** Sources for the new claims in this lesson (rule, exceptions). */
	sources: string[];
};

/** Most new items to memorise in one lesson. Raise it only if the learner asks for a heavier load. */
export const MAX_HAFAL_PER_LESSON = 16;

/** What a pattern drill asks for. */
export type DrillKind =
	/** Pick the correct form among choices. */
	| 'pilih-bentuk'
	/** Apply a rule to a base word (typed, or chosen when `choices` is given). */
	| 'ubah-bentuk'
	/** Name the base word behind a derived form. */
	| 'tebak-dasar'
	/** Read or write a number, a price or a clock time. */
	| 'baca-angka';

/**
 * A drill for a pattern (design section 5.1, gap G4 and G8). Words come from the site material or
 * from the cited sources; `why` states the rule or exception behind the answer. Drills are mapped
 * to lessons from `latihan-pola.ts` itself, so lesson data is never edited for them.
 */
export type PatternDrill = {
	/** Unique and stable: the progress key is `pola:<id>`. */
	id: string;
	/** The `GrammarPoint.id` (or `uuRules` id) this drill practises. */
	grammarId: string;
	/** Lessons that show the drill. Codes of planned lessons (D13 and later) are allowed. */
	lessons: string[];
	kind: DrillKind;
	/** Indonesian instruction; `*kata*` marks Sundanese words (see `penanda-sunda.ts`). */
	prompt: string;
	/** Accepted correct answers. With `choices`, each must be one of them. */
	answers: string[];
	/** Shown as buttons when present; without them the answer is typed. */
	choices?: string[];
	/** Language of the choices: Sundanese words (default) or Indonesian text and numbers. */
	choiceLang?: 'su' | 'id';
	/** One sentence naming the rule or exception behind the answer. */
	why: string;
	sources: string[];
};
