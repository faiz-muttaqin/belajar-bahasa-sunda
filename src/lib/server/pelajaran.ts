import {
	countHafal,
	dialoguesOf,
	drillsForLesson,
	exercisesOf,
	grammarHref,
	isEnrichment,
	lessonById,
	lessonCode,
	lessonSources,
	lessons,
	lessonsByStage,
	nextLesson,
	resolvePola,
	resolveRefs,
	reviewItems,
	themesOf,
	unitsOf,
	type Lesson,
	type ResolvedItem
} from '#lib/content/pelajaran/index.js';
import type { HalamanPelajaran, RingkasPelajaran } from '#lib/content/pelajaran/halaman.js';
import { kodeDariId, videoUntukPelajaran } from '#lib/content/video.js';
import type { Level } from '#lib/content/index.js';

/** Server only: see `$lib/server/materi.ts`. */

export function ringkasPelajaran(lesson: Lesson): RingkasPelajaran {
	return {
		id: lesson.id,
		kode: lessonCode(lesson),
		title: lesson.title,
		stage: lesson.stage,
		seq: lesson.seq,
		canDo: lesson.canDo.slice(0, 3),
		pengayaan: isEnrichment(lesson),
		jumlahHafal: countHafal(lesson),
		jumlahTema: (lesson.themeIds ?? []).length + (lesson.kenalThemeIds ?? []).length,
		jumlahUnit: (lesson.unitIds ?? []).length,
		jumlahPola: lesson.pola.length
	};
}

export const ringkasPerTahap = (stage: Level): RingkasPelajaran[] =>
	lessonsByStage(stage).map(ringkasPelajaran);

export const semuaPelajaran = (): Lesson[] => lessons;

const tautan = (l: Lesson) => ({ id: l.id, kode: lessonCode(l), title: l.title });

/** Everything the lesson page shows for one lesson. */
export function halamanPelajaran(id: string): HalamanPelajaran | undefined {
	const lesson = lessonById(id);
	if (!lesson) return undefined;
	const berikutnya = nextLesson(lesson);
	return {
		id: lesson.id,
		kode: lessonCode(lesson),
		title: lesson.title,
		stage: lesson.stage,
		seq: lesson.seq,
		canDo: lesson.canDo,
		note: lesson.note,
		review: lesson.review,
		pengayaan: isEnrichment(lesson),
		syarat: lesson.requires.flatMap((r) => {
			const x = lessonById(r);
			return x ? [tautan(x)] : [];
		}),
		berikutnya: berikutnya ? tautan(berikutnya) : undefined,
		ulasan: reviewItems(lesson),
		hafal: lesson.hafal
			.filter((b) => b.cara === 'hafal')
			.map((b) => ({
				title: b.title,
				baris: resolveRefs(b.items),
				lengkap: resolveRefs(b.supplements)
			})),
		pola: lesson.pola.map(resolvePola),
		latihPola: drillsForLesson(lesson.id).map((d) => ({ ...d, href: grammarHref(d.grammarId) })),
		units: unitsOf(lesson),
		temas: themesOf(lesson),
		kenal: lesson.hafal
			.filter((b) => b.cara === 'kenal')
			.map((b) => ({ title: b.title, baris: resolveRefs(b.items) })),
		dialog: dialoguesOf(lesson),
		soal: exercisesOf(lesson),
		video: videoUntukPelajaran(kodeDariId(lesson.id)),
		sumberPelajaran: lessonSources(lesson)
	};
}

/**
 * Every item a learner can mark "Sudah hafal", by progress key. The review page (`/pelajaran/ulasan/`)
 * turns the keys it finds in storage back into cards, and it loads this map as a plain file instead
 * of carrying all the material. A unit test checks that each key resolves to the same item through
 * `resolveKey`, so the map can never drift from the lessons.
 */
export function semuaButir(): Record<string, ResolvedItem> {
	const peta: Record<string, ResolvedItem> = {};
	for (const lesson of lessons) {
		const daftar = [
			...lesson.hafal.flatMap((b) => [...resolveRefs(b.items), ...resolveRefs(b.supplements)]),
			...themesOf(lesson).flatMap((t) => t.rows)
		];
		for (const r of daftar) peta[r.key] ??= r;
	}
	return peta;
}
