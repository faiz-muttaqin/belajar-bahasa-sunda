import { expect, test } from '@playwright/test';

const pages = [
	'/',
	'/partikel/',
	'/tata-basa/',
	'/undak-usuk/',
	'/kosakata/',
	'/kosakata/sapaan/',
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
