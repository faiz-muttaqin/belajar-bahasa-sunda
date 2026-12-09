import { expect, test } from '@playwright/test';

/**
 * Page data comes from each page's server `load`, written at build time, not from the material
 * files in the browser bundle (docs/plans/tugas/kinerja-muatan.md). These tests check that the
 * pages still get their data, also after client-side navigation, and that the JavaScript stays small.
 */

test.describe('JavaScript per page', () => {
	for (const [path, batas] of [
		['/', 400_000],
		['/pelajaran/', 400_000],
		['/babasan/', 400_000],
		['/kosakata/sapaan/', 400_000],
		['/pelajaran/d01/', 450_000],
		['/kamus/', 450_000]
	] as const) {
		test(`${path} loads under ${batas / 1000} kB of JavaScript`, async ({ page }) => {
			const ukuran: Promise<number>[] = [];
			page.on('response', (r) => {
				const jenis = r.headers()['content-type'] ?? '';
				if (jenis.includes('javascript')) ukuran.push(r.body().then((b) => b.length));
			});
			await page.goto(path, { waitUntil: 'networkidle' });
			const total = (await Promise.all(ukuran)).reduce((n, x) => n + x, 0);
			expect(total).toBeGreaterThan(50_000);
			expect(total).toBeLessThan(batas);
		});
	}
});

test.describe('data after client-side navigation', () => {
	test('babasan keeps its idioms and sources when opened from the menu', async ({ page }) => {
		await page.goto('/');
		await page
			.getByRole('navigation', { name: 'Navigasi utama' })
			.getByRole('link', { name: /Babasan/ })
			.click();
		await expect(page).toHaveURL(/\/babasan\/$/);
		await expect(page.locator('main article, main li').first()).toBeVisible();
		await expect(page.getByText(/^Sumber:/).first()).toBeVisible();
	});

	test('a lesson opened from the list shows its sections and sources', async ({ page }) => {
		await page.goto('/pelajaran/');
		await page.locator('a[href="/pelajaran/d01/"]').first().click();
		await expect(page).toHaveURL(/\/pelajaran\/d01\/$/);
		await expect(page.getByRole('heading', { name: 'Hafalkan' })).toBeVisible();
		await expect(page.getByText(/^Sumber:/).first()).toBeVisible();
		await page.getByRole('link', { name: /Pelajaran berikutnya/ }).click();
		await expect(page).toHaveURL(/\/pelajaran\/d02\/$/);
		await expect(page.getByRole('heading', { name: 'Setelah ini kamu bisa' })).toBeVisible();
	});

	test('jenjang page gets titles for the themes it links to', async ({ page }) => {
		await page.goto('/jenjang/');
		await page.locator('a[href="/jenjang/sd/"]').first().click();
		await expect(page.getByText(/^Kosakata: /).first()).toBeVisible();
	});
});

test.describe('files fetched when needed', () => {
	test('vocabulary search finds words once the word list has loaded', async ({ page }) => {
		const berkas = page.waitForResponse((r) => r.url().endsWith('/kosakata/semua.json'));
		await page.goto('/kosakata/');
		expect((await berkas).ok()).toBe(true);
		await page.getByLabel('Cari di semua tema').fill('dahar');
		await expect(page.getByText(/\d+ hasil/)).toBeVisible();
		await expect(page.locator('table tbody tr').first()).toBeVisible();
	});

	test('the review page turns saved progress back into cards', async ({ page }) => {
		const berkas = page.waitForResponse((r) => r.url().endsWith('/pelajaran/ulasan/butir.json'));
		await page.goto('/pelajaran/ulasan/');
		expect((await berkas).ok()).toBe(true);
		await expect(page.getByText('Memuat progresmu...')).toBeHidden();
	});

	test('the dictionary loads the table levels file next to the dictionary', async ({ page }) => {
		const berkas = page.waitForResponse((r) => r.url().endsWith('/kamus/situs.json'));
		await page.goto('/kamus/?q=dahar');
		expect((await berkas).ok()).toBe(true);
	});
});
