import type { CurriculumUnit, Source, VocabTheme } from '../types.js';

/**
 * SD (Kelas I to VI). One unit per knowledge competency (KD 3.x) of the official West Java
 * muatan lokal curriculum, revised 2017. Where a unit mentions a language skill that the
 * curriculum does not name (anteuran, undak-usuk, rarangkén), it comes from the lesson list of
 * the Pamekar textbook of the same class, which is cited on that unit.
 */
export const sdSources: Source[] = [
	{
		id: 'sd-kikd-2017',
		title: 'Kurikulum Tingkat Daerah Muatan Lokal Bahasa dan Sastra Sunda, K-13 revisi 2017, SD/MI',
		url: 'https://drive.google.com/open?id=1jSyPiw1AHcnTI4fe4RfsqYfzn9YwXARr',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Kompetensi dasar Kelas I sampai VI. Tautan dari datadikdasmen.com.'
	},
	{
		id: 'sd-pamekar-1',
		title: 'Pamekar Diajar Basa Sunda, murid SD/MI Kelas I',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-i-9786021300008-9786021300015.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat'
	},
	{
		id: 'sd-pamekar-2',
		title: 'Pamekar Diajar Basa Sunda, murid SD/MI Kelas II',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-ii-9786021300008-9786021300022.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat'
	},
	{
		id: 'sd-pamekar-6',
		title: 'Pamekar Diajar Basa Sunda, murid SD/MI Kelas VI',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-vi-9786021300008-9786021300060.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat'
	}
];

type Links = Pick<CurriculumUnit, 'vocabThemeIds' | 'grammarIds' | 'idiomIds'>;

function unit(
	grade: string,
	n: number,
	title: string,
	summary: string,
	topics: string[],
	links: Links = {},
	extraSources: string[] = []
): CurriculumUnit {
	return {
		id: `sd-u-${grade.toLowerCase()}-${n}`,
		level: 'sd',
		grade: `Kelas ${grade}`,
		title,
		summary,
		topics,
		...links,
		sources: ['sd-kikd-2017', ...extraSources]
	};
}

