import { getContext, setContext } from 'svelte';
import type { Source } from './types.js';

/**
 * Sources a page cites, delivered with the page data instead of being looked up in the browser.
 * The full list of sources sits inside the material files, so resolving ids in the browser would
 * put all of that material into every page. A page's server `load` collects the sources its data
 * cites (`sumberDari` in `$lib/server/materi.ts`) and the page offers them to `SourceLinks`
 * through this context.
 */
export type PetaSumber = Record<string, Source>;

const KUNCI = Symbol('sumber');

/** Call once in a page: `sediakanSumber(() => data.sumber)`. The getter keeps it reactive. */
export function sediakanSumber(ambil: () => PetaSumber): void {
	setContext(KUNCI, ambil);
}

export function ambilSumber(): () => PetaSumber {
	return getContext<(() => PetaSumber) | undefined>(KUNCI) ?? (() => ({}));
}

/** Several files cite the same work under their own id; list each URL once. */
export function uniqueByUrl(list: readonly Source[]): Source[] {
	return [...new Map(list.map((s) => [s.url, s])).values()];
}

/** Resolve ids against a page's sources; unknown ids are dropped, as before. */
export function sumberUntuk(ids: readonly string[], peta: PetaSumber): Source[] {
	return uniqueByUrl(ids.flatMap((id) => (peta[id] ? [peta[id]] : [])));
}
