import { expect, test } from '@playwright/test';

test.describe('school stages without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('the list shows SD, SMP and SMA lessons as enrichment', async ({ page }) => {
		await page.goto('/pelajaran/');
		await expect(page.getByRole('link', { name: /^S01 / })).toBeVisible();
		await expect(page.getByRole('link', { name: /^M06 / })).toBeVisible();
		await expect(page.getByRole('link', { name: /^A08 / })).toBeVisible();
		await expect(page.getByRole('link', { name: /^K01 / })).toBeVisible();
		await expect(page.getByRole('link', { name: /^K07 / })).toBeVisible();
		expect(await page.getByText('Pengayaan.').count()).toBeGreaterThanOrEqual(3);
	});

	test('a school lesson lists its units, themes and pattern drills', async ({ page }) => {
		await page.goto('/pelajaran/s10/');
		await expect(page.locator('h1')).toContainText('S10');
		await expect(page.getByText('Pengayaan.').first()).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Unit kurikulum yang dicakup' })).toBeVisible();
		await expect(page.locator('#unit li')).toHaveCount(3);
		expect(await page.locator('#latih-pola ol > li').count()).toBeGreaterThanOrEqual(6);
	});

	test('a university lesson shows its rules and the rajékan drills without JavaScript', async ({
		page
	}) => {
		await page.goto('/pelajaran/k02/');
		await expect(page.locator('h1')).toContainText('K02');
		await expect(page.getByText('Pengayaan.').first()).toBeVisible();
		await expect(page.locator('#unit li')).toHaveCount(2);
		expect(await page.locator('#latih-pola ol > li').count()).toBeGreaterThanOrEqual(6);
	});

	test('a theme opens without JavaScript and shows its words', async ({ page }) => {
		await page.goto('/pelajaran/s03/');
		const theme = page.locator('#tema details').first();
		await theme.locator('summary').click();
		await expect(theme).toHaveAttribute('open', '');
		expect(await theme.locator('tbody tr').count()).toBeGreaterThan(5);
		await expect(theme.locator('summary')).toContainText('Hafalkan');
	});
});

test('the textbook-style idiom drills of D21 and the pronoun drills of D02 are there', async ({
	page
}) => {
	await page.goto('/pelajaran/d21/');
	expect(await page.locator('#latih-pola ol > li').count()).toBeGreaterThanOrEqual(8);
	await page.goto('/pelajaran/d02/');
	await expect(
		page.getByRole('heading', { name: 'Kata ganti dari lemes sampai kasar' })
	).toBeVisible();
	await expect(page.locator('#latih-pola ol > li').first()).toBeVisible();
});

test('opening an enrichment lesson does not change where "Lanjutkan" points', async ({ page }) => {
	await page.goto('/pelajaran/s01/');
	await expect(page.getByRole('button', { name: 'Tandai selesai' }).first()).toBeVisible();
	await page.goto('/');
	await expect(page.getByRole('link', { name: /Mulai dari D01/ })).toBeVisible();
});

test('a theme word can be marked "Sudah hafal" and shows up in the review box', async ({
	page
}) => {
	await page.goto('/pelajaran/s03/');
	await page.locator('#tema details').first().locator('summary').click();
	await page
		.locator('#tema details')
		.first()
		.getByRole('button', { name: /Sudah hafal/ })
		.first()
		.click();
	const stored = JSON.parse(
		(await page.evaluate(() => localStorage.getItem('sunda:progres:v1'))) ?? '{}'
	);
	expect(Object.keys(stored.butir).some((k) => k.startsWith('v:alam-sato/'))).toBe(true);
});

test('the pronoun theme feeds D02 (forms from lemes to kasar) and A02 (all 30 forms)', async ({
	page
}) => {
	await page.goto('/pelajaran/d02/');
	await expect(page.locator('#hafalkan').getByText('Pelengkap').first()).toBeVisible();
	await expect(
		page.locator('#hafalkan tbody th').filter({ hasText: /^\s*anjeunna\s*$/ })
	).toHaveCount(1);
	await expect(page.locator('#kenali tbody th').filter({ hasText: /^\s*si éta\s*$/ })).toHaveCount(
		1
	);

	await page.goto('/pelajaran/a02/');
	const theme = page.locator('#tema details').first();
	await theme.locator('summary').click();
	await expect(theme.locator('tbody tr')).toHaveCount(30);
});
