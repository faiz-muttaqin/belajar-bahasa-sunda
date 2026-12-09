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

// /kamus/situs.json is matched and shown as plain text, so it must be free of markers. The other
// two files carry markers on purpose: their notes are rendered through Catatan (see below).
test('/kamus/situs.json has no asterisk', async ({ request }) => {
	const response = await request.get('/kamus/situs.json');
	expect(response.ok()).toBe(true);
	expect(await response.text()).not.toContain('*');
});

test('vocabulary search results show notes with Sundanese words marked and no asterisk', async ({
	page,
	request
}) => {
	const items = (await (await request.get('/kosakata/semua.json')).json()) as {
		su: string;
		note?: string;
	}[];
	const item = items.find((i) => i.note?.includes('*') && i.su.length > 2);
	expect(item, 'a vocabulary note with a marker').toBeTruthy();
	await page.goto('/kosakata/');
	await page.getByLabel('Cari di semua tema').fill(item?.su ?? '');
	const baris = page.locator('table tbody tr').filter({ hasText: item?.su });
	await expect(baris.first()).toBeVisible();
	const catatan = baris.locator('p', { hasText: 'Catatan:' }).first();
	await expect(catatan).toBeVisible();
	expect(await catatan.textContent()).not.toContain('*');
	await expect(catatan.locator('[lang="su"]').first()).toBeVisible();
});

test('review cards show notes with Sundanese words marked and no asterisk', async ({
	page,
	request
}) => {
	const butir = (await (await request.get('/pelajaran/ulasan/butir.json')).json()) as Record<
		string,
		{ item: { note?: string } }
	>;
	const kunci = Object.keys(butir).find((k) => butir[k]?.item.note?.includes('*'));
	expect(kunci, 'a review item with a marked note').toBeTruthy();
	await page.addInitScript(
		([k, key]) =>
			localStorage.setItem(
				k as string,
				JSON.stringify({
					v: 1,
					selesai: {},
					butir: { [key as string]: { kotak: 1, jatuhTempo: '2020-01-01', dilihat: 0 } },
					latihan: {}
				})
			),
		['sunda:progres:v1', kunci]
	);
	await page.goto('/pelajaran/ulasan/');
	await page.getByRole('button', { name: 'Tampilkan arti' }).click();
	const catatan = page.locator('p', { hasText: 'Catatan:' }).first();
	await expect(catatan).toBeVisible();
	expect(await catatan.textContent()).not.toContain('*');
	await expect(catatan.locator('[lang="su"]').first()).toBeVisible();
});

test('particle search matches text without the markers', async ({ page }) => {
	await page.goto('/partikel/');
	// "Bentuk lemesnya *panginten*." is marked in the data; searching a word next to the marker.
	await page.getByLabel('Saring partikel').fill('bentuk lemesnya panginten');
	await expect(page.locator('article')).toHaveCount(1);
});

test('Sundanese words inside explanations are marked up with lang="su"', async ({ page }) => {
	await page.goto('/tata-basa/');
	// "téh" inside the explanation of the topic-comment rule, not only in the example sentences.
	await expect(page.locator('article p span[lang="su"]').first()).toBeVisible();
	const inline = await page.locator('article > p span[lang="su"]').count();
	expect(inline).toBeGreaterThan(20);
});
