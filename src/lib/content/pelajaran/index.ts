import {
	allExercises,
	allDialogues,
	allGrammar,
	allLevels,
	allVocab,
	curriculum,
	idioms,
	particles,
	uuRules
} from '../index.js';
import type {
	CurriculumUnit,
	Dialogue,
	Example,
	GrammarPoint,
	Level,
	Particle,
	ReplyExercise,
	VocabItem
} from '../types.js';
import { dasar } from './dasar.js';
import { kuliah } from './kuliah.js';
import { sekolah } from './sekolah.js';
import type { Cara, ItemRef, Lesson, PolaBlock } from './types.js';

export * from './types.js';

/** Every lesson in path order: Dasar, then the school stages and the university stage (K01 to K07). */
export const lessons: Lesson[] = [...dasar, ...sekolah, ...kuliah].sort((a, b) => a.seq - b.seq);

const byId = new Map(lessons.map((l) => [l.id, l]));

export function lessonById(id: string): Lesson | undefined {
	return byId.get(id);
}

export function lessonsByStage(stage: Level): Lesson[] {
	return lessons.filter((l) => l.stage === stage);
}

/** Display code: `d04` becomes `D04`. */
export function lessonCode(lesson: Pick<Lesson, 'id'>): string {
	return lesson.id.toUpperCase();
}

export function nextLesson(lesson: Lesson): Lesson | undefined {
	return lessons.find((l) => l.seq > lesson.seq);
}

/** An item a lesson points at, ready to show. `key` is the progress key (section 5.5). */
export type ResolvedItem = {
	key: string;
	/** Always shaped as a vocabulary item so `VocabTable` can show it. */
	item: VocabItem;
};

const themeById = new Map(allVocab.map((t) => [t.id, t]));
const levelById = new Map(allLevels.map((l) => [l.id, l]));
const particleById = new Map(particles.map((p) => [p.id, p]));
const idiomById = new Map(idioms.map((i) => [i.id, i]));
const grammarById = new Map<string, GrammarPoint>(
	[...allGrammar, ...uuRules].map((g) => [g.id, g])
);
const unitById = new Map(curriculum.map((u) => [u.id, u]));
const dialogueById = new Map(allDialogues.map((d) => [d.id, d]));
const exerciseById = new Map(allExercises.map((e) => [e.id, e]));

function uniq(list: (string | undefined)[]): string[] {
	return [...new Set(list.filter((x): x is string => !!x))];
}

/** Resolve one pointer. Unknown ids resolve to nothing; `pelajaran.spec.ts` forbids that. */
export function resolveRef(ref: ItemRef): ResolvedItem[] {
	switch (ref.type) {
		case 'vocab': {
			const theme = themeById.get(ref.theme);
			return ref.words.flatMap((su) => {
				const item = theme?.items.find((i) => i.su === su);
				return item ? [{ key: `v:${ref.theme}/${su}`, item }] : [];
			});
		}
		case 'level': {
			const e = levelById.get(ref.id);
			if (!e) return [];
			const forms = uniq([e.lemesSorangan, e.lemesBatur]);
			const notes = [
				e.lemesSorangan ? `Lemes untuk diri sendiri: *${e.lemesSorangan}*.` : undefined,
				e.lemesBatur ? `Lemes untuk orang lain: *${e.lemesBatur}*.` : undefined,
				e.kasar ? `Kasar: *${e.kasar}*.` : undefined,
				e.note
			].filter(Boolean);
			const item: VocabItem = {
				su: e.loma,
				id: e.meaning,
				register: 'loma',
				alt: forms.length ? forms.join(' / ') : undefined,
				note: notes.join(' ') || undefined
			};
			return [{ key: `l:${e.id}`, item }];
		}
		case 'particle': {
			const p = particleById.get(ref.id);
			if (!p) return [];
			const item: VocabItem = {
				su: p.word,
				id: p.idEquivalent,
				register: p.register,
				example: p.examples[0],
				note: p.function
			};
			return [{ key: `p:${p.id}`, item }];
		}
		case 'idiom': {
			const i = idiomById.get(ref.id);
			if (!i) return [];
			const item: VocabItem = {
				su: i.su,
				id: i.meaning,
				register: 'netral',
				example: i.example,
				note: i.literal ? `Harfiah: ${i.literal}.` : i.note
			};
			return [{ key: `b:${i.id}`, item }];
		}
	}
}

export function resolveRefs(refs: readonly ItemRef[] | undefined): ResolvedItem[] {
	return (refs ?? []).flatMap(resolveRef);
}

/** Items to memorise (or recognise), grouped as the lesson groups them. */
export function hafalItems(lesson: Lesson, cara?: Exclude<Cara, 'pola'>): ResolvedItem[] {
	return lesson.hafal.filter((b) => !cara || b.cara === cara).flatMap((b) => resolveRefs(b.items));
}

/** Number of new items to memorise (`hafal` only; `kenal` and supplements do not count). */
export function countHafal(lesson: Lesson): number {
	return lesson.hafal.filter((b) => b.cara === 'hafal').reduce((n, b) => n + refCount(b.items), 0);
}

export function refCount(refs: readonly ItemRef[]): number {
	return refs.reduce((n, r) => n + (r.type === 'vocab' ? r.words.length : 1), 0);
}

