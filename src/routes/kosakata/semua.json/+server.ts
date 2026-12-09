import { json } from '@sveltejs/kit';
import { allVocab } from '#lib/content/index.js';
import { tanpaPenandaDalam } from '#lib/components/learning/penanda-sunda.js';
import type { RequestHandler } from './$types';

// A plain file at /kosakata/semua.json, written at build time. The vocabulary search on /kosakata/
// fetches it when the page opens, so the page itself ships only the theme list.
export const prerender = true;
export const trailingSlash = 'never';

export const GET: RequestHandler = () => json(tanpaPenandaDalam(allVocab.flatMap((t) => t.items)));
