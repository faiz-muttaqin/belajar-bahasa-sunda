import { expect, test } from '@playwright/test';

test.describe('lessons without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('the list shows all twelve Dasar lessons and the other stages as enrichment', async ({
		page
	}) => {
		await page.goto('/pelajaran/');
		await expect(page.locator('h1')).toHaveText('Pelajaran');
		await expect(page.getByRole('link', { name: /^D01 / })).toBeVisible();
		await expect(page.getByRole('link', { name: /^D12 / })).toBeVisible();
		await expect(page.getByText('Pengayaan.').first()).toBeVisible();
	});

	test('a lesson is readable and says what is memorised, what is a pattern', async ({ page }) => {
		await page.goto('/pelajaran/d04/');
		await expect(page.locator('h1')).toContainText('D04');
		// Markers are text, not only colour.
		await expect(page.getByRole('heading', { name: 'Hafalkan', exact: true })).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Pahami polanya' })).toBeVisible();
		await expect(page.getByText('Hafalkan pengecualiannya')).toBeVisible();
		await expect(page.locator('#hafalkan tbody tr')).toHaveCount(8);
		await expect(page.locator('main [lang="su"]').first()).toBeVisible();
		// Controls that need storage are not rendered without JavaScript.
		await expect(page.getByRole('button', { name: 'Sudah hafal' })).toHaveCount(0);
		await expect(page.getByRole('button', { name: 'Tandai selesai' })).toHaveCount(0);
	});

	test('the review cards open without JavaScript', async ({ page }) => {
		await page.goto('/pelajaran/d04/');
		const card = page.locator('details.ulasan').first();
		await card.locator('summary').click();
		await expect(card).toHaveAttribute('open', '');
	});
});

test.describe('progress', () => {
	test('marking a lesson done survives a reload and the home button continues', async ({
		page
	}) => {
		await page.goto('/');
		await expect(page.getByRole('link', { name: /Mulai dari D01/ })).toBeVisible();

		await page.goto('/pelajaran/d01/');
		await page.getByRole('button', { name: 'Tandai selesai' }).first().click();
		await expect(page.getByRole('button', { name: /^Selesai/ }).first()).toHaveAttribute(
			'aria-pressed',
			'true'
		);

		await page.reload();
		await expect(page.getByRole('button', { name: /^Selesai/ }).first()).toHaveAttribute(
			'aria-pressed',
			'true'
		);

		await page.goto('/');
		await expect(page.getByRole('link', { name: /Lanjutkan D02/ })).toBeVisible();
		await page.goto('/pelajaran/');
		await expect(page.getByRole('link', { name: /^D01 / })).toContainText('Selesai');
	});

	test('the last opened lesson is offered as "Lanjutkan"', async ({ page }) => {
		await page.goto('/pelajaran/d03/');
		await expect(page.getByRole('button', { name: 'Tandai selesai' }).first()).toBeVisible();
		await page.goto('/');
		await expect(page.getByRole('link', { name: /Lanjutkan D03/ })).toBeVisible();
	});

	test('"Sudah hafal" sends an item to box 1 and is kept after a reload', async ({ page }) => {
		await page.goto('/pelajaran/d01/');
		const button = page
			.locator('#hafalkan')
			.getByRole('button', { name: /Sudah hafal/ })
			.first();
		await button.click();
		await expect(button).toHaveAttribute('aria-pressed', 'true');
		const stored = await page.evaluate(() => localStorage.getItem('sunda:progres:v1'));
		expect(JSON.parse(stored ?? '{}').butir['v:sapaan/Sampurasun']).toMatchObject({ kotak: 1 });

		await page.reload();
		await expect(
			page
				.locator('#hafalkan')
				.getByRole('button', { name: /Sudah hafal/ })
				.first()
		).toHaveAttribute('aria-pressed', 'true');
	});

	test('an exercise result is saved', async ({ page }) => {
		await page.goto('/pelajaran/d01/');
		await page.locator('#latihan fieldset').first().getByRole('button').first().click();
		const stored = await page.evaluate(() => localStorage.getItem('sunda:progres:v1'));
		expect(Object.keys(JSON.parse(stored ?? '{}').latihan)).toHaveLength(1);
	});

	test('unknown stored data is left untouched', async ({ page }) => {
		await page.addInitScript(() => localStorage.setItem('sunda:progres:v1', '{"v":2}'));
		await page.goto('/pelajaran/d01/');
		await page.getByRole('button', { name: 'Tandai selesai' }).first().click();
		expect(await page.evaluate(() => localStorage.getItem('sunda:progres:v1'))).toBe('{"v":2}');
	});
});

test.describe('phone navigation', () => {
	test.use({ viewport: { width: 375, height: 760 } });

	test('the tab bar has "Pelajaran" instead of "Beranda"', async ({ page }) => {
		await page.goto('/');
		const tabs = page.getByRole('navigation', { name: 'Navigasi cepat' });
		await expect(tabs.getByRole('link')).toHaveCount(5);
		await expect(tabs.getByRole('link', { name: 'Pelajaran' })).toBeVisible();
		await expect(tabs.getByRole('link', { name: 'Beranda' })).toHaveCount(0);
	});
});
