import { replyExercises, uuExercises } from '#lib/content/index.js';
import type { PageServerLoad } from './$types';
import { sumberDari } from '#lib/server/materi.js';

export const load: PageServerLoad = () => ({
	replyExercises,
	uuExercises,
	sumber: sumberDari([replyExercises, uuExercises])
});
