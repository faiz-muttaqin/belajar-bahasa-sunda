import { describe, expect, it } from 'vitest';
import {
	allDialogues,
	allExercises,
	allGrammar,
	allLevels,
	allSources,
	allVocab,
	curriculum,
	EXPECTED_EXPORTS,
	idioms,
	loadedModules,
	particles,
	sourcesFor,
	uniqueSources,
	uuRules
} from './index.js';

const sourceIds = new Set(allSources.map((s) => s.id));
const groups: [string, { id: string; sources: string[] }[]][] = [
	['particles', particles],
	['levels', allLevels],
	['grammar', allGrammar],
	['uuRules', uuRules],
	['vocab', allVocab],
	['dialogues', allDialogues],
	['exercises', allExercises],
	['idioms', idioms],
	['curriculum', curriculum]
];

describe('content', () => {
	it('every level file is expected and exports what index.ts picks up', async () => {
		const modules = import.meta.glob<Record<string, unknown>>(
			['./jenjang/*.ts', './undak-usuk/*.ts'],
			{ eager: true }
		);
		for (const [path, mod] of Object.entries(modules)) {
			const expected = EXPECTED_EXPORTS[path];
			expect(expected, `${path} is not listed in EXPECTED_EXPORTS`).toBeDefined();
			for (const name of expected ?? [])
				expect(Array.isArray(mod[name]), `${path} exports ${name}`).toBe(true);
		}
		expect(loadedModules.length).toBeGreaterThan(0);
	});

	it('has unique source ids with http(s) URLs', () => {
		const dupes = allSources.map((s) => s.id).filter((id, i, all) => all.indexOf(id) !== i);
		expect(dupes).toEqual([]);
		for (const s of allSources) expect(s.url, s.id).toMatch(/^https?:\/\//);
	});

	for (const [name, items] of groups) {
		it(`${name}: unique ids, every item cites a known source`, () => {
			expect(items.length).toBeGreaterThan(0);
			const ids = items.map((i) => i.id);
			expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
			for (const item of items) {
				expect(item.sources.length, `${name}/${item.id}`).toBeGreaterThan(0);
				for (const id of item.sources)
					expect(sourceIds.has(id), `${name}/${item.id}: ${id}`).toBe(true);
			}
		});
	}

	it('lists a work once even when several files cite it', () => {
		const urls = sourcesFor(allSources.map((s) => s.id)).map((s) => s.url);
		expect(urls.length).toBe(new Set(urls).size);
		expect(uniqueSources.length).toBe(urls.length);
	});

	it('grammar and speech-level rule ids do not collide (both are page anchors)', () => {
		const ids = [...allGrammar, ...uuRules].map((g) => g.id);
		expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
	});

	it('curriculum links point at existing themes, grammar points and idioms', () => {
		const themes = new Set(allVocab.map((t) => t.id));
		const grammarIds = new Set(allGrammar.map((g) => g.id));
		const idiomIds = new Set(idioms.map((i) => i.id));
		for (const u of curriculum) {
			for (const id of u.vocabThemeIds ?? []) expect(themes.has(id), `${u.id} -> ${id}`).toBe(true);
			for (const id of u.grammarIds ?? [])
				expect(grammarIds.has(id), `${u.id} -> ${id}`).toBe(true);
			for (const id of u.idiomIds ?? []) expect(idiomIds.has(id), `${u.id} -> ${id}`).toBe(true);
		}
	});

	it('vocabulary themes are not empty and have no repeated word inside a theme', () => {
		for (const t of allVocab) {
			expect(t.items.length, t.id).toBeGreaterThan(0);
			const words = t.items.map((i) => `${i.su}|${i.id}`.toLowerCase());
			expect(
				words.filter((w, i) => words.indexOf(w) !== i),
				t.id
			).toEqual([]);
		}
	});

	it('every exercise has at least one correct choice', () => {
		for (const ex of allExercises)
			expect(
				ex.choices.some((c) => c.correct),
				ex.id
			).toBe(true);
	});

	it('uses no em dashes in learner text', () => {
		const text = JSON.stringify([groups.map(([, items]) => items), allSources]);
		expect(text.includes('—')).toBe(false);
	});
});
