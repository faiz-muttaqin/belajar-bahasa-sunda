import { expect, test, type Page } from '@playwright/test';

const cari = async (page: Page, kata: string) => {
	await page.getByLabel('Kata yang dicari').fill(kata);
};
const status = (page: Page) => page.getByRole('status');
const kartu = (page: Page, kata: string) =>
	page.getByRole('article').filter({ has: page.getByRole('heading', { name: kata, exact: true }) });

test.describe('kamus without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('explains how to use it, the levels and the sources', async ({ page }) => {
		await page.goto('/kamus/');
		await expect(page.locator('h1')).toHaveText('Kamus');
		await expect(page.getByRole('heading', { name: 'Cara memakai' })).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Tingkat bahasa di kamus ini' })).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Sumber data dan lisensi' })).toBeVisible();
		await expect(page.getByText('Pencarian kamus membutuhkan JavaScript')).toBeVisible();
		await expect(page.getByText('CC BY-SA 4.0').first()).toBeVisible();
	});
});

test.describe('kamus', () => {
	test('is in the menu and loads the data when opened', async ({ page }) => {
		const permintaan = page.waitForResponse((r) => r.url().endsWith('/data/kamus.json'));
		await page.goto('/kamus/');
		expect((await permintaan).ok()).toBe(true);
		await expect(status(page)).toContainText('Kamus siap');
		await expect(page.getByRole('navigation', { name: 'Navigasi utama' })).toContainText('Kamus');
	});

	test('Sunda to Indonesia: finds dahar, shows its meaning and levels', async ({ page }) => {
		await page.goto('/kamus/');
		await expect(status(page)).toContainText('Kamus siap');
		await cari(page, 'dahar');
		await expect(status(page)).toContainText('ditemukan untuk "dahar"');
		const dahar = kartu(page, 'dahar');
		await expect(dahar).toBeVisible();
		await expect(dahar).toContainText('makan');
		await expect(dahar).toContainText('Lemes untuk diri sendiri');
		await expect(dahar).toContainText('Lemes untuk orang lain');
		await expect(dahar.locator('[lang="su"]').first()).toBeVisible();
	});

	test('accents are optional: kenca finds kénca, teu finds teu', async ({ page }) => {
		await page.goto('/kamus/');
		await expect(status(page)).toContainText('Kamus siap');
		await cari(page, 'kenca');
		await expect(kartu(page, 'kénca')).toBeVisible();
		await cari(page, 'nembe');
		await expect(kartu(page, 'nembé')).toBeVisible();
		await cari(page, 'teu');
		await expect(kartu(page, 'teu')).toBeVisible();
	});

	test('Indonesia to Sunda: makan gives dahar, neda and tuang', async ({ page }) => {
		await page.goto('/kamus/');
		await expect(status(page)).toContainText('Kamus siap');
		await page.locator('label', { hasText: 'Indonesia ke Sunda' }).click();
		await cari(page, 'makan');
		await expect(status(page)).toContainText('(Indonesia ke Sunda)');
		for (const kata of ['dahar', 'neda', 'tuang']) await expect(kartu(page, kata)).toBeVisible();
		await expect(page).toHaveURL(/q=makan&arah=id/);
	});

	test('an empty result offers the other direction', async ({ page }) => {
		await page.goto('/kamus/');
		await expect(status(page)).toContainText('Kamus siap');
		await cari(page, 'makan');
		await expect(status(page)).toContainText('Tidak ada hasil');
		await page.getByRole('button', { name: 'Cari di arah itu' }).click();
		await expect(kartu(page, 'dahar')).toBeVisible();
	});

	test('?q= shows results straight away', async ({ page }) => {
		await page.goto('/kamus/?q=kuring');
		await expect(page.getByLabel('Kata yang dicari')).toHaveValue('kuring');
		const kuring = kartu(page, 'kuring');
		await expect(kuring).toBeVisible();
		// The Indonesian meaning comes first; the old English-only sense follows, clearly labelled.
		const teks = await kuring.innerText();
		expect(teks.indexOf('saya')).toBeGreaterThan(-1);
		expect(teks.indexOf('Arti Inggris')).toBeGreaterThan(teks.indexOf('saya'));
		expect(teks.indexOf('slave; servant')).toBeGreaterThan(teks.indexOf('saya'));
		await expect(kuring.getByText('Arti Inggris').first()).toBeVisible();
	});

	test('?q=...&arah=id opens the Indonesian direction', async ({ page }) => {
		await page.goto('/kamus/?q=makan&arah=id');
		await expect(page.getByLabel('Indonesia ke Sunda')).toBeChecked();
		await expect(kartu(page, 'tuang')).toBeVisible();
	});

	test('finer Wikikamus labels are shown as they are, with a sourced explanation', async ({
		page
	}) => {
		await page.goto('/kamus/?q=neda');
		const neda = kartu(page, 'neda');
		await expect(neda).toContainText('Sedeng');
		await neda.getByText('Apa artinya?').first().click();
		await expect(neda.getByRole('link', { name: /Kata sedeng/ })).toBeVisible();
	});

	test('sources that disagree about a level are both named', async ({ page }) => {
		await page.goto('/kamus/?q=nembé');
		const nembe = kartu(page, 'nembé');
		await expect(nembe).toContainText('Sumber berbeda soal tingkat');
		await expect(nembe).toContainText('hibersunda');
		await expect(nembe).toContainText('Wikikamus');
	});

	test('a form under "Bentuk lain" can be searched', async ({ page }) => {
		await page.goto('/kamus/?q=dahar');
		await kartu(page, 'dahar').getByRole('button', { name: 'tuang' }).first().click();
		await expect(page.getByLabel('Kata yang dicari')).toHaveValue('tuang');
		await expect(kartu(page, 'tuang')).toBeVisible();
	});

	test('the lesson link opens the dictionary on that word', async ({ page }) => {
		await page.goto('/pelajaran/d01/');
		const tautan = page.locator('main').getByRole('link', { name: 'Kamus', exact: true }).first();
		await expect(tautan).toBeVisible();
		await tautan.click();
		await expect(page).toHaveURL(/\/kamus\/\?q=/);
		await expect(page.locator('main article').first()).toBeVisible();
	});
});

