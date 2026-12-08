import { expect, test, type Page } from '@playwright/test';

const KEY = 'sunda:progres:v1';

/** Two items already due: l:makan in box 2, p:atuh in box 3. Seeds once, so a reload keeps changes. */
async function seed(page: Page, data: unknown = undefined) {
	const value = JSON.stringify(
		data ?? {
			v: 1,
			selesai: { d01: '2026-12-01' },
			butir: {
				'l:makan': { kotak: 2, jatuhTempo: '2020-01-01', dilihat: 1 },
				'p:atuh': { kotak: 3, jatuhTempo: '2020-01-02', dilihat: 2 },
				'l:tidur': { kotak: 1, jatuhTempo: '2999-01-01', dilihat: 0 }
			},
			latihan: {}
		}
	);
	await page.addInitScript(
		([k, v]) => {
			if (!localStorage.getItem(k as string)) localStorage.setItem(k as string, v as string);
		},
		[KEY, value]
	);
}

const stored = async (page: Page) =>
	JSON.parse((await page.evaluate((k) => localStorage.getItem(k), KEY)) ?? 'null');

test.describe('review without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('the page explains the review and says it needs JavaScript', async ({ page }) => {
		await page.goto('/pelajaran/ulasan/');
		await expect(page.locator('h1')).toHaveText('Ulasan hafalan');
		// Playwright's no-JavaScript mode still parses <noscript> as script-enabled, so read the HTML.
		const html = await (await page.request.get('/pelajaran/ulasan/')).text();
		expect(html).toContain('Ulasan memerlukan JavaScript');
	});
});

test.describe('review', () => {
	test('shows due items, right answers move up a box and wrong ones go back to box 1', async ({
		page
	}) => {
		await seed(page);
		await page.goto('/pelajaran/ulasan/');
		await expect(page.getByText('Kartu 1 dari 2')).toBeVisible();
		await expect(page.getByText('3 butir hafalan').first()).toBeVisible();

		// Oldest due first: l:makan (loma form "dahar").
		await page.getByRole('button', { name: 'Tampilkan arti' }).click();
		await expect(page.getByText('makan').first()).toBeVisible();
		await page.getByRole('button', { name: 'Ingat', exact: true }).click();

		await expect(page.getByText('Kartu 2 dari 2')).toBeVisible();
		await page.getByRole('button', { name: 'Tampilkan arti' }).click();
		await page.getByRole('button', { name: 'Belum ingat' }).click();

		await expect(page.getByText('Ulasan selesai: ingat 1, belum ingat 1.')).toBeVisible();
		const data = await stored(page);
		expect(data.butir['l:makan'].kotak).toBe(3);
		expect(data.butir['p:atuh'].kotak).toBe(1);
		expect(data.butir['p:atuh'].dilihat).toBe(3);
		expect(data.butir['l:makan'].jatuhTempo > '2020-01-02').toBe(true);

		await page.reload();
		await expect(page.getByText('Tidak ada butir yang jatuh tempo.')).toBeVisible();
	});

	test('the list and the home page show how many items are due', async ({ page }) => {
		await seed(page);
		await page.goto('/pelajaran/');
		await expect(
			page.getByRole('link', { name: 'Ulasan hafalan: 2 butir jatuh tempo' })
		).toBeVisible();
		await page.goto('/');
		await expect(
			page.getByRole('link', { name: 'Ulasan hafalan: 2 butir jatuh tempo' })
		).toBeVisible();
	});

	test('with nothing memorised the page points to the lessons', async ({ page }) => {
		await page.goto('/pelajaran/ulasan/');
		await expect(page.getByText('Belum ada butir hafalan.')).toBeVisible();
	});
});

test.describe('backup', () => {
	test('saving and restoring gives the same data', async ({ page }) => {
		await seed(page);
		await page.goto('/pelajaran/ulasan/');
		const before = await stored(page);
		const [download] = await Promise.all([
			page.waitForEvent('download'),
			page.getByRole('button', { name: 'Simpan progres' }).click()
		]);
		expect(download.suggestedFilename()).toMatch(/^progres-belajar-sunda-\d{4}-\d{2}-\d{2}\.json$/);
		const path = await download.path();
		const { readFileSync } = await import('node:fs');
		const text = readFileSync(path, 'utf8');
		expect(JSON.parse(text)).toEqual(before);

		// Start from a different state, then restore the file.
		await page.evaluate(
			(k) => localStorage.setItem(k, '{"v":1,"selesai":{},"butir":{},"latihan":{}}'),
			KEY
		);
		await page.reload();
		await page.getByLabel('Pulihkan progres dari berkas').setInputFiles({
			name: 'progres.json',
			mimeType: 'application/json',
			buffer: Buffer.from(text)
		});
		await expect(page.getByText('Ganti progres di peramban ini dengan isi berkas?')).toBeVisible();
		await expect(page.getByText(/Berkas: 1 pelajaran selesai, 3 butir hafalan/)).toBeVisible();
		await page.getByRole('button', { name: 'Ganti progres' }).click();
		await expect(page.getByText('Progres dipulihkan dari berkas.')).toBeVisible();
		expect(await stored(page)).toEqual(before);
	});

	test('a foreign file is refused and nothing is overwritten', async ({ page }) => {
		await seed(page);
		await page.goto('/pelajaran/ulasan/');
		const before = await stored(page);
		await page.getByLabel('Pulihkan progres dari berkas').setInputFiles({
			name: 'lain.json',
			mimeType: 'application/json',
			buffer: Buffer.from('{"v":2,"selesai":{}}')
		});
		await expect(page.getByRole('alert')).toContainText('bukan berkas progres yang dikenal');
		await expect(page.getByRole('button', { name: 'Ganti progres' })).toHaveCount(0);
		expect(await stored(page)).toEqual(before);
	});

	test('cancelling keeps the current progress', async ({ page }) => {
		await seed(page);
		await page.goto('/pelajaran/ulasan/');
		const before = await stored(page);
		await page.getByLabel('Pulihkan progres dari berkas').setInputFiles({
			name: 'kosong.json',
			mimeType: 'application/json',
			buffer: Buffer.from('{"v":1,"selesai":{},"butir":{},"latihan":{}}')
		});
		await page.getByRole('button', { name: 'Batal' }).click();
		await expect(page.getByRole('button', { name: 'Ganti progres' })).toHaveCount(0);
		expect(await stored(page)).toEqual(before);
	});

	test('unreadable stored data is never overwritten by review answers, only by a confirmed restore', async ({
		page
	}) => {
		await page.addInitScript(() => {
			if (!localStorage.getItem('sunda:progres:v1'))
				localStorage.setItem('sunda:progres:v1', '{"v":9}');
		});
		await page.goto('/pelajaran/ulasan/');
		await page.getByLabel('Pulihkan progres dari berkas').setInputFiles({
			name: 'progres.json',
			mimeType: 'application/json',
			buffer: Buffer.from('{"v":1,"selesai":{"d01":"2026-12-01"},"butir":{},"latihan":{}}')
		});
		await expect(page.getByText('tidak dikenali dan akan ikut tertimpa')).toBeVisible();
		expect(await page.evaluate((k) => localStorage.getItem(k), KEY)).toBe('{"v":9}');
		await page.getByRole('button', { name: 'Ganti progres' }).click();
		expect((await stored(page)).selesai.d01).toBe('2026-12-01');
	});
});
