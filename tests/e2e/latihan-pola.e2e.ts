import { expect, test } from '@playwright/test';

test.describe('pattern drills without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	for (const path of ['/pelajaran/d05/', '/pelajaran/d11/']) {
		test(`${path} lists the drills and opens the key inside details`, async ({ page }) => {
			await page.goto(path);
			await expect(page.getByRole('heading', { name: 'Latih polanya' })).toBeVisible();
			const cards = page.locator('#latih-pola ol > li');
			expect(await cards.count()).toBeGreaterThanOrEqual(6);
			await expect(page.locator('#latih-pola button')).toHaveCount(0);
			const first = cards.first().locator('details');
			await first.locator('summary').click();
			await expect(first).toHaveAttribute('open', '');
			await expect(first.getByText('Alasan:')).toBeVisible();
			await expect(first.getByText('Jawaban:')).toBeVisible();
		});
	}
});

test.describe('pattern drills with JavaScript', () => {
	test('choosing shows feedback with the reason and the result is saved apart from reply exercises', async ({
		page
	}) => {
		await page.addInitScript(() => {
			if (!localStorage.getItem('sunda:progres:v1'))
				localStorage.setItem(
					'sunda:progres:v1',
					JSON.stringify({
						v: 1,
						selesai: { d01: '2026-12-08' },
						butir: {},
						latihan: { 'ex-damang': 'benar' }
					})
				);
		});
		await page.goto('/pelajaran/d05/');
		const card = page.locator('#latih-pola ol > li').first();
		await card.getByRole('button').first().click();
		await expect(card.getByText(/Tepat\.|Kurang tepat\./).first()).toBeVisible();
		await expect(card.getByText('Coba lagi')).toBeVisible();

		const stored = JSON.parse(
			(await page.evaluate(() => localStorage.getItem('sunda:progres:v1'))) ?? '{}'
		);
		const keys = Object.keys(stored.latihan);
		expect(keys.some((k) => k.startsWith('pola:'))).toBe(true);
		expect(stored.latihan['ex-damang']).toBe('benar');
		expect(stored.selesai.d01).toBe('2026-12-08');

		await page.reload();
		await expect(page.getByText(/Percobaan terakhir: (benar|salah)/).first()).toBeVisible();
	});

	test('a typed drill accepts the answer without accents and shows the rule on a wrong one', async ({
		page
	}) => {
		await page.goto('/pelajaran/d11/');
		const card = page.locator('#latih-pola ol > li', { hasText: 'sapu' }).first();
		await card.getByLabel('Jawabanmu').fill('nyapu');
		await card.getByRole('button', { name: 'Periksa' }).click();
		await expect(card.getByText('Tepat.')).toBeVisible();

		const salah = page.locator('#latih-pola ol > li', { hasText: 'inum' }).first();
		await salah.getByLabel('Jawabanmu').fill('minum');
		await salah.getByRole('button', { name: 'Periksa' }).click();
		await expect(salah.getByText('Kurang tepat.')).toBeVisible();
		await expect(salah.getByText(/Jawabannya:/)).toBeVisible();
		await salah.getByRole('button', { name: 'Coba lagi' }).click();
		await expect(salah.getByLabel('Jawabanmu')).toHaveValue('');
	});
});
