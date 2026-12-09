import type { Source, VocabTheme } from '../types.js';

/**
 * Basa Sunda gaul: what Sundanese looks like in chat, WhatsApp groups, comment
 * columns and memes today. Most sources are popular articles (Terminal Mojok,
 * detikJabar, Liputan6) plus two 2026 journal papers on social media Sundanese.
 * Many sources write without diacritics; spelling here is normalised to é and eu.
 * Examples marked "contoh disusun" were written for this site; the rest are
 * paraphrased from the article examples, not copied from user comments.
 * Every URL below was fetched and read on 2026-12-08.
 */
export const gaulSources: Source[] = [
	{
		id: 'gaul-awaliyah-2026',
		title:
			'Abbreviation of Sundanese in social media slang variations: a morphological study (Retorika 19(2), 2026)',
		url: 'https://ojs.unm.ac.id/retorika/article/download/85720/pdf',
		author: 'Mutia Awaliyah, Yayat Sudaryat, Usep Kuswari, Haris Santosa Nugraha (UPI)',
		note: '86 singkatan Sunda dari Instagram, Facebook, X dan WhatsApp: nasteung, hanupis, etpis, kumsi, kobe, darmaji, GWS, STMJ, kang/teh/wa/mang, akronim makanan.'
	},
	{
		id: 'gaul-ginanjar-2026',
		title: 'Dysphemism in Sundanese comment columns on social media news (RENTAS 5(1), 2026)',
		url: 'https://e-journal.uum.edu.my/index.php/rentas/article/download/29638/5227/111245',
		author: 'Pika Yestia Ginanjar, Riza Lupi Ardiati, Nani Darmayanti, Wagiati (Unpad)',
		note: 'Makian Sunda di kolom komentar Instagram dan X: sia, kehed, koplok, modar, bagong, kandel beungeut, teu baleg, pemakaian si sebelum nama.'
	},
	{
		id: 'gaul-wiktionary-aing',
		title: 'aing (Wiktionary)',
		url: 'https://en.wiktionary.org/wiki/aing',
		author: 'Wiktionary',
		note: 'aing = aku, label informal dan kasar; paling santai, dipakai terutama lelaki antar teman dekat.'
	},
	{
		id: 'gaul-wiktionary-sia',
		title: 'sia (Wiktionary)',
		url: 'https://en.wiktionary.org/wiki/sia',
		author: 'Wiktionary',
		note: 'sia = kamu, label kasar, dengan satu contoh kalimat.'
	},
	{
		id: 'gaul-wiktionary-goreng',
		title: 'goréng (Wiktionary)',
		url: 'https://en.wiktionary.org/wiki/gor%C3%A9ng',
		author: 'Wiktionary',
		note: 'goréng = jelek, buruk (loma; lemes awon), untuk membaca singkatan gorpat dan gordat.'
	},
	{
		id: 'gaul-mojok-slang-10',
		title: '10 kata slang dalam bahasa Sunda (Terminal Mojok, 2022)',
		url: 'https://mojok.co/terminal/10-kata-slang-dalam-bahasa-sunda/',
		author: 'Raden Muhammad Wisnu',
		note: 'harkos, kumsi, jangar, etpis, sanguan, asa teu kudu, darmaji, hardolin, culametan, gordes, dengan contoh.'
	},
	{
		id: 'gaul-mojok-singkatan-3',
		title: '3 singkatan bahasa Sunda yang biasa digunakan para Sundanese (Terminal Mojok, 2021)',
		url: 'https://mojok.co/terminal/3-singkatan-bahasa-sunda-yang-biasa-digunakan-para-sundanese/',
		author: 'Rahadian',
		note: 'sateh (sia téh), etpis (éta pisan), gobjing (goblog anjing) dengan nada pemakaiannya.'
	},
	{
		id: 'gaul-mojok-kamus-nyunda',
		title: 'Kamus bahasa Sunda yang perlu dipelajari biar kamu lebih nyunda (Terminal Mojok, 2020)',
		url: 'https://mojok.co/terminal/kamus-bahasa-sunda-yang-perlu-dipelajari-biar-kamu-lebih-nyunda/',
		author: 'Gilang Oktaviana Putra',
		note: '23 ungkapan loma: karhud, godin, wadul, mamantes, jongjon, wayahna, korét, H2C, rujit, cua, uyuhan, kukulutus, abong, kamerkaan.'
	},
	{
		id: 'gaul-mojok-celetukan',
		title: '3 celetukan bahasa Sunda yang paling menjengkelkan (Terminal Mojok, 2020)',
		url: 'https://mojok.co/terminal/3-celetukan-bahasa-sunda-yang-paling-menjengkelkan/',
		author: 'Muhammad Ridwansyah',
		note: 'teu apal, enya welah, kuma dinya; padanan sopan teu terang dan duka.'
	},
	{
		id: 'gaul-mojok-tidak-baik',
		title: 'Panduan belajar bahasa Sunda yang tidak baik dengan benar (Mojok, 2019)',
		url: 'https://mojok.co/pojokan/panduan-belajar-bahasa-sunda-yang-tidak-baik/',
		author: 'Nia Lavinia',
		note: 'Tingkat makian: dodol, belegug, ontohod, kehed, goblog; aing-sia hanya untuk teman sangat akrab.'
	},
	{
		id: 'gaul-mojok-pertemanan',
		title: 'Jenis-jenis hubungan pertemanan dalam bahasa Sunda (Terminal Mojok, 2021)',
		url: 'https://mojok.co/terminal/jenis-jenis-hubungan-pertemanan-dalam-bahasa-sunda/',
		author: 'Rahadian',
		note: 'baturan, réréncangan, balad, dulur (lur), sobat, kabogoh, dengan contoh.'
	},
	{
		id: 'gaul-mojok-gaskeun',
		title: 'Panduan pakai kata gaskeun dalam percakapan bahasa Sunda (Terminal Mojok, 2021)',
		url: 'https://mojok.co/terminal/panduan-pakai-kata-gaskeun-dalam-percakapan-bahasa-sunda/',
		author: 'Rahadian',
		note: 'gaskeun = gas + -keun: ajakan, pertanyaan konfirmasi, menyuruh menyetir.'
	},
	{
		id: 'gaul-mojok-tawa',
		title: 'Jenis-jenis tawa berdasarkan cara ketawa dalam bahasa Sunda (Terminal Mojok, 2021)',
		url: 'https://mojok.co/terminal/jenis-jenis-tawa-berdasarkan-cara-ketawa-dalam-bahasa-sunda/',
		author: 'Rahadian',
		note: 'seuri, nyakakak, cikikik, nyengir, barakatak, ceuleukeutek, nyalakatak.'
	},
	{
		id: 'gaul-mojok-istilah-15',
		title: '15 istilah bahasa Sunda yang sering digunakan sehari-hari (Terminal Mojok, 2022)',
		url: 'https://mojok.co/terminal/15-istilah-bahasa-sunda-yang-sering-digunakan-sehari-hari/',
		author: 'Erfransdo',
		note: 'kunaon, piraku, timana, aya-aya waé, horéam, tong sok api-api, tong asa-asa, dengan contoh.'
	},
	{
		id: 'gaul-mojok-iya',
		title:
			'Panduan menggunakan kata iya dalam bahasa Sunda dari yang halus hingga kasar (Terminal Mojok, 2025)',
		url: 'https://mojok.co/terminal/panduan-menggunakan-iya-dalam-bahasa-sunda/',
		author: 'Erfransdo',
		note: 'muhun (paling halus), enya (sebaya), heueuh (kasar, hanya teman akrab).'
	},
	{
		id: 'gaul-mojok-maneh',
		title: 'Penggunaan manéh dalam percakapan bahasa Sunda sehari-hari (Terminal Mojok, 2023)',
		url: 'https://mojok.co/terminal/penggunaan-maneh-dalam-percakapan-bahasa-sunda-sehari-hari/',
		author: 'Andri Saleh',
		note: 'Kapan manéh wajar dan kapan tidak; contoh "Ah, manéh mah aya-aya waé!" dan "kumaha manéh wé lah".'
	},
	{
		id: 'gaul-mojok-ungkapan',
		title: 'Ungkapan bahasa Sunda yang wajib diketahui penutur non-Sunda (Terminal Mojok, 2021)',
		url: 'https://mojok.co/terminal/ungkapan-bahasa-sunda-yang-wajib-diketahui-penutur-non-sunda/',
		author: 'Rahadian',
		note: 'Seruan emosi: edun, meni edun, adeuh, aing mah, euleuh-euleuh, ai manéh, yeuh.'
	},
	{
		id: 'gaul-mojok-susah-diartikan',
		title:
			'15 kosakata bahasa Sunda yang susah diartikan ke bahasa Indonesia (Terminal Mojok, 2023)',
		url: 'https://mojok.co/terminal/bahasa-sunda-yang-susah-diterjemahkan-ke-bahasa-indonesia/',
		author: 'Andri Saleh',
		note: 'jabaning, uyuhan, hag siah, euleuh, buricak burinong, cileupeung, tiseureuleu, tisoledat (dua halaman dibaca).'
	},
	{
		id: 'gaul-mojok-kasar-10',
		title:
			'10 kosakata bahasa Sunda yang sebenarnya kasar, tapi nggak disadari banyak orang (Terminal Mojok, 2024)',
		url: 'https://mojok.co/terminal/?p=277929',
		author: 'Erfransdo',
		note: 'aing, sia, beungeut sia, ngajedog (lebih halus: cicing), kata loma yang terdengar kasar ke orang tua.'
	},
	{
		id: 'gaul-mojok-aing',
		title: 'Penggunaan kata aing dalam bahasa Sunda untuk pemula (Terminal Mojok, 2021)',
		url: 'https://mojok.co/terminal/?p=99910',
		author: 'Raden Muhammad Wisnu',
		note: 'aing disamakan dengan "gue", hanya untuk teman sebaya; sapaan Kang.'
	},
	{
		id: 'gaul-mojok-aing-banten',
		title: 'Kata aing dan dia dalam bahasa Sunda Banten aslinya nggak kasar (Terminal Mojok, 2021)',
		url: 'https://mojok.co/terminal/?p=104507',
		author: 'Yovi Maulana',
		note: 'Opini: di Banten aing tidak dianggap kasar seperti di Priangan.'
	},
	{
		id: 'gaul-mojok-anjing-goblog',
		title: 'Penggunaan kata anjing dan goblog untuk percakapan bahasa Sunda (Terminal Mojok, 2021)',
		url: 'https://mojok.co/terminal/?p=106362',
		author: 'Rahadian',
		note: 'anjing bisa untuk emosi apa pun, goblog hanya emosi negatif; anjir dan anjrit lebih lunak.'
	},
	{
		id: 'gaul-mojok-anjing-emosi',
		title:
			'Penggunaan umpatan anjing berdasarkan tingkatan emosi dalam percakapan bahasa Sunda (Terminal Mojok, 2023)',
		url: 'https://mojok.co/terminal/?p=246763',
		author: 'Andri Saleh',
		note: 'Skala ajig, anjir, anying, anjing; siah sebagai penguat; contoh kalimat tiap tingkat.'
	},
	{
		id: 'gaul-mojok-panggilan-perempuan',
		title:
			'Panduan menggunakan panggilan eneng, teteh, ceuceu, dan nyai kepada perempuan Sunda (Terminal Mojok, 2021)',
		url: 'https://mojok.co/terminal/panduan-menggunakan-panggilan-eneng-teteh-ceuceu-dan-nyai-kepada-perempuan-sunda/',
		author: 'Raihan Rizkuloh Gantiar Putra',
		note: 'néng, tétéh, ceuceu (lebih loma dari tétéh), nyai (hati-hati konotasi kolonial).'
	},
	{
		id: 'gaul-mojok-panggilan-pria',
		title: 'Panggilan pria berdasarkan usia dalam bahasa Sunda (Terminal Mojok, 2021)',
		url: 'https://mojok.co/terminal/panggilan-pria-berdasarkan-usia-dalam-bahasa-sunda/',
		author: 'Rahadian',
		note: 'jang, yi (ayi), aa, akang: siapa memanggil siapa, dan mana yang lebih sopan.'
	},
	{
		id: 'gaul-mojok-panggilan-sayang',
		title: '3 panggilan sayang dalam bahasa Sunda buat pasangan (Terminal Mojok, 2022)',
		url: 'https://mojok.co/terminal/3-panggilan-sayang-dalam-bahasa-sunda/amp/',
		author: 'Raden Muhammad Wisnu',
		note: 'engkang, nyai/nyi, aa dan enéng sebagai panggilan pasangan.'
	},
	{
		id: 'gaul-mojok-20-kata',
		title:
			'20 kata bahasa Indonesia dan bahasa Sunda yang sama bunyinya tapi beda makna (Terminal Mojok, 2026)',
		url: 'https://mojok.co/terminal/20-kata-bahasa-indonesia-dan-bahasa-sunda-yang-bikin-bingung/',
		author: 'Acep Saepulloh',
		note: 'Kata kembar beda arti: duka, rusuh, mangga, tukang, waduk ("Waduk sia!").'
	},
	{
		id: 'gaul-detik-kasar-20',
		title: '20 kosakata kasar dalam bahasa Sunda, jangan sembarangan ucapkan (detikJabar, 2022)',
		url: 'https://www.detik.com/jabar/jabar-gaskeun/d-6326647/20-kosakata-kasar-dalam-bahasa-sunda-jangan-sembarangan-ucapkan',
		author: 'Tya Eka Yulianti',
		note: 'Daftar makian dengan contoh: anjing/anying, anjir, kehed, belegug, modar, koplok, lebok, hakan, halik, goblog, boloho, bebel, bagong.'
	},
	{
		id: 'gaul-cnn-aing-maneh',
		title: 'Aing-manéh dalam undak-usuk basa Sunda (CNN Indonesia, 2017)',
		url: 'https://www.cnnindonesia.com/edukasi/20171023150234-445-250340/aing-maneh-dalam-undak-usuk-basa-sunda',
		author: 'CNN Indonesia',
		note: 'aing kasar tetapi dipakai untuk rasa bangga ("Aing Sunda", "Aing Bobotoh Persib"); manéh loma.'
	},
	{
		id: 'gaul-liputan6-aing-maung',
		title: 'Apa arti aing maung yang berasal dari bahasa Sunda? (Liputan6, 2022)',
		url: 'https://www.liputan6.com/regional/read/5116285/apa-arti-aing-maung-yang-berasal-dari-bahasa-sunda',
		author: 'Natasa Kumalasah Putri',
		note: 'aing maung = saya harimau; kaitan dengan Persib dan Prabu Siliwangi; alternatif urang, kuring, déwék.'
	},
	{
		id: 'gaul-liputan6-hareudang',
		title: 'Hareudang artinya gerah, pahami makna dan bahasa Sunda lainnya (Liputan6, 2023)',
		url: 'https://www.liputan6.com/hot/read/5389310/hareudang-artinya-gerah-pahami-makna-dan-bahasa-sunda-lainnya',
		author: 'Ayu Rifka Sitoresmi',
		note: 'Daftar kata: gandeng, baeud, guyon, gorowok, deudeuh, ceurik, uyuhan, kumaha anjeun wé, nuju nyalsé.'
	},
	{
		id: 'gaul-liputan6-barudak',
		title: 'Arti barudak, memahami istilah populer bahasa Sunda (Liputan6, 2025)',
		url: 'https://www.liputan6.com/feeds/read/5900804/arti-barudak-memahami-istilah-populer-bahasa-sunda',
		author: 'Shani Ramadhan Rasyid',
		note: 'barudak juga dipakai menyapa kelompok teman, dan muncul di unggahan, tagar dan meme.'
	},
	{
		id: 'gaul-hipwee-kosakata',
		title: 'Kosakata bahasa Sunda (Hipwee, 2020)',
		url: 'https://www.hipwee.com/hiburan/kosakata-bahasa-sunda/',
		author: 'ozzy hafiz',
		note: 'aing dan manéh dipakai anak muda dengan teman sebaya.'
	},
	{
		id: 'gaul-orami-kosakata',
		title: 'Kosakata bahasa Sunda sehari-hari (Orami, 2024)',
		url: 'https://www.orami.co.id/magazine/kosakata-bahasa-sunda',
		author: 'Orami Magazine',
		note: '60 ungkapan sehari-hari: sabodo teuing, tong sok api-api, tong heureuy waé atuh, nuju naon.'
	},
	{
		id: 'gaul-merdeka-ultah',
		title: '30 ucapan selamat ultah bahasa Sunda untuk orang terdekat (Merdeka, 2021)',
		url: 'https://www.merdeka.com/jatim/read/7708799/30-ucapan-selamat-ultah-bahasa-sunda-untuk-orang-terdekat-penuh-doa-baik',
		author: 'Edelweis Lararenjana',
		note: 'Ucapan pendek: wilujeng tepang taun, sing séhat, mugia, kadé, lur.'
	},
	{
		id: 'gaul-gnfi-culametan',
		title: 'Apa sih artinya culametan? (GNFI Cerita Kawan, 2020)',
		url: 'https://ceritakawan.goodnewsfromindonesia.id/tren/apa-sih-artinya-culametan',
		author: 'Aditya Jaya Iswara',
		note: 'culametan = suka minta makanan orang; viral di TikTok lewat parodi lagu dangdut berbahasa Sunda.'
	},
	{
		id: 'gaul-viva-lucu',
		title: '41 kata-kata lucu Sunda bikin ngakak (VIVA, 2022)',
		url: 'https://www.viva.co.id/trending/1449536-kata-kata-lucu-sunda',
		author: 'Agus Setiawan',
		note: 'Lelucon gaya status media sosial: ngomén, males inbox, update status, uing.'
	},
	{
		id: 'gaul-coolsma-1913',
		title: 'Soendaneesch-Hollandsch woordenboek (1913), teks OCR di archive.org',
		url: 'https://archive.org/details/soendaneesch-hollandsch-woordenboek',
		author: 'S. Coolsma',
		note: 'Kamus Sunda-Belanda untuk cek arti dan register: sobat (dari Arab sahabat), kehed dan bebel (kata kasar sekali untuk kemaluan laki-laki), ontohod, déwék, uwing, korét, nyikikik, ngabarakatak, seuri/gumujeng, ceurik/nangis.'
	},
	{
		id: 'gaul-rigg-1862',
		title: 'A dictionary of the Sunda language of Java (1862), teks OCR di archive.org',
		url: 'https://archive.org/details/sundanesedictgoog2',
		author: 'Jonathan Rigg',
		note: 'Kamus Sunda-Inggris lama: sobat (Arab), kehed dan bebel (glans penis), jedog (bermalas-malasan di suatu tempat).'
	},
	{
		id: 'gaul-kamussunda',
		title: 'KamusSunda.net, kamus Sunda-Indonesia daring',
		url: 'https://www.kamussunda.net/',
		author: 'KamusSunda.net',
		note: 'Entri kamerekaan, kopet, koret, dewek, goreng patut, ngajedog (dibaca per halaman entri).'
	},
	{
		id: 'gaul-wiki-kata-loma',
		title: 'Kata loma (Wikipedia bahasa Indonesia)',
		url: 'https://id.wikipedia.org/wiki/Kata_loma',
		author: 'Wikipedia',
		note: 'Tabel tingkat kata (mengutip Coolsma): aku = aing (cohag), déwék (loma), kuring, abdi; ejaan déwék.'
	},
	{
		id: 'gaul-suwiktionary-jangar',
		title: 'jangar (Wikikamus bahasa Sunda)',
		url: 'https://su.wiktionary.org/wiki/jangar',
		author: 'Wiktionary',
		note: 'jangar = rieut nu kateterusan (sakit kepala yang terus kambuh), label basa loma.'
	},
	{
		id: 'gaul-suwiktionary-ceurik',
		title: 'ceurik (Wikikamus bahasa Sunda)',
		url: 'https://su.wiktionary.org/wiki/ceurik',
		author: 'Wiktionary',
		note: 'ceurik = menangis, label basa loma.'
	},
	{
		id: 'gaul-suwiktionary-seuri',
		title: 'seuri (Wikikamus bahasa Sunda)',
		url: 'https://su.wiktionary.org/wiki/seuri',
		author: 'Wiktionary',
		note: 'seuri = tertawa, label basa loma, lemesna gumujeng.'
	},
	{
		id: 'gaul-wikisource-kamus-1985',
		title: 'Kamus Sunda-Indonesia (1985), halaman 139 di Wikisumber',
		url: 'https://id.wikisource.org/wiki/Halaman:Kamus_Sunda-Indonesia_-_1985.pdf/139',
		note: 'cikikik = kata antar (kecap anteuran) untuk tertawa yang ditahan; cikikik seuri. Transkripsi belum diperiksa ulang.'
	},
	{
		id: 'gaul-idwiktionary-bebel',
		title: 'bebel (Wikikamus bahasa Indonesia)',
		url: 'https://id.wiktionary.org/wiki/bebel',
		note: 'Menandai bebel dan kéhéd sebagai kata cohag.'
	}
];

