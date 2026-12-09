import { error } from '@sveltejs/kit';
import { allGrammar, allVocab, curriculum, idioms } from '#lib/content/index.js';
import type { CurriculumUnit } from '#lib/content/index.js';
import { sumberDari } from '#lib/server/materi.js';
import type { PageServerLoad, EntryGenerator } from './$types';

const SCHOOL_LEVELS = ['sd', 'smp', 'sma', 'kuliah'] as const;
type SchoolLevel = (typeof SCHOOL_LEVELS)[number];

function isSchoolLevel(value: string): value is SchoolLevel {
	return (SCHOOL_LEVELS as readonly string[]).includes(value);
}

export const entries: EntryGenerator = () => {
	return SCHOOL_LEVELS.map((jenjang) => ({ jenjang }));
};

export const load: PageServerLoad = ({ params }) => {
	const level = params.jenjang;
	if (!isSchoolLevel(level)) error(404, 'Jenjang tidak ditemukan');
	const units = curriculum.filter((u) => u.level === level);
	// Group by grade in the order the units are listed.
	const grades: { grade: string; units: CurriculumUnit[] }[] = [];
	for (const unit of units) {
		const group = grades.find((g) => g.grade === unit.grade);
		if (group) group.units.push(unit);
		else grades.push({ grade: unit.grade, units: [unit] });
	}
	// The page only shows titles for the ids a unit points at, so send those and not the material.
	const vocabIds = new Set(units.flatMap((u) => u.vocabThemeIds ?? []));
	const grammarIds = new Set(units.flatMap((u) => u.grammarIds ?? []));
	const idiomIds = new Set(units.flatMap((u) => u.idiomIds ?? []));
	return {
		level,
		grades,
		themeTitle: Object.fromEntries(
			allVocab.filter((t) => vocabIds.has(t.id)).map((t) => [t.id, t.title])
		),
		grammarTitle: Object.fromEntries(
			allGrammar.filter((g) => grammarIds.has(g.id)).map((g) => [g.id, g.title])
		),
		idiomText: Object.fromEntries(
			idioms.filter((i) => idiomIds.has(i.id)).map((i) => [i.id, i.su])
		),
		sumber: sumberDari(units)
	};
};
