/**
 * Audit politeness direction in every Sundanese sentence: a clause about oneself
 * (abdi, sim kuring) must not use a word the level table reserves for others, and a
 * clause about a respected person must not use a self-only word.
 * Prints candidates for a human to judge; some are correct (e.g. someone else's house
 * mentioned in a sentence about oneself). Run: bun run audit:undak-usuk
 */
import { dialogues } from '../src/lib/content/dialogues';
import { replyExercises } from '../src/lib/content/exercises';
import { levels } from '../src/lib/content/levels';
import { familyTerms, uuRules } from '../src/lib/content/undak-usuk/aturan';
import { uuOtherLevels } from '../src/lib/content/undak-usuk/kamus-lain';
import { uuVerbLevels } from '../src/lib/content/undak-usuk/kamus-pagawean';
import { uuDialogues, uuExercises } from '../src/lib/content/undak-usuk/latihan';

const tokens = (value?: string) =>
	(value ?? '')
		.toLowerCase()
		.split(/[,/;]/)
		.map((t) => t.trim())
		.filter((t) => t && !t.includes('('));

const self = new Set<string>();
const other = new Set<string>();
const casual = new Set<string>();
for (const e of [...levels, ...uuVerbLevels, ...uuOtherLevels]) {
	tokens(e.lemesSorangan).forEach((t) => self.add(t));
	tokens(e.lemesBatur).forEach((t) => other.add(t));
	tokens(e.loma).forEach((t) => casual.add(t));
}
const otherOnly = [...other].filter((t) => !self.has(t) && !casual.has(t) && t.length > 2);
const selfOnly = [...self].filter((t) => !other.has(t) && !casual.has(t) && t.length > 2);
const has = (text: string, word: string) => new RegExp(`(^|[^a-zé])${word}($|[^a-zé])`).test(text);

const lines: [string, string][] = [];
for (const d of [...dialogues, ...uuDialogues])
	d.lines.forEach((l, i) => lines.push([`${d.id}#${i + 1} (${l.speaker})`, l.su]));
for (const x of [...replyExercises, ...uuExercises]) {
	lines.push([`${x.id} prompt`, x.prompt.su]);
	// Wrong choices contain deliberate mistakes, so only correct ones are checked.
	x.choices.forEach((c, i) => c.correct && lines.push([`${x.id} correct#${i + 1}`, c.su]));
}
for (const r of uuRules) r.examples.forEach((e, i) => lines.push([`${r.id}#${i + 1}`, e.su]));
for (const t of familyTerms)
	for (const item of t.items)
		if (item.example) lines.push([`${t.id}: ${item.su}`, item.example.su]);

let flags = 0;
for (const [where, sentence] of lines) {
	for (const clause of sentence.toLowerCase().split(/[.!?;,/]|\b(?:tapi|sareng|jeung|margi)\b/)) {
		const aboutSelf = /(^|[^a-zé])(abdi|sim kuring|simkuring)($|[^a-zé])/.test(clause);
		const aboutOther =
			!aboutSelf &&
			(/(^|[^a-zé])(anjeunna|salira)($|[^a-zé])/.test(clause) ||
				/^\s*(bapa|ibu|ema|mamah|apa)\s+(badé|nuju|parantos|tos|teu|nembé|kersa)/.test(clause));
		const wrong = aboutSelf
			? otherOnly.filter((w) => has(clause, w))
			: aboutOther
				? selfOnly.filter((w) => has(clause, w))
				: [];
		if (wrong.length) {
			flags++;
			console.log(`${aboutSelf ? 'diri sendiri' : 'orang lain'} [${wrong}] ${where}: ${sentence}`);
		}
	}
}
console.log(`\n${lines.length} kalimat diperiksa, ${flags} perlu dilihat.`);
