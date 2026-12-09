import { ringkasPerTahap } from '#lib/server/pelajaran.js';
import type { PageServerLoad } from './$types';

/** The Dasar path: the home page only needs each lesson's id and title. */
export const load: PageServerLoad = () => ({
	dasar: ringkasPerTahap('dasar').map((l) => ({ id: l.id, title: l.title }))
});
