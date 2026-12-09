/**
 * School stages offered as enrichment: SD (S01 to S10), SMP (M01 to M06) and SMA (A01 to A08),
 * from docs/plans/jalur-pelajaran.md section 3.5. They follow the curriculum for native speakers
 * (reading, writing, literature), so their value here is thematic vocabulary and readable texts,
 * not speaking. A lesson lists the curriculum units it covers (every SD, SMP and SMA unit is
 * covered exactly once; a unit test checks it), whole vocabulary themes, and pattern blocks that
 * point at grammar points already on the site. Nothing is copied.
 */
import type { Lesson, PolaBlock } from './types.js';

const NEGASI = ['wikipedia-sundanese', 'mamikos-kalimat', 'mojok-partikel', 'haibunda-110'];
const ASPEK = ['arifin-2016-undak-usuk', 'mamikos-kalimat', 'haibunda-110'];
const HUBUNG = ['arifin-2016-undak-usuk', 'wikipedia-sundanese', 'mamikos-kalimat'];
const TANYA = ['haibunda-110', 'mamikos-kalimat', 'wikipedia-sundanese'];
const PERINTAH = ['mamikos-kalimat', 'detik-lemes-30'];
const DI_KA = ['kuliah-wiki-rk-di', 'kuliah-wiki-rk-ka'];
const KALIMAH = ['kuliah-wiki-kalimah', 'kuliah-sudaryat-2005'];

/** One pattern block that points at a grammar point and states the rule in a sentence. */
function pola(
	title: string,
	grammarIds: string[],
	rule: string,
	sources: string[],
	more: Partial<Pick<PolaBlock, 'exceptions' | 'tentative'>> = {}
): PolaBlock {
	return { cara: 'pola', title, grammarIds, rule, sources, ...more };
}

const RULES = {
	aspek: pola(
		'Penanda waktu',
		['aspek'],
		'Kata kerja Sunda tidak berubah menurut waktu; dipasang kata bantu di depannya: keur (sedang), geus (sudah), rék (akan), can (belum).',
		ASPEK
	),
	penghubung: pola(
		'Menyambung klausa',
		['penghubung'],
		'Kata hubung menyambung dua klausa: jeung (dan), tapi (tetapi), sabab (sebab), lamun (kalau), sanggeus (sesudah), saméméh (sebelum).',
		HUBUNG
	),
	negasi: pola(
		'Ingkar',
		['negasi'],
		'teu atau henteu menyangkal kata kerja dan sifat, lain menyangkal kata benda, ulah atau tong berarti "jangan".',
		NEGASI,
		{
			exceptions: [
				{ su: 'lain dahar, tapi nginum', id: 'lain juga dipakai untuk mengoreksi kata kerja.' }
			]
		}
	),
	perintah: pola(
		'Perintah dan ajakan',
		['perintah-ajakan'],
		'Pembuka (geura, cing, hayu, mangga) lalu kata kerja lalu penutup (heula, atuh).',
		PERINTAH
	),
	tanya: pola(
		'Kata tanya',
		['kalimat-tanya'],
		'Kata tanya boleh di awal atau di akhir kalimat; pertanyaan ya atau tidak cukup dengan intonasi.',
		TANYA
	),
	diKa: pola(
		'Di- dan ka-',
		['di-ka'],
		'di- membentuk pasif tanpa mengubah bunyi (dibaca); ka- membentuk pasif tidak sengaja (katincak).',
		DI_KA,
		{
			exceptions: [
				{
					su: 'digawé, diajar',
					id: 'di- juga membentuk kata kerja aktif; di kata depan ditulis terpisah.'
				}
			]
		}
	),
	pasif: pola(
		'Kalimat pasif',
		['kuliah-kalimah-pasif'],
		'Kalimat pasif memakai di- dengan pelaku ku (dibeuli ku Titi), ka- untuk kejadian tidak sengaja (katincak) dan ka-...-an untuk "terkena" (kacopétan).',
		KALIMAH
	),
	tunggalMajemuk: pola(
		'Kalimat tunggal dan majemuk',
		['kuliah-kalimah-salancar-ngantet'],
		'Kalimat tunggal (salancar) punya satu klausa; kalimat majemuk (ngantét) punya dua klausa atau lebih, sederajat (satata: jeung, tapi, atawa) atau bertingkat (sumélér: induk dan anak kalimat).',
		KALIMAH
	),
	jamakAr: pola(
		'Sisipan -ar- dan rajékan',
		['jamak-ar', 'kuliah-rarangken-tengah', 'kuliah-rajekan'],
		'Sisipan -ar- disisipkan setelah konsonan pertama dan berarti "banyak" (budak, barudak); rajékan mengulang kata: dwipurwa mengulang suku awal (tatajong), dwimurni seluruh kata (imah-imah), trilingga tiga kali dengan perubahan vokal (dar-dér-dor).',
		[
			'kuliah-wiki-rk-ar',
			'wikipedia-sundanese',
			'kuliah-sudaryat-2005',
			'kuliah-wiki-rajekan',
			'kuliah-wikt-dwipurwa'
		],
		{
			exceptions: [
				{
					su: 'curiga, caruriga',
					id: 'Bila r ada di awal suku kata berikutnya, sisipannya tetap -ar-.'
				},
				{
					su: 'tangga, tatangga',
					id: 'Dwipurwa bisa mengubah arti (tetangga), bukan hanya mengulang; dihafal per kata.'
				}
			]
		}
	)
};

