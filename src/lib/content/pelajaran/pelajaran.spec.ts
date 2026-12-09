import { describe, expect, it } from 'vitest';
import {
	allDialogues,
	allExercises,
	allGrammar,
	allLevels,
	allSources,
	allVocab,
	curriculum,
	idioms,
	levels,
	particles,
	uuRules
} from '../index.js';
import {
	MAX_HAFAL_PER_LESSON,
	countHafal,
	drillsForLesson,
	hafalItems,
	lessons,
	resolveKey,
	resolveRef,
	reviewItems,
	type ItemRef,
	type Lesson
} from './index.js';

const sourceIds = new Set(allSources.map((s) => s.id));
const themeById = new Map(allVocab.map((t) => [t.id, t]));
const lessonIds = new Set(lessons.map((l) => l.id));
const seqOf = new Map(lessons.map((l) => [l.id, l.seq]));
const grammarIds = new Set([...allGrammar, ...uuRules].map((g) => g.id));

function refsOf(lesson: Lesson): ItemRef[] {
	return [
		...lesson.hafal.flatMap((b) => [...b.items, ...(b.supplements ?? [])]),
		...lesson.pola.flatMap((p) => p.exampleRefs ?? [])
	];
}

describe('lessons', () => {
	it('have unique ids and a continuous order starting at 1', () => {
		expect(lessons.length).toBeGreaterThan(0);
		const ids = lessons.map((l) => l.id);
		expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
		for (const l of lessons) expect(l.id, l.id).toMatch(/^[dsmak]\d{2}$/);
		expect(lessons.map((l) => l.seq)).toEqual(lessons.map((_, i) => i + 1));
	});

	it('point at items that exist (vocabulary, pairs, particles, idioms)', () => {
		for (const l of lessons) {
			for (const ref of refsOf(l)) {
				if (ref.type === 'vocab') {
					const theme = themeById.get(ref.theme);
					expect(theme, `${l.id}: theme ${ref.theme}`).toBeDefined();
					for (const su of ref.words) {
						const hits = theme?.items.filter((i) => i.su === su) ?? [];
						expect(hits.length, `${l.id}: v:${ref.theme}/${su} (exactly one)`).toBe(1);
					}
				} else if (ref.type === 'level') {
					expect(
						allLevels.some((e) => e.id === ref.id),
						`${l.id}: l:${ref.id}`
					).toBe(true);
				} else if (ref.type === 'particle') {
					expect(
						particles.some((p) => p.id === ref.id),
						`${l.id}: p:${ref.id}`
					).toBe(true);
				} else if (ref.type === 'idiom') {
					expect(
						idioms.some((i) => i.id === ref.id),
						`${l.id}: b:${ref.id}`
					).toBe(true);
				}
				expect(resolveRef(ref).length, `${l.id}: ${JSON.stringify(ref)}`).toBeGreaterThan(0);
			}
		}
	});

	it('point at grammar points, particles, dialogues, exercises, units and themes that exist', () => {
		const dialogueIds = new Set(allDialogues.map((d) => d.id));
		const exerciseIds = new Set(allExercises.map((e) => e.id));
		const unitIds = new Set(curriculum.map((u) => u.id));
		const particleIds = new Set(particles.map((p) => p.id));
		for (const l of lessons) {
			for (const p of l.pola) {
				for (const id of p.grammarIds) expect(grammarIds.has(id), `${l.id}: g:${id}`).toBe(true);
				for (const id of p.particleIds ?? [])
					expect(particleIds.has(id), `${l.id}: p:${id}`).toBe(true);
			}
			for (const id of l.dialogueIds) expect(dialogueIds.has(id), `${l.id}: d:${id}`).toBe(true);
			for (const id of l.exerciseIds) expect(exerciseIds.has(id), `${l.id}: x:${id}`).toBe(true);
			for (const id of l.unitIds ?? []) expect(unitIds.has(id), `${l.id}: k:${id}`).toBe(true);
			for (const id of l.themeIds ?? []) expect(themeById.has(id), `${l.id}: v:${id}`).toBe(true);
		}
	});

	it('require and review only earlier lessons (so prerequisites cannot loop)', () => {
		for (const l of lessons) {
			for (const id of [...l.requires, ...l.review.from]) {
				expect(lessonIds.has(id), `${l.id} -> ${id}`).toBe(true);
				expect(seqOf.get(id) ?? Infinity, `${l.id} -> ${id} must come earlier`).toBeLessThan(l.seq);
			}
		}
	});

	it('keep new items to memorise within the load limit', () => {
		for (const l of lessons) expect(countHafal(l), l.id).toBeLessThanOrEqual(MAX_HAFAL_PER_LESSON);
	});

	it('D01 to D22 hold the number of items to memorise that the design gives', () => {
		const expected: Record<string, number> = {
			d01: 14,
			d02: 10,
			d03: 15,
			d04: 8,
			d05: 12,
			d06: 16,
			d07: 14,
			d08: 10,
			d09: 15,
			d10: 14,
			d11: 14,
			d12: 13,
			d13: 14,
			d14: 15,
			d15: 15,
			d16: 15,
			d17: 11,
			d18: 13,
			d19: 14,
			d20: 13,
			d21: 16,
			d22: 16
		};
		for (const [id, n] of Object.entries(expected))
			expect(countHafal(lessons.find((l) => l.id === id) as Lesson), id).toBe(n);
	});

	it('place each speech-level pair of the 68 in levels.ts exactly where the design puts it (section 3.6)', () => {
		const expected: Record<string, string[]> = {
			d01: ['sehat', 'silakan', 'maaf', 'ya'],
			d02: ['saya', 'kamu', 'dia', 'mereka'],
			d03: ['nama', 'benar', 'tahu'],
			d05: [
				'tidak',
				'bukan',
				'tidak-mau',
				'ada',
				'tidak-ada',
				'sudah',
				'belum',
				'sedang',
				'akan',
				'ingin',
				'bisa',
				'harus'
			],
			d06: ['mahal', 'murah', 'beli'],
			d07: ['ibu', 'anak', 'istri', 'umur'],
			d08: [
				'makan',
				'minum',
				'tidur',
				'bangun',
				'pergi',
				'datang',
				'pulang',
				'rumah',
				'duduk',
				'masuk'
			],
			d09: ['ikut', 'bawa'],
			d10: ['sebentar', 'tunggu', 'lupa', 'ingat'],
			d11: ['lihat', 'dengar', 'beri', 'baca', 'tulis', 'kerja', 'minta', 'punya'],
			d12: ['dengan', 'tanya', 'bicara', 'katanya'],
			d13: ['jual', 'banyak', 'kecil', 'besar'],
			d14: ['tangan', 'kepala', 'mandi', 'sakit'],
			d16: ['susah'],
			d20: ['meninggal']
		};
		const base = new Set(levels.map((e) => e.id));
		const seen = new Map<string, string>();
		for (const l of lessons) {
			// Pairs from the speech-level dictionaries (D22 and later) are not part of the 68.
			const ids = refsOf(l).flatMap((r) => (r.type === 'level' && base.has(r.id) ? [r.id] : []));
			expect([...ids].sort(), l.id).toEqual([...(expected[l.id] ?? [])].sort());
			for (const id of ids) {
				expect(seen.get(id), `l:${id} is used by ${seen.get(id)} and ${l.id}`).toBeUndefined();
				seen.set(id, l.id);
			}
		}
	});

	it('reference every one of the 68 pairs in levels.ts (design 5.4 rule 3, stage Dasar)', () => {
		const used = new Set(
			lessons.flatMap((l) => refsOf(l)).flatMap((r) => (r.type === 'level' ? [r.id] : []))
		);
		expect(levels.length).toBe(68);
		for (const e of levels) expect(used.has(e.id), e.id).toBe(true);
	});

	it('cite known sources for every pattern, exception and lesson', () => {
		for (const l of lessons) {
			expect(l.sources.length, l.id).toBeGreaterThan(0);
			for (const id of l.sources) expect(sourceIds.has(id), `${l.id}: ${id}`).toBe(true);
			for (const p of l.pola) {
				expect(p.sources.length, `${l.id}/${p.title}`).toBeGreaterThan(0);
				for (const id of p.sources)
					expect(sourceIds.has(id), `${l.id}/${p.title}: ${id}`).toBe(true);
			}
		}
	});

	it('every Dasar lesson has a hafal block, a dialogue, and an exercise or a pattern drill', () => {
		// D21 (idioms) has no dialogue or reply exercise; its drills are textbook-style meaning drills.
		const withoutDialogue = ['d21'];
		for (const l of lessons.filter((x) => x.stage === 'dasar')) {
			expect(l.hafal.length, l.id).toBeGreaterThan(0);
			expect(l.canDo.length, l.id).toBeGreaterThan(0);
			if (!withoutDialogue.includes(l.id)) expect(l.dialogueIds.length, l.id).toBeGreaterThan(0);
			expect(l.exerciseIds.length + drillsForLesson(l.id).length, l.id).toBeGreaterThan(0);
		}
	});

	it('every school lesson has goals, units, and something to study (themes, patterns or items)', () => {
		const school = lessons.filter((x) => x.stage !== 'dasar');
		expect(school.length).toBe(24);
		for (const l of school) {
			expect(l.canDo.length, l.id).toBeGreaterThan(0);
			expect((l.unitIds ?? []).length, l.id).toBeGreaterThan(0);
			const study =
				l.hafal.length + l.pola.length + (l.themeIds ?? []).length + (l.kenalThemeIds ?? []).length;
			expect(study, `${l.id}: nothing to study`).toBeGreaterThan(0);
		}
	});

	it('cover every SD, SMP and SMA curriculum unit exactly once, in a lesson of the same stage', () => {
		const owner = new Map<string, string>();
		for (const l of lessons)
			for (const id of l.unitIds ?? []) {
				expect(owner.get(id), `${id} is in ${owner.get(id)} and ${l.id}`).toBeUndefined();
				owner.set(id, l.id);
				expect(curriculum.find((u) => u.id === id)?.level, `${l.id}: ${id}`).toBe(l.stage);
			}
		for (const u of curriculum.filter((x) => x.level !== 'kuliah'))
			expect(owner.has(u.id), `${u.id} is not covered`).toBe(true);
		expect(owner.size).toBe(45 + 21 + 22);
	});

	it('use themes that exist and show each theme only once per lesson', () => {
		for (const l of lessons) {
			const all = [...(l.themeIds ?? []), ...(l.kenalThemeIds ?? [])];
			expect(new Set(all).size, l.id).toBe(all.length);
			for (const id of all) expect(themeById.has(id), `${l.id}: v:${id}`).toBe(true);
		}
	});

	it('give a review set that is never empty after the first lesson, and at most 20 cards when mixed', () => {
		for (const l of lessons) {
			const n = reviewItems(l).length;
			if (l.review.from.length > 0) expect(n, l.id).toBeGreaterThan(0);
			if (l.review.mixed) expect(n, l.id).toBeLessThanOrEqual(20);
			if (l.stage === 'dasar') expect(hafalItems(l).length, l.id).toBeGreaterThan(0);
		}
	});

	it('resolve every progress key of a memorised item back to the same item', () => {
		for (const l of lessons)
			for (const r of hafalItems(l)) {
				expect(resolveKey(r.key)?.item.su, `${l.id}: ${r.key}`).toBe(r.item.su);
			}
		expect(resolveKey('l:tidak-ada-id')).toBeUndefined();
		expect(resolveKey('x:abc')).toBeUndefined();
		expect(resolveKey('v:sapaan')).toBeUndefined();
	});

	it('uses no em dashes', () => {
		expect(JSON.stringify(lessons).includes('—')).toBe(false);
	});
});
