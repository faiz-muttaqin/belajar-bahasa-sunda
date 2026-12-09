import { expect, test } from '@playwright/test';

const pages = [
	'/',
	'/pelajaran/',
	'/pelajaran/d01/',
	'/pelajaran/d04/',
	'/pelajaran/d05/',
	'/pelajaran/d11/',
	'/pelajaran/d12/',
	'/pelajaran/d13/',
	'/pelajaran/d20/',
	'/pelajaran/d21/',
	'/pelajaran/d22/',
	'/pelajaran/ulasan/',
	'/pelajaran/s01/',
	'/pelajaran/s10/',
	'/pelajaran/m01/',
	'/pelajaran/a02/',
	'/pelajaran/a08/',
	'/pelajaran/k02/',
	'/partikel/',
	'/tata-basa/',
	'/undak-usuk/',
	'/kosakata/',
	'/kosakata/sapaan/',
	'/kamus/',
	'/percakapan/',
	'/latihan/',
	'/babasan/',
	'/jenjang/',
	'/jenjang/sd/',
	'/jenjang/smp/',
	'/jenjang/sma/',
	'/jenjang/kuliah/',
	'/tentang/'
];

test.describe('static pages', () => {
	test.use({ javaScriptEnabled: false });
	for (const path of pages) {
		test(`${path} renders one heading without JavaScript`, async ({ page }) => {
			await page.goto(path);
			await expect(page.locator('h1')).toHaveCount(1);
			await expect(page).toHaveTitle(/Belajar Bahasa Sunda/);
		});
	}
});

test('choosing a reply shows feedback', async ({ page }) => {
	await page.goto('/latihan/');
	await page.locator('fieldset').first().getByRole('button').first().click();
	await expect(page.getByText(/Dijawab 1 dari/)).toBeVisible();
});

test.describe('Sundanese text is told apart', () => {
	test('examples, dialogue lines and vocabulary words carry lang="su"', async ({ page }) => {
		for (const path of ['/tata-basa/', '/percakapan/', '/babasan/', '/kosakata/sapaan/']) {
			await page.goto(path);
			expect(await page.locator('main [lang="su"]').count(), path).toBeGreaterThan(5);
		}
		await page.goto('/tata-basa/');
		await expect(page.locator('ul li [lang="su"]').first()).toBeVisible();
	});

	test('no Sundanese example is italic', async ({ page }) => {
		await page.goto('/kosakata/sapaan/');
		const styles = await page
			.locator('main [lang="su"]')
			.evaluateAll((els) => els.map((el) => getComputedStyle(el).fontStyle));
		expect(styles.length).toBeGreaterThan(0);
		expect(styles.every((s) => s === 'normal')).toBe(true);
	});
});

test.describe('vocabulary on a phone', () => {
	test.use({ viewport: { width: 375, height: 760 } });

	test('speech level is visible without scrolling the table sideways', async ({ page }) => {
		await page.goto('/kosakata/sapaan/');
		const badge = page.locator('tbody tr').first().locator('.k-tingkat');
		await expect(badge).toBeVisible();
		const box = await badge.boundingBox();
		expect(box).not.toBeNull();
		expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(375);
		const scrollsSideways = await page
			.locator('.tabel-bertumpuk')
			.first()
			.evaluate((el) => el.scrollWidth > el.clientWidth);
		expect(scrollsSideways).toBe(false);
	});
});
