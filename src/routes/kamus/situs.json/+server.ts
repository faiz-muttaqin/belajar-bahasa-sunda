import { json } from '@sveltejs/kit';
import { bangunTabelSitus } from '#lib/server/kamus-situs.js';
import { tanpaPenandaDalam } from '#lib/components/learning/penanda-sunda.js';
import type { RequestHandler } from './$types';

// A plain file at /kamus/situs.json, written at build time from the Undak-usuk tables. The
// dictionary page fetches it next to kamus.json, so the tables never reach the browser as code.
export const prerender = true;
export const trailingSlash = 'never';

export const GET: RequestHandler = () => json(tanpaPenandaDalam(bangunTabelSitus()));
