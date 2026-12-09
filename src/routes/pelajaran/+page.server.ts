import { ringkasPerTahap } from '#lib/server/pelajaran.js';
import { LEVELS } from '#lib/content/labels.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({
	stages: LEVELS.map((stage) => ({ stage, items: ringkasPerTahap(stage) }))
});
