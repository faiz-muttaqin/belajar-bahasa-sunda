/**
 * University stage offered as enrichment: K01 to K07, from docs/plans/jalur-pelajaran.md section
 * 3.5. The stage is metalanguage: it gives names and rules to patterns the learner already uses in
 * Dasar. Terms are `kenal` (to recognise), rules are `pola` (to understand once). Every rule here
 * restates a grammar point of `jenjang/kuliah.ts`, which was checked against its sources (PR #5,
 * docs/research/jenjang/kuliah.md), and cites the same sources. Like the school stages, a lesson
 * lists the curriculum units it covers (each of the 12 units exactly once; a unit test checks it)
 * and points at material that already exists; nothing is copied.
 */
import type { Lesson, PolaBlock } from './types.js';

/** One pattern block that points at grammar points and states the rule in a sentence. */
function pola(
	title: string,
	grammarIds: string[],
	rule: string,
	sources: string[],
	more: Partial<Pick<PolaBlock, 'exceptions' | 'tentative'>> = {}
): PolaBlock {
	return { cara: 'pola', title, grammarIds, rule, sources, ...more };
}

const KURIKULUM = ['kuliah-upi-kurikulum', 'kuliah-unpad-pedoman'];
const TANPA_RUJUKAN =
	'Sumber utama arti dan contoh ini adalah artikel Wikipédia Sunda yang ditandai tanpa rujukan; cocokkan dengan buku tata bahasa bila perlu.';

