import { error } from '@sveltejs/kit';
import { lessonById, lessons } from '#lib/content/pelajaran/index.js';

/** Every lesson is prerendered, so each one is readable as static HTML. */
export function entries() {
	return lessons.map((l) => ({ id: l.id }));
}

export function load({ params }: { params: { id: string } }) {
	const lesson = lessonById(params.id);
	if (!lesson) error(404, 'Pelajaran tidak ditemukan');
	return { id: lesson.id };
}
