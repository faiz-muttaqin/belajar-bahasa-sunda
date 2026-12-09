import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

/** Pages and data files are prerendered into build/; no `*` marker may leak into them. */
const BUILD = join(import.meta.dirname, '..', '..', 'build');

const walk = (dir: string): string[] =>
	readdirSync(dir).flatMap((name) => {
		const p = join(dir, name);
		return statSync(p).isDirectory() ? walk(p) : [p];
	});

// The one literal asterisk in the material: a wildcard in a source description (/tentang/).
const TOLERATED = 'tatakrama_*';

// Scripts and styles may contain asterisks, and so do Tailwind class names such as [class*='size-'].
const withoutCode = (html: string) =>
	html
		.replace(/<script[\s\S]*?<\/script>/g, '')
		.replace(/<style[\s\S]*?<\/style>/g, '')
		.replace(/\sclass="[^"]*"/g, '');

test('no asterisk marker reaches the visible HTML of any page', () => {
	const pages = walk(BUILD).filter((f) => f.endsWith('index.html'));
	expect(pages.length).toBeGreaterThan(50);
	const leaks: string[] = [];
	for (const file of pages) {
		const html = withoutCode(readFileSync(file, 'utf8')).replaceAll(TOLERATED, '');
		if (html.includes('*')) {
			const i = html.indexOf('*');
			leaks.push(`${file.replace(BUILD, '')}: ...${html.slice(Math.max(0, i - 40), i + 40)}...`);
		}
	}
	expect(leaks.slice(0, 5)).toEqual([]);
});

for (const path of ['/kosakata/semua.json', '/kamus/situs.json', '/pelajaran/ulasan/butir.json']) {
	test(`${path} has no asterisk`, async ({ request }) => {
		const response = await request.get(path);
		expect(response.ok()).toBe(true);
		expect(await response.text()).not.toContain('*');
	});
}

test('Sundanese words inside explanations are marked up with lang="su"', async ({ page }) => {
	await page.goto('/tata-basa/');
	// "téh" inside the explanation of the topic-comment rule, not only in the example sentences.
	await expect(page.locator('article p span[lang="su"]').first()).toBeVisible();
	const inline = await page.locator('article > p span[lang="su"]').count();
	expect(inline).toBeGreaterThan(20);
});