export const kuliah: Lesson[] = [
	{
		id: 'k01',
		stage: 'kuliah',
		seq: 47,
		title: 'Bunyi dan aksara',
		canDo: [
			'membedakan é, e dan eu saat membaca dan mendengar',
			'membaca perubahan N- pada kata kerja (baca menjadi maca)',
			'mengenali nama tanda dalam Aksara Sunda'
		],
		requires: ['d12'],
		hafal: [],
		pola: [
			pola(
				'Tujuh vokal',
				['kuliah-vokal'],
				'Bahasa Sunda punya tujuh vokal: a, i, u, é, e (pepet), eu dan o; é, e dan eu masing-masing bunyi sendiri, jadi ka, ké, ke dan keu adalah suku kata yang berbeda.',
				['kuliah-enwiki-sundanese', 'kuliah-sudaryat-2005', 'kuliah-wiki-aksara-baku'],
				{
					exceptions: [
						{
							su: 'métode, métodeu',
							id: 'Vokal e pepet tidak muncul di akhir kata; kata serapan yang berakhir e dibaca dan ditulis eu.'
						}
					],
					tentative:
						'Lambang bunyi eu berbeda antarsumber (/ɨ/ atau [ɤ]); situs ini memakai /ɨ/ sebagai lambang fonem.'
				}
			),
			pola(
				'Konsonan dan suku kata',
				['kuliah-konsonan-engang'],
				'Konsonan asli Sunda ada 18, sedangkan f, v, q, z dan x hanya muncul di kata serapan (f dan v disesuaikan menjadi p); suku kata (engang) disusun dari vokal (V) dan konsonan (K): V, VK, KV, KVK, KKV, KKVK.',
				['kuliah-enwiki-sundanese', 'kuliah-sudaryat-2005']
			),
			pola(
				'Awalan N-',
				['kuliah-nasal-alomorf'],
				'Awalan N- berubah menurut huruf awal kata: m- di depan b dan p, n- di depan t, ng- di depan k dan vokal, ny- di depan c dan s, nga- di depan b, d, g, h, j, l, m, n, w, y dan nge- pada kata satu suku kata.',
				['kuliah-wiki-rk-n', 'kuliah-sudaryat-2005'],
				{
					exceptions: [
						{
							su: 'balik, ngabalik',
							id: 'Kata berawalan b lebih sering memakai nga- (ngabalik) daripada m-.'
						},
						{
							su: 'wétan, ngétan',
							id: 'Kata berawalan w kadang memakai ng-, tetapi lebih sering nga- (ngawuluku).'
						}
					],
					tentative: TANPA_RUJUKAN
				}
			)
		],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['kuliah-u-tata-sora', 'kuliah-u-aksara'],
		kenalThemeIds: ['kuliah-istilah-aksara'],
		note: 'Halaman ini membahas istilah dan bunyi, bukan tabel aksara.',
		sources: KURIKULUM
	},
	{
		id: 'k02',
		stage: 'kuliah',
		seq: 48,
		title: 'Pembentukan kata',
		canDo: [
			'membongkar kata Sunda yang panjang menjadi kata dasar dan rarangkén',
			'mengenali jenis rajékan dan kecap kantétan',
			'menebak arti kata turunan yang belum pernah dilihat'
		],
		requires: ['d12'],
		hafal: [],
		pola: [
			pola(
				'Awalan (rarangkén hareup)',
				['kuliah-rarangken-hareup'],
				'Awalan punya arti tetap: silih- berarti "saling" (silihtajong), ti- "tidak sengaja" (titajong), pada- "banyak yang" atau "sama-sama" (padabeunghar), pa- membentuk pelaku atau alat (patani, panakol) dan pi- membentuk hasil (piwuruk).',
				[
					'kuliah-wiki-rk-silih',
					'kuliah-wiki-rk-ti',
					'kuliah-wiki-rk-pada',
					'kuliah-wiki-rk-pa',
					'kuliah-wiki-rk-pi'
				],
				{
					exceptions: [
						{
							su: 'digawé, diajar',
							id: 'di- bukan hanya pasif: ia juga membentuk kata kerja aktif tertentu.'
						}
					]
				}
			),
			pola(
				'Sisipan (rarangkén tengah)',
				['kuliah-rarangken-tengah'],
				'Sisipan -ar- menambah arti "banyak" (barudak), -um- membentuk kata kerja (lumampah) dan -in- membentuk pasif hasil di ragam tulis dan lemes (tinulis, sinerat).',
				['kuliah-wiki-rk-ar', 'kuliah-wiki-rk-um', 'kuliah-wiki-rk-in'],
				{
					exceptions: [
						{
							su: 'lieur, lalieur',
							id: '-ar- menjadi -al- bila kata dasar berawalan l atau berakhiran r (bageur, balageur); ar- di depan vokal (arasup) dan ra- pada kata satu suku kata (racleng).'
						}
					]
				}
			),
			pola(
				'Akhiran (rarangkén tukang)',
				['kuliah-rarangken-tukang'],
				'-keun membentuk perintah pasif seperti -kan Indonesia (alungkeun), -eun berarti "yang akan atau bisa di-" (dahareun) atau letak (hareupeun), -an punya banyak arti (tempat: kuburan, hasil: tulisan) dan -na menandai milik orang ketiga (imahna).',
				['kuliah-wiki-rk-an', 'kuliah-wiki-rk-eun', 'kuliah-wiki-rk-keun', 'kuliah-wiki-rk-na'],
				{
					exceptions: [
						{
							su: 'bawaeunana, duanana',
							id: '-na menjadi -ana setelah -eun, -an dan -keun, dan -nana pada dua dan éta.'
						}
					]
				}
			),
			pola(
				'Dua rarangkén bersama (rarangkén barung)',
				['kuliah-rarangken-barung'],
				'Dua rarangkén yang dipakai bersama membentuk arti baru: ka-...-an (kaéndahan, kacopétan), pa-...-an untuk tempat (pasawahan), pang-...-keun "tolong lakukan untuk" dan pi-...-eun "calon, bakal".',
				[
					'kuliah-sudaryat-2005',
					'kuliah-wiki-rk-ka-an',
					'kuliah-wiki-rk-pa-an',
					'kuliah-wiki-rk-pang-keun',
					'kuliah-wiki-rk-pi-eun'
				]
			),
			pola(
				'Kata ulang (rajékan)',
				['kuliah-rajekan'],
				'Dwipurwa mengulang suku awal (tatajong), dwimurni mengulang seluruh kata (imah-imah), dwiréka mengulang dengan perubahan bunyi (tulas-tulis) dan trilingga mengulang tiga kali (dar-dér-dor).',
				['kuliah-sudaryat-2005', 'kuliah-wiki-rajekan', 'kuliah-wikt-dwipurwa'],
				{
					exceptions: [
						{
							su: 'tangga, tatangga',
							id: 'Dwipurwa bisa mengubah arti (tetangga), bukan hanya mengulang; dihafal per kata.'
						}
					],
					tentative:
						'Sumber memakai nama berbeda: Kamus Élmuning menaruh dwimurni dan dwiréka di bawah dwilingga, Wiktionary menaruh dwilingga di bawah dwimurni.'
				}
			),
			pola(
				'Kata majemuk (kecap kantétan)',
				['kuliah-kantetan'],
				'Kecap kantétan punya arti sendiri yang bisa berbeda dari arti unsurnya (amis budi berarti ramah, bukan "budinya manis"); unsurnya tidak bisa disisipi kata lain dan urutannya tidak bisa dibalik (gedé hulu berbeda dengan hulu gedé).',
				['kuliah-wiki-kantetan', 'kuliah-sudaryat-2005'],
				{
					tentative:
						'Label rakitan dalit dan rakitan anggang dipakai terbalik antarsumber, jadi pegang contohnya, bukan labelnya.'
				}
			),
			pola(
				'Kata singkat (kecap wancahan)',
				['kuliah-wancahan'],
				'Kecap wancahan memendekkan kata atau ungkapan: membuang bagian kata (umilu menjadi milu), singkatan yang dibaca huruf demi huruf (RRI), akronim yang dibaca sebagai kata (Depkes) dan kata yang mengambil suku penting dari frasa (comro dari oncom di jero).',
				['kuliah-sudaryat-2005', 'kuliah-wiki-kecap']
			),
			pola(
				'Kelas kata',
				['kuliah-warna-kecap'],
				'Kata penuh (kecap lulugu) bisa diuji: kecap barang bisa didahului bilangan (lima imah), kecap pagawéan bisa didahului bari (bari lumpat) dan kecap sipat bisa diikuti pisan (bageur pisan); kata tugas (kecap pancén) menjalankan fungsi gramatikal.',
				['kuliah-wiki-kecap', 'kuliah-wiki-kekecapan', 'kuliah-sudaryat-2005']
			)
		],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['kuliah-u-morfologi', 'kuliah-u-warna-kecap'],
		kenalThemeIds: ['kuliah-istilah-sora-kecap'],
		note: 'Latihan rajékan di bawah juga dipakai di S10.',
		sources: KURIKULUM
	},
	{
		id: 'k03',
		stage: 'kuliah',
		seq: 49,
		title: 'Kalimat',
		canDo: [
			'menandai jejer, caritaan, obyék, panglengkep dan katerangan',
			'membedakan frasa, klausa dan kalimat tunggal atau majemuk',
			'membentuk kalimat tanya dan kalimat pasif'
		],
		requires: ['d12'],
		hafal: [],
		pola: [
			pola(
				'Frasa',
				['kuliah-frasa'],
				'Frasa adalah dua kata atau lebih yang tidak predikatif; frasa éndoséntris berperilaku seperti salah satu unsurnya (budak pinter), sedangkan frasa éksoséntris tidak punya inti yang bisa berdiri sendiri (ka Mesir).',
				['kuliah-wiki-frasa', 'kuliah-sudaryat-2005']
			),
			pola(
				'Klausa',
				['kuliah-klausa'],
				'Klausa terdiri atas jejer (subjek) dan caritaan (predikat), boleh ditambah obyék, panglengkep dan katerangan; caritaan bisa berupa frasa barang, jadi kalimat Sunda tidak memakai kata "adalah".',
				[
					'kuliah-sudaryat-2009-klausa',
					'kuliah-sudaryat-2005',
					'kuliah-wiki-klausa',
					'kuliah-wikt-jejer'
				]
			),
			pola(
				'Kalimat tunggal dan majemuk',
				['kuliah-kalimah-salancar-ngantet'],
				'Kalimah salancar punya satu klausa; kalimah ngantét punya dua klausa atau lebih, sederajat (satata: jeung, tapi, atawa) atau bertingkat (sumélér: klausa lulugu dan klausa sélér).',
				['kuliah-wiki-kalimah', 'kuliah-sudaryat-2005']
			),
			pola(
				'Berita, tanya, perintah, seru',
				['kuliah-kalimah-fungsi'],
				'Menurut fungsinya ada kalimah wawaran, pananya, paréntah dan panyeluk; pertanyaan dibuat dengan mengubah lentong, menambah naha enya di depan, membalik J C menjadi C J, memakai kata tanya, atau menambah lain? (lemes: sanés?) di akhir.',
				['kuliah-wiki-kalimah', 'kuliah-sudaryat-2005'],
				{
					tentative:
						'Wikipédia memasukkan pangharepan ke kalimah paréntah, Kamus Élmuning memisahkannya.'
				}
			),
			pola(
				'Kalimat pasif',
				['kuliah-kalimah-pasif'],
				'Dalam kalimah dipigawé jejer menjadi penderita: di- dengan pelaku ku (dibeuli ku Titi), ka- untuk kejadian tidak sengaja (katincak) dan ka-...-an untuk "terkena" (kacopétan).',
				['kuliah-wiki-kalimah', 'kuliah-sudaryat-2005', 'kuliah-wiki-rk-di', 'kuliah-wiki-rk-ka']
			)
		],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['kuliah-u-sintaksis'],
		kenalThemeIds: ['kuliah-istilah-kalimah-harti'],
		sources: KURIKULUM
	},
	{
		id: 'k04',
		stage: 'kuliah',
		seq: 50,
		title: 'Makna dan kamus',
		canDo: [
			'membedakan makna kamus dan makna kiasan',
			'mengenali sinonim, antonim, homonim dan polisemi',
			'mengenali jenis kamus Sunda dan kamus-kamus lama'
		],
		requires: ['d12'],
		hafal: [],
		pola: [
			pola(
				'Jenis makna dan relasi makna',
				['kuliah-harti'],
				'Harti léksikal adalah makna kata seperti di kamus dan harti gramatikal muncul dari pertemuan unsur; harti saujratna langsung dan harti injeuman kiasan; relasi makna antara lain kecap saharti (sinonim), kecap sabalikna (antonim), kecap sangaran (homonim) dan kecap anékaharti (polisemi).',
				['kuliah-sudaryat-2005', 'kuliah-wiki-kekecapan']
			),
			pola(
				'Perubahan makna',
				['kuliah-harti'],
				'Makna kata bisa meluas (ngajembaran: bapa menjadi juga sapaan lelaki terhormat) atau menyempit (ngaheureutan: sarjana menjadi gelar perguruan tinggi).',
				['kuliah-sudaryat-2005']
			)
		],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['kuliah-u-semantik', 'kuliah-u-leksikografi'],
		note: 'Unit leksikografi (kamus Sunda dari Rigg sampai LBSS) hanya dibaca di halaman Jenjang; tidak ada aturan yang perlu dihafal.',
		sources: KURIKULUM
	},
	{
		id: 'k05',
		stage: 'kuliah',
		seq: 51,
		title: 'Tatakrama dan sosiolinguistik',
		canDo: [
			'menjelaskan tingkat tutur sebagai sistem, bukan daftar kata',
			'membedakan lemes untuk diri sendiri dan lemes untuk orang lain',
			'memilih kata ganti menurut tingkat tutur'
		],
		requires: ['d12'],
		hafal: [],
		pola: [
			pola(
				'Tatakrama basa',
				['kuliah-tatakrama-ragam'],
				'Ragam dipilih menurut yang berbicara, yang diajak bicara dan yang dibicarakan; sejak Kongres Basa Sunda 1988 dikenal basa hormat (lemes) dan basa loma; lemes keur ka sorangan merendahkan diri sendiri dan lemes keur ka batur meninggikan orang lain.',
				[
					'kuliah-wiki-tatakrama',
					'kuliah-enwiki-sundanese',
					'kuliah-sudaryat-2005',
					'kuliah-wiki-polemik'
				],
				{
					exceptions: [
						{
							su: 'imah, rorompok, bumi',
							id: 'imah (loma), rorompok (rumah sendiri, lemes) dan bumi (rumah orang lain, lemes): kata lemes dihafal per kata.'
						}
					]
				}
			),
			pola(
				'Kata ganti menurut tingkat tutur',
				['kuliah-kecap-gaganti'],
				'Kata ganti dibedakan menurut orang, jumlah dan tingkat tutur: abdi (lemes) dan kuring (loma) untuk "saya", anjeun (lemes) dan manéh (loma) untuk "kamu", anjeunna atau mantenna (lemes) dan manéhna (loma) untuk "dia".',
				['kuliah-wiki-kecap', 'kuliah-sudaryat-2005'],
				{
					exceptions: [
						{
							su: 'aing, sia',
							id: 'aing dan sia adalah bentuk kasar.'
						}
					]
				}
			)
		],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['kuliah-u-tatakrama-pragmatik', 'kuliah-u-sosiolinguistik'],
		kenalThemeIds: ['kuliah-istilah-tatakrama-sosling'],
		sources: KURIKULUM
	},
	{
		id: 'k06',
		stage: 'kuliah',
		seq: 52,
		title: 'Dialek',
		canDo: [
			'menyebut dialek utama bahasa Sunda dan wilayahnya',
			'mengenali ciri dialek Banten dan Indramayu',
			'memahami mengapa bahasa sekolah memakai dialek Priangan'
		],
		requires: ['d12'],
		hafal: [],
		pola: [
			pola(
				'Dialek dan wilayahnya',
				['kuliah-dialek'],
				'Dialek Sunda dibagi menurut wilayah (Baduy, barat, utara, selatan atau Priangan, tengah timur, timur laut, tenggara); Priangan menjadi dasar bahasa sekolah, dialek Banten tidak memakai tingkat tutur dan punya kosakata sendiri (jasa untuk pisan, gati untuk hésé), dan dialek Indramayu tidak mengenal [h] dan [eu].',
				[
					'kuliah-enwiki-sundanese',
					'kuliah-enwiki-banten',
					'kuliah-metahum-2025-indramayu',
					'kuliah-sudaryat-2005'
				],
				{
					tentative:
						'Pembakuan bahasa Sunda disebut tahun 1912 oleh Kamus Élmuning dan sekitar 1872 oleh Akhmad dan Hidayana (2025); kedua tahun belum diselaraskan.'
				}
			)
		],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['kuliah-u-dialektologi'],
		sources: KURIKULUM
	},
	{
		id: 'k07',
		stage: 'kuliah',
		seq: 53,
		title: 'Sastra buhun dan wacana',
		canDo: [
			'mengenali bentuk sastra Sunda lama: carita pantun, wawacan, pupuh dan sisindiran',
			'mengenali istilah gaya basa dan wacana',
			'tahu naskah Sunda kuna yang dikutip buku'
		],
		requires: ['d12'],
		hafal: [],
		pola: [],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['kuliah-u-sastra-buhun', 'kuliah-u-wacana-rineka-basa'],
		kenalThemeIds: ['kuliah-istilah-sastra', 'kuliah-istilah-kalimah-harti'],
		note: 'Halaman ini berisi istilah untuk dikenali saat membaca; tidak ada aturan yang perlu dihafal.',
		sources: KURIKULUM
	}
];