/** Where a rule id is explained in full: `/undak-usuk/#id` for speech-level rules, else `/tata-basa/#id`. */
export function grammarHref(id: string): 'undak-usuk/' | 'tata-basa/' {
	return uuRules.some((r) => r.id === id) ? 'undak-usuk/' : 'tata-basa/';
}

export type ResolvedPola = {
	block: PolaBlock;
	points: { id: string; title: string; href: 'undak-usuk/' | 'tata-basa/'; examples: Example[] }[];
	particles: Particle[];
	examples: ResolvedItem[];
};

export function resolvePola(block: PolaBlock): ResolvedPola {
	const points = block.grammarIds.flatMap((id) => {
		const g = grammarById.get(id);
		return g ? [{ id, title: g.title, href: grammarHref(id), examples: g.examples }] : [];
	});
	return {
		block,
		points,
		particles: (block.particleIds ?? []).flatMap((id) => {
			const p = particleById.get(id);
			return p ? [p] : [];
		}),
		examples: resolveRefs(block.exampleRefs)
	};
}

export function dialoguesOf(lesson: Lesson): Dialogue[] {
	return lesson.dialogueIds.flatMap((id) => {
		const d = dialogueById.get(id);
		return d ? [d] : [];
	});
}

export function exercisesOf(lesson: Lesson): ReplyExercise[] {
	return lesson.exerciseIds.flatMap((id) => {
		const e = exerciseById.get(id);
		return e ? [e] : [];
	});
}

/**
 * Items for the review cards at the top of a lesson: up to `perLesson` memorised items from each
 * lesson in `review.from`. A combined review (`mixed`) takes them round-robin so every lesson is
 * represented, up to `mixedMax` cards. Deterministic, so the prerendered HTML never changes.
 */
export function reviewItems(lesson: Lesson, perLesson = 5, mixedMax = 20): ResolvedItem[] {
	const lists = lesson.review.from.map((id) => {
		const l = byId.get(id);
		return l ? hafalItems(l, 'hafal').slice(0, perLesson) : [];
	});
	if (!lesson.review.mixed) return lists.flat();
	const out: ResolvedItem[] = [];
	for (let i = 0; i < perLesson && out.length < mixedMax; i++)
		for (const list of lists) {
			const r = list[i];
			if (r && out.length < mixedMax) out.push(r);
		}
	return out;
}

/** Sources used by a lesson: its own claims plus the claims in its pattern blocks. */
export function lessonSources(lesson: Lesson): string[] {
	return uniq([...lesson.sources, ...lesson.pola.flatMap((p) => p.sources)]);
}

export {
	PLANNED_LESSONS,
	drillById,
	drillKey,
	drillsForLesson,
	isCorrect,
	normaliseAnswer,
	patternDrills
} from './latihan-pola.js';

/**
 * Resolve a progress key back to an item: `v:theme/su`, `l:id`, `p:id` or `b:id`. Keys of items
 * that no longer exist resolve to nothing, so the review skips them instead of failing.
 */
export function resolveKey(key: string): ResolvedItem | undefined {
	const colon = key.indexOf(':');
	if (colon < 0) return undefined;
	const type = key.slice(0, colon);
	const rest = key.slice(colon + 1);
	if (type === 'l') return resolveRef({ type: 'level', id: rest })[0];
	if (type === 'p') return resolveRef({ type: 'particle', id: rest })[0];
	if (type === 'b') return resolveRef({ type: 'idiom', id: rest })[0];
	if (type === 'v') {
		const slash = rest.indexOf('/');
		if (slash < 0) return undefined;
		return resolveRef({
			type: 'vocab',
			theme: rest.slice(0, slash),
			words: [rest.slice(slash + 1)]
		})[0];
	}
	return undefined;
}

/** A whole vocabulary theme shown in a school lesson. */
export type ResolvedTheme = {
	id: string;
	title: string;
	description?: string;
	cara: 'hafal' | 'kenal';
	rows: ResolvedItem[];
};

/** The themes of a school lesson, memorise themes first, then recognise-only themes. */
export function themesOf(lesson: Lesson): ResolvedTheme[] {
	const make = (id: string, cara: 'hafal' | 'kenal'): ResolvedTheme[] => {
		const t = themeById.get(id);
		return t
			? [
					{
						id,
						title: t.title,
						description: t.description,
						cara,
						rows: t.items.map((item) => ({ key: `v:${id}/${item.su}`, item }))
					}
				]
			: [];
	};
	return [
		...(lesson.themeIds ?? []).flatMap((id) => make(id, 'hafal')),
		...(lesson.kenalThemeIds ?? []).flatMap((id) => make(id, 'kenal'))
	];
}

/** Curriculum units a lesson covers, in the order the lesson lists them. */
export function unitsOf(lesson: Lesson): CurriculumUnit[] {
	return (lesson.unitIds ?? []).flatMap((id) => {
		const u = unitById.get(id);
		return u ? [u] : [];
	});
}

/** True for the stages that follow the school curriculum and are offered as enrichment. */
export const isEnrichment = (lesson: Pick<Lesson, 'stage'>) => lesson.stage !== 'dasar';
