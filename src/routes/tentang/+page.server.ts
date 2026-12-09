import { uniqueSources } from '#lib/content/index.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({ sumber: uniqueSources });
