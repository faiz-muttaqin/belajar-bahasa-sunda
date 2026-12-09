import { describe, expect, it } from 'vitest';
import { tanpaPenanda, tanpaPenandaDalam, uraiPenanda } from './penanda-sunda.js';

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

describe('tanpaPenanda', () => {
	it('removes the markers and keeps the words', () => {
		expect(tanpaPenanda('Kata *téh* menandai topik, bukan *teh*.')).toBe(
			'Kata téh menandai topik, bukan teh.'
		);
	});

	it('leaves text without markers and lone asterisks alone', () => {
		expect(tanpaPenanda('tidak ada penanda')).toBe('tidak ada penanda');
		expect(tanpaPenanda('citakan tatakrama_*.')).toBe('citakan tatakrama_*.');
	});

	it('strips every string inside nested data', () => {
		expect(
			tanpaPenandaDalam([{ su: 'téh', note: 'pakai *téh* di sini', n: 3, x: ['*a* dan *b*'] }])
		).toEqual([{ su: 'téh', note: 'pakai téh di sini', n: 3, x: ['a dan b'] }]);
	});
});
