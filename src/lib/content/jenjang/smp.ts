import type { CurriculumUnit, Source, VocabTheme } from '../types.js';

/**
 * SMP (Kelas VII to IX). One unit per knowledge competency (KD 3.x) of the official West Java
 * muatan lokal curriculum, revised 2017.
 */
export const smpSources: Source[] = [
	{
		id: 'smp-kikd-2017',
		title:
			'Kurikulum Tingkat Daerah Muatan Lokal Bahasa dan Sastra Sunda, K-13 revisi 2017, SMP/MTs',
		url: 'https://drive.google.com/open?id=1ONZoYheDcBAitoGcyk_C9ycB-DwdNero',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Kompetensi dasar Kelas VII sampai IX. Tautan dari datadikdasmen.com.'
	}
];

type Links = Pick<CurriculumUnit, 'vocabThemeIds' | 'grammarIds' | 'idiomIds'>;

function unit(
	grade: string,
	n: number,
	title: string,
	summary: string,
	topics: string[],
	links: Links = {}
): CurriculumUnit {
	return {
		id: `smp-u-${grade.toLowerCase()}-${n}`,
		level: 'smp',
		grade: `Kelas ${grade}`,
		title,
		summary,
		topics,
		...links,
		sources: ['smp-kikd-2017']
	};
}

export const smpUnits: CurriculumUnit[] = [
	unit(
		'VII',
		1,
		'Percakapan dasar (paguneman)',
		'Menyapa, memperkenalkan diri, berpamitan, minta izin, berterima kasih, minta maaf, serta menanggapinya.',
		['Menyapa', 'Memperkenalkan diri', 'Berpamitan dan minta izin', 'Terima kasih dan maaf'],
		{
			vocabThemeIds: ['sapaan', 'uu-k-sapaan', 'smp-istilah'],
			grammarIds: ['perintah-ajakan']
		}
	),
	unit(
		'VII',
		2,
		'Permainan anak (kaulinan barudak)',
		'Mengenal jenis, istilah dan cara bermain kaulinan barudak.',
		['Jenis dan ragam permainan', 'Istilah permainan', 'Urutan cara bermain'],
		{ vocabThemeIds: ['ant-pagawean-lanjutan', 'smp-istilah'], grammarIds: ['perintah-ajakan'] }
	),
	unit(
		'VII',
		3,
		'Iklan layanan masyarakat',
		'Mengenali jenis informasi dan susunan teks iklan layanan masyarakat.',
		['Jenis informasi', 'Susunan teks iklan'],
		{ vocabThemeIds: ['smp-istilah'], grammarIds: ['perintah-ajakan', 'negasi'] }
	),
	unit(
		'VII',
		4,
		'Pengalaman pribadi',
		'Memahami bentuk dan isi cerita pengalaman pribadi.',
		['Teks narasi', 'Urutan waktu'],
		{ vocabThemeIds: ['waktu', 'perasaan'], grammarIds: ['aspek', 'penghubung'] }
	),
	unit(
		'VII',
		5,
		'Dongéng sasakala',
		'Menangkap nilai dalam dongéng asal-usul tempat atau benda.',
		['Dongéng sasakala (legenda asal-usul)', 'Nilai cerita'],
		{ vocabThemeIds: ['alam-bentang', 'smp-istilah'] }
	),
	unit(
		'VII',
		6,
		'Sajak',
		'Mengenali unsur bahasa, isi dan amanat sajak.',
		['Unsur bahasa sajak', 'Amanat'],
		{ vocabThemeIds: ['smp-istilah'] }
	),
	unit('VII', 7, 'Pupujian', 'Mengenali bentuk, susunan dan isi pupujian.', ['Pupujian'], {
		vocabThemeIds: ['smp-istilah']
	}),
	unit(
		'VII',
		8,
		'Pengalaman perjalanan',
		'Memahami cerita perjalanan pribadi.',
		['Teks narasi perjalanan', 'Arah dan tempat'],
		{ vocabThemeIds: ['tempat', 'alam-bentang'] }
	),

	unit(
		'VIII',
		1,
		'Rumpaka kawih',
		'Memahami fungsi dan bahasa lirik lagu Sunda.',
		['Lirik lagu (rumpaka)'],
		{ vocabThemeIds: ['smp-istilah'] }
	),
	unit('VIII', 2, 'Warta', 'Memahami susunan dan bahasa teks berita.', ['Teks berita'], {
		vocabThemeIds: ['smp-istilah'],
		grammarIds: ['kuliah-kalimah-pasif', 'di-ka']
	}),
	unit(
		'VIII',
		3,
		'Guguritan pupuh Durma dan Mijil',
		'Memahami guguritan yang disusun dalam pupuh Durma dan Mijil.',
		['Pupuh Durma', 'Pupuh Mijil'],
		{ vocabThemeIds: ['smp-istilah'] }
	),
	unit(
		'VIII',
		4,
		'Sisindiran',
		'Memahami pantun Sunda dan cara membalasnya.',
		['Paparikan', 'Rarakitan', 'Wawangsalan'],
		{ vocabThemeIds: ['smp-istilah'] }
	),
	unit(
		'VIII',
		5,
		'Memandu acara',
		'Memahami bahasa pemandu acara dalam suasana resmi dan santai.',
		['Acara resmi', 'Acara tidak resmi', 'Bahasa lemes di depan umum'],
		{ vocabThemeIds: ['uu-k-sapaan', 'smp-istilah'], grammarIds: ['perintah-ajakan'] }
	),
	unit(
		'VIII',
		6,
		'Artikel seni budaya Sunda',
		'Memahami artikel tentang seni dan budaya Sunda.',
		['Artikel', 'Seni dan budaya'],
		{ vocabThemeIds: ['smp-istilah'], grammarIds: ['kuliah-kalimah-salancar-ngantet'] }
	),
	unit(
		'VIII',
		7,
		'Laporan perjalanan',
		'Memahami susunan laporan perjalanan (lalampahan).',
		['Laporan lalampahan'],
		{ vocabThemeIds: ['tempat', 'waktu'], grammarIds: ['penghubung'] }
	),
	unit(
		'VIII',
		8,
		'Carita pondok',
		'Memahami susunan dan bahasa cerita pendek.',
		['Cerita pendek'],
		{ vocabThemeIds: ['smp-istilah'] }
	),

	unit(
		'IX',
		1,
		'Biantara',
		'Memahami fungsi, susunan dan bahasa pidato.',
		['Pembuka', 'Isi', 'Penutup', 'Bahasa lemes di depan hadirin'],
		{ vocabThemeIds: ['smp-istilah', 'uu-k-sapaan'] }
	),
	unit(
		'IX',
		2,
		'Kampung adat Sunda',
		'Memahami teks deskripsi tentang kampung adat.',
		['Teks deskripsi', 'Kampung adat'],
		{ vocabThemeIds: ['tempat', 'alam-bentang'] }
	),
	unit(
		'IX',
		3,
		'Kekayaan bahasa Sunda',
		'Mengenali kosakata, ungkapan dan bahasa Sunda di media sosial.',
		['Kosakata', 'Ungkapan (babasan dan paribasa)', 'Bahasa media sosial'],
		{
			vocabThemeIds: ['gaul-chat', 'gaul-kecap', 'gaul-singkatan'],
			idiomIds: ['bp-amis-budi', 'bp-asa-bucat-bisul', 'bp-aya-bagja-teu-daulat']
		}
	),
	unit(
		'IX',
		4,
		'Novel remaja',
		'Mengenali unsur intrinsik dari ringkasan novel remaja.',
		['Tema, alur, tokoh, latar, amanat'],
		{ vocabThemeIds: ['smp-istilah'] }
	),
	unit('IX', 5, 'Drama', 'Mengenali unsur teks drama.', ['Tokoh dan dialog', 'Memerankan adegan'], {
		vocabThemeIds: ['smp-istilah', 'perasaan']
	})
];

