import { lessonById } from '#lib/content/pelajaran/index.js';
import { PETA_PELAJARAN } from '#lib/content/video.js';
import type { PageServerLoad } from './$types';

/** Titles of the built Dasar lessons that have videos, by lesson id, for the filter labels. */
export const load: PageServerLoad = () => ({
	judul: Object.fromEntries(
		Object.keys(PETA_PELAJARAN).flatMap((kode) => {
			const lesson = kode.startsWith('D') ? lessonById(kode.toLowerCase()) : undefined;
			return lesson ? [[lesson.id, lesson.title]] : [];
		})
	) as Record<string, string>
});
