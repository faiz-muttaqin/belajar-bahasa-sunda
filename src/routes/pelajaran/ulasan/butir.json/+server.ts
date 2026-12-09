import { json } from '@sveltejs/kit';
import { semuaButir } from '#lib/server/pelajaran.js';
import type { RequestHandler } from './$types';

// A plain file at /pelajaran/ulasan/butir.json, written at build time. The review page fetches it
// to turn saved progress keys back into cards. Notes keep their `*kata*` markers because the cards
// render them through `Catatan`.
export const prerender = true;
export const trailingSlash = 'never';

export const GET: RequestHandler = () => json(semuaButir());
