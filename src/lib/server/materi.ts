import { allSources, type Source } from '#lib/content/index.js';
import type { PetaSumber } from '#lib/content/sumber.js';

/**
 * Server-only helpers for page `load` functions (prerendered at build time). Nothing in
 * `$lib/server` can be imported by browser code, so the material that `#lib/content/index.js`
 * pulls in stays out of the JavaScript sent to the browser.
 */

let sumberById: Map<string, Source> | undefined;

/**
 * Every source cited anywhere in `data` (a `sources: string[]` field at any depth), resolved to its
 * record. Ids of sources a page cites by other means go in `tambahan`.
 */
export function sumberDari(data: unknown, tambahan: readonly string[] = []): PetaSumber {
	sumberById ??= new Map(allSources.map((s) => [s.id, s]));
	const ids = new Set<string>(tambahan);
	const kunjungi = (x: unknown): void => {
		if (Array.isArray(x)) {
			for (const y of x) kunjungi(y);
		} else if (x && typeof x === 'object') {
			for (const [k, v] of Object.entries(x)) {
				if (k === 'sources' && Array.isArray(v)) {
					for (const id of v) if (typeof id === 'string') ids.add(id);
				} else kunjungi(v);
			}
		}
	};
	kunjungi(data);
	const peta: PetaSumber = {};
	for (const id of ids) {
		const s = sumberById.get(id);
		if (s) peta[id] = s;
	}
	return peta;
}