export const smpVocab: VocabTheme[] = [
	{
		id: 'smp-istilah',
		title: 'Istilah pelajaran SMP',
		level: 'smp',
		description:
			'Nama jenis teks dan unsur cerita di kurikulum SMP. Glos ringkas disusun untuk situs ini.',
		items: [
			{ su: 'warta', id: 'berita', register: 'netral', class: 'barang' },
			{ su: 'biantara', id: 'pidato', register: 'netral', class: 'barang' },
			{ su: 'panata acara', id: 'pemandu acara (MC)', register: 'netral' },
			{ su: 'rumpaka', id: 'lirik lagu atau tembang', register: 'netral', class: 'barang' },
			{ su: 'sisindiran', id: 'pantun Sunda', register: 'netral' },
			{ su: 'paparikan', id: 'sisindiran berpola sampiran dan isi', register: 'netral' },
			{ su: 'rarakitan', id: 'sisindiran yang awal barisnya diulang', register: 'netral' },
			{ su: 'wawangsalan', id: 'sisindiran berupa teka-teki dengan petunjuk', register: 'netral' },
			{ su: 'sasakala', id: 'legenda asal-usul', register: 'netral', class: 'barang' },
			{ su: 'lalampahan', id: 'perjalanan', register: 'netral', class: 'barang' },
			{ su: 'galur', id: 'alur cerita', register: 'netral', class: 'barang' },
			{ su: 'palaku', id: 'tokoh cerita', register: 'netral', class: 'barang' },
			{ su: 'amanat', id: 'pesan cerita', register: 'netral', class: 'barang' },
			{ su: 'babasan', id: 'ungkapan', register: 'netral', class: 'barang' },
			{ su: 'paribasa', id: 'peribahasa', register: 'netral', class: 'barang' },
			{ su: 'pakeman basa', id: 'ungkapan tetap (babasan, paribasa)', register: 'netral' }
		],
		sources: ['smp-kikd-2017']
	}
];
