/**
 * Impor kamus: baca data mentah di data/third-party/, ubah ke satu bentuk entri, gabungkan,
 * tulis static/data/kamus.json dan tampilkan ringkasan serta bentrokan.
 * Jalankan: bun scripts/kamus/impor.ts [--laporan]
 *   --laporan  tulis juga daftar bentrokan lengkap ke docs/research/kamus-impor-bentrokan.json
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import type { KamusBerkas, KamusEntri, KamusSumber } from '../../src/lib/content/kamus/types.js';
import { levels } from '../../src/lib/content/levels.js';
import { uuOtherLevels } from '../../src/lib/content/undak-usuk/kamus-lain.js';
import { uuVerbLevels } from '../../src/lib/content/undak-usuk/kamus-pagawean.js';
import { kunci } from './bentuk.js';
import { dariHibersunda, type BarisHibersunda } from './dari-hibersunda.js';
import { dariKaikki, type BarisKaikki } from './dari-kaikki.js';
import { dariWikikamus } from './dari-wikikamus.js';
import { bandingkanDenganLevels, bentrokanAntarSumber } from './bentrokan.js';
import { gabung } from './gabung.js';

const DATA = 'data/third-party';
const baca = (p: string) => readFileSync(`${DATA}/${p}`, 'utf8');

export function muatSumber() {
	const hibersunda = dariHibersunda(
		(JSON.parse(baca('hibersunda/undakUsukBasa.json')) as { words: BarisHibersunda[] }).words
	);
	const wikikamus = dariWikikamus(
		JSON.parse(baca('wikikamus/lema.json')) as Record<string, string>
	);
	const kaikki = baca('kaikki/kaikki.org-dictionary-Sundanese.jsonl')
		.split('\n')
		.filter(Boolean)
		.flatMap((b) => dariKaikki([JSON.parse(b) as BarisKaikki]));
	return { hibersunda, wikikamus, kaikki };
}

export function buatBerkas(dibuat: string): {
	berkas: KamusBerkas;
	per: ReturnType<typeof muatSumber>;
} {
	const per = muatSumber();
	const entri = gabung([per.hibersunda, per.wikikamus, per.kaikki]);
	const jumlahPerSumber = {} as Record<KamusSumber, number>;
	for (const s of ['hibersunda', 'kaikki', 'wikikamus'] as KamusSumber[])
		jumlahPerSumber[s] = entri.filter((e) => e.sumber.includes(s)).length;
	return { berkas: { dibuat, jumlahPerSumber, entri }, per };
}

if (import.meta.main) {
	const { berkas, per } = buatBerkas(new Date().toISOString().slice(0, 10));
	mkdirSync('static/data', { recursive: true });
	writeFileSync('static/data/kamus.json', JSON.stringify(berkas));
	console.log('entri sebelum gabung:', {
		hibersunda: per.hibersunda.length,
		wikikamus: per.wikikamus.length,
		kaikki: per.kaikki.length
	});
	console.log('entri gabungan:', berkas.entri.length, berkas.jumlahPerSumber);
	if (process.argv.includes('--laporan')) {
		const antar = bentrokanAntarSumber([per.hibersunda, per.wikikamus, per.kaikki]);
		const levelsSemua = [...levels, ...uuVerbLevels, ...uuOtherLevels];
		const lawan = bandingkanDenganLevels(berkas.entri as KamusEntri[], levelsSemua);
		writeFileSync(
			'docs/research/kamus-impor-bentrokan.json',
			JSON.stringify({ antar, lawan: lawan.bentrokan, ringkas: lawan.ringkas }, null, '\t') + '\n'
		);
		console.log('bentrokan antarsumber:', antar.length);
		console.log('terhadap levels dan undak-usuk:', lawan.ringkas, lawan.bentrokan.length);
	}
	void kunci;
}
