import type { PatternDrill } from './types.js';

/**
 * Checking a pattern-drill answer and naming its progress key. Split from `latihan-pola.ts` (the
 * drills themselves) so the drill card in the browser does not carry every drill and idiom.
 */

/** Progress key of a drill (kept apart from reply exercises, which use their own ids). */
export const drillKey = (id: string) => `pola:${id}`;

/** Compare a typed answer: accents, capitals and extra spaces are ignored. */
export function normaliseAnswer(text: string): string {
	return text
		.normalize('NFD')
		.replace(/\p{Diacritic}/gu, '')
		.toLowerCase()
		.trim()
		.replace(/[.!?]+$/u, '')
		.replace(/\s+/gu, ' ');
}

export function isCorrect(drill: Pick<PatternDrill, 'answers'>, given: string): boolean {
	const g = normaliseAnswer(given);
	return g !== '' && drill.answers.some((a) => normaliseAnswer(a) === g);
}