export const sdUnits: CurriculumUnit[] = [
	unit(
		'I',
		1,
		'Merawat diri sendiri',
		'Mengenal bunyi vokal dan konsonan, menyebut anggota badan dan memperkenalkan diri.',
		['Vokal dan konsonan', 'Anggota badan', 'Memperkenalkan diri', 'Cara merawat diri'],
		{ vocabThemeIds: ['tubuh', 'sapaan'], grammarIds: ['kuliah-vokal'] }
	),
	unit(
		'I',
		2,
		'Kegemaranku',
		'Mengenal kata dalam teks pendek tentang hal yang disukai.',
		['Mengenal kata', 'Kartu huruf dan kartu kata'],
		{ vocabThemeIds: ['kata-kerja', 'perasaan'] }
	),
	unit(
		'I',
		3,
		'Kegiatanku',
		'Memahami kata tentang kegiatan di rumah, di sekolah dan di tempat bermain.',
		['Kegiatan di rumah', 'Kegiatan di sekolah', 'Tempat bermain'],
		{ vocabThemeIds: ['kata-kerja', 'tempat'] }
	),
	unit(
		'I',
		4,
		'Keluargaku',
		'Menceritakan keluarga dengan bantuan gambar, foto atau bagan silsilah.',
		['Anggota keluarga', 'Silsilah sederhana'],
		{ vocabThemeIds: ['keluarga', 'uu-k-inti'] }
	),
	unit(
		'I',
		5,
		'Pengalamanku',
		'Memahami teks pendek tentang pengalaman sendiri, termasuk kalimat tanya.',
		['Teks pengalaman', 'Kalimat tanya (kalimah pananya)', 'Istilah tempat'],
		{ vocabThemeIds: ['waktu'], grammarIds: ['kalimat-tanya'] },
		['sd-pamekar-1']
	),
	unit(
		'I',
		6,
		'Lingkungan bersih, sehat dan asri',
		'Memahami teks pendek tentang menjaga kebersihan lingkungan.',
		['Kebersihan lingkungan', 'Kerja bakti dan perkakas'],
		{ vocabThemeIds: ['tempat', 'alam-bentang'] }
	),
	unit(
		'I',
		7,
		'Benda, binatang dan tanaman di sekitarku',
		'Memahami sajak pendek tentang benda, hewan dan tumbuhan.',
		['Sajak', 'Nama hewan', 'Nama tumbuhan'],
		{ vocabThemeIds: ['alam-sato', 'alam-tutuwuhan', 'sd-istilah'] }
	),
	unit(
		'I',
		8,
		'Peristiwa alam',
		'Memahami isi kakawihan (lagu permainan anak) tentang peristiwa alam.',
		['Kakawihan', 'Cuaca dan peristiwa alam'],
		{ vocabThemeIds: ['alam-cuaca-usum', 'sd-istilah'] }
	),

	unit(
		'II',
		1,
		'Hidup rukun',
		'Mengenal pupuh bertema kerukunan dan mulai mengubah kata biasa menjadi lemes.',
		['Pupuh', 'Mengenal bentuk lemes (ngalemeskeun kecap)'],
		{ vocabThemeIds: ['sd-istilah', 'perasaan'] },
		['sd-pamekar-2']
	),
	unit(
		'II',
		2,
		'Bermain di lingkunganku',
		'Memahami teks tentang permainan, lengkap dengan kata anteuran dan nama buah serta pohon.',
		['Kaulinan (permainan)', 'Kecap anteuran', 'Nama buah dan pohon'],
		{
			vocabThemeIds: ['ant-pagawean-sapopoe', 'alam-bungbuahan', 'alam-tutuwuhan', 'sd-istilah']
		},
		['sd-pamekar-2']
	),
	unit(
		'II',
		3,
		'Tugas sehari-hari',
		'Memahami cerita bergambar tentang tugas harian dan memakai undak-usuk basa.',
		['Cerita bergambar', 'Undak-usuk basa dalam tugas harian'],
		{ vocabThemeIds: ['kata-kerja', 'uu-k-inti'] },
		['sd-pamekar-2']
	),
	unit(
		'II',
		4,
		'Pengalaman berkesan',
		'Memahami cerita pendek tentang pengalaman yang berkesan.',
		['Teks narasi'],
		{ vocabThemeIds: ['waktu', 'perasaan'] }
	),
	unit(
		'II',
		5,
		'Hidup bersih dan sehat',
		'Memahami percakapan tentang hidup bersih di rumah, sekolah dan tempat bermain.',
		['Paguneman (percakapan)', 'Kebersihan dan kesehatan'],
		{ vocabThemeIds: ['sapaan', 'tubuh'] }
	),
	unit(
		'II',
		6,
		'Air dan bumi',
		'Mengenal puisi sederhana tentang air dan bumi, juga pupujian.',
		['Puisi sederhana', 'Pupujian'],
		{ vocabThemeIds: ['alam-bentang', 'sd-istilah'] },
		['sd-pamekar-2']
	),
	unit(
		'II',
		7,
		'Merawat hewan dan tumbuhan',
		'Memahami teks tentang cara merawat hewan dan tumbuhan.',
		['Hewan peliharaan', 'Tumbuhan'],
		{ vocabThemeIds: ['alam-sato', 'alam-anak-sato', 'alam-tutuwuhan'] }
	),
	unit(
		'II',
		8,
		'Keselamatan di rumah dan di jalan',
		'Memahami teks tentang menjaga keselamatan.',
		['Keselamatan di rumah', 'Keselamatan di perjalanan'],
		{ vocabThemeIds: ['tempat'], grammarIds: ['negasi', 'perintah-ajakan'] }
	),

	unit(
		'III',
		1,
		'Menyayangi hewan dan tumbuhan',
		'Memahami isi pupuh tentang kasih sayang kepada hewan dan tumbuhan.',
		['Pupuh'],
		{ vocabThemeIds: ['alam-sato', 'alam-tutuwuhan', 'sd-istilah'] }
	),
	unit(
		'III',
		2,
		'Pengalaman yang mengesankan',
		'Memahami teks narasi tentang pengalaman.',
		['Teks narasi'],
		{ vocabThemeIds: ['waktu', 'perasaan'], grammarIds: ['aspek'] }
	),
	unit(
		'III',
		3,
		'Cuaca dan musim',
		'Memahami teks sederhana tentang cuaca dan musim.',
		['Cuaca', 'Musim'],
		{ vocabThemeIds: ['alam-cuaca-usum', 'alam-wanci'] }
	),
	unit(
		'III',
		4,
		'Gotong royong',
		'Memahami percakapan tentang bekerja bersama.',
		['Paguneman', 'Gotong royong'],
		{ vocabThemeIds: ['kata-kerja', 'sapaan'], grammarIds: ['perintah-ajakan'] }
	),
	unit(
		'III',
		5,
		'Bermain dan berolahraga',
		'Mengetahui isi kakawihan yang dinyanyikan saat bermain dan berolahraga.',
		['Kakawihan', 'Permainan'],
		{ vocabThemeIds: ['tubuh', 'sd-istilah'] }
	),
	unit(
		'III',
		6,
		'Indahnya persahabatan',
		'Memahami isi dongéng tentang persahabatan.',
		['Dongéng'],
		{ vocabThemeIds: ['perasaan', 'kata-sifat', 'sd-istilah'] }
	),
	unit(
		'III',
		7,
		'Hemat energi',
		'Memahami teks argumentasi sederhana tentang menghemat energi.',
		['Teks argumentasi'],
		{ grammarIds: ['penghubung'] }
	),
	unit(
		'III',
		8,
		'Berperilaku baik',
		'Mengenal pupujian tentang berperilaku baik sehari-hari.',
		['Pupujian', 'Hormat kepada orang tua'],
		{ vocabThemeIds: ['kata-sifat', 'sd-istilah'] }
	),

	unit(
		'IV',
		1,
		'Indahnya kebersamaan',
		'Menangkap isi percakapan tentang kebersamaan.',
		['Paguneman'],
		{ vocabThemeIds: ['sapaan', 'perasaan'] }
	),
	unit(
		'IV',
		2,
		'Selalu berhemat energi',
		'Memahami teks argumentasi tentang berhemat energi.',
		['Teks argumentasi'],
		{ grammarIds: ['penghubung'] }
	),
	unit(
		'IV',
		3,
		'Peduli sesama makhluk hidup',
		'Memahami percakapan tentang kepedulian kepada sesama makhluk.',
		['Paguneman'],
		{ vocabThemeIds: ['alam-sato', 'perasaan'] }
	),
	unit(
		'IV',
		4,
		'Berbagai pekerjaan',
		'Memahami teks deskripsi tentang jenis pekerjaan.',
		['Teks deskripsi', 'Jenis pekerjaan'],
		{ vocabThemeIds: ['kata-kerja'] }
	),
	unit(
		'IV',
		5,
		'Jasa pahlawan Sunda',
		'Memahami teks narasi tentang menghargai jasa pahlawan dari Tatar Sunda.',
		['Teks narasi', 'Tokoh pahlawan'],
		{ grammarIds: ['di-ka'] }
	),
	unit('IV', 6, 'Indahnya negeriku', 'Memahami sajak tentang keindahan negeri.', ['Sajak'], {
		vocabThemeIds: ['alam-bentang', 'sd-istilah']
	}),
	unit('IV', 7, 'Cita-citaku', 'Memahami kawih (lagu) tentang cita-cita.', ['Kawih'], {
		vocabThemeIds: ['sd-istilah']
	}),
	unit(
		'IV',
		8,
		'Daerah tempat tinggal',
		'Memahami percakapan tentang daerah tempat tinggal.',
		['Paguneman', 'Arah dan tempat'],
		{ vocabThemeIds: ['tempat', 'alam-bentang'] }
	),

	unit(
		'V',
		1,
		'Permainan anak',
		'Memahami teks deskripsi tentang kaulinan barudak yang memakai benda di sekitar.',
		['Teks deskripsi', 'Kaulinan barudak'],
		{ vocabThemeIds: ['ant-pagawean-lanjutan', 'sd-istilah'] }
	),
	unit(
		'V',
		2,
		'Peristiwa dalam kehidupan',
		'Memahami teks narasi tentang peristiwa menyenangkan atau menyedihkan, dan carpon tentang bencana alam.',
		['Teks narasi', 'Carita pondok tentang bencana'],
		{ vocabThemeIds: ['perasaan', 'alam-cuaca-usum', 'sd-istilah'] }
	),
	unit(
		'V',
		3,
		'Hidup rukun (guguritan)',
		'Memahami isi guguritan, karangan pendek berbentuk pupuh.',
		['Guguritan', 'Pupuh'],
		{ vocabThemeIds: ['sd-istilah'] }
	),
	unit(
		'V',
		4,
		'Sehat itu penting',
		'Memahami percakapan tentang kesehatan.',
		['Paguneman', 'Kesehatan'],
		{ vocabThemeIds: ['tubuh', 'perasaan'] }
	),
	unit(
		'V',
		5,
		'Bangga sebagai bangsa Indonesia',
		'Memahami kawih tentang kebanggaan sebagai bangsa.',
		['Kawih'],
		{ vocabThemeIds: ['sd-istilah'] }
	),
	unit(
		'V',
		6,
		'Menjaga lingkungan',
		'Memahami sajak tentang kelestarian lingkungan lewat membaca nyaring dan dalam hati.',
		['Sajak', 'Kelestarian lingkungan'],
		{ vocabThemeIds: ['alam-bentang', 'alam-tutuwuhan'] }
	),
	unit(
		'V',
		7,
		'Makanan sehat tradisional',
		'Memahami teks eksposisi tentang makanan sehat dan bergizi khas Sunda.',
		['Teks eksposisi', 'Makanan tradisional'],
		{ vocabThemeIds: ['makanan', 'alam-sayuran-bungbu', 'alam-rasa-bau'] }
	),

	unit(
		'VI',
		1,
		'Menyelamatkan makhluk ciptaan',
		'Memahami carita pondok tentang menyelamatkan makhluk hidup.',
		['Carita pondok'],
		{ vocabThemeIds: ['alam-sato', 'sd-istilah'] }
	),
	unit(
		'VI',
		2,
		'Persatuan dalam perbedaan',
		'Memahami teks argumentasi tentang persatuan, sambil belajar sisipan (rarangkén tengah).',
		['Teks argumentasi', 'Rarangkén tengah'],
		{ grammarIds: ['jamak-ar', 'kuliah-rarangken-tengah'] },
		['sd-pamekar-6']
	),
	unit(
		'VI',
		3,
		'Tokoh Sunda teladan',
		'Memahami bagian teks biografi tokoh Sunda, termasuk kata ulang (kecap rajékan).',
		['Biografi', 'Kecap rajékan'],
		{ grammarIds: ['kuliah-rajekan'] },
		['sd-pamekar-6']
	),
	unit(
		'VI',
		4,
		'Globalisasi',
		'Memahami teks deskripsi tentang pengaruh globalisasi.',
		['Teks deskripsi'],
		{ grammarIds: ['penghubung'] }
	),
	unit(
		'VI',
		5,
		'Wirausaha',
		'Memahami teks wawancara tentang wirausaha.',
		['Wawancara', 'Cara bertanya dengan sopan'],
		{ vocabThemeIds: ['kata-kerja'], grammarIds: ['kalimat-tanya'] }
	),
	unit(
		'VI',
		6,
		'Kesehatan masyarakat',
		'Menyimak pidato (biantara) tentang kesehatan masyarakat.',
		['Biantara', 'Beda biantara dan ceramah'],
		{ vocabThemeIds: ['tubuh', 'sd-istilah'] },
		['sd-pamekar-6']
	)
];

