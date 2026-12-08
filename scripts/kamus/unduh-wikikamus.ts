/**
 * Unduh wikitext semua lema Sunda dari Wikikamus bahasa Indonesia lewat MediaWiki API.
 * Hasil: data/third-party/wikikamus/lema.json (judul -> wikitext) dan kategori-tingkat.json
 * (nama kategori tingkat -> daftar judul). Jalankan: bun scripts/kamus/unduh-wikikamus.ts
 */
import { mkdirSync, writeFileSync } from 'node:fs';

const API = 'https://id.wiktionary.org/w/api.php';
const UA = 'belajar-bahasa-sunda-import/1.0 (personal study project)';
const OUT = 'data/third-party/wikikamus';
const JEDA_MS = 1500;

const tidur = (ms: number) => new Promise((r) => setTimeout(r, ms));

type Halaman = { title: string; revisions?: { slots?: { main?: Record<string, string> } }[] };
type Jawaban = {
	continue?: { cmcontinue?: string };
	query: { categorymembers: { ns: number; title: string }[]; pages: Record<string, Halaman> };
};

async function ambil(params: Record<string, string>): Promise<Jawaban> {
	const url = `${API}?${new URLSearchParams({ format: 'json', ...params })}`;
	for (let coba = 0; coba < 12; coba++) {
		const res = await fetch(url, { headers: { 'User-Agent': UA } });
		if (res.ok) return (await res.json()) as Jawaban;
		const tunggu = Number(res.headers.get('retry-after')) || 5 * (coba + 1);
		await tidur((tunggu + 2) * 1000);
	}
	throw new Error(`Gagal: ${url}`);
}

async function anggotaKategori(judul: string): Promise<string[]> {
	const hasil: string[] = [];
	let lanjut: string | undefined;
	do {
		const data = await ambil({
			action: 'query',
			list: 'categorymembers',
			cmtitle: judul,
			cmlimit: '500',
			...(lanjut ? { cmcontinue: lanjut } : {})
		});
		for (const m of data.query.categorymembers) if (m.ns === 0) hasil.push(m.title);
		lanjut = data.continue?.cmcontinue;
		await tidur(JEDA_MS);
	} while (lanjut);
	return hasil;
}

mkdirSync(OUT, { recursive: true });
const judulLema = await anggotaKategori('Kategori:su:Lema');
console.log('lema:', judulLema.length);

const tingkat = [
	'Kata lemes',
	'Kata loma',
	'Kata lemes pisan',
	'Kata sedeng',
	'Kata panengah',
	'Kata cohag',
	'Kata lemes dusun'
];
const kategoriTingkat: Record<string, string[]> = {};
for (const t of tingkat) kategoriTingkat[t] = await anggotaKategori(`Kategori:${t}`);

const lema: Record<string, string> = {};
for (let i = 0; i < judulLema.length; i += 50) {
	const kelompok = judulLema.slice(i, i + 50);
	const data = await ambil({
		action: 'query',
		prop: 'revisions',
		rvprop: 'content',
		rvslots: 'main',
		titles: kelompok.join('|')
	});
	for (const p of Object.values(data.query.pages)) {
		const teks = p.revisions?.[0]?.slots?.main?.['*'];
		if (teks) lema[p.title] = teks;
	}
	console.log(i + kelompok.length, '/', judulLema.length);
	await tidur(JEDA_MS);
}

writeFileSync(`${OUT}/lema.json`, JSON.stringify(lema));
writeFileSync(`${OUT}/kategori-tingkat.json`, JSON.stringify(kategoriTingkat));
console.log('selesai', Object.keys(lema).length);
