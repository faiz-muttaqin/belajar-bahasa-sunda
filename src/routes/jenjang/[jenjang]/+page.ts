import { error } from '@sveltejs/kit';
import { curriculum } from '#lib/content/index.js';
import type { CurriculumUnit } from '#lib/content/index.js';

const SCHOOL_LEVELS = ['sd', 'smp', 'sma', 'kuliah'] as const;
type SchoolLevel = (typeof SCHOOL_LEVELS)[number];

function isSchoolLevel(value: string): value is SchoolLevel {
	return (SCHOOL_LEVELS as readonly string[]).includes(value);
}

export function entries() {
	return SCHOOL_LEVELS.map((jenjang) => ({ jenjang }));
}

export function load({ params }: { params: { jenjang: string } }) {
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
	return { level, grades };
}
