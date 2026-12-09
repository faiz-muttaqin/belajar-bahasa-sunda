import { curriculum } from '#lib/content/index.js';
import type { PageServerLoad } from './$types';

/** Only the counts the page shows, not the whole curriculum. */
export const load: PageServerLoad = () => ({
	levels: (['sd', 'smp', 'sma', 'kuliah'] as const).map((level) => {
		const units = curriculum.filter((u) => u.level === level);
		return { level, units: units.length, grades: [...new Set(units.map((u) => u.grade))].length };
	})
});
