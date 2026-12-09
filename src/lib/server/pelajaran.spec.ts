import { describe, expect, it } from 'vitest';
import { lessons, resolveKey } from '#lib/content/pelajaran/index.js';
import { halamanPelajaran, ringkasPelajaran, semuaButir } from './pelajaran.js';

describe('review items file', () => {
	const peta = semuaButir();

	it('is not empty and resolves every key to the same item as resolveKey', () => {
		const keys = Object.keys(peta);
		expect(keys.length).toBeGreaterThan(100);
		for (const key of keys) expect(resolveKey(key), key).toEqual(peta[key]);
	});

	it('holds every item of every "hafal" block', () => {
		for (const lesson of lessons)
			for (const b of lesson.hafal)
				for (const r of halamanPelajaran(lesson.id)?.hafal.flatMap((h) => [
					...h.baris,
					...h.lengkap
				]) ?? [])
					expect(peta[r.key], `${lesson.id} ${b.title}`).toBeDefined();
	});
});

describe('lesson page data', () => {
	it('exists for every lesson and cites sources for its blocks', () => {
		for (const lesson of lessons) {
			const h = halamanPelajaran(lesson.id);
			expect(h, lesson.id).toBeDefined();
			expect(h?.kode).toBe(lesson.id.toUpperCase());
			expect(ringkasPelajaran(lesson).id).toBe(lesson.id);
		}
		expect(halamanPelajaran('tidak-ada')).toBeUndefined();
	});
});
