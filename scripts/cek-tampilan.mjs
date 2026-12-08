/**
 * Open every prerendered page on a phone (375 px) and a desktop (1280 px) viewport, in light
 * and dark colour schemes, and report page errors, console errors, sideways overflow, pages
 * without exactly one h1 and pages with almost no text.
 *
 *   bun run build && bun run cek:tampilan
 *   bun run cek:tampilan -- --base https://belajar-bahasa-sunda.faizmuttaqin.com
 *   bun run cek:tampilan -- --port 4191 --shots /tmp/shots --shot /kosakata/sapaan/
 *
 * Without --base it serves build/ with `vite preview` on --port (default 4196). Routes come
 * from build/**\/index.html. --shot (repeatable) saves full-page screenshots of that route
 * for each viewport and scheme into --shots. Exit code 1 when a problem is found.
 */
import { spawn } from 'node:child_process';
import { mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { chromium } from 'playwright';

const root = resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const option = (name, fallback) => {
	const index = args.indexOf(name);
	return index === -1 ? fallback : args[index + 1];
};
const shotRoutes = args.flatMap((value, index) => (args[index - 1] === '--shot' ? [value] : []));
const port = Number(option('--port', '4196'));
const shots = option('--shots', join(root, 'build-shots'));
let base = option('--base', '');

const walk = (dir) =>
	readdirSync(dir).flatMap((name) => {
		const path = join(dir, name);
		if (statSync(path).isDirectory()) return walk(path);
		return name === 'index.html' ? [path] : [];
	});
const build = join(root, 'build');
const routes = walk(build).map((p) => '/' + relative(build, p).replace(/index\.html$/, ''));

let server;
if (!base) {
	base = `http://localhost:${port}`;
	server = spawn('bunx', ['vite', 'preview', '--port', String(port), '--strictPort'], {
		cwd: root,
		stdio: 'ignore'
	});
	for (let i = 0; i < 60; i++) {
		const up = await fetch(base).then(
			(r) => r.ok,
			() => false
		);
		if (up) break;
		await new Promise((r) => setTimeout(r, 500));
	}
}

const problems = [];
try {
	const browser = await chromium.launch();
	if (shotRoutes.length) mkdirSync(shots, { recursive: true });
	const viewports = [
		['ponsel', { width: 375, height: 760 }],
		['desktop', { width: 1280, height: 800 }]
	];
	for (const [label, viewport] of viewports) {
		for (const colorScheme of ['light', 'dark']) {
			const page = await browser.newPage({ viewport, colorScheme });
			const tag = `${label}/${colorScheme === 'light' ? 'terang' : 'gelap'}`;
			let current = '';
			page.on('pageerror', (e) => problems.push(`${tag} ${current} error: ${e.message}`));
			page.on('console', (m) => {
				if (m.type() === 'error') problems.push(`${tag} ${current} console: ${m.text()}`);
			});
			for (const route of routes) {
				current = route;
				const response = await page.goto(base + route, { waitUntil: 'networkidle' });
				const info = await page.evaluate(() => ({
					over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
					h1: document.querySelectorAll('h1').length,
					text: document.body.innerText.length
				}));
				if (response?.status() !== 200) problems.push(`${tag} ${route} HTTP ${response?.status()}`);
				if (info.over > 1) problems.push(`${tag} ${route} meluber ke samping ${info.over}px`);
				if (info.h1 !== 1) problems.push(`${tag} ${route} jumlah h1 = ${info.h1}`);
				if (info.text < 200) problems.push(`${tag} ${route} teks hanya ${info.text} karakter`);
				if (shotRoutes.includes(route)) {
					const name = `${route.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'beranda'}-${label}-${colorScheme}.png`;
					await page.screenshot({ path: join(shots, name), fullPage: true });
				}
			}
			await page.close();
		}
	}
	await browser.close();
} finally {
	server?.kill();
}

const unique = [...new Set(problems)];
console.log(`${routes.length} halaman x 2 ukuran x 2 tema | masalah: ${unique.length}`);
for (const problem of unique.slice(0, 50)) console.log(`  ${problem}`);
if (shotRoutes.length) console.log(`tangkapan layar: ${shots}`);
process.exit(unique.length ? 1 : 0);
