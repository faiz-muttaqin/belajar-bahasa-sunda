import { describe, expect, it } from 'vitest';
import { uraiPenanda } from './penanda-sunda.js';

describe('uraiPenanda', () => {
	it('returns plain text as one non-Sundanese piece', () => {
		expect(uraiPenanda('Kalimat biasa.')).toEqual([{ teks: 'Kalimat biasa.', sunda: false }]);
	});

	it('marks spans between asterisks as Sundanese', () => {
		expect(uraiPenanda('Kata *téh* menandai topik, bukan *teh*.')).toEqual([
			{ teks: 'Kata ', sunda: false },
			{ teks: 'téh', sunda: true },
			{ teks: ' menandai topik, bukan ', sunda: false },
			{ teks: 'teh', sunda: true },
			{ teks: '.', sunda: false }
		]);
	});

	it('keeps a lone asterisk as text', () => {
		expect(uraiPenanda('a * b')).toEqual([{ teks: 'a * b', sunda: false }]);
	});

	it('returns nothing for an empty string', () => {
		expect(uraiPenanda('')).toEqual([]);
	});
});
