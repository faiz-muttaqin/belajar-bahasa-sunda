import { expect, test } from '@playwright/test';

/** Ids of the speech-level rules, read from the page so the test follows the content. */
async function idAturan(page: import('@playwright/test').Page): Promise<string[]> {
	await page.goto('/undak-usuk/');
	return page.locator('#aturan .lipat-isi').evaluateAll((els) => els.map((el) => el.id));
}

test.describe('Undak-usuk: long page kept short on a phone', () => {
	test.use({ viewport: { width: 375, height: 760 } });

	test('rules and family terms are collapsed, so the page stays short', async ({ page }) => {
		await page.goto('/undak-usuk/');
		const ids = await idAturan(page);
		expect(ids.length).toBeGreaterThan(10);
		expect(await page.locator('#aturan details[open]').count()).toBe(0);
		expect(await page.locator('#keluarga details').count()).toBeGreaterThan(1);
		// The table is cut into pages only after hydration (the button appears then): wait for it.
		await expect(page.getByRole('button', { name: /semua aturan/ })).toBeVisible();
		// Was about 78000 px when every rule and family term was spread out.
		const tinggi = await page.evaluate(() => document.documentElement.scrollHeight);
		expect(tinggi).toBeLessThan(20000);
	});

	test('"Buka semua aturan" opens every rule and "Tutup semua" closes them again', async ({
		page
	}) => {
		await page.goto('/undak-usuk/');
		const tombol = page.getByRole('button', { name: /semua aturan/ });
		await tombol.click();
		await expect(tombol).toHaveAttribute('aria-expanded', 'true');
		expect(await page.locator('#aturan details:not([open])').count()).toBe(0);
		await tombol.click();
		await expect(tombol).toHaveAttribute('aria-expanded', 'false');
		expect(await page.locator('#aturan details[open]').count()).toBe(0);
	});

	test('every rule #id link opens that rule and shows it', async ({ page }) => {
		const ids = await idAturan(page);
		for (const id of ids) {
			// A hash-only goto stays in the same document, so start from a blank page each time.
			await page.goto('about:blank');
			await page.goto(`/undak-usuk/#${id}`);
			const isi = page.locator(`#${id}`);
			await expect(isi, id).toBeVisible();
			await expect(isi.locator('xpath=ancestor::details[1]'), id).toHaveAttribute('open', '');
			// Only the targeted rule is open.
			expect(await page.locator('#aturan details[open]').count(), id).toBe(1);
		}
	});

	test('a link from a lesson opens the rule after client-side navigation', async ({ page }) => {
		await page.goto('/pelajaran/d07/');
		const tautan = page.locator('a[href*="undak-usuk/#uu-r-"]').first();
		const href = (await tautan.getAttribute('href')) ?? '';
		const id = href.split('#')[1] ?? '';
		expect(id).not.toBe('');
		await tautan.click();
		await expect(page).toHaveURL(/\/undak-usuk\/#uu-r-/);
		await expect(page.locator(`#${id}`)).toBeVisible();
	});

	test('a family-term section opens from its #id', async ({ page }) => {
		await page.goto('/undak-usuk/');
		const id = await page.locator('#keluarga .lipat-isi').first().getAttribute('id');
		await page.goto(`/undak-usuk/#${id}`);
		await expect(page.locator(`#${id} table`).first()).toBeVisible();
	});
});

test.describe('Undak-usuk without JavaScript', () => {
	test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 760 } });

	test('all rules and family terms are in the HTML and open from #id', async ({ page }) => {
		const ids = await page
			.goto('/undak-usuk/')
			.then(() => page.locator('#aturan .lipat-isi').evaluateAll((els) => els.map((el) => el.id)));
		expect(ids.length).toBeGreaterThan(10);
		// Collapsed content is still in the DOM with its text.
		const teks = await page.locator('#aturan').textContent();
		expect((teks ?? '').length).toBeGreaterThan(5000);
		// Chromium opens the closed ancestor itself when the target is inside it.
		await page.goto(`/undak-usuk/#${ids[0]}`);
		await expect(page.locator(`#${ids[0]}`)).toBeVisible();
	});
});