test.describe('kamus on a phone', () => {
	test.use({ viewport: { width: 375, height: 760 } });

	test('results do not scroll sideways', async ({ page }) => {
		await page.goto('/kamus/?q=dahar');
		await expect(kartu(page, 'dahar')).toBeVisible();
		const meluber = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth
		);
		expect(meluber).toBeLessThanOrEqual(1);
	});
});

test.describe('undak-usuk table', () => {
	test('is cut into pages once the page is live, and links to the dictionary', async ({ page }) => {
		await page.goto('/undak-usuk/');
		const baris = page.locator('.tabel-tingkat tbody tr');
		await expect(baris).toHaveCount(30);
		await page.getByRole('button', { name: /Tampilkan 30 kata lagi/ }).click();
		await expect(baris).toHaveCount(60);
		await page.getByRole('button', { name: /Tampilkan semua/ }).click();
		expect(await baris.count()).toBeGreaterThan(400);
		await page.getByLabel('Cari kata').fill('makan');
		await expect(page.getByRole('link', { name: 'Sunda ke Indonesia' })).toHaveAttribute(
			'href',
			/\/kamus\/\?q=makan$/
		);
		await expect(page.getByRole('link', { name: 'Indonesia ke Sunda' })).toHaveAttribute(
			'href',
			/arah=id/
		);
	});

	test.describe('without JavaScript', () => {
		test.use({ javaScriptEnabled: false });
		test('still ships every row', async ({ page }) => {
			await page.goto('/undak-usuk/');
			expect(await page.locator('.tabel-tingkat tbody tr').count()).toBeGreaterThan(400);
		});
	});
});
