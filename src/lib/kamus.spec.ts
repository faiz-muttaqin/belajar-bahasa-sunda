import { describe, expect, it } from 'vitest';
import { KAMUS_AKTIF, kamusHref } from './kamus.js';

describe('kamusHref', () => {
	it('is off until the dictionary page exists', () => {
		expect(KAMUS_AKTIF).toBe(false);
	});

	it('encodes the query and links a phrase by its first word', () => {
		expect(kamusHref('  téh ')).toBe('/kamus/?q=t%C3%A9h');
		expect(kamusHref('Hatur nuhun')).toBe('/kamus/?q=Hatur');
	});
});