export const sdVocab: VocabTheme[] = [
	{
		id: 'sd-istilah',
		title: 'Istilah pelajaran SD',
		level: 'sd',
		description:
			'Nama jenis teks dan istilah bahasa yang muncul di kurikulum dan buku SD. Glos ringkas disusun untuk situs ini.',
		items: [
			{ su: 'pangajaran', id: 'pelajaran', register: 'netral', class: 'barang' },
			{ su: 'kecap', id: 'kata', register: 'netral', class: 'barang' },
			{ su: 'kalimah', id: 'kalimat', register: 'netral', class: 'barang' },
			{ su: 'pananya', id: 'pertanyaan', register: 'netral', class: 'barang' },
			{ su: 'paguneman', id: 'percakapan, dialog', register: 'netral', class: 'barang' },
			{ su: 'dongéng', id: 'dongeng', register: 'netral', class: 'barang' },
			{ su: 'carita pondok', id: 'cerita pendek', register: 'netral', alt: 'carpon (singkatan)' },
			{ su: 'sajak', id: 'puisi bebas', register: 'netral', class: 'barang' },
			{ su: 'pupuh', id: 'tembang berpola dengan aturan baris dan suku kata', register: 'netral' },
			{ su: 'guguritan', id: 'karangan pendek berbentuk pupuh', register: 'netral' },
			{ su: 'kawih', id: 'lagu Sunda berirama tetap', register: 'netral' },
			{ su: 'kakawihan', id: 'lagu yang dinyanyikan anak saat bermain', register: 'netral' },
			{ su: 'pupujian', id: 'syair puji-pujian dan nasihat keagamaan', register: 'netral' },
			{ su: 'biantara', id: 'pidato', register: 'netral', class: 'barang' },
			{ su: 'kaulinan barudak', id: 'permainan anak', register: 'netral' },
			{ su: 'kecap anteuran', id: 'kata pengantar atau penguat kata lain', register: 'netral' },
			{ su: 'kecap rajékan', id: 'kata ulang', register: 'netral' },
			{ su: 'rarangkén tengah', id: 'sisipan (infiks)', register: 'netral' },
			{ su: 'undak-usuk basa', id: 'tingkatan bahasa', register: 'netral' }
		],
		sources: ['sd-kikd-2017', 'sd-pamekar-2', 'sd-pamekar-6']
	}
];
