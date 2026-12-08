import { expect, test, type Page } from '@playwright/test';

const YOUTUBE =
	/(^|\.)(youtube\.com|youtube-nocookie\.com|ytimg\.com|googlevideo\.com|ggpht\.com)$/;

/** Record every request to a YouTube or Google video host, and stop them from leaving the machine. */
async function pantauYoutube(page: Page): Promise<string[]> {
	const hosts: string[] = [];
	page.on('request', (r) => {
		const host = new URL(r.url()).hostname;
		if (YOUTUBE.test(host)) hosts.push(host);
	});
	await page.route(
		(url) => YOUTUBE.test(url.hostname),
		(route) => route.abort()
	);
	return hosts;
}

test.describe('videos without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('/video/ lists every video as text and a plain YouTube link, with no iframe', async ({
		page
	}) => {
		await page.goto('/video/');
		await expect(page.locator('h1')).toHaveText('Video');
		await expect(page.locator('article')).toHaveCount(41);
		await expect(page.locator('iframe')).toHaveCount(0);
		await expect(page.locator('img[src*="ytimg"]')).toHaveCount(0);
		const links = page.locator('article a[href^="https://www.youtube.com/watch?v="]');
		await expect(links).toHaveCount(41);
		await expect(links.first()).toHaveText(/Buka di YouTube/);
		// The label is text, not only colour.
		await expect(page.locator('article').first().getByText('Belum ditinjau')).toBeVisible();
		await expect(page.getByRole('button', { name: /Putar di sini/ })).toHaveCount(0);
		await expect(page.getByRole('heading', { name: /^Kanal unggulan$/ })).toBeVisible();
	});

	test('a lesson with videos shows "Dengar dan tiru", one without does not', async ({ page }) => {
		await page.goto('/pelajaran/d01/');
		const section = page.locator('#dengar-tiru');
		await expect(section.getByRole('heading', { name: 'Dengar dan tiru' })).toBeVisible();
		await expect(section.locator('article')).toHaveCount(4);
		await expect(section.getByText('Belum ditinjau').first()).toBeVisible();
		// Prerendered links are relative; the address they resolve to must be /video/.
		const semua = await section
			.getByRole('link', { name: /Lihat semua video/ })
			.evaluate((el) => new URL((el as HTMLAnchorElement).href).pathname);
		expect(semua).toBe('/video/');
		await expect(section.locator('iframe')).toHaveCount(0);

		for (const id of ['d05', 'd09', 'd10', 'd11']) {
			await page.goto(`/pelajaran/${id}/`);
			await expect(page.locator('#dengar-tiru')).toHaveCount(0);
		}
	});
});

test.describe('videos with JavaScript', () => {
	test('no request goes to YouTube until "Putar di sini" is pressed', async ({ page }) => {
		const hosts = await pantauYoutube(page);
		await page.goto('/video/', { waitUntil: 'networkidle' });
		await page.goto('/pelajaran/d01/', { waitUntil: 'networkidle' });
		expect(hosts).toEqual([]);
		await expect(page.locator('iframe')).toHaveCount(0);

		const kartu = page.locator('#dengar-tiru article').first();
		// The privacy note appears once in the section, not on every card.
		await expect(
			page.locator('#dengar-tiru').getByText(/YouTube dan Google menerima data/)
		).toHaveCount(1);
		await expect(kartu.getByText(/youtube-nocookie\.com/)).toHaveCount(0);
		await kartu.getByRole('button', { name: /Putar di sini/ }).click();

		const frame = kartu.locator('iframe');
		await expect(frame).toHaveCount(1);
		const src = (await frame.getAttribute('src')) ?? '';
		expect(new URL(src).hostname).toBe('www.youtube-nocookie.com');
		expect(src).toContain('/embed/');
		await expect.poll(() => hosts.includes('www.youtube-nocookie.com')).toBe(true);
		// Other cards stay plain links.
		await expect(page.locator('iframe')).toHaveCount(1);

		await kartu.getByRole('button', { name: 'Tutup pemutar' }).click();
		await expect(page.locator('iframe')).toHaveCount(0);
	});

	test('the filters narrow the list', async ({ page }) => {
		await page.goto('/video/');
		await expect(page.getByText('41 dari 41 video ditampilkan.')).toBeVisible();
		await page.getByLabel('Saring menurut pelajaran').selectOption('D02');
		await expect(page.locator('article')).toHaveCount(3);
		await page.getByLabel('Saring menurut jenis').selectOption('warta');
		await expect(page.getByText('Tidak ada video untuk saringan ini.')).toBeVisible();
		await page.getByLabel('Saring menurut pelajaran').selectOption('');
		await expect(page.locator('article')).toHaveCount(2);
	});
});
