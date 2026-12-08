import { describe, expect, it } from 'vitest';
import { allGrammar, allSources, uuRules } from '../index.js';
import { lessonById } from './index.js';
import {
	PLANNED_LESSONS,
	drillById,
	drillKey,
	drillsForLesson,
	isCorrect,
	normaliseAnswer,
	patternDrills
} from './latihan-pola.js';

const sourceIds = new Set(allSources.map((s) => s.id));
const grammarIds = new Set([...allGrammar, ...uuRules].map((g) => g.id));

describe('pattern drills', () => {
	it('have unique, URL-safe ids and a progress key apart from reply exercises', () => {
		const ids = patternDrills.map((d) => d.id);
		expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
		for (const id of ids) {
			expect(id, id).toMatch(/^[a-z0-9-]+$/);
			expect(drillKey(id)).toBe(`pola:${id}`);
		}
		expect(drillById(ids[0] as string)).toBeDefined();
	});

	it('practise a grammar point that exists and cite known sources', () => {
		for (const d of patternDrills) {
			expect(grammarIds.has(d.grammarId), `${d.id}: g:${d.grammarId}`).toBe(true);
			expect(d.sources.length, d.id).toBeGreaterThan(0);
			for (const s of d.sources) expect(sourceIds.has(s), `${d.id}: ${s}`).toBe(true);
		}
	});

	it('belong to lessons that exist, or to planned lessons that are not built yet', () => {
		for (const d of patternDrills) {
			expect(d.lessons.length, d.id).toBeGreaterThan(0);
			for (const l of d.lessons)
				expect(lessonById(l) !== undefined || PLANNED_LESSONS.includes(l), `${d.id}: ${l}`).toBe(
					true
				);
		}
	});

	it('have a correct answer among the choices, and a reason', () => {
		for (const d of patternDrills) {
			expect(d.answers.length, d.id).toBeGreaterThan(0);
			expect(d.why.length, d.id).toBeGreaterThan(20);
			expect(d.prompt.length, d.id).toBeGreaterThan(10);
			if (d.choices) {
				expect(d.choices.length, d.id).toBeGreaterThanOrEqual(3);
				expect(new Set(d.choices).size, `${d.id}: repeated choice`).toBe(d.choices.length);
				for (const a of d.answers) expect(d.choices, `${d.id}: ${a}`).toContain(a);
				expect(d.answers.length, `${d.id}: one correct choice`).toBe(1);
			}
		}
	});

	it('give D05, D06, D10, D11 and D12 between 6 and 12 drills each', () => {
		for (const id of ['d05', 'd06', 'd10', 'd11', 'd12']) {
			const n = drillsForLesson(id).length;
			expect(n, id).toBeGreaterThanOrEqual(6);
			expect(n, id).toBeLessThanOrEqual(12);
		}
	});

	it('mix the position of the correct choice', () => {
		const positions = new Set(
			patternDrills.flatMap((d) => (d.choices ? [d.choices.indexOf(d.answers[0] as string)] : []))
		);
		expect(positions.size).toBeGreaterThan(1);
	});

	it('use no em dashes', () => {
		expect(JSON.stringify(patternDrills).includes('—')).toBe(false);
	});
});

describe('checking a typed answer', () => {
	it('ignores accents, capitals, spaces and a final full stop', () => {
		expect(normaliseAnswer('  Tilu   PULUH lima. ')).toBe('tilu puluh lima');
		expect(normaliseAnswer('soré')).toBe('sore');
	});

	it('accepts every listed form and rejects others and empty input', () => {
		const d = patternDrills.find((x) => x.id === 'jam-tulis-lima-sore');
		expect(d).toBeDefined();
		if (!d) return;
		expect(isCorrect(d, 'tabuh lima sonten')).toBe(true);
		expect(isCorrect(d, 'Tabuh lima Soré')).toBe(true);
		expect(isCorrect(d, 'tabuh opat sonten')).toBe(false);
		expect(isCorrect(d, '  ')).toBe(false);
	});
});
