import { allLevels, familyTerms, uuRules } from '#lib/content/index.js';
import type { PageServerLoad } from './$types';
import { sumberDari } from '#lib/server/materi.js';

export const load: PageServerLoad = () => ({
	allLevels,
	familyTerms,
	uuRules,
	sumber: sumberDari([allLevels, familyTerms, uuRules])
});
