import { sources } from './sources.js';
import type { Register, Source } from './types.js';

export { sources } from './sources.js';
export { particles } from './particles.js';
export { levels } from './levels.js';
export { grammar } from './grammar.js';
export { vocab } from './vocab.js';
export { dialogues } from './dialogues.js';
export { replyExercises } from './exercises.js';
export type * from './types.js';

const byId = new Map(sources.map((s) => [s.id, s]));

/** Resolve source ids to source records; unknown ids are dropped (a unit test forbids them). */
export function sourcesFor(ids: readonly string[]): Source[] {
	return ids.flatMap((id) => {
		const s = byId.get(id);
		return s ? [s] : [];
	});
}

export const REGISTER_LABELS: Record<Register, string> = {
	loma: 'Loma (akrab)',
	lemes: 'Lemes (halus)',
	kasar: 'Kasar',
	netral: 'Umum'
};
