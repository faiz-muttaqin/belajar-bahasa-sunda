import { describe, expect, it } from 'vitest';
import { uraiPenanda } from '../components/learning/penanda-sunda.js';

/** Content fields that may carry `*kata*` markers (see `penanda-sunda.ts`). */
const FIELDS = new Set(['explanation', 'note', 'pitfalls', 'why', 'function']);

const modules = import.meta.glob(
	[
		'./*.ts',
		'./jenjang/*.ts',
		'./undak-usuk/*.ts',
		'./pelajaran/*.ts',
		'!./**/*.spec.ts',
		'!./**/types.ts'
	],
	{ eager: true }
) as Record<string, Record<string, unknown>>;

type Item = { text: string; where: string };

function collect(): Item[] {
	const out: Item[] = [];
	const seen = new Set<object>();
	const walk = (value: unknown, where: string) => {
		if (!value || typeof value !== 'object' || seen.has(value)) return;
		seen.add(value);
		if (Array.isArray(value)) {
			value.forEach((x, i) => walk(x, `${where}[${i}]`));
			return;
		}
		const obj = value as Record<string, unknown>;
		// A source record (it has a url) describes a publication: its note is not lesson material.
		const isSource = typeof obj.url === 'string' && typeof obj.title === 'string';
		for (const [key, v] of Object.entries(obj)) {
			if (FIELDS.has(key)) {
				if (isSource) continue;
				for (const t of Array.isArray(v) ? v : [v]) {
					if (typeof t === 'string') out.push({ text: t, where: `${where}.${key}` });
				}
			} else walk(v, `${where}.${key}`);
		}
	};
	for (const [file, mod] of Object.entries(modules)) {
		for (const [name, value] of Object.entries(mod)) walk(value, `${file}:${name}`);
	}
	return out;
}

describe('Sundanese markers in content', () => {
	const items = collect();

	it('finds the content fields', () => {
		expect(items.length).toBeGreaterThan(2000);
		expect(items.filter((i) => i.text.includes('*')).length).toBeGreaterThan(1000);
	});

	it('has no unpaired, empty or nested asterisk', () => {
		const bad = items.filter(({ text }) => {
			if (!text.includes('*')) return false;
			if ((text.match(/\*/g) ?? []).length % 2 !== 0) return true;
			// every asterisk must be a boundary of a span that uraiPenanda recognises
			const spans = uraiPenanda(text).filter((p) => p.sunda);
			if (spans.some((p) => p.teks.trim() !== p.teks || p.teks === '')) return true;
			return spans.length * 2 !== (text.match(/\*/g) ?? []).length;
		});
		expect(bad.slice(0, 5).map((b) => `${b.where}: ${b.text.slice(0, 80)}`)).toEqual([]);
	});
});
