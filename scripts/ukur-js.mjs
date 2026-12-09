/**
 * Measure the JavaScript each page makes the browser load. Opens every route in a fresh
 * Chromium context (cold cache), waits for the network to go idle, and adds up the size of every
 * script response (modulepreloads included). Two numbers per page: raw bytes (as the server
 * sends them to the page, decoded) and gzip bytes (what a compressing server would transfer).
 * Also lists the largest script files and any JSON the page fetches.
 *
 *   bun run build && node scripts/ukur-js.mjs
 *   node scripts/ukur-js.mjs --port 4195 --route / --route /kamus/
 *   node scripts/ukur-js.mjs --all            (every prerendered route, summary only)
 *   node scripts/ukur-js.mjs --json sebelum.json
 *
 * Without --base it serves build/ with `vite preview` on --port (default 4195). Default routes
 * are the pages named in docs/plans/tugas/kinerja-muatan.md. Output is a Markdown table in kB
 * (1 kB = 1000 bytes).
 */
import { spawn } from 'node:child_process';
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { chromium } from 'playwright';

const root = resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const option = (name, fallback) => {
	const index = args.indexOf(name);
	return index === -1 ? fallback : args[index + 1];
};
const port = Number(option('--port', '4195'));
const jsonOut = option('--json', '');
let base = option('--base', '');
const routeArgs = args.flatMap((value, index) => (args[index - 1] === '--route' ? [value] : []));

const walk = (dir) =>
	readdirSync(dir).flatMap((name) => {
		const path = join(dir, name);
		if (statSync(path).isDirectory()) return walk(path);
		return name === 'index.html' ? [path] : [];
	});
const build = join(root, 'build');
const allRoutes = () =>
	walk(build).map((p) => '/' + relative(build, p).replace(/index\.html$/, ''));

const defaults = [
	'/',
	'/pelajaran/',
	'/pelajaran/d01/',
	'/kamus/',
	'/kosakata/sapaan/',
	'/undak-usuk/',
	'/babasan/'
];
const routes = args.includes('--all') ? allRoutes() : routeArgs.length ? routeArgs : defaults;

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

const kb = (n) => (n / 1000).toFixed(1);
const rows = [];
try {
	const browser = await chromium.launch();
	for (const route of routes) {
		const context = await browser.newContext({ viewport: { width: 375, height: 760 } });
		const page = await context.newPage();
		const scripts = new Map();
		const jsons = new Map();
		const pending = [];
		page.on('response', (response) => {
			const url = new URL(response.url());
			if (url.origin !== new URL(base).origin) return;
			const type = response.headers()['content-type'] ?? '';
			const isScript = type.includes('javascript') || url.pathname.endsWith('.js');
			const isJson = type.includes('json') || url.pathname.endsWith('.json');
			if (!isScript && !isJson) return;
			pending.push(
				response.body().then(
					(body) => {
						const item = { raw: body.length, gzip: gzipSync(body).length };
						(isScript ? scripts : jsons).set(url.pathname, item);
					},
					() => undefined
				)
			);
		});
		await page.goto(base + route, { waitUntil: 'networkidle' });
		await Promise.all(pending);
		await context.close();
		const sum = (map, key) => [...map.values()].reduce((n, x) => n + x[key], 0);
		const files = [...scripts].map(([path, x]) => ({ path, ...x })).sort((a, b) => b.raw - a.raw);
		rows.push({
			route,
			files: scripts.size,
			raw: sum(scripts, 'raw'),
			gzip: sum(scripts, 'gzip'),
			json: sum(jsons, 'raw'),
			largest: files.slice(0, 3)
		});
	}
	await browser.close();
} finally {
	server?.kill();
}

console.log('| Halaman | Berkas JS | JS (kB) | JS gzip (kB) | JSON dimuat (kB) |');
console.log('| --- | ---: | ---: | ---: | ---: |');
for (const r of rows) {
	console.log(`| \`${r.route}\` | ${r.files} | ${kb(r.raw)} | ${kb(r.gzip)} | ${kb(r.json)} |`);
}
if (routes.length <= 12) {
	console.log('\nBerkas JS terbesar per halaman (kB, belum dikompres):');
	for (const r of rows) {
		console.log(
			`- \`${r.route}\`: ` +
				r.largest.map((f) => `${f.path.split('/').pop()} ${kb(f.raw)}`).join(', ')
		);
	}
}
if (jsonOut) writeFileSync(jsonOut, JSON.stringify(rows, null, 2));