export const gaulVocab: VocabTheme[] = [
	{
		id: 'gaul-chat',
		title: 'Balasan pendek di chat dan komentar',
		level: 'dasar',
		description:
			'Jawaban dan celetukan singkat yang sering muncul di WhatsApp, grup, dan kolom komentar. Sebagian besar loma: aman ke teman sebaya, tidak ke orang tua.',
		items: [
			{
				su: 'Duka',
				id: 'tidak tahu (sopan)',
				register: 'lemes',
				alt: 'teu apal, teu nyaho (loma)',
				class: 'ungkapan',
				example: {
					su: 'Duka atuh, cobi taroskeun ka Téh Rina.',
					id: 'Wah, tidak tahu, coba tanyakan ke Teh Rina.',
					note: 'contoh disusun'
				},
				note: 'Mojok menyebut *duka* dan *teu terang* sebagai pengganti sopan untuk *teu apal*. Jangan tertukar dengan duka bahasa Indonesia (sedih).'
			},
			{
				su: 'Teu apal',
				id: 'nggak tahu',
				register: 'loma',
				alt: 'teu terang, duka (lemes)',
				class: 'ungkapan',
				example: {
					su: 'Jadwal Persib iraha, euy? Teu apal.',
					id: 'Jadwal Persib kapan, sih? Nggak tahu.',
					note: 'Dari contoh Mojok.'
				},
				note: 'Bentuk pendek "*tapal*" atau "*Tapalll*!" terdengar mengejek. Penulis Mojok menyebutnya populer sekitar 2011 sampai 2012 dan kini dianggap basi.'
			},
			{
				su: 'Kuma dinya',
				id: 'terserah kamu',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Nya geus, kuma dinya wé.',
					id: 'Ya sudah, terserah kamu saja.',
					note: 'contoh disusun'
				},
				note: 'Menutup obrolan dengan nada menyerah atau ketus; ditulis kapital bisa memancing ribut. Penulis Mojok menyebutnya masih sering muncul di media sosial.'
			},
			{
				su: 'Kumaha manéh wé',
				id: 'terserah kamu saja (kesal)',
				register: 'loma',
				alt: 'kumaha anjeun wé (lemes)',
				class: 'ungkapan',
				example: {
					su: 'Ah, kumaha manéh wé lah!',
					id: 'Ah, terserah kamu sajalah!',
					note: 'Dari contoh Mojok.'
				},
				note: 'Dipakai saat kesal ke teman. Liputan6 mencatat "*kumaha anjeun weh*" = terserah kamu aja.'
			},
			{
				su: 'Sabodo teuing',
				id: 'bodo amat, masa bodoh',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Sabodo teuing ah, nu penting mah urang geus usaha.',
					id: 'Bodo amat ah, yang penting aku sudah usaha.',
					note: 'contoh disusun'
				},
				note: 'Nada cuek. Jangan dipakai menjawab orang tua atau atasan.'
			},
			{
				su: 'Enya welah',
				id: 'iya deh, iya iya (bosan dinasihati)',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Enya welah, méh téréh.',
					id: 'Iya deh, biar cepat.',
					note: 'Dari Mojok; ejaan *téréh* dinormalkan, perlu cek.'
				},
				note: 'Memotong penjelasan orang dengan nada bosan. Mojok: populer sekitar 2014 sampai 2015. *enya* sendiri sopan ke sebaya, *heueuh* lebih kasar (Mojok).'
			},
			{
				su: 'Éta pisan',
				id: 'betul banget, setuju',
				register: 'loma',
				class: 'ungkapan',
				example: { su: 'Éta pisan, euy!', id: 'Betul banget!', note: 'Dari contoh Mojok.' },
				note: 'Balasan setuju yang ramah. Di chat sering disingkat *etpis*.'
			},
			{
				su: 'Gaskeun',
				id: 'gas, ayo lakukan, lanjut',
				register: 'loma',
				class: 'ungkapan',
				example: { su: 'Gaskeun, euy!', id: 'Gas lah!', note: 'Dari contoh Mojok.' },
				note: 'Dari gas + akhiran -keun (= -kan). Bisa juga bertanya "*Gaskeun*?" (jadi lanjut?). Mojok: hanya untuk suasana santai, dan jangan dijawab "*ulah gaskeun*".'
			},
			{
				su: 'Wayahna',
				id: 'sabar ya, mau bagaimana lagi',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Nya enggeus, ikhlaskeun wé. Wayahna.',
					id: 'Ya sudah, ikhlaskan saja. Sabar ya.',
					note: 'Diringkas dari contoh Mojok.'
				},
				note: 'Nada menghibur teman yang sedang curhat.'
			},
			{
				su: 'Aya-aya waé',
				id: 'ada-ada saja',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Ah, manéh mah aya-aya waé!',
					id: 'Ah, kamu ini ada-ada saja!',
					note: 'Dari contoh Mojok.'
				},
				note: 'Nada pasrah atau geli saat ada kejadian tak terduga.'
			},
			{
				su: 'Piraku',
				id: 'masa sih?, nggak mungkin',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Piraku manéh dahar sapoé sakali?',
					id: 'Masa kamu makan sehari sekali?',
					note: 'Dari contoh Mojok.'
				},
				note: 'Arti tergantung intonasi: heran sungguhan atau mengejek ("oh ya?").'
			},
			{
				su: 'Asa teu kudu',
				id: 'kayaknya nggak perlu deh (protes)',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Kondangan beurang-beurang kudu maké jas? Asa teu kudu.',
					id: 'Kondangan siang-siang harus pakai jas? Kayaknya nggak perlu deh.',
					note: 'contoh disusun dari situasi di Mojok'
				},
				note: 'Untuk mengeluh atau protes ringan. *asa* = rasanya, kayaknya.'
			},
			{
				su: 'Tong asa-asa',
				id: 'jangan ragu-ragu',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Tong asa-asa, Ujang, pencét wé sing tarik!',
					id: 'Jangan ragu, Jang, pencet saja yang keras!',
					note: 'Dari contoh Mojok.'
				},
				note: 'Nada menyemangati.'
			},
			{
				su: 'Tong sok api-api',
				id: 'jangan pura-pura (malu-malu)',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Sok atuh dahar, tong api-api.',
					id: 'Ayo makan, jangan malu-malu.',
					note: 'contoh disusun'
				},
				note: 'Biasa diucapkan tuan rumah ke tamu yang sungkan mengambil makanan. Nada hangat.'
			},
			{
				su: 'Tong heureuy waé atuh',
				id: 'jangan bercanda terus dong',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Tong heureuy waé atuh, ieu mah serius.',
					id: 'Jangan bercanda terus dong, ini serius.',
					note: 'contoh disusun'
				},
				note: 'Orami menulis "*hereuy*"; ejaan baku *heureuy*.'
			},
			{
				su: 'Nuju naon?',
				id: 'lagi apa? (sopan)',
				register: 'lemes',
				alt: 'keur naon? (loma)',
				class: 'ungkapan',
				example: {
					su: 'Téh, nuju naon? Tos tuang?',
					id: 'Kak, lagi apa? Sudah makan?',
					note: 'contoh disusun'
				},
				note: 'Pembuka chat yang umum. Bentuk loma *keur naon* disusun dari pasangan *keur*/*nuju* di tabel tingkat basa.'
			},
			{
				su: 'Nuju nyalsé',
				id: 'lagi santai, nggak ngapa-ngapain',
				register: 'lemes',
				alt: 'keur nyalsé (loma)',
				class: 'ungkapan',
				example: {
					su: 'Nuju nyalsé wé.',
					id: 'Lagi santai saja.',
					note: 'contoh disusun'
				},
				note: 'Jawaban wajar untuk "*nuju naon*?". Sumber menulis "*nyalse*"; dinormalkan ke *nyalsé*.'
			},
			{
				su: 'Kunaon?',
				id: 'kenapa?, ada apa?',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Kunaon matak bisa kitu?',
					id: 'Kenapa bisa sampai begitu?',
					note: 'Dari Mojok; sumber menulis "*mantak*", dinormalkan ke *matak*.'
				},
				note: 'Nada penasaran atau kaget. Bisa juga sendirian sebagai balasan: "*Kunaon*?"'
			},
			{
				su: 'Ti mana waé?',
				id: 'dari mana saja?',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Ti mana waé atuh, kasép?',
					id: 'Dari mana saja sih, ganteng?',
					note: 'Dari contoh Mojok; sumber menulis "*timana*".'
				},
				note: 'Mojok menggambarkannya sebagai teguran orang tua ke anak yang pulang telat; nadanya menyelidik.'
			},
			{
				su: 'Wilujeng tepang taun',
				id: 'selamat ulang tahun',
				register: 'lemes',
				class: 'ungkapan',
				example: {
					su: 'Wilujeng tepang taun, Téh! Mugia panjang yuswa sareng séhat salawasna.',
					id: 'Selamat ulang tahun, Kak! Semoga panjang umur dan sehat selalu.',
					note: 'Diadaptasi dari daftar ucapan Merdeka.'
				},
				note: 'Ucapan paling umum di kolom komentar dan grup WA. Merdeka juga memuat "*wilujeng milangkala*" yang lebih resmi.'
			},
			{
				su: 'Sing ...',
				id: 'semoga ... (doa singkat)',
				register: 'loma',
				alt: 'mugia, mugi-mugi (lemes)',
				example: {
					su: 'Sing sukses jeung panjang umur, lur!',
					id: 'Semoga sukses dan panjang umur, bro!',
					note: 'Diadaptasi dari daftar ucapan Merdeka.'
				},
				note: 'Pola doa pendek: *sing séhat*, *sing sukses*, *sing bageur*. Dalam "*sing tarik*" artinya lain: "yang keras, supaya keras". Tabel tingkat basa mencatat *sing* sebagai loma, tetapi Merdeka juga memakainya di dalam ucapan lemes ("*Sing panjang yuswa, langkung dewasa*"), jadi dalam praktik hampir netral.'
			},
			{
				su: 'Mugia',
				id: 'semoga',
				register: 'lemes',
				alt: 'sing (loma)',
				example: {
					su: 'Mugia énggal damang, Pa.',
					id: 'Semoga lekas sembuh, Pak.',
					note: 'contoh disusun'
				},
				note: 'Sering ditulis "*mugiya*" atau "*mugi-mugi*" di komentar. Cocok untuk doa ke orang yang dihormati.'
			},
			{
				su: 'Kadé',
				id: 'awas, jangan sampai',
				register: 'loma',
				alt: 'S: ati-ati; B: atos-atos',
				class: 'ungkapan',
				example: {
					su: 'Kadé tong poho traktir, nya!',
					id: 'Awas, jangan lupa traktir ya!',
					note: 'contoh disusun dari pola ucapan ulang tahun di Merdeka'
				},
				note: 'Peringatan ramah, sering di akhir ucapan bercanda. Bentuk lemes diambil dari tabel tingkat basa (hati-hati).'
			},
			{
				su: 'ngomén',
				id: 'berkomentar (di media sosial)',
				register: 'loma',
				class: 'pagawéan',
				example: {
					su: 'Moal update status ah, bisi loba nu ngomén.',
					id: 'Nggak mau update status ah, takut banyak yang komen.',
					note: 'Diparafrasekan dari lelucon di VIVA.'
				},
				note: 'Kata pinjaman *komen* diberi awalan nasal Sunda. Ejaan dengan é adalah normalisasi.'
			},
			{
				su: 'males',
				id: 'membalas (pesan, chat)',
				register: 'loma',
				class: 'pagawéan',
				example: {
					su: 'Hampura moal bisa males inbox, keur saré.',
					id: 'Maaf nggak bisa balas inbox, lagi tidur.',
					note: 'Diparafrasekan dari lelucon di VIVA.'
				},
				note: 'Jebakan: *males* di sini dari *bales* (balas) + awalan nasal, bukan "males" bahasa Indonesia (malas). Bentuk lemesnya tidak ada di sumber; untuk orang yang dihormati lihat *ngawalon* dan *ngawaler* (menjawab) di tabel tingkat basa.'
			}
		],
		sources: [
			'gaul-mojok-celetukan',
			'gaul-mojok-maneh',
			'gaul-liputan6-hareudang',
			'gaul-orami-kosakata',
			'gaul-mojok-iya',
			'gaul-mojok-slang-10',
			'gaul-mojok-gaskeun',
			'gaul-mojok-kamus-nyunda',
			'gaul-mojok-istilah-15',
			'gaul-mojok-20-kata',
			'gaul-merdeka-ultah',
			'gaul-viva-lucu'
		]
	},
	{
		id: 'gaul-singkatan',
		title: 'Singkatan dan akronim gaul',
		level: 'dasar',
		description:
			'Singkatan Sunda di media sosial. Ciri khasnya mengambil suku kata akhir (nasteung dari panas beuteung), beda dengan bahasa Indonesia yang mengambil suku awal.',
		items: [
			{
				su: 'etpis',
				id: 'betul banget (dari éta pisan)',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Mawa sambel sorangan? Etpis!',
					id: 'Bawa sambal sendiri? Betul banget!',
					note: 'contoh disusun dari situasi di Mojok'
				},
				note: 'Positif dan ramah, untuk memuji atau menyetujui.'
			},
			{
				su: 'hanupis',
				id: 'makasih banyak (dari hatur nuhun pisan)',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Hanupis nya, geus dibéjaan!',
					id: 'Makasih banyak ya, sudah dikabari!',
					note: 'contoh disusun'
				},
				note: 'Walau asalnya frasa lemes, bentuk singkatnya terdengar akrab dan bercanda. Untuk orang tua tetap pakai "*hatur nuhun*".'
			},
			{
				su: 'kumsi',
				id: 'terserah kamu (dari kumaha sia)',
				register: 'kasar',
				class: 'ungkapan',
				example: { su: 'Kumsi wé lah!', id: 'Terserah kamu sajalah!', note: 'Dari contoh Mojok.' },
				note: 'Kasar karena mengandung *sia*. Diucapkan saat kesal pada teman yang tidak bisa diandalkan. Arti "terserah" dari Mojok; Awaliyah dkk. hanya memberi glos harfiah "how are you" (bagaimana kamu).'
			},
			{
				su: 'nasteung',
				id: 'sakit perut; juga kesal, geram (dari panas beuteung)',
				register: 'loma',
				class: 'sipat',
				example: {
					su: 'Ningali kalakuan manéhna mah asa nasteung.',
					id: 'Lihat kelakuannya, rasanya panas hati (kesal).',
					note: 'contoh disusun'
				},
				note: 'Awaliyah dkk. memberi dua arti: sakit perut dan marah.'
			},
			{
				su: 'kobe',
				id: 'orang tua yang bodoh (ejekan; dari kolot begog)',
				register: 'kasar',
				class: 'barang',
				note: 'Ejekan; jangan ke orang tua. Awaliyah dkk. memberi glos "stupid old person" dan menyebut artinya meluas tanpa menjelaskan ke arah mana. Ejaan *begog* tanpa diakritik seperti di sumber, perlu cek.'
			},
			{
				su: 'gordes',
				id: 'teriak terlalu keras (dari gorowok désa)',
				register: 'loma',
				class: 'sipat',
				example: {
					su: 'Si Ujang mah gordes, nonton Persib nepi ka kadéngé ku tatangga.',
					id: 'Ujang teriaknya heboh, nonton Persib sampai terdengar tetangga.',
					note: 'contoh disusun dari situasi di Mojok'
				},
				note: 'Nada meledek.'
			},
			{
				su: 'asgar',
				id: 'asal Garut',
				register: 'loma',
				example: {
					su: 'Manéh asgar? Sarua atuh!',
					id: 'Kamu asal Garut? Sama dong!',
					note: 'contoh disusun'
				},
				note: 'Pola suku awal seperti singkatan Indonesia (Awaliyah dkk.).'
			},
			{
				su: 'asbun',
				id: 'asal bunyi, ngomong asal',
				register: 'loma',
				note: 'Dicatat Awaliyah dkk. sebagai singkatan di data Sunda, tetapi frasa asal bunyi sendiri bahasa Indonesia. Dipakai juga di slang Indonesia.'
			},
			{
				su: 'darmaji',
				id: 'makan lima ngaku satu (dari dahar lima ngaku hiji)',
				register: 'loma',
				example: {
					su: 'Tong darmaji, sabaraha goréngan nu didahar?',
					id: 'Jangan curang, berapa gorengan yang kamu makan?',
					note: 'contoh disusun dari situasi di Mojok'
				},
				note: 'Untuk teman yang tidak jujur soal jajanan atau rakus. Sumber berbeda: Mojok "*ngaku hiji*" (ngaku satu), Awaliyah dkk. "*mayar hiji*" (bayar satu).'
			},
			{
				su: 'hardolin',
				id: 'cuma makan, buang air, dan main (malas di rumah; dari dahar, modol, ulin)',
				register: 'loma',
				example: {
					su: 'Si Euis mah hardolin waé di imah.',
					id: 'Euis cuma makan, buang air, main saja di rumah.',
					note: 'Diringkas dari contoh Mojok.'
				},
				note: 'Meledek orang yang tidak membantu di rumah. *modol* = buang air besar (agak jorok). Awaliyah dkk. menulis "*dahar modor ulin*" (makan, tidur, main).'
			},
			{
				su: 'tawadu',
				id: 'tidak pernah bawa uang (dari tara mawa duit)',
				register: 'loma',
				example: {
					su: 'Ari manéh tawadu waé, unggal jajan nginjeum.',
					id: 'Kamu ini nggak pernah bawa duit, tiap jajan pinjam.',
					note: 'contoh disusun'
				},
				note: 'Bunyinya mirip tawaduk (rendah hati), kemungkinan plesetan; dugaan ini tidak ada di sumber.'
			},
			{
				su: 'tarman',
				id: 'jarang mandi (dari tara mandi)',
				register: 'loma',
				example: {
					su: 'Ih, tarman manéh mah!',
					id: 'Ih, kamu jarang mandi!',
					note: 'contoh disusun'
				},
				note: 'Ledekan antar teman.'
			},
			{
				su: 'gorpat',
				id: 'jelek rupa (dari goréng patut)',
				register: 'loma',
				class: 'sipat',
				example: {
					su: 'Urang mah gorpat, tapi bageur.',
					id: 'Aku sih jelek, tapi baik hati.',
					note: 'contoh disusun'
				},
				note: 'Aman untuk merendah atau bercanda soal diri sendiri; ke orang lain jadi ejekan fisik yang menyakitkan. Awaliyah dkk. mencatat bentuk ini tetapi glos Inggrisnya keliru ("proper frying"). KamusSunda.net: *goréng patut* = berwajah buruk, buruk rupanya.'
			},
			{
				su: 'gordat',
				id: 'pemarah, buruk perangai (dari goréng adat)',
				register: 'loma',
				class: 'sipat',
				example: {
					su: 'Bos anyar téh gordat, gampang pisan ambek.',
					id: 'Bos baru itu galak, gampang banget marah.',
					note: 'contoh disusun'
				},
				note: 'Nada mengeluh atau menggosip. Sama seperti *gorpat*, glos Inggris di Awaliyah dkk. keliru ("traditional frying"); arti *goréng adat* dari pengetahuan umum, perlu cek.'
			},
			{
				su: 'PO BOX',
				id: 'dicela tapi akhirnya diambil juga (dari dipoyok dilebok)',
				register: 'loma',
				note: 'Plesetan dari singkatan Inggris. Awaliyah dkk. memberi glos "teased and beaten", padahal *lebok* = makan (kasar, detikJabar). Arti "dicela lalu dimau juga" dari pengetahuan umum, perlu cek.'
			},
			{
				su: 'GWS',
				id: 'tidur saja (dari geus wé saré / geuwat saré)',
				register: 'loma',
				example: {
					su: 'GWS ah, geus peuting.',
					id: 'Tidur saja ah, sudah malam.',
					note: 'contoh disusun'
				},
				note: 'Plesetan dari get well soon. Hati-hati: GWS juga dibaca "*geura wafat sia*" (cepat mati kamu), doa buruk yang sangat kasar. Jangan kirim ke orang sakit tanpa konteks jelas.'
			},
			{
				su: 'KPBS',
				id: 'kasép, pinter, bageur, soléh (ganteng, pintar, baik, saleh)',
				register: 'loma',
				example: {
					su: 'Kriteria kabogoh mah kudu KPBS.',
					id: 'Kriteria pacar harus ganteng, pintar, baik, saleh.',
					note: 'contoh disusun'
				},
				note: 'Singkatan bercanda untuk pria idaman.'
			},
			{
				su: 'STMJ',
				id: 'semester tilu masih jomblo; atau solat terus maksiat jalan',
				register: 'loma',
				note: 'Plesetan dari minuman STMJ (susu telur madu jahe). Satu singkatan, dua arti; konteks yang menentukan (Awaliyah dkk.).'
			},
			{
				su: 'H2C',
				id: 'bilang ayo tapi diam saja (dari hayu-hayu cicing)',
				register: 'loma',
				example: {
					su: 'Nu ngajak nyieun band deui téh ngan H2C wungkul.',
					id: 'Yang ngajak bikin band lagi itu cuma omong doang.',
					note: 'Dari contoh Mojok.'
				},
				note: 'Sindiran untuk teman yang semangat di grup tapi tidak bergerak.'
			},
			{
				su: 'harkos',
				id: 'omong doang, suka ingkar janji (dari harapan kosong)',
				register: 'loma',
				example: {
					su: 'Si Asep mah harkos, janjian jam sapuluh can datang kénéh.',
					id: 'Asep itu omong doang, janjian jam sepuluh belum datang juga.',
					note: 'Diadaptasi dari contoh Mojok.'
				},
				note: 'Dari frasa Indonesia tetapi dipakai di obrolan Sunda. Nada menyindir.'
			},
			{
				su: 'karhud',
				id: 'baru bangun (dari karak hudang)',
				register: 'loma',
				example: {
					su: 'Duh, karhud euy. Sok tiheula wé.',
					id: 'Duh, baru bangun nih. Duluan saja.',
					note: 'Dari contoh Mojok.'
				},
				note: 'Alasan telat atau menolak ajakan. Mengesankan malas, nada bercanda.'
			},
			{
				su: 'sateh',
				id: 'seruan kesal ke orang (dari sia téh)',
				register: 'kasar',
				example: {
					su: 'Teu méré tip ka kurir nu kahujanan? Sateh!',
					id: 'Nggak kasih tip ke kurir yang kehujanan? Keterlaluan kamu!',
					note: 'contoh disusun dari situasi di Mojok'
				},
				note: 'Kasar karena dari *sia*. Ditulis juga *seteh*. Bukan sate.'
			},
			{
				su: 'gobjing',
				id: 'makian sangat kasar (dari goblog + anjing)',
				register: 'kasar',
				note: 'Gabungan dua makian terkuat. Cukup dikenali, jangan dipakai. Mojok mencontohkan teriakan suporter saat Persib kebobolan.'
			},
			{
				su: 'cireng',
				id: 'cireng (aci digoréng, kanji goreng)',
				register: 'netral',
				class: 'barang',
				note: 'Akronim kuliner. Awaliyah dkk. hanya memberi glos Inggris (fried tapioca); bentuk Sunda lengkap dari pengetahuan umum.'
			},
			{
				su: 'cimol',
				id: 'cimol (aci digemol, bola kanji goreng)',
				register: 'netral',
				class: 'barang',
				note: 'Awaliyah dkk.: "shaped tapioca". Uraian "*aci digemol*" dari pengetahuan umum, perlu cek.'
			},
			{
				su: 'gehu',
				id: 'gehu (toge tahu, tahu isi toge)',
				register: 'netral',
				class: 'barang',
				note: 'Akronim kuliner dari Awaliyah dkk. (bean sprouts and tofu).'
			},
			{
				su: 'misro',
				id: 'misro (amis di jero, gorengan singkong isi gula merah)',
				register: 'netral',
				class: 'barang',
				note: '*amis* = manis, *jero* = dalam. Pasangan dari comro (*oncom di jero*).'
			},
			{
				su: 'colénak',
				id: 'colenak (dicocol énak, tapai bakar dicocol kinca)',
				register: 'netral',
				class: 'barang',
				note: 'Awaliyah dkk.: "delicious when dipped". Uraian "*dicocol énak*" dari pengetahuan umum.'
			}
		],
		sources: [
			'gaul-awaliyah-2026',
			'gaul-mojok-slang-10',
			'gaul-mojok-singkatan-3',
			'gaul-mojok-kamus-nyunda',
			'gaul-detik-kasar-20',
			'gaul-wiktionary-goreng'
		]
	},
	{
		id: 'gaul-kecap',
		title: 'Kata gaul sehari-hari',
		level: 'dasar',
		description:
			'Slang Sunda anak muda (banyak lahir di Bandung) yang sering muncul di chat, caption, dan video. Hampir semuanya loma: untuk teman sebaya.',
		items: [
			{
				su: 'jangar',
				id: 'pusing, sakit kepala berkepanjangan; (kiasan) mumet karena beban',
				register: 'loma',
				class: 'sipat',
				example: {
					su: 'Urang mah jangar euy, skripsi teu bérés-bérés.',
					id: 'Aku pusing nih, skripsi nggak kelar-kelar.',
					note: 'Diadaptasi dari Mojok (*aing* diganti *urang*).'
				},
				note: 'su.wiktionary: *rieut* yang terus-menerus (basa loma). Mojok memakai arti kiasan, stres karena urusan. Nada mengeluh santai.'
			},
			{
				su: 'sanguan',
				id: 'tambahi nasinya; (sindiran) silakan perbesar masalahnya',
				register: 'loma',
				class: 'pagawéan',
				example: {
					su: 'Sok, sanguan wé masalahna! Teu ngaruh ka urang mah.',
					id: 'Silakan, perbesar saja masalahnya! Nggak ngaruh ke aku.',
					note: 'contoh disusun'
				},
				note: 'Arti harfiah dari *sangu* (nasi), contoh Mojok: "*Sanguan atuh, améh wareg tuang téh*!". Arti sindiran bernada cuek.'
			},
			{
				su: 'culametan',
				id: 'suka minta makanan orang',
				register: 'loma',
				class: 'sipat',
				example: {
					su: 'Ih, culametan, unggal urang dahar sok ménta.',
					id: 'Ih, tukang minta, tiap aku makan selalu minta.',
					note: 'contoh disusun'
				},
				note: 'Viral di TikTok lewat parodi lagu dangdut berbahasa Sunda (GNFI 2020). Nada meledek main-main.'
			},
			{
				su: 'mamantes',
				id: 'memaksakan gaya yang tidak cocok',
				register: 'loma',
				class: 'sipat',
				example: {
					su: 'Ganti baju jig, mamantes manéh mah.',
					id: 'Sana ganti baju, kamu maksa banget gayanya.',
					note: 'Diringkas dari contoh Mojok.'
				},
				note: 'Biasanya soal penampilan. Nada meledek.'
			},
			{
				su: 'wadul',
				id: 'bohong; ngawadul = berbohong, omong kosong',
				register: 'loma',
				example: {
					su: 'Lah, wadul! Mana buktina?',
					id: 'Ah, bohong! Mana buktinya?',
					note: 'Dari contoh Mojok.'
				},
				note: 'Nada ragu dan meledek, biasa antar teman.'
			},
			{
				su: 'jongjon',
				id: 'lega dan tenang setelah beban selesai',
				register: 'loma',
				class: 'sipat',
				example: {
					su: 'Tugas geus bérés, ayeuna mah jongjon.',
					id: 'Tugas sudah beres, sekarang lega.',
					note: 'contoh disusun'
				},
				note: '*kajongjonan* = keenakan santai sampai lupa kewajiban (Mojok).'
			},
			{
				su: 'kamerekaan',
				id: 'kekenyangan sampai tidak enak badan',
				register: 'loma',
				class: 'sipat',
				example: {
					su: 'Buka puasa loba teuing, nepi ka kamerekaan.',
					id: 'Buka puasa kebanyakan, sampai kekenyangan.',
					note: 'contoh disusun'
				},
				note: 'Sering muncul saat bulan puasa. Nada mengeluh sambil bercanda. Mojok menulis *kamerkaan*; ejaan kamus *kamerekaan* (KamusSunda.net).'
			},
			{
				su: 'korét',
				id: 'pelit sekali',
				register: 'loma',
				class: 'sipat',
				example: {
					su: 'Korét pisan manéh ka babaturan téh!',
					id: 'Pelit banget kamu ke teman!',
					note: 'Diringkas dari contoh Mojok.'
				},
				note: 'Ejekan cukup keras. Varian: *kopét* (KamusSunda.net juga memberi arti kasar: tidak bercebok). Mojok menulis "*korèt / kopèt*".'
			},
			{
				su: 'rujit',
				id: 'jijik, jorok sekali',
				register: 'loma',
				class: 'sipat',
				example: {
					su: 'Kamar kosna rujit pisan.',
					id: 'Kamar kosnya jorok banget.',
					note: 'contoh disusun'
				},
				note: '*ngarujitkeun* = merepotkan orang (Mojok).'
			},
			{
				su: 'botrok',
				id: 'jorok, berantakan (cara hidup)',
				register: 'loma',
				class: 'sipat',
				note: 'Untuk orang yang membuat sekitarnya *rujit*. Nada mengkritik. Mojok tidak memberi contoh kalimat.'
			},
			{
				su: 'cua',
				id: 'benci, tidak suka (pada orang)',
				register: 'loma',
				class: 'sipat',
				example: {
					su: 'Urang balik tiheula, cua ningali manéhna.',
					id: 'Aku pulang duluan, sebal lihat dia.',
					note: 'Diadaptasi dari contoh Mojok.'
				},
				note: '*pikacuaeun* = menyebalkan bagi orang lain. Nada keras.'
			},
			{
				su: 'kukulutus',
				id: 'menggerutu terus',
				register: 'loma',
				class: 'pagawéan',
				example: {
					su: 'Bari nyeuseuh téh kukulutus waé.',
					id: 'Sambil mencuci menggerutu terus.',
					note: 'contoh disusun'
				},
				note: 'Mojok mengutip definisi dari warganet anonim.'
			},
			{
				su: 'gandeng',
				id: 'berisik',
				register: 'loma',
				class: 'sipat',
				example: {
					su: 'Gandeng, ih! Keur nelepon yeuh.',
					id: 'Berisik, ih! Lagi nelepon nih.',
					note: 'contoh disusun'
				},
				note: 'Menegur yang ribut.'
			},
			{
				su: 'gorowok',
				id: 'teriak; ngagorowok = berteriak',
				register: 'loma',
				class: 'pagawéan',
				example: {
					su: 'Ulah ngagorowok, budak keur saré.',
					id: 'Jangan teriak, anak lagi tidur.',
					note: 'contoh disusun'
				},
				note: 'Kata dasar dari singkatan *gordes*.'
			},
			{
				su: 'baeud',
				id: 'cemberut',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Naha baeud waé ti isuk?',
					id: 'Kenapa cemberut terus dari pagi?',
					note: 'contoh disusun'
				},
				note: 'Netral, tetapi menunjuk muka orang bisa terdengar menyindir.'
			},
			{
				su: 'heureuy',
				id: 'bercanda, main-main',
				register: 'loma',
				class: 'pagawéan',
				example: {
					su: 'Ulah dianggap serius, ieu mah heureuy.',
					id: 'Jangan dianggap serius, ini cuma bercanda.',
					note: 'contoh disusun'
				},
				note: 'Sinonim: *guyon* (Liputan6). Orami memakai *heureuy* (ditulis *hereuy*).'
			},
			{
				su: 'deudeuh',
				id: 'sayang (kasih sayang)',
				register: 'netral',
				note: 'Liputan6 hanya memberi glos. Kata hangat, sering di caption untuk keluarga atau hewan peliharaan (pengetahuan umum).'
			},
			{
				su: 'ceurik',
				id: 'menangis',
				register: 'loma',
				alt: 'B: nangis',
				class: 'pagawéan',
				example: {
					su: 'Nonton pilem éta mah pasti ceurik.',
					id: 'Nonton film itu pasti nangis.',
					note: 'contoh disusun'
				},
				note: 'Sering muncul di komentar video sedih. su.wiktionary mencatat *ceurik* sebagai basa loma; untuk orang yang dihormati pakai *nangis*.'
			},
			{
				su: 'kabogoh',
				id: 'pacar',
				register: 'loma',
				class: 'barang',
				example: {
					su: 'Kabogoh si Ujang ayeuna mah si Euis.',
					id: 'Pacar Ujang sekarang Euis.',
					note: 'contoh disusun (disundakan dari contoh Mojok berbahasa Indonesia)'
				},
				note: '*bobogohan* = pacaran (muncul di contoh Mojok). Loma tetapi tidak kasar; deskriptif.'
			},
			{
				su: 'balad',
				id: 'kawan satu pihak, teman segeng',
				register: 'loma',
				class: 'barang',
				example: {
					su: 'Si Ujang mah balad si Kosim, naha atuh garelut?',
					id: 'Ujang kan temannya Kosim, kenapa berantem?',
					note: 'contoh disusun (disundakan dari contoh Mojok berbahasa Indonesia)'
				},
				note: 'Akrab dan main-main, sering dipakai soal sepak bola atau geng.'
			},
			{
				su: 'sobat',
				id: 'sahabat',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Manéhna mah sobat urang ti SD.',
					id: 'Dia sahabatku sejak SD.',
					note: 'contoh disusun'
				},
				note: 'Mojok menyebut sobat asal Sunda, tetapi kamus Rigg (1862) dan Coolsma (1913) mencatatnya sebagai serapan dari bahasa Arab (sahabat).'
			},
			{
				su: 'meni',
				id: 'sangat, kok ... banget',
				register: 'loma',
				class: 'katerangan',
				example: {
					su: 'Meni hareudang kieu, nya.',
					id: 'Gerah banget begini, ya.',
					note: 'contoh disusun'
				},
				note: 'Penguat di depan kata sifat: *meni geulis*, *meni edun* (Mojok). Nada heran atau kagum.'
			},
			{
				su: 'rusuh',
				id: 'terburu-buru',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Hampura, keur rusuh, engké ditelepon deui.',
					id: 'Maaf, lagi buru-buru, nanti ditelepon lagi.',
					note: 'contoh disusun'
				},
				note: 'Jebakan: bukan *rusuh* bahasa Indonesia (kerusuhan).'
			},
			{
				su: 'déwék',
				id: 'aku (pengganti aing)',
				register: 'loma',
				alt: 'abdi (lemes)',
				class: 'gaganti',
				example: { su: 'Déwék mah moal milu.', id: 'Aku sih nggak ikut.', note: 'contoh disusun' },
				note: 'Liputan6 menyarankannya sebagai pengganti *aing* ("*dewek maung*") tanpa menjelaskan arti. KamusSunda.net: saya, aku; biasa dipakai antarlelaki yang sudah akrab. Ejaan é di kedua suku perlu cek.'
			},
			{
				su: 'uing',
				id: 'aku (varian aing, dalam lelucon)',
				register: 'kasar',
				class: 'gaganti',
				example: {
					su: 'Hampura, pulsa manéh teu mahi keur ningali foto uing.',
					id: 'Maaf, pulsamu nggak cukup buat lihat fotoku.',
					note: 'Lelucon di VIVA, dinormalkan.'
				},
				note: 'Arti disimpulkan dari konteks lelucon VIVA, tidak ditemukan di kamus. Disamakan dengan *aing* sehingga ditandai kasar; perlu cek penutur asli.'
			},
			{
				su: 'tisoledat',
				id: 'terpeleset sampai jatuh',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Tadi urang tisoledat di hareupeun kantin. Duh, éra!',
					id: 'Tadi aku kepleset di depan kantin. Duh, malu!',
					note: 'Diadaptasi dari contoh Mojok.'
				},
				note: '*tiseureuleu* = terpeleset tapi tidak jatuh (Mojok).'
			},
			{
				su: 'buricak burinong',
				id: 'warna-warni mencolok, ngejreng',
				register: 'loma',
				class: 'sipat',
				example: {
					su: 'Dangdanan manéh meni buricak burinong kitu.',
					id: 'Dandananmu kok warna-warni ngejreng begitu.',
					note: 'Dari contoh Mojok; sumber menulis "*dandanan*".'
				},
				note: 'Meledek atau mengkritik ringan. Kesan "norak" adalah tafsiran, bukan dari sumber.'
			},
			{
				su: 'godin / nyémén',
				id: 'makan diam-diam siang hari saat puasa',
				register: 'loma',
				class: 'pagawéan',
				example: {
					su: 'Dak, tas lohor godin, yu!',
					id: 'Guys, habis zuhur makan diam-diam, yuk!',
					note: 'Diringkas dari contoh Mojok.'
				},
				note: 'Kode bercanda, hanya di bulan Ramadan. Mojok membedakan *nyémén* ini dari *nyemen* (menyemen); ejaan é di sini perlu cek.'
			},
			{
				su: 'teu baleg',
				id: 'tidak becus, tidak benar (kelakuan, kerja)',
				register: 'loma',
				class: 'sipat',
				example: {
					su: 'Gawéna teu baleg, kudu diulang.',
					id: 'Kerjanya nggak becus, harus diulang.',
					note: 'contoh disusun'
				},
				note: 'Nada ketus. Muncul di komentar politik yang dianalisis Ginanjar dkk. dan di contoh detikJabar.'
			}
		],
		sources: [
			'gaul-mojok-slang-10',
			'gaul-mojok-kamus-nyunda',
			'gaul-mojok-susah-diartikan',
			'gaul-mojok-pertemanan',
			'gaul-mojok-ungkapan',
			'gaul-mojok-20-kata',
			'gaul-mojok-anjing-emosi',
			'gaul-gnfi-culametan',
			'gaul-liputan6-hareudang',
			'gaul-liputan6-aing-maung',
			'gaul-orami-kosakata',
			'gaul-viva-lucu',
			'gaul-ginanjar-2026',
			'gaul-detik-kasar-20',
			'gaul-suwiktionary-ceurik',
			'gaul-suwiktionary-jangar',
			'gaul-kamussunda',
			'gaul-coolsma-1913',
			'gaul-rigg-1862'
		]
	},
	{
		id: 'gaul-emosi',
		title: 'Seruan emosi, tawa, dan candaan',
		level: 'dasar',
		description:
			'Seruan kagum, kecewa, kesal, dan kata untuk tertawa yang sering ditulis di chat dan komentar.',
		items: [
			{
				su: 'Edun!',
				id: 'wah!, keren!',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Edun! Nyanyina alus pisan!',
					id: 'Wah! Nyanyinya bagus banget!',
					note: 'contoh disusun (disundakan dari contoh Mojok berbahasa Indonesia)'
				},
				note: 'Kagum dan antusias. Penguat: *edun pisan*, *meni edun*.'
			},
			{
				su: 'Adeuh!',
				id: 'aduh (kecewa ringan)',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Adeuh, tulisan urang ditolak.',
					id: 'Aduh, tulisanku ditolak.',
					note: 'contoh disusun (disundakan dari contoh Mojok berbahasa Indonesia)'
				},
				note: 'Kecewa ringan. Untuk kecewa berat Mojok memberi "*Aing mah*!".'
			},
			{
				su: 'Aing mah!',
				id: 'astaga! (kecewa berat, dramatis)',
				register: 'kasar',
				class: 'ungkapan',
				note: 'Seruan bercanda antar teman, tetapi memakai *aing*, jadi tetap kasar. Mojok: "*Aing mah*! Dua puluh tulisan ditolak semua!"'
			},
			{
				su: 'Euleuh / euleuh-euleuh',
				id: 'lho!, ya ampun! (heran, kagum, atau kesal)',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Euleuh-euleuh, lain ngabantuan kalah ulin hapé!',
					id: 'Ya ampun, bukannya bantu malah main HP!',
					note: 'contoh disusun (disundakan dari contoh Mojok berbahasa Indonesia)'
				},
				note: 'Satu kali (*euleuh*) lebih ke heran: "*Euleuh, naha bisa kitu*?" Diulang lebih ke kesal ringan.'
			},
			{
				su: 'Ai manéh!',
				id: 'kamu ini! (menegur, kesal)',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Ai manéh! Naha cicing waé? Digawé atuh!',
					id: 'Kamu ini! Kenapa diam saja? Kerja dong!',
					note: 'contoh disusun (disundakan dari contoh Mojok berbahasa Indonesia)'
				},
				note: 'Lebih langsung dari *euleuh-euleuh*; hanya ke orang yang sudah akrab.'
			},
			{
				su: 'yeuh',
				id: 'nih! (kabar senang, pamer)',
				register: 'loma',
				example: {
					su: 'Persib meunang deui, yeuh!',
					id: 'Persib menang lagi, nih!',
					note: 'contoh disusun (disundakan dari contoh Mojok berbahasa Indonesia)'
				},
				note: 'Dari *ieu* (ini). Nada gembira.'
			},
			{
				su: 'Hag siah!',
				id: 'nah lho!, hayo lho!',
				register: 'kasar',
				class: 'ungkapan',
				example: {
					su: 'Hag siah, bukuna soék!',
					id: 'Nah lho, bukunya sobek!',
					note: 'Dari contoh Mojok.'
				},
				note: 'Membuat orang merasa bersalah sambil bercanda. Nadanya main-main, tetapi memakai *siah* yang kasar, jadi hanya untuk teman akrab.'
			},
			{
				su: 'uyuhan',
				id: 'mau-maunya; atau masih hebat juga bisa',
				register: 'loma',
				example: {
					su: 'Kuliah bari digawé, uyuhan bisa lulus.',
					id: 'Kuliah sambil kerja, hebat juga bisa lulus.',
					note: 'Diadaptasi dari contoh Mojok.'
				},
				note: 'Dua nuansa: heran sinis (Liputan6: mau-maunya) dan kagum (Mojok 2023). Tidak ada padanan pas dalam bahasa Indonesia.'
			},
			{
				su: 'jabaning',
				id: 'sudah begitu, ditambah lagi (makin sial)',
				register: 'netral',
				example: {
					su: 'Duh, aya razia, jabaning urang teu mawa SIM.',
					id: 'Duh, ada razia, mana aku nggak bawa SIM lagi.',
					note: 'Dari contoh Mojok.'
				},
				note: 'Nada mengeluh saat masalah bertumpuk.'
			},
			{
				su: 'Abong ...',
				id: 'mentang-mentang ... (protes)',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Abong masker keur marahal, sangeunahna méré harga.',
					id: 'Mentang-mentang masker lagi mahal, seenaknya pasang harga.',
					note: 'Dari contoh Mojok.'
				},
				note: 'Mojok menyebutnya seruan protes atas hal tidak pantas; padanan "mentang-mentang" dari pengetahuan umum.'
			},
			{
				su: 'Aing maung',
				id: 'aku harimau (seruan bangga, terutama suporter Persib)',
				register: 'kasar',
				class: 'ungkapan',
				example: {
					su: 'Persib juara! Aing maung!',
					id: 'Persib juara! Aku harimau!',
					note: 'contoh disusun'
				},
				note: 'Bangga dan tegas, terkait Maung Bandung dan Prabu Siliwangi (Liputan6). CNN: *aing* kasar, tetapi dipakai untuk rasa bangga.'
			},
			{
				su: 'kandel beungeut',
				id: 'tidak tahu malu (muka tebal)',
				register: 'loma',
				class: 'ungkapan',
				example: {
					su: 'Geus salah, wani kénéh datang. Kandel beungeut!',
					id: 'Sudah salah, masih berani datang. Tebal muka!',
					note: 'contoh disusun'
				},
				note: 'Bentuk pendek *kandel kulit beungeut* (Ginanjar dkk.). Nada menghina, sering di komentar politik.'
			},
			{
				su: 'seuri',
				id: 'tertawa',
				register: 'loma',
				alt: 'B: gumujeng',
				class: 'pagawéan',
				example: {
					su: 'Ulah seuri waé, bantuan atuh!',
					id: 'Jangan ketawa terus, bantu dong!',
					note: 'contoh disusun'
				},
				note: 'Kata umum untuk semua jenis tawa (Mojok). su.wiktionary: loma, bentuk lemesnya *gumujeng*.'
			},
			{
				su: 'nyakakak',
				id: 'ngakak, tertawa keras dan lama',
				register: 'loma',
				class: 'pagawéan',
				example: {
					su: 'Nonton stand up nepi ka nyakakak.',
					id: 'Nonton stand up sampai ngakak.',
					note: 'contoh disusun'
				},
				note: 'Padanan "ngakak" di komentar video lucu.'
			},
			{
				su: 'nyikikik',
				id: 'cekikikan, menahan tawa',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Barudak nyikikik di tukang, sieun kanyahoan dosén.',
					id: 'Anak-anak cekikikan di belakang, takut ketahuan dosen.',
					note: 'contoh disusun dari situasi di Mojok'
				},
				note: 'Tawa tanpa suara, mulut ditutup. Kata anteurannya *cikikik* (*cikikik seuri*).'
			},
			{
				su: 'nyengir',
				id: 'nyengir (tertawa tanpa suara, gigi terlihat)',
				register: 'netral',
				class: 'pagawéan',
				note: 'Mojok: bukan senyum, biasanya setelah kejadian memalukan kecil.'
			},
			{
				su: 'ngabarakatak',
				id: 'tertawa keras tapi singkat (mengagetkan)',
				register: 'loma',
				class: 'pagawéan',
				note: 'Bisa membuat orang di sekitar kaget. Kata anteurannya *barakatak* (*barakatak seuri*). Mojok juga mencatat *ceuleukeutek* (pelan dan singkat) dan *nyalakatak* (pelan tapi lama).'
			}
		],
		sources: [
			'gaul-mojok-ungkapan',
			'gaul-mojok-susah-diartikan',
			'gaul-mojok-kamus-nyunda',
			'gaul-mojok-tawa',
			'gaul-liputan6-aing-maung',
			'gaul-liputan6-hareudang',
			'gaul-cnn-aing-maneh',
			'gaul-ginanjar-2026',
			'gaul-suwiktionary-seuri'
		]
	},
	{
		id: 'gaul-kasar',
		title: 'Kata kasar: kenali, jangan dipakai',
		level: 'dasar',
		description:
			'Kata kasar dan makian yang sering muncul di komentar, game, dan obrolan anak muda. Tujuannya supaya paham, bukan untuk dipakai: ke orang yang tidak akrab bisa memicu ribut.',
		items: [
			{
				su: 'aing',
				id: 'aku, gue (penanda akrab antarteman, juga rasa bangga)',
				register: 'kasar',
				alt: 'urang, kuring (loma); abdi (lemes)',
				class: 'gaganti',
				example: {
					su: 'Aing rék balik heula, nya.',
					id: 'Gue pulang duluan, ya.',
					note: 'Dari Wiktionary.'
				},
				note: 'Kasar dan tidak sopan ke orang tua. Antar teman dekat (terutama lelaki) biasa dan akrab, juga untuk rasa bangga ("*Aing Bobotoh Persib*"). Di Banten dianggap tidak sekasar di Priangan (opini Mojok).'
			},
			{
				su: 'sia',
				id: 'kamu, lu (sangat kasar; saat marah atau antarteman dekat)',
				register: 'kasar',
				alt: 'manéh (loma); anjeun (lemes)',
				class: 'gaganti',
				example: {
					su: 'Tah! Deuleu éta ku sia sorangan!',
					id: 'Nah! Kamu lihat sendiri itu!',
					note: 'Dari Wiktionary.'
				},
				note: 'Kasar. Pasangan *aing*. Ginanjar dkk. menyebutnya kata ganti orang kedua yang sangat kasar di komentar media sosial.'
			},
			{
				su: 'siah',
				id: 'kamu! (penguat bentakan)',
				register: 'kasar',
				example: {
					su: 'Indit siah ka ditu!',
					id: 'Pergi kamu sana!',
					note: 'contoh disusun dari pola Mojok dan detikJabar'
				},
				note: 'Kasar, menambah nada membentak. Pengecualian: "*Hag siah*!" yang bercanda.'
			},
			{
				su: 'anjing',
				id: 'makian (harfiah: anjing)',
				register: 'kasar',
				example: {
					su: 'Anjing, urang ditilang pulisi!',
					id: 'Sial, aku ditilang polisi!',
					note: 'contoh disusun (disundakan dari contoh Mojok berbahasa Indonesia)'
				},
				note: 'Makian paling umum, untuk marah atau kaget. Di sebagian kalangan anak muda dipakai seperti koma, tetapi ke orang yang tidak akrab memicu ribut. Jangan dipakai.'
			},
			{
				su: 'anying',
				id: 'makian (sialan, kesal)',
				register: 'kasar',
				example: {
					su: 'Si anying téh ngareureuwas waé!',
					id: 'Sialan, dia ngagetin terus!',
					note: 'Dari contoh Mojok.'
				},
				note: 'Pelunakan anjing; Mojok menempatkannya di tingkat kesal yang mulai naik. Tetap kasar.'
			},
			{
				su: 'anjir / njir',
				id: 'anjir (kaget, kagum)',
				register: 'kasar',
				example: {
					su: 'Anjir, hapé anyar euy, meni gaya.',
					id: 'Anjir, HP baru nih, gaya banget.',
					note: 'Dari contoh detikJabar.'
				},
				note: 'Paling lunak dari keluarga anjing, sering untuk kagum. Varian: *anjrit*. Tetap dianggap umpatan.'
			},
			{
				su: 'ajig',
				id: 'duh! (malu, bercanda)',
				register: 'kasar',
				example: {
					su: 'Duh, éra, ajig!',
					id: 'Duh, malu, ajig!',
					note: 'Diringkas dari contoh Mojok.'
				},
				note: 'Tingkat paling rendah di skala Mojok, biasanya mengundang tawa. Tetap bentuk plesetan makian.'
			},
			{
				su: 'goblog',
				id: 'bodoh, tolol',
				register: 'kasar',
				class: 'sipat',
				example: {
					su: 'Goblog, urang dicopét tadi!',
					id: 'Sial, aku kecopetan tadi!',
					note: 'contoh disusun (disundakan dari contoh Mojok berbahasa Indonesia)'
				},
				note: 'Sangat kasar. Mojok: hanya untuk emosi negatif, tidak cocok untuk kabar gembira.'
			},
			{
				su: 'kéhéd',
				id: 'makian sangat kasar (harfiah: kemaluan laki-laki)',
				register: 'kasar',
				example: {
					su: 'Kéhéd, ari aya butuhna wé ka urang.',
					id: 'Sialan, cuma kalau ada perlunya saja ke aku.',
					note: 'Dari contoh detikJabar.'
				},
				note: 'Sering ditulis *kehed*. Di komentar dipakai setara "sialan" (Ginanjar dkk.), tetapi arti harfiahnya vulgar (Coolsma 1913; id.wiktionary). Cukup dikenali.'
			},
			{
				su: 'belegug',
				id: 'bodoh, dungu',
				register: 'kasar',
				class: 'sipat',
				example: {
					su: 'Dasar belegug manéh mah.',
					id: 'Dasar bodoh kamu.',
					note: 'Dari contoh Mojok.'
				},
				note: 'Mojok menaruhnya di tingkat "biasa", detikJabar menyebutnya menghina bila ke orang.'
			},
			{
				su: 'ontohod',
				id: 'tolol; (arti lama) makhluk aneh',
				register: 'kasar',
				note: 'Terkenal dari cerita Si Kabayan (detikJabar). Coolsma (1913): harfiahnya kanguru, dalam pemakaian sehari-hari berarti monster atau makhluk aneh. Kasar.'
			},
			{
				su: 'koplok',
				id: 'tolol (setara goblok)',
				register: 'kasar',
				class: 'sipat',
				example: {
					su: 'Koplok, teu baleg pisan jadi jelema téh.',
					id: 'Tolol, jadi orang kok nggak bener.',
					note: 'Dari contoh detikJabar.'
				},
				note: 'Kasar, dipakai sebagai julukan menghina.'
			},
			{
				su: 'dodol',
				id: 'konyol, bego (ringan)',
				register: 'loma',
				class: 'sipat',
				example: {
					su: 'Dodol pisan manéh mah.',
					id: 'Konyol banget kamu.',
					note: 'Dari contoh Mojok.'
				},
				note: 'Paling ringan di daftar Mojok, nada bercanda. Tetap meledek.'
			},
			{
				su: 'belekok',
				id: 'bodoh',
				register: 'kasar',
				class: 'sipat',
				example: {
					su: 'Manéh mah da belekok.',
					id: 'Kamu itu bodoh.',
					note: 'Dari contoh detikJabar.'
				},
				note: 'Terdengar lucu, tetapi tetap kasar (detikJabar).'
			},
			{
				su: 'boloho',
				id: 'bodoh',
				register: 'kasar',
				class: 'sipat',
				example: {
					su: 'Dasar budak boloho.',
					id: 'Dasar anak bodoh.',
					note: 'Dari contoh detikJabar.'
				},
				note: 'Terdengar lebih lunak, tetapi detikJabar menyarankan tidak dipakai ke orang lain.'
			},
			{
				su: 'bebel',
				id: 'makian sangat kasar (harfiah: kemaluan laki-laki), setara kéhéd',
				register: 'kasar',
				note: 'id.wiktionary menandainya cohag (vulgar). detikJabar menyarankan dihindari. Cukup dikenali.'
			},
			{
				su: 'bagong',
				id: 'makian (harfiah: babi hutan)',
				register: 'kasar',
				note: 'Mirip anjing sebagai makian (detikJabar). Ginanjar dkk. mencatat "*anak bagong*" sebagai hinaan di komentar.'
			},
			{
				su: 'cileupeung',
				id: 'bodoh dan keras kepala',
				register: 'kasar',
				class: 'sipat',
				example: {
					su: 'Dibéjaan ulah balik kalah balik, dasar cileupeung!',
					id: 'Dibilang jangan pulang malah pulang, dasar bebal!',
					note: 'Dari contoh Mojok.'
				},
				note: 'Makian, tetapi menurut Mojok lebih ringan dari *kéhéd* atau *belegug*.'
			},
			{
				su: 'modar',
				id: 'mampus, mati (kasar)',
				register: 'kasar',
				alt: 'maot (loma); paéh (kasar)',
				class: 'pagawéan',
				example: {
					su: 'Modar tah, barudak kapanggih garelut ku pulisi.',
					id: 'Mampus, anak-anak ketahuan berkelahi oleh polisi.',
					note: 'Dari contoh detikJabar.'
				},
				note: 'Ginanjar dkk.: bentuk kasar untuk mati; di komentar dipakai sinis, mis. karier yang hancur.'
			},
			{
				su: 'hakan / lebok',
				id: 'rasain!, makan tuh! (harfiah: makan, kasar)',
				register: 'kasar',
				alt: 'dahar (loma); S: neda; B: tuang',
				class: 'pagawéan',
				example: {
					su: 'Hakan siah, bongan teu ngadéngékeun.',
					id: 'Rasain, salah sendiri nggak dengar.',
					note: 'Dari contoh detikJabar.'
				},
				note: 'Kasar. Kedua kata berarti makan dalam tingkat kasar.'
			},
			{
				su: 'halik',
				id: 'minggir! (mengusir)',
				register: 'kasar',
				class: 'pagawéan',
				example: {
					su: 'Halik, motor rék liwat!',
					id: 'Minggir, motor mau lewat!',
					note: 'Diringkas dari contoh detikJabar.'
				},
				note: 'Kasar, sering diikuti *siah*.'
			},
			{
				su: 'ngajedog',
				id: 'diam di tempat, ngendon (kasar untuk cicing)',
				register: 'kasar',
				alt: 'cicing (loma)',
				class: 'pagawéan',
				example: {
					su: 'Ngajedog atuh manéh téh!',
					id: 'Diam di situ dong kamu!',
					note: 'Dari contoh Mojok.'
				},
				note: 'Mojok memasukkannya ke kata yang sebenarnya kasar; detikJabar tidak menyebutnya umpatan. Nada kesal.'
			},
			{
				su: 'Beungeut sia!',
				id: 'muka lu! (menghina)',
				register: 'kasar',
				class: 'ungkapan',
				note: 'Mojok: padanan "matamu!". *beungeut* sendiri hanya kata loma untuk muka (lihat tema tubuh); jadi kasar saat dipakai menghina.'
			},
			{
				su: 'babangus',
				id: 'mulut, moncong (kasar)',
				register: 'kasar',
				alt: 'sungut (loma); baham (lemes)',
				class: 'barang',
				note: 'detikJabar menyandingkannya dengan *sungut*; *sungut* sendiri loma (lihat tema tubuh) dan baru kasar bila dipakai menghina.'
			},
			{
				su: 'Waduk sia!',
				id: 'bohong lu! (harfiah: tahi)',
				register: 'kasar',
				class: 'ungkapan',
				note: 'Jebakan: *waduk* Sunda = kotoran, bukan bendungan (Mojok). Sangat kasar.'
			}
		],
		sources: [
			'gaul-wiktionary-aing',
			'gaul-wiktionary-sia',
			'gaul-hipwee-kosakata',
			'gaul-cnn-aing-maneh',
			'gaul-mojok-aing',
			'gaul-mojok-aing-banten',
			'gaul-mojok-tidak-baik',
			'gaul-mojok-anjing-goblog',
			'gaul-mojok-anjing-emosi',
			'gaul-mojok-kasar-10',
			'gaul-mojok-susah-diartikan',
			'gaul-mojok-20-kata',
			'gaul-detik-kasar-20',
			'gaul-ginanjar-2026',
			'gaul-idwiktionary-bebel',
			'gaul-coolsma-1913',
			'gaul-rigg-1862',
			'gaul-kamussunda'
		]
	},
	{
		id: 'gaul-panggero',
		title: 'Panggero: sapaan di chat dan komentar',
		level: 'dasar',
		description:
			'Sapaan yang dipakai menyapa orang di komentar, grup WA, dan ke pedagang. Bentuk keluarga dasarnya (akang, tétéh, ujang, enéng, bibi) ada di tema keluarga.',
		items: [
			{
				su: 'Kang',
				id: 'sapaan ke pria di komentar, YouTuber, atau penjual (bentuk pendek akang)',
				register: 'netral',
				example: {
					su: 'Nuhun, Kang, videona mangpaat pisan.',
					id: 'Makasih, Mas, videonya bermanfaat banget.',
					note: 'contoh disusun'
				},
				note: 'Sapaan paling aman ke pria di kolom komentar (YouTuber, penjual). Mojok: *akang* lebih sopan dari *aa*. Ridwan Kamil disapa "*Kang Emil*" di komentar (Ginanjar dkk.).'
			},
			{
				su: 'A',
				id: 'sapaan santai di chat ke pria yang sedikit lebih tua (dari aa)',
				register: 'netral',
				example: {
					su: 'A Irwan, kumaha damang?',
					id: 'Kak Irwan, apa kabar?',
					note: 'contoh disusun (disundakan dari contoh Mojok berbahasa Indonesia)'
				},
				note: 'Lebih santai dari *Kang*. Dipakai yang lebih muda ke pria yang sedikit lebih tua.'
			},
			{
				su: 'Ceu / Euceu / Ceuceu',
				id: 'mbak, kak (perempuan lebih tua, akrab)',
				register: 'loma',
				example: {
					su: 'Ceu, bala-bala aya kénéh?',
					id: 'Mbak, bakwan masih ada?',
					note: 'contoh disusun'
				},
				note: 'Lebih loma dari *tétéh*. Mojok: hanya ke yang sudah akrab; banyak perempuan tidak suka dipanggil begitu oleh orang asing.'
			},
			{
				su: 'Yi / Ayi',
				id: 'dik (pria lebih tua ke pria lebih muda)',
				register: 'netral',
				example: {
					su: 'Yi, sapoé biasana meunang sabaraha orderan?',
					id: 'Dik, sehari biasanya dapat berapa order?',
					note: 'contoh disusun (disundakan dari contoh Mojok berbahasa Indonesia)'
				},
				note: 'Mojok: lebih ramah dan sopan dari *jang*.'
			},
			{
				su: 'Mang / Mamang',
				id: 'paman; bang (ke pedagang atau sopir)',
				register: 'netral',
				example: {
					su: 'Kiri, Mang!',
					id: 'Kiri, Bang! (minta turun dari angkot)',
					note: 'contoh disusun dari contoh Mojok "*Kiri tukang, Mang*!"'
				},
				note: 'Awaliyah dkk. mencatat *mang* dari *mamang* (paman). Di angkot, "kiri" dipakai apa adanya sebagai tanda minta turun. Pemakaian ke pedagang dan sopir dari contoh Mojok dan pengetahuan umum.'
			},
			{
				su: 'Wa / Uwa',
				id: 'uwak (kakak dari orang tua)',
				register: 'netral',
				note: 'Bentuk pendek *wa* dari *uwa* (Awaliyah dkk.). Dipakai juga untuk menyapa orang yang jauh lebih tua (pengetahuan umum, perlu cek).'
			},
			{
				su: 'Engkang',
				id: 'kakanda (panggilan istri ke suami)',
				register: 'lemes',
				note: 'Mojok: lebih terhormat dari *akang*; dipakai istri ke suami atau adik ke kakak sulung. Nada hormat, bukan main-main.'
			},
			{
				su: 'Nyai / Nyi',
				id: 'panggilan untuk perempuan (istri, anak perempuan)',
				register: 'netral',
				note: 'Hati-hati: pada masa kolonial berkonotasi gundik (Mojok). Sekarang jarang, kadang dipakai mertua ke menantu atau suami ke istri.'
			},
			{
				su: 'Aa / Néng',
				id: 'sayang (panggilan pasangan)',
				register: 'loma',
				example: {
					su: 'Néng, engké ku Aa dijemput, nya.',
					id: 'Sayang, nanti aku jemput ya.',
					note: 'contoh disusun'
				},
				note: 'Mojok: perempuan memanggil pasangan *aa*, lelaki memanggil pasangan *néng*; terkesan gaul dan modern. Arti keluarga ada di tema keluarga.'
			},
			{
				su: 'Lur',
				id: 'bro, saudara (dari dulur)',
				register: 'loma',
				example: {
					su: 'Geus dahar, lur?',
					id: 'Sudah makan, bro?',
					note: 'contoh disusun (disundakan dari contoh Mojok berbahasa Indonesia)'
				},
				note: 'Akrab dan hangat, sering di grup dan ucapan ("*Wilujeng tepang taun, lur*").'
			},
			{
				su: 'Barudak',
				id: 'guys, gaes (sapaan ke kelompok)',
				register: 'loma',
				example: {
					su: 'Barudak, engké peuting kumpul di warung, nya!',
					id: 'Guys, nanti malam kumpul di warung ya!',
					note: 'contoh disusun'
				},
				note: 'Arti dasarnya anak-anak. Liputan6: dipakai menyapa teman atau kelompok segala umur, juga di tagar dan meme.'
			},
			{
				su: 'si ...',
				id: 'si (sebelum nama atau julukan)',
				register: 'loma',
				example: {
					su: 'Si Asep mah sok telat.',
					id: 'Si Asep itu suka telat.',
					note: 'contoh disusun'
				},
				note: 'Ginanjar dkk.: *si* menandai keakraban, tetapi juga bisa merendahkan bila dipakai untuk julukan ejekan.'
			}
		],
		sources: [
			'gaul-awaliyah-2026',
			'gaul-mojok-panggilan-pria',
			'gaul-mojok-panggilan-perempuan',
			'gaul-mojok-panggilan-sayang',
			'gaul-mojok-pertemanan',
			'gaul-mojok-20-kata',
			'gaul-mojok-aing',
			'gaul-liputan6-barudak',
			'gaul-merdeka-ultah',
			'gaul-ginanjar-2026'
		]
	}
];
