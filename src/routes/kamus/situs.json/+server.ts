import { json } from '@sveltejs/kit';
import { bangunTabelSitus } from '#lib/server/kamus-situs.js';
import { tanpaPenandaDalam } from '#lib/components/learning/penanda-sunda.js';
import type { RequestHandler } from './$types';

// A plain file at /kamus/situs.json, written at build time from the Undak-usuk tables. The
// dictionary page fetches it next to kamus.json, so the tables never reach the browser as code. Its
// strings are matched and shown as plain text (levels and meanings), so no marker may stay in them.
export const prerender = true;
export const trailingSlash = 'never';

export const GET: RequestHandler = () => json(tanpaPenandaDalam(bangunTabelSitus()));
