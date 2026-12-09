import { json } from '@sveltejs/kit';
import { allVocab } from '#lib/content/index.js';
import type { RequestHandler } from './$types';

// A plain file at /kosakata/semua.json, written at build time. The vocabulary search on /kosakata/
// fetches it when the page opens, so the page itself ships only the theme list. Notes keep their
// `*kata*` markers because the results render them through `Catatan`; the search matches su, id
// and alt only, which carry no markers (strip with `tanpaPenanda` before matching any note text).
export const prerender = true;
export const trailingSlash = 'never';

export const GET: RequestHandler = () => json(allVocab.flatMap((t) => t.items));
