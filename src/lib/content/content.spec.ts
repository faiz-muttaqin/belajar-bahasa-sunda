import { describe, expect, it } from 'vitest';
import { dialogues, grammar, levels, particles, replyExercises, sources, vocab } from './index.js';

const sourceIds = new Set(sources.map((s) => s.id));
const groups: [string, { id: string; sources: string[] }[]][] = [
	['particles', particles],
	['levels', levels],
	['grammar', grammar],
	['vocab', vocab],
	['dialogues', dialogues],
	['replyExercises', replyExercises]
];

describe('content', () => {
	it('has unique source ids with http(s) URLs', () => {
		expect(sourceIds.size).toBe(sources.length);
		for (const s of sources) expect(s.url).toMatch(/^https?:\/\//);
	});

	for (const [name, items] of groups) {
		it(`${name}: unique ids, every item cites a known source`, () => {
			expect(items.length).toBeGreaterThan(0);
			expect(new Set(items.map((i) => i.id)).size).toBe(items.length);
			for (const item of items) {
				expect(item.sources.length, `${name}/${item.id}`).toBeGreaterThan(0);
				for (const id of item.sources)
					expect(sourceIds.has(id), `${name}/${item.id}: ${id}`).toBe(true);
			}
		});
	}

	it('every reply exercise has at least one correct choice', () => {
		for (const ex of replyExercises)
			expect(
				ex.choices.some((c) => c.correct),
				ex.id
			).toBe(true);
	});

	it('uses no em dashes in learner text', () => {
		const text = JSON.stringify([particles, levels, grammar, vocab, dialogues, replyExercises]);
		expect(text.includes('—')).toBe(false);
	});
});
