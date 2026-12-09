import { sources } from './sources.js';
import { vocab } from './vocab.js';
import { levels } from './levels.js';
import { grammar } from './grammar.js';
import { dialogues } from './dialogues.js';
import { replyExercises } from './exercises.js';
import { idiomSources, idioms } from './jenjang/babasan.js';
import { alamSources, alamVocab } from './jenjang/alam.js';
import { anteuranSources, anteuranVocab } from './jenjang/anteuran.js';
import { gaulSources, gaulVocab } from './jenjang/gaul.js';
import { kuliahGrammar, kuliahSources, kuliahUnits, kuliahVocab } from './jenjang/kuliah.js';
import { sapopoeSources, sapopoeVocab } from './jenjang/sapopoe.js';
import { sdSources, sdUnits, sdVocab } from './jenjang/sd.js';
import { smaSources, smaUnits, smaVocab } from './jenjang/sma.js';
import { smpSources, smpUnits, smpVocab } from './jenjang/smp.js';
import { familyTerms, uuRuleSources, uuRules } from './undak-usuk/aturan.js';
import { uuOtherLevels, uuOtherSources } from './undak-usuk/kamus-lain.js';
import { uuVerbLevels, uuVerbSources } from './undak-usuk/kamus-pagawean.js';
import { uuDialogues, uuExercises, uuPracticeSources } from './undak-usuk/latihan.js';
import type {
	CurriculumUnit,
	Dialogue,
	GrammarPoint,
	LevelEntry,
	ReplyExercise,
	Source,
	VocabTheme
} from './types.js';

/**
 * Level and speech-level files are imported by name. Browser code does not import this file: page
 * data is built by server `load` functions (`$lib/server`, prerendered), so the material never
 * reaches the JavaScript bundle. Small constants for labels live in `labels.ts`. `EXPECTED_EXPORTS`
 * lists what each file must export; a unit test globs the folders and checks that every file there
 * is listed and exports each name as an array, so a new file cannot be forgotten here.
 */
export const EXPECTED_EXPORTS: Record<string, string[]> = {
	'./jenjang/sd.ts': ['sdSources', 'sdUnits', 'sdVocab'],
	'./jenjang/smp.ts': ['smpSources', 'smpUnits', 'smpVocab'],
	'./jenjang/sma.ts': ['smaSources', 'smaUnits', 'smaVocab'],
	'./jenjang/kuliah.ts': ['kuliahSources', 'kuliahUnits', 'kuliahGrammar', 'kuliahVocab'],
	'./jenjang/babasan.ts': ['idiomSources', 'idioms'],
	'./jenjang/anteuran.ts': ['anteuranSources', 'anteuranVocab'],
	'./jenjang/alam.ts': ['alamSources', 'alamVocab'],
	'./jenjang/sapopoe.ts': ['sapopoeSources', 'sapopoeVocab'],
	'./jenjang/gaul.ts': ['gaulSources', 'gaulVocab'],
	'./undak-usuk/kamus-pagawean.ts': ['uuVerbSources', 'uuVerbLevels'],
	'./undak-usuk/kamus-lain.ts': ['uuOtherSources', 'uuOtherLevels'],
	'./undak-usuk/aturan.ts': ['uuRuleSources', 'uuRules', 'familyTerms'],
	'./undak-usuk/latihan.ts': ['uuPracticeSources', 'uuDialogues', 'uuExercises']
};

/** The level and speech-level files this index imports, for the unit test and the about page. */
export const loadedModules = Object.keys(EXPECTED_EXPORTS);

export { kuliahGrammar, idioms, uuRules, familyTerms, uuDialogues, uuExercises };

export { sources, vocab, levels, grammar, dialogues, replyExercises };
export { particles } from './particles.js';
export type * from './types.js';
export * from './labels.js';

/** Every source, from the base files and from each level and speech-level file. */
export const allSources: Source[] = [
	...sources,
	...sdSources,
	...smpSources,
	...smaSources,
	...kuliahSources,
	...idiomSources,
	...anteuranSources,
	...alamSources,
	...sapopoeSources,
	...gaulSources,
	...uuVerbSources,
	...uuOtherSources,
	...uuRuleSources,
	...uuPracticeSources
];

/** All vocabulary themes, everyday first, then by school level. */
export const allVocab: VocabTheme[] = [
	...vocab,
	...sapopoeVocab,
	...alamVocab,
	...gaulVocab,
	...familyTerms,
	...anteuranVocab,
	...sdVocab,
	...smpVocab,
	...smaVocab,
	...kuliahVocab
];

/** Speech-level table: base entries, then verbs, then other word classes. */
export const allLevels: LevelEntry[] = [...levels, ...uuVerbLevels, ...uuOtherLevels];

/** Grammar for the tata basa page (speech-level rules live on the undak-usuk page). */
export const allGrammar: GrammarPoint[] = [...grammar, ...kuliahGrammar];

export const curriculum: CurriculumUnit[] = [...sdUnits, ...smpUnits, ...smaUnits, ...kuliahUnits];

export const allDialogues: Dialogue[] = [...dialogues, ...uuDialogues];

export const allExercises: ReplyExercise[] = [...replyExercises, ...uuExercises];

const byId = new Map(allSources.map((s) => [s.id, s]));

/** Several files cite the same work under their own id; list each URL once. */
function uniqueByUrl(list: readonly Source[]): Source[] {
	return [...new Map(list.map((s) => [s.url, s])).values()];
}

export const uniqueSources: Source[] = uniqueByUrl(allSources);

/** Resolve source ids to source records; unknown ids are dropped (a unit test forbids them). */
export function sourcesFor(ids: readonly string[]): Source[] {
	return uniqueByUrl(
		ids.flatMap((id) => {
			const s = byId.get(id);
			return s ? [s] : [];
		})
	);
}
