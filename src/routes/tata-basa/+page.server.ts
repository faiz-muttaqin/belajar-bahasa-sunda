import { allGrammar } from '#lib/content/index.js';
import type { PageServerLoad } from './$types';
import { sumberDari } from '#lib/server/materi.js';

export const load: PageServerLoad = () => ({ allGrammar, sumber: sumberDari(allGrammar) });
