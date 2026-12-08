import type { CurriculumUnit, Source, VocabTheme } from '../types.js';

/**
 * SMA/SMK (Kelas X to XII). One unit per chapter of the Pamekar textbooks of the West Java
 * education office. The Kelas XI chapter list matches the competency list quoted in the
 * 2017 teacher module (PPPPTK). No official SMA curriculum document was read.
 */
export const smaSources: Source[] = [
	{
		id: 'sma-pamekar-10',
		title: 'Pamekar Diajar Basa Sunda, murid SMA/SMK/MA/MAK Kelas X',
		url: 'https://fliphtml5.com/hpxnq/zrgp/Basa_Sunda_10/',
		author: 'Dinas Pendidikan Provinsi Jawa Barat'
	},
	{
		id: 'sma-pamekar-11',
		title: 'Pamekar Diajar Basa Sunda, murid SMA/SMK/MA/MAK Kelas XI',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sma-smk-ma-mak-kelas-xi-9786021300114-9786021300138.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat'
	},
	{
		id: 'sma-pamekar-12',
		title: 'Pamekar Diajar Basa Sunda, murid SMA/SMK/MA/MAK Kelas XII',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sma-smk-ma-mak-kelas-xii-9786021300114-9786021300145.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat'
	},
	{
		id: 'sma-modul-kkh',
		title:
			'Modul PKB Bahasa Sunda SMA/SMK Kelompok Kompetensi H: aksara Sunda, sajak, guguritan (2017)',
		url: 'https://core.ac.uk/download/227157015.pdf',
		author: 'Yayat Sudaryat, Nunuy Nurjanah (PPPPTK TK dan PLB)',
		note: 'Memuat daftar kompetensi dasar Kelas XI.'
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
	const book = { X: 'sma-pamekar-10', XI: 'sma-pamekar-11', XII: 'sma-pamekar-12' }[grade];
	return {
		id: `sma-u-${grade.toLowerCase()}-${n}`,
		level: 'sma',
		grade: `Kelas ${grade}`,
		title,
		summary,
		topics,
		...links,
		sources: [book ?? 'sma-pamekar-10', ...(grade === 'XI' ? ['sma-modul-kkh'] : [])]
	};
}

export const smaUnits: CurriculumUnit[] = [
	unit(
		'X',
		1,
		'Biantara',
		'Mengenal ragam pidato, susunannya, bahasa yang pantas, lalu mempraktikkannya.',
		['Susunan biantara', 'Salam pembuka dan penutup', 'Bahasa lemes'],
		{ vocabThemeIds: ['sma-istilah', 'uu-k-sapaan'] }
	),
	unit(
		'X',
		2,
		'Paguneman',
		'Menyusun dan memahami percakapan.',
		['Percakapan sehari-hari', 'Menyesuaikan tingkat bahasa'],
		{ vocabThemeIds: ['sapaan', 'sma-istilah'], grammarIds: ['kuliah-tatakrama-ragam'] }
	),
	unit(
		'X',
		3,
		'Biografi',
		'Menganalisis unsur biografi dan menulis karangan biografi.',
		['Riwayat hidup', 'Unsur biografi'],
		{ vocabThemeIds: ['sma-istilah', 'waktu'] }
	),
	unit(
		'X',
		4,
		'Aksara Sunda',
		'Membaca dan menulis aksara Sunda serta mengenal sejarahnya.',
		['Aksara Sunda Kaganga', 'Sejarah aksara'],
		{ vocabThemeIds: ['kuliah-istilah-aksara', 'sma-istilah'] }
	),
	unit(
		'X',
		5,
		'Dongéng',
		'Mengenal macam-macam dongéng dan menganalisis unsurnya.',
		['Jenis dongéng', 'Unsur dan ciri'],
		{ vocabThemeIds: ['sma-istilah'] }
	),
	unit(
		'X',
		6,
		'Carita wayang',
		'Mengenal seluk-beluk cerita wayang dan menganalisis ceritanya.',
		['Cerita wayang'],
		{ vocabThemeIds: ['sma-istilah'] }
	),
	unit(
		'X',
		7,
		'Carita pondok',
		'Menganalisis unsur cerita pendek dan menulis carpon.',
		['Unsur cerita', 'Menulis carpon'],
		{ vocabThemeIds: ['sma-istilah', 'smp-istilah'] }
	),
	unit(
		'X',
		8,
		'Guguritan',
		'Mengenal teks guguritan, menganalisis puisinya dan menulis guguritan.',
		['Pupuh', 'Menulis guguritan'],
		{ vocabThemeIds: ['sma-istilah'] }
	),

	unit(
		'XI',
		1,
		'Kawih',
		'Memahami lirik kawih dan bedanya dengan pupuh.',
		['Rumpaka kawih', 'Beda kawih dan pupuh'],
		{ vocabThemeIds: ['sma-istilah'] }
	),
	unit('XI', 2, 'Sajak', 'Memperdalam pemahaman sajak.', ['Unsur sajak'], {
		vocabThemeIds: ['sma-istilah'],
		grammarIds: ['kuliah-harti']
	}),
	unit('XI', 3, 'Mantra', 'Mengenal mantra sebagai bentuk puisi lama.', ['Mantra'], {
		vocabThemeIds: ['sma-istilah']
	}),
	unit('XI', 4, 'Novel', 'Memahami novel sebagai cerita rekaan.', ['Unsur novel'], {
		vocabThemeIds: ['sma-istilah', 'smp-istilah']
	}),
	unit(
		'XI',
		5,
		'Bahasan pakeman basa',
		'Memahami uraian tentang ungkapan tetap: babasan dan paribasa.',
		['Babasan', 'Paribasa'],
		{
			vocabThemeIds: ['smp-istilah'],
			idiomIds: ['bp-ahli-leleb', 'bp-akal-koja', 'bp-amis-daging', 'bp-atah-anjang']
		}
	),
	unit(
		'XI',
		6,
		'Pedaran budaya Sunda',
		'Memahami uraian tentang budaya Sunda.',
		['Teks pedaran', 'Budaya Sunda'],
		{ grammarIds: ['kuliah-kalimah-salancar-ngantet', 'penghubung'] }
	),
	unit(
		'XI',
		7,
		'Wawancara',
		'Menyiapkan pertanyaan dan melakukan wawancara dengan sopan.',
		['Kalimat tanya', 'Sopan santun kepada narasumber'],
		{
			vocabThemeIds: ['uu-k-sapaan'],
			grammarIds: ['kalimat-tanya', 'kuliah-kecap-gaganti']
		}
	),
	unit('XI', 8, 'Warta', 'Memahami dan menulis berita.', ['Unsur berita'], {
		vocabThemeIds: ['sma-istilah'],
		grammarIds: ['kuliah-kalimah-pasif']
	}),

	unit(
		'XII',
		1,
		'Wawacan',
		'Mengenali bentuk dan isi cerita panjang yang digubah dalam pupuh.',
		['Wawacan', 'Beluk (menembangkan wawacan)'],
		{ vocabThemeIds: ['sma-istilah'] }
	),
	unit(
		'XII',
		2,
		'Carita pantun',
		'Mengenal cerita pantun, sastra tutur Sunda.',
		['Carita pantun'],
		{ vocabThemeIds: ['sma-istilah'] }
	),
	unit('XII', 3, 'Artikel', 'Memahami artikel di media massa.', ['Artikel pendapat'], {
		grammarIds: ['kuliah-kalimah-salancar-ngantet', 'kuliah-frasa']
	}),
	unit(
		'XII',
		4,
		'Tarjamahan',
		'Menerjemahkan teks ke dalam bahasa Sunda dengan wajar.',
		['Terjemahan'],
		{ grammarIds: ['kuliah-warna-kecap', 'kuliah-harti'] }
	),
	unit(
		'XII',
		5,
		'Pemandu acara',
		'Memandu acara resmi dengan bahasa yang tepat.',
		['Susunan acara', 'Bahasa lemes di depan umum'],
		{ vocabThemeIds: ['uu-k-sapaan', 'smp-istilah'] }
	),
	unit(
		'XII',
		6,
		'Drama',
		'Mengenal ragam drama, mengapresiasi dan memerankannya.',
		['Ragam drama', 'Pementasan'],
		{ vocabThemeIds: ['sma-istilah'] }
	)
];

export const smaVocab: VocabTheme[] = [
	{
		id: 'sma-istilah',
		title: 'Istilah pelajaran SMA',
		level: 'sma',
		description: 'Nama jenis karya dan teks di buku SMA. Glos ringkas disusun untuk situs ini.',
		items: [
			{ su: 'biografi', id: 'riwayat hidup', register: 'netral', class: 'barang' },
			{ su: 'aksara Sunda', id: 'huruf Sunda', register: 'netral' },
			{ su: 'carita wayang', id: 'cerita wayang', register: 'netral' },
			{ su: 'mantra', id: 'mantra', register: 'netral', class: 'barang' },
			{ su: 'pedaran', id: 'uraian, paparan', register: 'netral', class: 'barang' },
			{ su: 'wawancara', id: 'wawancara', register: 'netral', class: 'barang' },
			{
				su: 'wawacan',
				id: 'cerita panjang yang digubah dalam pupuh',
				register: 'netral',
				class: 'barang'
			},
			{ su: 'beluk', id: 'seni menembangkan wawacan', register: 'netral', class: 'barang' },
			{
				su: 'carita pantun',
				id: 'cerita yang dituturkan juru pantun',
				register: 'netral'
			},
			{ su: 'tarjamahan', id: 'terjemahan', register: 'netral', class: 'barang' },
			{ su: 'drama', id: 'drama', register: 'netral', class: 'barang' },
			{ su: 'novél', id: 'novel', register: 'netral', class: 'barang' }
		],
		sources: ['sma-pamekar-10', 'sma-pamekar-11', 'sma-pamekar-12']
	}
];
