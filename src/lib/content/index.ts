import { sources } from './sources.js';
import { vocab } from './vocab.js';
import { levels } from './levels.js';
import { grammar } from './grammar.js';
import { dialogues } from './dialogues.js';
import { replyExercises } from './exercises.js';
import type {
	CurriculumUnit,
	Dialogue,
	GrammarPoint,
	Idiom,
	LevelEntry,
	Level,
	Register,
	ReplyExercise,
	Source,
	VocabTheme
} from './types.js';

/**
 * Level and speech-level files are loaded by glob, so the site keeps working while a file
 * is still being researched. `EXPECTED_EXPORTS` lists what each file must export once it
 * exists; a unit test checks that every expected export is present exactly once.
 */
const modules = import.meta.glob<Record<string, unknown>>(['./jenjang/*.ts', './undak-usuk/*.ts'], {
	eager: true
});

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

/** Which expected files are present, for the unit test and the about page. */
export const loadedModules = Object.keys(modules);

function pick<T>(name: string): T[] {
	return Object.values(modules).flatMap((m) => (Array.isArray(m[name]) ? (m[name] as T[]) : []));
}

const sdSources = pick<Source>('sdSources');
const smpSources = pick<Source>('smpSources');
const smaSources = pick<Source>('smaSources');
const kuliahSources = pick<Source>('kuliahSources');
const idiomSources = pick<Source>('idiomSources');
const anteuranSources = pick<Source>('anteuranSources');
const alamSources = pick<Source>('alamSources');
const sapopoeSources = pick<Source>('sapopoeSources');
const gaulSources = pick<Source>('gaulSources');
const uuVerbSources = pick<Source>('uuVerbSources');
const uuOtherSources = pick<Source>('uuOtherSources');
const uuRuleSources = pick<Source>('uuRuleSources');
const uuPracticeSources = pick<Source>('uuPracticeSources');

const sdUnits = pick<CurriculumUnit>('sdUnits');
const smpUnits = pick<CurriculumUnit>('smpUnits');
const smaUnits = pick<CurriculumUnit>('smaUnits');
const kuliahUnits = pick<CurriculumUnit>('kuliahUnits');

const sdVocab = pick<VocabTheme>('sdVocab');
const smpVocab = pick<VocabTheme>('smpVocab');
const smaVocab = pick<VocabTheme>('smaVocab');
const kuliahVocab = pick<VocabTheme>('kuliahVocab');
const anteuranVocab = pick<VocabTheme>('anteuranVocab');
const alamVocab = pick<VocabTheme>('alamVocab');
const sapopoeVocab = pick<VocabTheme>('sapopoeVocab');
const gaulVocab = pick<VocabTheme>('gaulVocab');

const uuVerbLevels = pick<LevelEntry>('uuVerbLevels');
const uuOtherLevels = pick<LevelEntry>('uuOtherLevels');

export const kuliahGrammar = pick<GrammarPoint>('kuliahGrammar');
export const idioms = pick<Idiom>('idioms');
export const uuRules = pick<GrammarPoint>('uuRules');
export const familyTerms = pick<VocabTheme>('familyTerms');
export const uuDialogues = pick<Dialogue>('uuDialogues');
export const uuExercises = pick<ReplyExercise>('uuExercises');

export { sources, vocab, levels, grammar, dialogues, replyExercises };
export { particles } from './particles.js';
export type * from './types.js';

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