export const sekolah: Lesson[] = [
	// ------------------------------------------------------------------------------------ SD
	{
		id: 's01',
		stage: 'sd',
		seq: 23,
		title: 'Diri, badan, kesehatan',
		canDo: [
			'menyebut anggota badan dan memperkenalkan diri',
			'memahami teks dan percakapan tentang hidup bersih dan sehat',
			'mengenali istilah pelajaran SD yang dipakai di buku'
		],
		requires: ['d12'],
		hafal: [],
		pola: [],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sd-u-i-1', 'sd-u-ii-5', 'sd-u-v-4', 'sd-u-vi-6', 'sd-u-iii-5'],
		themeIds: ['tubuh'],
		kenalThemeIds: ['sd-istilah'],
		sources: ['sd-pamekar-1', 'sd-pamekar-2']
	},
	{
		id: 's02',
		stage: 'sd',
		seq: 24,
		title: 'Keluarga, rumah, kegiatan harian',
		canDo: [
			'menceritakan keluarga dan kegiatan sehari-hari',
			'memahami teks tentang tugas harian, lingkungan bersih dan daerah tempat tinggal'
		],
		requires: ['d12'],
		hafal: [],
		pola: [],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sd-u-i-2', 'sd-u-i-3', 'sd-u-i-4', 'sd-u-ii-3', 'sd-u-iv-8', 'sd-u-i-6'],
		themeIds: ['kata-kerja', 'uu-k-inti', 'tempat'],
		sources: ['sd-pamekar-1', 'sd-pamekar-2']
	},
	{
		id: 's03',
		stage: 'sd',
		seq: 25,
		title: 'Hewan',
		canDo: [
			'menyebut hewan, anak hewan, suara hewan, burung, serangga dan ikan',
			'memahami teks, sajak dan pupuh tentang hewan'
		],
		requires: ['d12'],
		hafal: [],
		pola: [],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sd-u-i-7', 'sd-u-ii-7', 'sd-u-iii-1', 'sd-u-iv-3', 'sd-u-vi-1'],
		themeIds: ['alam-sato', 'alam-anak-sato', 'alam-sora-sato', 'alam-manuk-serangga', 'alam-lauk'],
		sources: ['sd-pamekar-1', 'sd-kikd-2017']
	},
	{
		id: 's04',
		stage: 'sd',
		seq: 26,
		title: 'Tumbuhan, buah, makanan',
		canDo: [
			'menyebut tumbuhan, buah, sayuran, bumbu dan makanan',
			'memahami teks tentang merawat tumbuhan dan makanan sehat tradisional'
		],
		requires: ['d12'],
		hafal: [],
		pola: [],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sd-u-ii-2', 'sd-u-v-6', 'sd-u-v-7'],
		themeIds: ['alam-tutuwuhan', 'alam-bungbuahan', 'alam-sayuran-bungbu', 'makanan'],
		sources: ['sd-pamekar-2', 'sd-kikd-2017']
	},
	{
		id: 's05',
		stage: 'sd',
		seq: 27,
		title: 'Cuaca, musim, alam',
		canDo: [
			'menyebut cuaca, musim, bentang alam, waktu dan warna',
			'memahami teks, kakawihan dan sajak tentang peristiwa alam'
		],
		requires: ['d12'],
		hafal: [],
		pola: [],
		dialogueIds: ['cuaca'],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sd-u-i-8', 'sd-u-ii-6', 'sd-u-iii-3', 'sd-u-iv-6', 'sd-u-v-2'],
		themeIds: ['alam-cuaca-usum', 'alam-bentang', 'alam-wanci', 'alam-warna'],
		sources: ['sd-pamekar-1', 'sd-kikd-2017']
	},
	{
		id: 's06',
		stage: 'sd',
		seq: 28,
		title: 'Pengalaman dan cerita',
		canDo: [
			'memahami dan menceritakan pengalaman sendiri',
			'memakai kata waktu dan penghubung dalam cerita pendek'
		],
		requires: ['d12'],
		hafal: [],
		pola: [RULES.aspek, RULES.penghubung],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sd-u-i-5', 'sd-u-ii-4', 'sd-u-iii-2'],
		themeIds: ['waktu', 'perasaan'],
		sources: ['sd-pamekar-1', 'sd-pamekar-2', 'sd-kikd-2017']
	},
	{
		id: 's07',
		stage: 'sd',
		seq: 29,
		title: 'Hidup rukun dan perilaku',
		canDo: [
			'memahami teks dan percakapan tentang hidup rukun, gotong royong dan berperilaku baik',
			'mengenali ingkar dan perintah dalam pesan sehari-hari'
		],
		requires: ['d12'],
		hafal: [],
		pola: [RULES.negasi, RULES.perintah],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sd-u-ii-1', 'sd-u-ii-8', 'sd-u-iii-4', 'sd-u-iii-6', 'sd-u-iii-8', 'sd-u-iv-1'],
		themeIds: ['perasaan', 'kata-sifat'],
		sources: ['sd-pamekar-2', 'sd-kikd-2017']
	},
	{
		id: 's08',
		stage: 'sd',
		seq: 30,
		title: 'Permainan, kawih, pupuh',
		canDo: [
			'mengenali bentuk kakawihan, kawih dan guguritan',
			'mengenali kata anteuran dan istilah seni yang dipakai di buku'
		],
		requires: ['d12'],
		hafal: [],
		pola: [],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sd-u-v-1', 'sd-u-v-3'],
		kenalThemeIds: ['ant-pagawean-lanjutan', 'sd-istilah'],
		sources: ['sd-kikd-2017']
	},
	{
		id: 's09',
		stage: 'sd',
		seq: 31,
		title: 'Pekerjaan, hemat, bangsa',
		canDo: [
			'memahami teks tentang pekerjaan, hemat energi, wirausaha, globalisasi dan kebanggaan sebagai bangsa',
			'menyambung kalimat dan mengajukan pertanyaan dalam wawancara'
		],
		requires: ['d12'],
		hafal: [],
		pola: [RULES.penghubung, RULES.tanya],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: [
			'sd-u-iii-7',
			'sd-u-iv-2',
			'sd-u-iv-4',
			'sd-u-iv-7',
			'sd-u-v-5',
			'sd-u-vi-4',
			'sd-u-vi-5'
		],
		themeIds: ['kerja-harian', 'balanja-duit'],
		note: 'Tema pekerjaan dan uang memakai kosakata sapopoé; tema lain di tahap ini tidak dihafal.',
		sources: ['sd-kikd-2017', 'sd-pamekar-6']
	},
	{
		id: 's10',
		stage: 'sd',
		seq: 32,
		title: 'Tokoh dan pembentukan kata',
		canDo: [
			'memahami teks biografi tokoh Sunda dan persatuan dalam perbedaan',
			'mengenali sisipan, kata ulang (rajékan) dan di-/ka- dalam kata'
		],
		requires: ['d12'],
		hafal: [],
		pola: [RULES.jamakAr, RULES.diKa],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sd-u-iv-5', 'sd-u-vi-2', 'sd-u-vi-3'],
		themeIds: [],
		note: 'Latihan -ar- dan rajékan ada di bagian "Latih polanya".',
		sources: ['sd-kikd-2017', 'sd-pamekar-6']
	},
	// ----------------------------------------------------------------------------------- SMP
	{
		id: 'm01',
		stage: 'smp',
		seq: 33,
		title: 'Percakapan dan memandu acara',
		canDo: [
			'menyapa, memperkenalkan diri, berpamitan, minta izin, berterima kasih dan minta maaf dalam paguneman',
			'mengenali bahasa pemandu acara yang resmi dan santai'
		],
		requires: ['d12'],
		hafal: [],
		pola: [RULES.perintah],
		dialogueIds: ['di-sakola'],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['smp-u-vii-1', 'smp-u-viii-5', 'smp-u-ix-1'],
		themeIds: ['uu-k-sapaan'],
		kenalThemeIds: ['smp-istilah'],
		sources: ['smp-kikd-2017']
	},
	{
		id: 'm02',
		stage: 'smp',
		seq: 34,
		title: 'Pengalaman dan laporan',
		canDo: [
			'memahami cerita pengalaman pribadi, cerita perjalanan dan laporan perjalanan',
			'memakai kata waktu, kata tempat dan penghubung dalam laporan'
		],
		requires: ['d12'],
		hafal: [],
		pola: [RULES.aspek, RULES.penghubung],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['smp-u-vii-4', 'smp-u-vii-8', 'smp-u-viii-7'],
		themeIds: ['waktu', 'tempat'],
		sources: ['smp-kikd-2017']
	},
	{
		id: 'm03',
		stage: 'smp',
		seq: 35,
		title: 'Permainan, iklan, berita',
		canDo: [
			'mengenali jenis dan susunan iklan layanan masyarakat dan teks berita',
			'mengenali kalimat pasif dan kalimat ingkar dalam teks'
		],
		requires: ['d12'],
		hafal: [],
		pola: [RULES.pasif, RULES.diKa, RULES.negasi],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['smp-u-vii-2', 'smp-u-vii-3', 'smp-u-viii-2'],
		themeIds: [],
		sources: ['smp-kikd-2017']
	},
	{
		id: 'm04',
		stage: 'smp',
		seq: 36,
		title: 'Cerita dan sastra prosa',
		canDo: [
			'menangkap nilai dalam dongéng sasakala',
			'mengenali unsur carita pondok, drama dan novel remaja',
			'mengenali istilah sastra yang dipakai di buku'
		],
		requires: ['d12'],
		hafal: [],
		pola: [],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['smp-u-vii-5', 'smp-u-viii-8', 'smp-u-ix-4', 'smp-u-ix-5'],
		kenalThemeIds: ['smp-istilah', 'alam-bentang'],
		sources: ['smp-kikd-2017']
	},
	{
		id: 'm05',
		stage: 'smp',
		seq: 37,
		title: 'Puisi dan lagu',
		canDo: [
			'mengenali unsur sajak, pupujian, rumpaka kawih, guguritan dan sisindiran',
			'mengenali istilah puisi yang dipakai di buku'
		],
		requires: ['d12'],
		hafal: [],
		pola: [],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['smp-u-vii-6', 'smp-u-vii-7', 'smp-u-viii-1', 'smp-u-viii-3', 'smp-u-viii-4'],
		kenalThemeIds: ['smp-istilah'],
		sources: ['smp-kikd-2017']
	},
	{
		id: 'm06',
		stage: 'smp',
		seq: 38,
		title: 'Budaya dan kekayaan bahasa',
		canDo: [
			'memahami artikel tentang seni budaya dan kampung adat Sunda',
			'mengenali bahasa Sunda di media sosial dan babasan yang sering dipakai'
		],
		requires: ['d12'],
		hafal: [{ cara: 'hafal', title: 'Babasan', items: [{ type: 'idiom', id: 'bp-amis-budi' }] }],
		pola: [RULES.tunggalMajemuk],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['smp-u-viii-6', 'smp-u-ix-2', 'smp-u-ix-3'],
		kenalThemeIds: ['gaul-chat', 'gaul-kecap', 'gaul-singkatan'],
		note: 'Bahasa media sosial hanya dikenali; sebagian ungkapan itu kasar atau akrab dan tidak cocok untuk orang tua.',
		sources: ['smp-kikd-2017']
	},
	// ----------------------------------------------------------------------------------- SMA
	{
		id: 'a01',
		stage: 'sma',
		seq: 39,
		title: 'Biantara dan pemandu acara',
		canDo: [
			'mengenali ragam pidato, susunannya dan bahasa yang pantas',
			'mengenali bahasa pemandu acara resmi'
		],
		requires: ['d12'],
		hafal: [],
		pola: [],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sma-u-x-1', 'sma-u-xii-5'],
		themeIds: ['uu-k-sapaan'],
		kenalThemeIds: ['sma-istilah'],
		sources: ['sma-pamekar-10', 'sma-pamekar-12']
	},
	{
		id: 'a02',
		stage: 'sma',
		seq: 40,
		title: 'Paguneman, wawancara, tatakrama',
		canDo: [
			'menyusun dan memahami percakapan dan wawancara dengan sopan',
			'memilih kata ganti dan ragam menurut siapa yang berbicara, diajak bicara dan dibicarakan'
		],
		requires: ['d12'],
		hafal: [],
		pola: [
			pola(
				'Tatakrama basa',
				['kuliah-tatakrama-ragam'],
				'Ragam dipilih menurut yang berbicara, yang diajak bicara dan yang dibicarakan; kata lemes dibagi dua arah: untuk diri sendiri (merendah) dan untuk orang lain (meninggikan).',
				['kuliah-wiki-tatakrama', 'kuliah-sudaryat-2005'],
				{
					exceptions: [
						{
							su: 'basa kasar',
							id: 'Dipakai saat marah atau kepada hewan dan tidak termasuk tatakrama; Kongres Basa Sunda 1988 menyederhanakan tingkat menjadi basa hormat dan basa loma.'
						}
					]
				}
			),
			pola(
				'Kata ganti menurut tingkat',
				['kuliah-kecap-gaganti'],
				'Kata ganti dibedakan menurut orang dan tingkat tutur: untuk "saya" abdi (lemes), kuring atau urang (loma), aing (kasar); untuk "kamu" anjeun (lemes), manéh (loma), sia (kasar).',
				['kuliah-wiki-kecap', 'kuliah-sudaryat-2005'],
				{
					exceptions: [
						{
							su: 'anjeunna, manéhna, aranjeun, maranéh',
							id: 'Orang ketiga: anjeunna (lemes) dan manéhna (loma); jamak orang kedua: aranjeun (lemes) dan maranéh (loma).'
						},
						{
							su: 'aing, sia',
							id: 'Kata kasar dikenali, tidak dipakai kepada orang yang dihormati.'
						}
					]
				}
			),
			RULES.tanya
		],
		dialogueIds: ['wanohkeun-diri'],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sma-u-x-2', 'sma-u-xi-7'],
		themeIds: ['kata-ganti'],
		sources: ['sma-pamekar-10', 'sma-pamekar-11']
	},
	{
		id: 'a03',
		stage: 'sma',
		seq: 41,
		title: 'Biografi dan artikel',
		canDo: [
			'menganalisis unsur biografi, artikel dan berita',
			'mengenali frasa dan kalimat majemuk dalam teks'
		],
		requires: ['d12'],
		hafal: [],
		pola: [
			RULES.tunggalMajemuk,
			pola(
				'Frasa',
				['kuliah-frasa'],
				'Frasa adalah dua kata atau lebih yang tidak predikatif dan mengisi satu fungsi kalimat; pada frasa atributif penjelas umumnya di belakang inti (budak pinter).',
				['kuliah-wiki-frasa', 'kuliah-sudaryat-2005']
			),
			RULES.penghubung
		],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sma-u-x-3', 'sma-u-xi-6', 'sma-u-xii-3', 'sma-u-xi-8'],
		themeIds: [],
		sources: ['sma-pamekar-10', 'sma-pamekar-11', 'sma-pamekar-12']
	},
	{
		id: 'a04',
		stage: 'sma',
		seq: 42,
		title: 'Aksara Sunda',
		canDo: [
			'membaca dan menulis aksara Sunda serta mengenal sejarahnya',
			'membedakan é, e dan eu dalam tulisan'
		],
		requires: ['d12'],
		hafal: [],
		pola: [
			pola(
				'Tujuh vokal',
				['kuliah-vokal'],
				'Ada tujuh vokal (a, i, u, é, e, eu, o) dan é, e serta eu dibedakan dalam tulisan.',
				['wikipedia-id-bahasa-sunda', 'wikipedia-sundanese'],
				{
					exceptions: [
						{
							su: 'é atau e',
							id: 'Ejaan tiap kata dihafal; huruf mana yang dipakai tidak bisa diturunkan dari aturan.'
						}
					]
				}
			)
		],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sma-u-x-4'],
		themeIds: ['kuliah-istilah-aksara'],
		note: 'Halaman ini membahas istilah dan bunyi, bukan tabel aksara.',
		sources: ['sma-pamekar-10', 'sma-modul-kkh']
	},
	{
		id: 'a05',
		stage: 'sma',
		seq: 43,
		title: 'Dongéng, wayang, carpon, novel',
		canDo: [
			'mengenal macam dongéng, carita wayang, carita pondok, novel dan carita pantun',
			'mengenali istilah sastra yang dipakai di buku'
		],
		requires: ['d12'],
		hafal: [],
		pola: [],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sma-u-x-5', 'sma-u-x-6', 'sma-u-x-7', 'sma-u-xi-4', 'sma-u-xii-2'],
		kenalThemeIds: ['sma-istilah'],
		sources: ['sma-pamekar-10', 'sma-pamekar-11', 'sma-pamekar-12']
	},
	{
		id: 'a06',
		stage: 'sma',
		seq: 44,
		title: 'Puisi dan tembang',
		canDo: [
			'mengenal guguritan, kawih, sajak, mantra dan wawacan',
			'mengenali istilah sastra yang dipakai di buku'
		],
		requires: ['d12'],
		hafal: [],
		pola: [],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sma-u-x-8', 'sma-u-xi-1', 'sma-u-xi-2', 'sma-u-xi-3', 'sma-u-xii-1'],
		kenalThemeIds: ['sma-istilah', 'kuliah-istilah-sastra'],
		sources: ['sma-pamekar-10', 'sma-pamekar-11', 'sma-pamekar-12']
	},
	{
		id: 'a07',
		stage: 'sma',
		seq: 45,
		title: 'Pakeman basa dan tarjamahan',
		canDo: [
			'memahami babasan dan paribasa serta makna kata (sinonim dan antonim)',
			'menerjemahkan teks ke dalam bahasa Sunda dengan wajar'
		],
		requires: ['d12'],
		hafal: [{ cara: 'hafal', title: 'Babasan', items: [{ type: 'idiom', id: 'bp-amis-daging' }] }],
		pola: [
			pola(
				'Makna kata',
				['kuliah-harti'],
				'Makna kata dibedakan: leksikal (seperti di kamus) dan gramatikal (dari imbuhan), langsung (denotatif) dan kiasan; relasi makna antara lain kecap saharti (sinonim) dan kecap sabalikna (antonim).',
				['kuliah-sudaryat-2005', 'kuliah-wiki-kekecapan']
			),
			pola(
				'Kelas kata',
				['kuliah-warna-kecap'],
				'Kelas kata dibagi dua kelompok: kecap lulugu (kata penuh yang bisa berubah bentuk) dan kecap pancén (kata tugas dengan kelas tertutup).',
				['kuliah-wiki-kecap', 'kuliah-sudaryat-2005']
			)
		],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sma-u-xi-5', 'sma-u-xii-4'],
		themeIds: [],
		sources: ['sma-pamekar-11', 'sma-pamekar-12']
	},
	{
		id: 'a08',
		stage: 'sma',
		seq: 46,
		title: 'Drama',
		canDo: ['mengenal ragam drama, mengapresiasinya dan memerankannya', 'mengenali istilah drama'],
		requires: ['d12'],
		hafal: [],
		pola: [],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: [] },
		unitIds: ['sma-u-xii-6'],
		themeIds: ['sma-istilah'],
		sources: ['sma-pamekar-12']
	}
];
