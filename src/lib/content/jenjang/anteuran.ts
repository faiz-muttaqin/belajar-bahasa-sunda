import type { Source, VocabTheme } from '../types.js';

/**
 * Kecap anteuran / kecap panganteur and expressive sound words.
 *
 * Terms differ by book. Sudaryat and Yudibrata (via Wikipédia Sunda) call the word
 * BEFORE a verb or state word "kecap panganteur" (gék diuk, bray beurang); older and
 * university work (Djajasudarma 1986, via Wacana 2025) calls the same thing "kecap
 * anteuran"; school blogs call the word AFTER a colour or quality "kecap panganteb"
 * (hideung lestreng). Here: class 'panganteur' = the word goes before the verb or state;
 * class 'anteuran' = colour and quality intensifiers, sound imitations and expressive
 * sound reduplication; expressive verbs (ngajentul, ngabecir) and reduplications that
 * name things or repeated actions get 'pagawéan' or 'barang'.
 *
 * Pairs are fixed: every pair was checked against at least one source in the theme's
 * `sources`, except where the note says it is from general knowledge; single-source or
 * conflicting pairs say so in `note`. Spelling normalised to é and eu (most sources write
 * without diacritics). Register of a panganteur pair follows its verb: 'loma' when the
 * verb has a lemes form in the undak-usuk tables. `alt` holds only lemes combinations,
 * composed from those tables ("S:" = for yourself, "B:" = for others); spelling variants
 * and related pairs go in `note`. Examples marked "contoh disusun" were composed for this
 * site; the others are quoted from the source named in the note.
 */
export const anteuranSources: Source[] = [
	{
		id: 'ant-src-wiki-kecap',
		title: 'Kecap (basa Sunda), bagian Kecap panganteur (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Kecap_(basa_Sunda)',
		author:
			'Wikipédia Sunda (artikel merujuk Sudaryat dan Yudibrata 2007 untuk pembagian kelas kata; tabel panganteur tanpa rujukan)',
		note: 'Tabel kecap panganteur pagawéan (gék diuk, jung nangtung, pok ngomong) dan panganteur kaayaan (bray beurang, jep jempé, beleték peupeus). Daftar pasangan utama; tabelnya sendiri tidak memberi rujukan.'
	},
	{
		id: 'ant-src-wiki-rajekan',
		title: 'Kecap rajékan (basa Sunda) (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Kecap_raj%C3%A9kan_(basa_Sunda)',
		author: 'Wikipédia Sunda',
		note: 'Jenis rajékan dengan contoh dwireka (pulang-pelong, luak-lieuk, tual-toél) dan trilingga (tang-ting-tung, trang-tring-trung). Artikel ditandai tanpa rujukan.'
	},
	{
		id: 'ant-src-wacana-2025',
		title:
			'Sundanese "Kecap Anteuran" from the perspective of Japanese onomatopoeia (Wacana 26(1), 2025)',
		url: 'https://scholarhub.ui.ac.id/wacana/vol26/iss1/10',
		author: 'Yuyu Yohana Risagarniwa, Hera Meganova Lyra, Rahmat Sopian',
		note: '65 kecap anteuran dari Djajasudarma 1986 dengan kalimat contoh dan beda nuansa (blug/bluk/bleg, kaplok/gaplok/gampleng/jeprot, rot/regot/leguk/suruput, nging/ngék/segruk).'
	},
	{
		id: 'ant-src-mahmud-ampera-2017',
		title:
			'Keunikan dalam kesemestaan pada penerjemahan kecap anteuran dari bahasa Sunda ke dalam bahasa Inggris (JLT 7(2), 2017)',
		url: 'https://jurnal.polinema.ac.id/index.php/jlt/article/download/188/80/526',
		author: 'Erlina Zulkifli Mahmud, Taufik Ampera',
		note: 'Kuniang hudang, gék diuk, cara makan am/bek/belewek/kedewek, contoh jep jempé, plung kecemplung, blug ragrag, clo diuk.'
	},
	{
		id: 'ant-src-coolsma-1913',
		title: 'Soendaneesch-Hollandsch woordenboek (1913), teks OCR di archive.org',
		url: 'https://archive.org/details/soendaneesch-hollandsch-woordenboek',
		author: 'S. Coolsma',
		note: 'Kamus Sunda-Belanda; banyak entri "werkw. tusschenw." (kata pengantar kerja) dengan kata kerja pasangannya. Dipakai untuk memeriksa pasangan dan nuansa makna.'
	},
	{
		id: 'ant-src-rigg-1862',
		title: 'A dictionary of the Sunda language of Java (1862), teks OCR di archive.org',
		url: 'https://archive.org/details/sundanesedictgoog2',
		author: 'Jonathan Rigg',
		note: 'Menyebut kecap anteuran sebagai "idiomatic expressions" dengan contoh (gék baé diuk, jol baé datang, bus asup ka imah).'
	},
	{
		id: 'ant-src-muhsin',
		title: 'Kasusastraan Sunda: kecap anteuran jeung kecap panganteb',
		url: 'https://muhsinpamungkas.wordpress.com/2011/05/11/kasusastraan-sunda-kecap-anteuran-jeung-kecap-panganteb-bagian-kasapuluh/',
		author: 'Muhsin Pamungkas',
		note: 'Contoh kecap anteuran (gék diuk, bral miang, reup saré) dan kecap panganteb (pendék pécékrék, geulis kawanti-wanti, hideung cakeutreuk/meles, konéng enay).'
	},
	{
		id: 'ant-src-akmal-2017',
		title: 'Warna Kecap',
		url: 'https://akmalazb.blogspot.com/2017/03/warna-kecap.html',
		author: 'Akmal AZB',
		note: 'Kecap panganteb warna (beureum euceuy, konéng enay, bodas ngeplak) dan kecap anteuran (gék diuk, jol datang, bray caang, blug labuh).'
	},
	{
		id: 'ant-src-sundajr-wangun',
		title: 'Basa Sunda: Wangun kecap basa Sunda',
		url: 'https://bahasasundajr.blogspot.com/p/wangun-kecap-basa-sunda.html',
		author: 'bahasasundajr.blogspot.com',
		note: 'Isi sama dengan Akmal 2017: panganteb warna dan daftar kecap anteuran.'
	},
	{
		id: 'ant-src-sundajr-warna',
		title: 'Basa Sunda: Rupa-rupa warna',
		url: 'https://bahasasundajr.blogspot.com/p/rupa-rupa-warna.html',
		author: 'bahasasundajr.blogspot.com',
		note: 'Penjelasan berbahasa Sunda tiap penguat warna: hideung lestreng/santen/lagedu/meles, bodas ngeplak, konéng umyang/enay, beureum euceuy, héjo ngagedod.'
	},
	{
		id: 'ant-src-sadulur-2012',
		title: 'Kecap sesebutan kaayaan / sipat barang',
		url: 'http://blogsundasadulur.blogspot.com/2012/04/kecap-sesebutan-kaayaan-sipat-barang.html',
		author:
			'Baraya Sunda Sadulur (Iing Firmansyah), mengutip Peperenian karya Ahmad Hadi (Geger Sunten)',
		note: 'Daftar pasangan sipat: warna, rasa (amis kareueut, lada néwéwét), bau, dan kaayaan (poék mongkléng, leutik camperenik).'
	},
	{
		id: 'ant-src-sundanologi-2013',
		title: 'Kecap sesebutan kaayaan (sipat)',
		url: 'http://sundanologi.blogspot.com/2013/11/kecap-sesebutan-kaayaan-sipat.html',
		author: 'Iing Firmansyah (via blog Urang Sunda Kamarana?)',
		note: 'Daftar yang sama dengan Sadulur, plus pait molélél; menulis haseum ngagendil (Sadulur: ngadengil).'
	},
	{
		id: 'ant-src-detik-warna',
		title: 'Daftar lengkap istilah warna dalam bahasa Sunda, namanya unik! (detikJabar, 2022)',
		url: 'https://www.detik.com/jabar/budaya/d-6305903/daftar-lengkap-istilah-warna-dalam-bahasa-sunda-namanya-unik',
		author: 'Tya Eka Yulianti',
		note: 'Istilah turunan warna dengan arti Indonesia (bodas nyacas, hideung lestreng, beureum burahay, héjo ngagedod, konéng umyang).'
	},
	{
		id: 'ant-src-wisatabdg-warna',
		title: 'Sebutan istilah warna-warna dalam bahasa Sunda dan penjelasannya (2020)',
		url: 'https://www.wisatabdg.com/2020/08/sebutan-istilah-warna-warna-dalam.html',
		author: 'wisatabdg.com',
		note: 'Tingkat keterangan warna (euceuy, nyacas, meles, saulas, ngagedod) dan penjelasan hideung lestreng, cakeutreuk, lagedu.'
	},
	{
		id: 'ant-src-kompasiana-warna',
		title: 'Karakteristik sistem warna dalam bahasa Sunda (Kompasiana)',
		url: 'https://www.kompasiana.com/bagus0101/67f3711b34777c1d9b74fb72/karakteristik-sistem-warna-dalam-bahasa-sunda',
		author: 'bagus0101 (Kompasiana)',
		note: 'Gradasi warna (beureum obroy, konéng obyar, bodas ngeplak lebih putih dari nyacas) dan ungkapan héjo lémbok leubeut daun.'
	},
	{
		id: 'ant-src-wikt-lestreng',
		title: 'lestreng (Wikikamus basa Sunda)',
		url: 'https://su.wiktionary.org/wiki/lestreng',
		author: 'Wikikamus Sunda, dari Kamus Basa Sunda R.A. Danadibrata',
		note: 'Kecap panganteb kana hideung, dua kalimat contoh.'
	},
	{
		id: 'ant-src-wikt-meles',
		title: 'meles (Wikikamus basa Sunda)',
		url: 'https://su.wiktionary.org/wiki/meles',
		author: 'Wikikamus Sunda, dari Kamus Basa Sunda R.A. Danadibrata',
		note: 'Sama dengan lestreng, biasanya untuk warna bulu atau rambut; dua kalimat contoh.'
	},
	{
		id: 'ant-src-wikt-umyang',
		title: 'umyang (Wikikamus basa Sunda)',
		url: 'https://su.wiktionary.org/wiki/umyang',
		author: 'Wikikamus Sunda, dari Kamus Basa Sunda R.A. Danadibrata',
		note: 'umyang atau omyang, kecap panganteb kana warna konéng; dua kalimat contoh.'
	},
	{
		id: 'ant-src-wikt-euceuy',
		title: 'euceuy (Wikikamus basa Sunda)',
		url: 'https://su.wiktionary.org/wiki/euceuy',
		author: 'Wikikamus Sunda',
		note: 'Kecap katerangan untuk beureum, arti Indonesia "merah merona"; satu kalimat contoh.'
	},
	{
		id: 'ant-src-wikt-kareueut',
		title: 'kareueut (Wikikamus basa Sunda)',
		url: 'https://su.wiktionary.org/wiki/kareueut',
		author: 'Wikikamus Sunda',
		note: 'amis kacida, rasa yang lebih dari manis; dua kalimat contoh.'
	},
	{
		id: 'ant-src-wikt-camperenik',
		title: 'camperenik (Wikikamus basa Sunda)',
		url: 'https://su.wiktionary.org/wiki/camperenik',
		author: 'Wikikamus Sunda',
		note: 'leutik tapi lucu, arti Indonesia "mungil"; satu kalimat contoh.'
	},
	{
		id: 'ant-src-wikt-kedeplik',
		title: 'kedeplik (Wikikamus basa Sunda)',
		url: 'https://su.wiktionary.org/wiki/kedeplik',
		author: 'Wikikamus Sunda',
		note: 'Satu baris: kandel pisan.'
	},
	{
		id: 'ant-src-wikt-meredong',
		title: 'meredong (Wikikamus basa Sunda)',
		url: 'https://su.wiktionary.org/wiki/meredong',
		author: 'Wikikamus Sunda',
		note: 'Satu baris: poék alias angkeub.'
	},
	{
		id: 'ant-src-wikt-peupeus',
		title: 'peupeus (Wikikamus basa Sunda)',
		url: 'https://su.wiktionary.org/wiki/peupeus',
		author: 'Wikikamus Sunda',
		note: 'peupeus = pecah (barang kaca atau gerabah); satu kalimat contoh.'
	},
	{
		id: 'ant-src-smanda-sukabumi',
		title: 'Tatabasa Sunda (blog pembelajaran SMA Negeri 2 Kota Sukabumi)',
		url: 'https://sundasmandasukabumi.blogspot.com/2009/09/tatabasa-sunda.html',
		author: 'Sundasmanda Sukabumi',
		note: 'Daftar kecap panganteur pagawéan dan kaayaan yang sama dengan Wikipédia Sunda, dipakai sebagai materi SMA.'
	},
	{
		id: 'ant-src-almarwah-2012',
		title: 'Rupa-rupa kecap dina basa Sunda (blog Linuhung Sunda)',
		url: 'http://sundanaalmarwah.blogspot.com/2012/04/rupa-rupa-kecap-dina-basa-sunda.html',
		author: 'Rudi Linuhung',
		note: 'Jenis rajékan dengan contoh: dwireka (luak-lieuk, tumpa-tempo, jul-jol, crung-creng), trilingga (dag-dig-dug, hah-heh-hoh, pak-pik-pek), dwisasana (cikikik, cakakak).'
	},
	{
		id: 'ant-src-soal-sd6-sumatif',
		title: 'Sumatif akhir semester I Bahasa Sunda SD/MI kelas 6 (dokumen Google)',
		url: 'https://docs.google.com/document/d/1Q4AeEE8NHGuuDADvQuKv-98DByh4O8EV/export?format=pdf',
		author: 'Penyusun soal tidak disebut',
		note: 'Soal 15: memilih kecap anteuran "hing" untuk ceurik. Bukti materi ini diuji di SD kelas 6.'
	},
	{
		id: 'ant-src-soal-sd6-pas',
		title: 'Penilaian akhir semester 1 Bahasa Sunda kelas VI (dokumen Google)',
		url: 'https://docs.google.com/document/d/1v1AXajDWVEDNG4xoGY1iwfMfOrSkYVkZ/export?format=pdf',
		author: 'Penyusun soal tidak disebut',
		note: 'Soal 30: kalimat dengan kecap panganteur pagawéan (regot nginum, gebut labuh, hing ceurik).'
	},
	{
		id: 'ant-src-soal-smp',
		title: 'Kumpulan soal Bahasa Sunda SMP (kumpulansoalsmpn.blogspot.com, dokumen Google)',
		url: 'https://docs.google.com/document/d/1fg83R5kYgLxyycu0LEQShDbx90awQGSh/export?format=pdf',
		author: 'kumpulansoalsmpn.blogspot.com',
		note: 'Soal 31: "Am dahar cacamuilan" sebagai pemakaian kecap anteuran yang benar (pilihan salah: berebet diuk, gék nginum, jung solat).'
	}
];

const DISUSUN = 'contoh disusun';

export const anteuranVocab: VocabTheme[] = [
	{
		id: 'ant-warna',
		title: 'Penguat warna (anteuran warna)',
		level: 'sd',
		description:
			'Kata setelah nama warna yang berarti "sekali" dengan nuansa tertentu (hideung lestreng = hitam legam). Biasanya berpasangan tetap (lestreng untuk hideung; euceuy untuk beureum menurut Wikikamus), walau Detik dan wisatabdg menyebut euceuy sebagai tingkat "amat sangat" secara umum. Sumber sekolah menyebutnya kecap panganteb; jenjang SD adalah perkiraan.',
		items: [
			{
				su: 'bodas ngeplak',
				id: 'putih bersih sekali, putih merata tanpa noda',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Bajuna bodas ngeplak, kakara dikumbah.',
					id: 'Bajunya putih bersih sekali, baru dicuci.',
					note: DISUSUN
				},
				note: 'Bahasasundajr: putihnya rata, tidak tercampur warna lain sedikit pun. Kompasiana menyebut *ngeplak* lebih putih daripada *nyacas*.'
			},
			{
				su: 'bodas nyacas',
				id: 'putih bersih cemerlang',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Témbokna dicét deui, ayeuna bodas nyacas.',
					id: 'Temboknya dicat ulang, sekarang putih bersih cemerlang.',
					note: DISUSUN
				},
				note: 'Bahasasundajr: sama dengan *bodas ngeplak*. Coolsma: *nyacas* = jernih, terang.'
			},
			{
				su: 'hideung lestreng',
				id: 'hitam legam, hitam pekat (seperti arang)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Katél Dian hideung lestreng can digosok.',
					id: 'Wajan Dian hitam legam, belum digosok.',
					note: 'Wikikamus Sunda.'
				},
				note: 'Sering untuk kulit yang gosong kena matahari (wisatabdg). Coolsma: *léstréng* = *lentréng* (varian).'
			},
			{
				su: 'hideung meles',
				id: 'hitam legam mengilap (rambut, bulu)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Buuk Dian hideung meles jeung panjang.',
					id: 'Rambut Dian hitam legam berkilau dan panjang.',
					note: 'Wikikamus Sunda.'
				},
				note: 'Untuk rambut orang atau bulu hewan (Sadulur).'
			},
			{
				su: 'hideung cakeutreuk',
				id: 'hitam pekat dan kusam',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Leungeunna hideung cakeutreuk sabada ngoprék motor.',
					id: 'Tangannya hitam pekat kotor setelah mengutak-atik motor.',
					note: DISUSUN
				},
				note: 'Detik: hitam pekat. Coolsma: hitam kusam, kotor. Wisatabdg: hitam yang melebihi batas. Nuansa kusam perlu dicek penutur.'
			},
			{
				su: 'hideung lagedu',
				id: 'hitam kusam, tidak bersih (kulit; juga pakaian lusuh)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Kulitna hideung lagedu, béda jeung lanceukna nu hideung santen.',
					id: 'Kulitnya hitam kusam, berbeda dengan kakaknya yang hitam manis.',
					note: DISUSUN
				},
				note: 'Bukan penguat "sekali", tetapi nuansa negatif. Bahasasundajr: untuk kulit orang, kebalikan *hideung santen*. Wisatabdg: hitam lusuh seperti pakaian yang terlalu lama dipakai. Detik: hitam kotor berdebu.'
			},
			{
				su: 'hideung santen',
				id: 'hitam manis (kulit)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Mojang éta téh hideung santen, manis kacirina.',
					id: 'Gadis itu hitam manis, tampak manis dipandang.',
					note: DISUSUN
				},
				note: 'Pujian, bukan penguat. Bahasasundajr: kulit hitam bersih, *manis kacirina* (tampak manis). Manis = menarik dipandang; *amis* = manis di lidah.'
			},
			{
				su: 'beureum euceuy',
				id: 'merah menyala, merah sekali (seperti darah)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Néng Ida mah resep nganggé acuk warna beureum euceuy.',
					id: 'Neng Ida suka memakai baju warna merah menyala.',
					note: 'Wikikamus Sunda (kalimat lemes).'
				},
				note: 'Juga untuk wajah orang yang sangat marah (bahasasundajr). Wikikamus menandainya basa loma, tetapi tidak ada bentuk lemes; contohnya sendiri kalimat lemes.'
			},
			{
				su: 'beureum burahay',
				id: 'merah merona',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Pipina beureum burahay katojo panonpoé.',
					id: 'Pipinya merah merona terkena matahari.',
					note: DISUSUN
				},
				note: 'Detik: merah merona; Akmal menulis "*beureum euceuy (burahay)*". Coolsma justru mencatat *burahay* untuk kilau kuning. Sumber tidak sepakat, perlu cek penutur.'
			},
			{
				su: 'beureum obroy',
				id: 'merah cerah berkilau',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Cabéna geus asak, beureum obroy.',
					id: 'Cabainya sudah matang, merah cerah berkilau.',
					note: DISUSUN
				},
				note: 'Coolsma: *obroy* = merah terang dan berkilau, merah murni. Kompasiana memasukkannya ke gradasi "sangat merah".'
			},
			{
				su: 'konéng enay',
				id: 'kuning cerah mengilap, kuning sekali',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Cauna geus asak, konéng enay.',
					id: 'Pisangnya sudah matang, kuning cerah mengilap.',
					note: DISUSUN
				},
				note: 'Bahasasundajr: *konéng pisan*. Coolsma: kuning terang keemasan, terutama pisang matang dan kulit.'
			},
			{
				su: 'konéng umyang',
				id: 'kuning bersih cerah (seperti pisang matang atau padi menguning)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Tiung umyang jeung baju beureum nu merenah warnana.',
					id: 'Kerudung kuning cerah dan baju merah yang serasi warnanya.',
					note: 'Wikikamus Sunda. Kalimat sumber hanya memakai *umyang* tanpa *konéng*.'
				},
				note: 'Varian: *konéng omyang* (Wikikamus, bahasasundajr). Sadulur: dipakai untuk warna kulit orang. Detik menerjemahkan "kuning langsat".'
			},
			{
				su: 'héjo ngagedod',
				id: 'hijau sekali, hijau menyala',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Sawah téh héjo ngagedod sabada hujan.',
					id: 'Sawahnya hijau sekali setelah hujan.',
					note: DISUSUN
				},
				note: 'Varian: *héjo bagedod* dan *héjo binetot*, arti sama (bahasasundajr).'
			},
			{
				su: 'héjo lémbok',
				id: 'subur, makmur (tanaman tumbuh lebat; orang hidup berkecukupan)',
				register: 'netral',
				class: 'ungkapan',
				example: {
					su: 'Pepelakan di kebon téh héjo lémbok.',
					id: 'Tanaman di kebun tumbuh subur.',
					note: DISUSUN
				},
				note: 'Ungkapan, bukan penguat warna. Coolsma: ungkapan untuk tanaman tumbuh subur; untuk orang berarti hidup berkecukupan. Kompasiana: paribasa *héjo lémbok leubeut daun* = daerah makmur. Untuk "hijau sekali" pakai *héjo ngagedod*. Perlu dicek: Coolsma dan Kompasiana menulis *lembok* tanpa é.'
			},
			{
				su: 'beureum saulas',
				id: 'agak merah, kemerahan',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Langit soré téh beureum saulas.',
					id: 'Langit sore agak kemerahan.',
					note: DISUSUN
				},
				note: 'Kebalikan penguat: *saulas* = agak, bisa dipakai untuk banyak warna (*bodas saulas*, *héjo saulas*). Wisatabdg, Detik, Kompasiana.'
			}
		],
		sources: [
			'ant-src-akmal-2017',
			'ant-src-sundajr-wangun',
			'ant-src-sundajr-warna',
			'ant-src-sadulur-2012',
			'ant-src-sundanologi-2013',
			'ant-src-detik-warna',
			'ant-src-wisatabdg-warna',
			'ant-src-kompasiana-warna',
			'ant-src-wikt-lestreng',
			'ant-src-wikt-meles',
			'ant-src-wikt-umyang',
			'ant-src-wikt-euceuy',
			'ant-src-muhsin',
			'ant-src-coolsma-1913'
		]
	},
	{
		id: 'ant-sipat',
		title: 'Penguat sifat dan keadaan (anteuran sipat): rasa, bau, ukuran, cahaya',
		level: 'smp',
		description:
			'Penguat setelah kata sifat: amis kareueut (manis sekali), poék mongkléng (gelap gulita), leutik camperenik (kecil mungil). Daftar inti dari Peperenian (Ahmad Hadi) lewat dua blog; jenjang SMP adalah perkiraan.',
		items: [
			{
				su: 'amis kareueut',
				id: 'manis sekali, manis legit',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Buah aromanis téh meuni kareueut.',
					id: 'Mangga arumanis itu manis sekali.',
					note: 'Wikikamus Sunda (ejaan "*meuni*" sesuai sumber). Kalimat sumber hanya memakai *kareueut* tanpa *amis*.'
				},
				note: 'Coolsma: manis sampai meleleh di mulut.'
			},
			{
				su: 'haseum ngagendil',
				id: 'asam sekali',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Jeruk nipis mah haseum ngagendil.',
					id: 'Jeruk nipis itu asam sekali.',
					note: DISUSUN
				},
				note: 'Varian: *haseum ngadengil*. Sundanologi menulis *ngagendil*, Sadulur menulis *ngadengil*. Bentuk yang benar perlu dicek penutur.'
			},
			{
				su: 'lada néwéwét',
				id: 'pedas sekali sampai lidah terasa menyengat',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Sambelna lada néwéwét, nepi ka kesangan.',
					id: 'Sambalnya pedas menyengat sampai berkeringat.',
					note: DISUSUN
				},
				note: 'Coolsma: *newewet* = rasa menyengat di kulit atau di lidah karena cabai.'
			},
			{
				su: 'pait molélél',
				id: 'pahit sekali, pahit tak terkira',
				register: 'netral',
				class: 'anteuran',
				example: { su: 'Ubarna pait molélél.', id: 'Obatnya pahit sekali.', note: DISUSUN },
				note: 'Ada di Sundanologi dan Coolsma (*pait molélél* = pahit melebihi segala gambaran); tidak ada di daftar Sadulur.'
			},
			{
				su: 'pangsét moléték',
				id: 'asin sekali',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Lauk asinna pangsét moléték.',
					id: 'Ikan asinnya asin sekali.',
					note: DISUSUN
				},
				note: 'Coolsma: *pangsét* = asin. Pasangan hanya dari daftar Peperenian; arti penguat dari pengetahuan umum. Jangan tertukar dengan "sangit".'
			},
			{
				su: 'panas néréptép',
				id: 'panas menyengat, panas membakar',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Pasir di basisir panas néréptép.',
					id: 'Pasir di pantai panas membakar.',
					note: DISUSUN
				},
				note: 'Coolsma: *néréptép* = menghanguskan, panas terik (api, matahari, pasir).'
			},
			{
				su: 'seungit melenghir',
				id: 'harum semerbak',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Kembang malatina seungit melenghir.',
					id: 'Bunga melatinya harum semerbak.',
					note: DISUSUN
				},
				note: 'Coolsma merujuk *melenghir* ke *pélénghir*.'
			},
			{
				su: 'seungit meleber',
				id: 'harum menyebar ke mana-mana',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Sangu liwet seungit meleber ka mamana.',
					id: 'Nasi liwet harumnya menyebar ke mana-mana.',
					note: DISUSUN
				},
				note: 'Coolsma: *meléber* = seperti *ngadalingding* tapi lebih kuat, menyebarkan harum. Sumber menulis *meleber*.'
			},
			{
				su: 'seungit ngadalingding',
				id: 'harum lembut terbawa angin',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Angin peuting mawa ambeu kembang, seungit ngadalingding.',
					id: 'Angin malam membawa aroma bunga, harum lembut.',
					note: DISUSUN
				},
				note: 'Coolsma: *ngadalingding* = berembus pelan; juga harum bunga (*seungit ngadalingding*).'
			},
			{
				su: 'bau meledos',
				id: 'bau busuk menyengat',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Runtah nu teu dipiceun téh bau meledos.',
					id: 'Sampah yang tidak dibuang itu baunya busuk menyengat.',
					note: DISUSUN
				},
				note: 'Bau dalam bahasa Sunda berarti bau tidak sedap. Pasangan dari Peperenian; beda *meledos* dan *meledek* tidak dijelaskan sumber. Perlu dicek: arti tidak dijelaskan sumber; Wikipédia (*peledek bau hitut*) dan Wacana (*peledos* = bunyi kentut) mengaitkannya dengan bau kentut, jadi contoh sampah ini mungkin kurang tepat.'
			},
			{
				su: 'bau meledek',
				id: 'bau busuk sekali',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Lauk buruk mah bau meledek.',
					id: 'Ikan busuk baunya busuk sekali.',
					note: DISUSUN
				},
				note: 'Wikipédia Sunda juga mencatat "*peledek bau hitut*" (bau kentut). Perlu dicek: arti tidak dijelaskan sumber; Wikipédia dan Wacana (peledos = bunyi kentut) mengaitkannya dengan kentut, jadi contoh ikan busuk ini mungkin kurang tepat.'
			},
			{
				su: 'hangseur meleding',
				id: 'pesing menyengat (bau air seni)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Pojok terminal hangseur meleding.',
					id: 'Pojok terminal pesing menyengat.',
					note: DISUSUN
				},
				note: 'Coolsma: *hangseur* = bau pesing. *Meleding* hanya dari daftar Peperenian; arti penguat dari pengetahuan umum.'
			},
			{
				su: 'hérang ngagenclang',
				id: 'terang benderang, bersinar',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Lampu masjid hérang ngagenclang.',
					id: 'Lampu masjid terang benderang.',
					note: DISUSUN
				},
				note: 'Coolsma: *ngagenclang* = menyala, bersinar (lampu).'
			},
			{
				su: 'hérang ngagenyas',
				id: 'bening berkilau (air jernih sekali)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Cai walungan di girang hérang ngagenyas.',
					id: 'Air sungai di hulu bening berkilau.',
					note: DISUSUN
				},
				note: 'Coolsma: *ngagenyas* = jernih tembus pandang (air), berkilau (daun licin).'
			},
			{
				su: 'poék mongkléng',
				id: 'gelap gulita',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Listrik pareum, imah téh poék mongkléng.',
					id: 'Listrik padam, rumah gelap gulita.',
					note: DISUSUN
				},
				note: 'Coolsma: *poék mongkléng* = gelap pekat; *kamongklengan* = kegelapan pekat.'
			},
			{
				su: 'poék meredong',
				id: 'gelap muram, mendung gelap',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Langit poék meredong, rék hujan gedé.',
					id: 'Langit gelap muram, mau hujan besar.',
					note: DISUSUN
				},
				note: 'Wikikamus: *meredong* = *poék* alias *angkeub* (mendung).'
			},
			{
				su: 'caang mabra',
				id: 'terang benderang (seperti siang)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Bulan téh caang mabra, kawas beurang baé.',
					id: 'Bulannya terang benderang, seperti siang saja.',
					note: 'Diadaptasi dari contoh Coolsma (ejaan dimodernkan).'
				},
				note: 'Coolsma: *mabra* = terang sekali, jelas terlihat.'
			},
			{
				su: 'kandel kedeplik',
				id: 'tebal sekali',
				register: 'netral',
				class: 'anteuran',
				example: { su: 'Bukuna kandel kedeplik.', id: 'Bukunya tebal sekali.', note: DISUSUN },
				note: 'Wikikamus: *kedeplik* = *kandel pisan*.'
			},
			{
				su: 'ipis nyempring',
				id: 'tipis sekali',
				register: 'netral',
				class: 'anteuran',
				example: { su: 'Kertasna ipis nyempring.', id: 'Kertasnya tipis sekali.', note: DISUSUN },
				note: 'Hanya dari daftar Peperenian; arti dari pengetahuan umum.'
			},
			{
				su: 'pendék pécékrék',
				id: 'pendek sekali (pendek gemuk)',
				register: 'netral',
				class: 'anteuran',
				example: { su: 'Awakna pendék pécékrék.', id: 'Badannya pendek sekali.', note: DISUSUN },
				note: 'Varian: *pendék pédéklék* (Sadulur, Sundanologi). *Pécékrék* ada di Muhsin dan Sadulur. Nuansa "gemuk" dari pengetahuan umum, perlu cek.'
			},
			{
				su: 'panjang ngagebay',
				id: 'panjang menjuntai',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Buukna panjang ngagebay nepi ka cangkéng.',
					id: 'Rambutnya panjang menjuntai sampai pinggang.',
					note: DISUSUN
				},
				note: 'Coolsma: *ngagebay* = (rambut perempuan, ekor kuda) menjuntai berat.'
			},
			{
				su: 'gedé ngajegir',
				id: 'besar menjulang, besar sekali',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Gedong anyar téh gedé ngajegir.',
					id: 'Gedung baru itu besar menjulang.',
					note: DISUSUN
				},
				note: 'Coolsma: *ngajegir* = berdiri (benda besar, orang gemuk).'
			},
			{
				su: 'leutik camperenik',
				id: 'kecil mungil, kecil dan lucu',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Kamari aa abi mésér oléh-oléh camperenik ti Bali.',
					id: 'Kemarin kakak saya membeli oleh-oleh mungil dari Bali.',
					note: 'Wikikamus Sunda (kalimat lemes).'
				},
				note: 'Wikikamus: *leutik* tapi lucu.'
			},
			{
				su: 'geulis kawanti-wanti',
				id: 'cantik sekali, cantik luar biasa',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Putri raja téh geulis kawanti-wanti.',
					id: 'Putri raja itu cantik luar biasa.',
					note: DISUSUN
				},
				note: 'Dari Muhsin; gaya dongéng atau sastra.'
			},
			{
				su: 'éndah kabina-bina',
				id: 'indah sekali, indah tak terkira',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Pamandangan ti puncak téh éndah kabina-bina.',
					id: 'Pemandangan dari puncak indah sekali.',
					note: DISUSUN
				},
				note: 'Dari Muhsin; gaya sastra.'
			},
			{
				su: 'jagjag waringkas',
				id: 'sehat bugar, segar kuat',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Aki téh masih jagjag waringkas.',
					id: 'Kakek masih sehat bugar.',
					note: DISUSUN
				},
				note: 'Muhsin; Coolsma: *waringkas* biasanya dalam *jagjag waringkas* = segar, sehat, kuat.'
			}
		],
		sources: [
			'ant-src-sadulur-2012',
			'ant-src-sundanologi-2013',
			'ant-src-muhsin',
			'ant-src-wikt-kareueut',
			'ant-src-wikt-camperenik',
			'ant-src-wikt-kedeplik',
			'ant-src-wikt-meredong',
			'ant-src-coolsma-1913',
			'ant-src-wiki-kecap',
			'ant-src-wacana-2025'
		]
	},
	{
		id: 'ant-pagawean-sapopoe',
		title: 'Kata pengantar kerja sehari-hari (panganteur pagawéan: gék, jung, am, pok...)',
		level: 'sd',
		description:
			'Kata pendek SEBELUM kata kerja yang menandai tindakan dimulai seketika, seperti "hup", "glek", "bruk". Diuji di SD kelas 6. Register frasa mengikuti kata kerjanya: frasa yang kata kerjanya punya bentuk lemes di tabel undak-usuk ditandai loma. Umumnya kata kerjanya yang diganti ke lemes; Coolsma 1913 mencatat beberapa anteuran punya bentuk lemes sendiri (rampuyuk untuk gék, sur untuk pok). Gabungan lemes di alt disusun dari tabel undak-usuk, bukan dari sumber anteuran.',
		items: [
			{
				su: 'gék diuk',
				id: 'langsung duduk (gerak duduk yang mantap)',
				register: 'loma',
				alt: 'S: gék calik; B: gék linggih',
				class: 'panganteur',
				example: {
					su: 'Datang ti sakola, gék baé diuk dina korsi.',
					id: 'Pulang dari sekolah, langsung duduk di kursi.',
					note: DISUSUN
				},
				note: 'Rigg 1862: "*gék baé diuk*". Pitfall dari soal SMP: "*gék nginum*" salah, *gék* hanya untuk duduk. Padanan lemes "*rampuyuk*": Coolsma menandainya l. (lemes); belum ada sumber modern.'
			},
			{
				su: 'jung nangtung',
				id: 'bangkit berdiri seketika',
				register: 'loma',
				alt: 'B: jung ngadeg',
				class: 'panganteur',
				example: {
					su: 'Barang guru asup, barudak jung nangtung.',
					id: 'Begitu guru masuk, anak-anak langsung berdiri.',
					note: DISUSUN
				},
				note: 'Wacana 2025: *jung* menguatkan aspek mulai (inkoatif). Coolsma: *jung* juga untuk mengangkat dan beranjak pergi. "*Jung solat*" salah (soal SMP).'
			},
			{
				su: 'kuniang hudang',
				id: 'bangun pelan-pelan dengan malas',
				register: 'loma',
				alt: 'B: kuniang gugah',
				class: 'panganteur',
				example: {
					su: 'Geus beurang, kakara kuniang hudang.',
					id: 'Sudah siang, baru bangun dengan malas.',
					note: DISUSUN
				},
				note: 'Wacana dan Mahmud-Ampera: *kuniang* = bangun lambat dan malas.'
			},
			{
				su: 'koréjat hudang',
				id: 'bangun mendadak, melompat bangun',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Kadéngé aya nu ngagorowok, koréjat manéhna hudang.',
					id: 'Terdengar ada yang berteriak, dia langsung melompat bangun.',
					note: DISUSUN
				},
				note: 'Wacana: kebalikan kuniang (cepat, tiba-tiba). Coolsma: *koréjat hudang* = melompat berdiri.'
			},
			{
				su: 'am dahar',
				id: 'hap, mulai makan (memasukkan suapan ke mulut)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Am manéhna dahar.',
					id: 'Hap, dia makan.',
					note: 'Mahmud-Ampera 2017 (diakritik ditambahkan).'
				},
				note: 'Soal SMP: "*am dahar cacamuilan*" = pemakaian yang benar. Coolsma: "*am*!" juga dipakai menyuruh anak makan.'
			},
			{
				su: 'regot nginum',
				id: 'minum dengan tegukan besar (glek)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Inyana ngan regot baé nginum.',
					id: 'Dia langsung minum dengan tegukan besar.',
					note: 'Soal PAS kelas VI (diakritik ditambahkan).'
				},
				note: 'Wacana: *regot* lebih keras dan sedikit lebih lambat daripada *rot*. Lemes *nginum* = *ngaleueut*.'
			},
			{
				su: 'leguk nginum',
				id: 'menenggak (sekali teguk)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Ku kuring diinum sakali leguk.',
					id: 'Saya minum sekali tenggak.',
					note: 'Wacana 2025, data (35). Di sini *leguk* dipakai sebagai ukuran (*sakali leguk*); pola panganteur: *Leguk baé nginum*.'
				},
				note: 'Wikipédia Sunda: *leguk/regot nginum*. Coolsma: *léguk* = *régot*, satu teguk. Lemes nginum = *ngaleueut*.'
			},
			{
				su: 'pok ngomong',
				id: 'lalu berkata, mulai bicara',
				register: 'loma',
				alt: 'B: pok nyarios',
				class: 'panganteur',
				example: {
					su: 'Sanggeus lila jempé, pok manéhna ngomong.',
					id: 'Setelah lama diam, dia pun berkata.',
					note: DISUSUN
				},
				note: 'Sangat sering dalam cerita: "*pokna*" = katanya. Tabel undak-usuk memberi *nyanggem* untuk diri sendiri; gabungan "*pok nyanggem*" tidak ditemukan di sumber. Padanan lemes "*sur*": Coolsma menandainya l. (lemes); belum ada sumber modern.'
			},
			{
				su: 'jol datang',
				id: 'tiba-tiba datang, muncul',
				register: 'loma',
				alt: 'B: jol sumping',
				class: 'panganteur',
				example: {
					su: 'Keur ngobrol, jol Asép datang.',
					id: 'Sedang mengobrol, tiba-tiba Asep datang.',
					note: DISUSUN
				},
				note: 'Rigg: "*jol baé datang*" = and pop he came. Tabel undak-usuk memberi *dongkap* untuk diri sendiri.'
			},
			{
				su: 'bus asup',
				id: 'langsung masuk (blus)',
				register: 'loma',
				alt: 'S, B: bus lebet',
				class: 'panganteur',
				example: {
					su: 'Bus asup ka imah.',
					id: 'Langsung masuk ke rumah.',
					note: 'Rigg 1862 (ejaan dimodernkan).'
				},
				note: 'Rigg: *bus* = ungkapan mendorong atau memasukkan sesuatu. Gabungan lemes *bus lebet* disusun dari tabel undak-usuk.'
			},
			{
				su: 'léos indit',
				id: 'ngeloyor pergi begitu saja',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Teu pamit heula, léos baé indit.',
					id: 'Tanpa pamit, ngeloyor pergi begitu saja.',
					note: DISUSUN
				},
				note: 'Lemes kata kerjanya: S *mios*, B *angkat*; gabungan dengan *léos* belum ditemukan di sumber.'
			},
			{
				su: 'bral miang',
				id: 'lalu berangkat, bertolak',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Isuk-isuk bral rombongan téh miang ka Bandung.',
					id: 'Pagi-pagi rombongan berangkat ke Bandung.',
					note: DISUSUN
				},
				note: 'Muhsin; Coolsma: *bral* = berangkat, pergi (diperjelas dengan *indit*, *leumpang*). Lemes kata kerjanya: S *mios*, B *angkat*; gabungan dengan *bral* belum ditemukan di sumber.'
			},
			{
				su: 'gebeg reuwas',
				id: 'kaget terperanjat',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Gebeg kuring reuwas, aya nu nepak ti tukang.',
					id: 'Saya terperanjat, ada yang menepuk dari belakang.',
					note: DISUSUN
				},
				note: 'Pasangan hanya dari Coolsma (*gebeg* kaget, *ngagebeg reuwas*). Coolsma juga mencatat *séblak* untuk kaget.'
			},
			{
				su: 'berebet lumpat',
				id: 'langsung lari (melesat)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Ningali anjing, berebet budak téh lumpat.',
					id: 'Melihat anjing, anak itu langsung lari.',
					note: DISUSUN
				},
				note: 'Varian: *beretek lumpat* (Wikipédia: *beretek*/*berebet*). Wacana: *berebet* = lari secara umum. "*Berebet diuk*" salah (soal SMP).'
			},
			{
				su: 'jleng luncat',
				id: 'hup, melompat',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Jleng baé manéhna luncat meuntas solokan.',
					id: 'Hup, dia melompati selokan.',
					note: DISUSUN
				}
			},
			{
				su: 'térékél naék',
				id: 'memanjat cepat (seperti kucing)',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Térékél budak téh naék kana tangkal jambu.',
					id: 'Anak itu cepat memanjat pohon jambu.',
					note: DISUSUN
				},
				note: 'Coolsma: *térékél* = memanjat cepat; *nérékél* = memanjat seperti kucing.'
			},
			{
				su: 'jrut turun',
				id: 'langsung turun',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Jrut turun tina angkot.',
					id: 'Langsung turun dari angkot.',
					note: DISUSUN
				},
				note: 'Rigg mencatat bentuk "*jut*" untuk turun. Lemes kata kerjanya: B *lungsur*.'
			},
			{
				su: 'reup peureum',
				id: 'langsung memejamkan mata',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Capé pisan, reup baé peureum.',
					id: 'Capek sekali, langsung terpejam.',
					note: DISUSUN
				},
				note: 'Coolsma: *reup* juga untuk malam turun dan jatuh tertidur (muhsin: *reup saré*).'
			},
			{
				su: 'dug saré',
				id: 'langsung rebahan tidur',
				register: 'loma',
				alt: 'B: dug kulem',
				class: 'panganteur',
				example: {
					su: 'Balik digawé, dug baé saré.',
					id: 'Pulang kerja, langsung rebahan tidur.',
					note: DISUSUN
				},
				note: 'Coolsma: *dug* = berbaring. Muhsin menulis "*dug ngedeng*". Tabel undak-usuk memberi *mondok* untuk diri sendiri.'
			},
			{
				su: 'nyéh imut',
				id: 'langsung tersenyum',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Nempo kuring manéhna nyéh imut.',
					id: 'Melihat saya, dia tersenyum.',
					note: 'Wacana 2025.'
				},
				note: 'Varian: *belenyéh imut* (Wikipédia: *belenyéh*/*nyéh*). Lemes *imut* untuk orang lain: *mésem* (tabel undak-usuk); gabungan *nyéh mésem* belum ditemukan di sumber.'
			},
			{
				su: 'cikikik seuri',
				id: 'tertawa cekikikan',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Barudak awéwé cikikik seuri di juru kelas.',
					id: 'Anak-anak perempuan tertawa cekikikan di pojok kelas.',
					note: DISUSUN
				},
				note: 'Coolsma: *nyikikik* = tertawa terkikik-kikik.'
			},
			{
				su: 'barakatak seuri',
				id: 'tertawa terbahak-bahak',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Ngadéngé banyolan Si Kabayan, barakatak seuri.',
					id: 'Mendengar lelucon Si Kabayan, tertawa terbahak-bahak.',
					note: DISUSUN
				},
				note: 'Coolsma: *ngabarakatak* = tertawa terbahak. Wikipédia Sunda juga memberi *cakakak* dan *ceuleukeuteuk* untuk *seuri*.'
			},
			{
				su: 'hing ceurik',
				id: 'langsung menangis (pecah tangis)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Sabab diheureuyan baé, antukna budak téh hing ceurik.',
					id: 'Karena terus diganggu, akhirnya anak itu menangis.',
					note: 'Soal sumatif SD kelas 6 (jawaban D).'
				},
				note: 'Varian: *nging ceurik* (Wikipédia: *nging*/*hing*). Wacana: *nging* = tangis pelan anak-anak; *ngék* = tangis bayi.'
			},
			{
				su: 'segruk ceurik',
				id: 'menangis tersedu-sedu',
				register: 'loma',
				alt: 'B: segruk nangis',
				class: 'panganteur',
				example: {
					su: 'Ceu Mila segruk nangis teu kuat ningali kaayaan adina.',
					id: 'Ceu Mila menangis tersedu-sedu, tidak tahan melihat keadaan adiknya.',
					note: 'Wacana 2025, data (45), memakai *nangis*.'
				},
				note: 'Wacana: tangis tertahan, biasanya orang dewasa. Coolsma: *segruk* = pecah tangis.'
			},
			{
				su: 'blug labuh',
				id: 'jatuh berdebum (orang, bruk)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Ngan baé karék gé lumpat geus blug labuh.',
					id: 'Baru saja lari, sudah jatuh berdebum.',
					note: 'Wacana 2025, data (1).'
				},
				note: '*Labuh* untuk orang, *murag* atau *ragrag* untuk benda. Wacana: *blug* = orang, berat, keras, di tanah kering. Mahmud-Ampera juga memakai *blug* untuk benda berat (kamus) dengan *ragrag*. Lemes *labuh*: B *geubis*.'
			},
			{
				su: 'rét nénjo',
				id: 'melirik, sekilas melihat',
				register: 'loma',
				alt: 'B: rét ningali',
				class: 'panganteur',
				example: {
					su: 'Rét manéhna nénjo ka tukang.',
					id: 'Dia melirik ke belakang.',
					note: DISUSUN
				},
				note: 'Coolsma: *rét* = mengangkat mata, melirik (diperjelas dengan *ngarérét*, *nénjo*, *ningali*). Rigg menulis "*rék*". Tabel undak-usuk memberi *ningal* untuk diri sendiri.'
			}
		],
		sources: [
			'ant-src-wiki-kecap',
			'ant-src-smanda-sukabumi',
			'ant-src-akmal-2017',
			'ant-src-sundajr-wangun',
			'ant-src-muhsin',
			'ant-src-wacana-2025',
			'ant-src-mahmud-ampera-2017',
			'ant-src-coolsma-1913',
			'ant-src-rigg-1862',
			'ant-src-soal-sd6-sumatif',
			'ant-src-soal-sd6-pas',
			'ant-src-soal-smp'
		]
	},
	{
		id: 'ant-pagawean-lanjutan',
		title: 'Kata pengantar kerja lanjutan (panganteur pagawéan: hiber, nyabok, nyekel...)',
		level: 'smp',
		description:
			'Panganteur untuk tindakan yang lebih jarang: terbang, memukul, menangkap, jatuh telungkup. Pasangan dari tabel kecap panganteur Wikipédia Sunda (tabel tanpa rujukan) kecuali yang dicatat lain. Jenjang SMP adalah perkiraan.',
		items: [
			{
				su: 'geleber hiber',
				id: 'terbang mengepakkan sayap (pir!)',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Geleber manuk hiber tina dahan.',
					id: 'Burung terbang mengepak dari dahan.',
					note: DISUSUN
				},
				note: 'Coolsma: *geleber* = terbang, datang atau pergi terbang.'
			},
			{
				su: 'biur ngapung',
				id: 'terbang berhamburan',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Dikagétkeun, biur manuk-manuk ngapung.',
					id: 'Dikejutkan, burung-burung terbang berhamburan.',
					note: DISUSUN
				},
				note: 'Rigg: *biyur* = burung terbang bersama dalam kawanan.'
			},
			{
				su: 'belewer malédog',
				id: 'melempar (wus!)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Belewer manéhna malédog batu ka walungan.',
					id: 'Wus, dia melempar batu ke sungai.',
					note: DISUSUN
				},
				note: 'Wacana memakai *belewer* untuk suara granat dilempar.'
			},
			{
				su: 'gampleng nampiling',
				id: 'menampar keras sekali (plak!)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Harita kénéh ngan gampleng baé budak téh diteunggeul.',
					id: 'Saat itu juga, plak, anak itu dipukul.',
					note: 'Wacana 2025, data (21). Contoh sumber memakai *diteunggeul*, bukan *nampiling*.'
				},
				note: 'Wacana: kekuatan *kaplok* < *gaplok* < *gampleng* < *jeprot*.'
			},
			{
				su: 'gaplok nyabok',
				id: 'menampar (plak)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Gaplok baé Kombayana téh dicabok lebah panonna.',
					id: 'Plak, Kombayana ditampar di bagian matanya.',
					note: 'Wacana 2025, data (22).'
				}
			},
			{
				su: 'habek neunggeul',
				id: 'memukul sekuat tenaga (buk!)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Ujug-ujug habek baé aya nu neunggeul kana punduk.',
					id: 'Tiba-tiba, buk, ada yang memukul tengkuk.',
					note: 'Wacana 2025, data (25).'
				},
				note: 'Wacana: satu pukulan sekuat tenaga. Coolsma: *habek* = *bek* (pepet), memukul, menghajar (er op los slaan, ranselen). Perlu dicek: nuansa satu pukulan atau bertubi-tubi.'
			},
			{
				su: 'sebrut narajang',
				id: 'menerjang tiba-tiba',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Sebrut maung téh narajang uncal.',
					id: 'Harimau itu tiba-tiba menerjang rusa.',
					note: DISUSUN
				}
			},
			{
				su: 'kerewek nyekel',
				id: 'mencengkeram, menyambar dengan cakar',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Kerewek heulang nyekel anak hayam.',
					id: 'Elang menyambar anak ayam dengan cakarnya.',
					note: DISUSUN
				},
				note: 'Coolsma: *kerewek* = mencengkeram, terutama dengan paruh atau cakar.'
			},
			{
				su: 'kop nyokot',
				id: 'langsung mengambil',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Kop manéhna nyokot buku tina méja.',
					id: 'Dia langsung mengambil buku dari meja.',
					note: DISUSUN
				},
				note: 'Coolsma: *kop* punya dua arti, makan (*kop dadaharan*) dan memegang (= *top*). Rigg: *kop* untuk makan.'
			},
			{
				su: 'gap nyagap',
				id: 'menyambar, menangkap cepat (hap)',
				register: 'loma',
				class: 'panganteur',
				example: { su: 'Gap ucing nyagap lauk.', id: 'Hap, kucing menyambar ikan.', note: DISUSUN },
				note: 'Rigg dan Coolsma: *gap* = menggigit atau menyambar, seperti anjing.'
			},
			{
				su: 'lek neureuy',
				id: 'menelan (glek)',
				register: 'loma',
				class: 'panganteur',
				example: { su: 'Lek ubarna diteureuy.', id: 'Glek, obatnya ditelan.', note: DISUSUN },
				note: 'Rigg: "*leg*" = menelan. Coolsma: *lég* (taling); Wikipédia: *lek*. Perlu dicek: vokal dan bunyi akhir.'
			},
			{
				su: 'lar ngaliwat',
				id: 'lewat begitu saja (wus)',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Lar mobil ngaliwat, teu eureun-eureun acan.',
					id: 'Mobil lewat begitu saja, sama sekali tidak berhenti.',
					note: DISUSUN
				},
				note: 'Coolsma: *lar* = lewat, diperjelas dengan *ngaliwat*.'
			},
			{
				su: 'rég eureun',
				id: 'berhenti mendadak',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Rég motor téh eureun hareupeun imah.',
					id: 'Motor itu berhenti mendadak di depan rumah.',
					note: DISUSUN
				},
				note: 'Coolsma: *rég* = berhenti, diperjelas dengan *ngarandég*. Wikipédia Sunda menulis tanpa diakritik (*reg*).'
			},
			{
				su: 'trét nulis',
				id: 'langsung menulis (sret)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Trét manéhna nulis ngaranna.',
					id: 'Sret, dia menulis namanya.',
					note: DISUSUN
				},
				note: 'Coolsma: *trét* = bunyi pena menggores. Lemes kata kerjanya: B *nyerat*.'
			},
			{
				su: 'cong nyembah',
				id: 'langsung menyembah (mengangkat tangan menghormat)',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Cong manéhna nyembah ka indungna.',
					id: 'Dia menyembah (sungkem) kepada ibunya.',
					note: DISUSUN
				},
				note: 'Coolsma: *cong* untuk membuat sembah.'
			},
			{
				su: 'gantawang nyarékan',
				id: 'langsung memarahi dengan suara keras',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Gantawang bapana nyarékan.',
					id: 'Ayahnya langsung memarahi dengan suara keras.',
					note: DISUSUN
				},
				note: 'Coolsma: *gantawang* = berkata tergesa dan keras.'
			},
			{
				su: 'celengok nyium',
				id: 'mencium (cup)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Celengok indungna nyium orokna.',
					id: 'Cup, ibunya mencium bayinya.',
					note: DISUSUN
				}
			},
			{
				su: 'réngkénék ngigel',
				id: 'mulai menari (lenggak-lenggok)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Kendang ditepak, réngkénék manéhna ngigel.',
					id: 'Kendang ditabuh, dia mulai menari.',
					note: DISUSUN
				}
			},
			{
				su: 'golédag ngedeng',
				id: 'rebahan telentang begitu saja (tanpa bantal)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Golédag waé anjeunna ngagolér.',
					id: 'Dia rebahan telentang begitu saja.',
					note: 'Wacana 2025, data (59), memakai *ngagolér*.'
				},
				note: 'Wacana dan Coolsma: telentang di lantai tanpa bantal.'
			},
			{
				su: 'blak nangkarak',
				id: 'jatuh telentang (gedebuk)',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Blak nangkarak béngkang.',
					id: 'Gedebuk, jatuh telentang.',
					note: 'Wacana 2025, data (4) (diakritik ditambahkan).'
				},
				note: 'Coolsma: *nangkarak béngkang* = telentang dengan kaki ditekuk ke atas.'
			},
			{
				su: 'bluk nyuuh',
				id: 'jatuh tertelungkup',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Titajong, bluk nyuuh dina taneuh.',
					id: 'Tersandung, jatuh tertelungkup di tanah.',
					note: DISUSUN
				},
				note: 'Coolsma: *bluk* = bunyi tubuh jatuh, lalu menjatuhkan diri tertelungkup. Wikipédia juga mencatat *bluk ngangkuban* sebagai pasangan terpisah.'
			},
			{
				su: 'deker digawé',
				id: 'langsung bekerja dengan giat',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Isuk-isuk deker baé digawé di sawah.',
					id: 'Pagi-pagi langsung bekerja giat di sawah.',
					note: DISUSUN
				},
				note: 'Coolsma: *deker* = *prak*, *pék* (mulai mengerjakan).'
			},
			{
				su: 'brak dalahar',
				id: 'mulai makan bersama-sama',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Sangu geus asak, brak baé dalahar.',
					id: 'Nasi sudah matang, semua langsung makan bersama.',
					note: DISUSUN
				},
				note: 'Muhsin; Coolsma: *brak dadaharan* = mereka mulai makan. *Dalahar* = bentuk jamak *dahar*.'
			},
			{
				su: 'gér seuri',
				id: 'semua tertawa serentak (gerr)',
				register: 'loma',
				class: 'panganteur',
				example: { su: 'Gér saréréa seuri.', id: 'Semua orang tertawa serentak.', note: DISUSUN },
				note: 'Hanya dari Coolsma (*gér seuseurian* = semua tertawa; *gér hujan* = hujan deras turun). Perlu dicek: kepala entri Coolsma bertaling (GÈR), tetapi contohnya tertulis dengan pepet.'
			}
		],
		sources: [
			'ant-src-wiki-kecap',
			'ant-src-smanda-sukabumi',
			'ant-src-wacana-2025',
			'ant-src-muhsin',
			'ant-src-coolsma-1913',
			'ant-src-rigg-1862'
		]
	},
	{
		id: 'ant-cara',
		title: 'Kata kerja ekspresif: cara melakukan (ngajentul, ngabecir, ngabangingik)',
		level: 'smp',
		description:
			'Kata kerja ekspresif sesudah kata kerja utama, atau berdiri sendiri, yang menggambarkan caranya: diuk ngajentul (duduk termenung), lumpat ngabecir (lari kabur). Wacana 2025 menyebut ngabangingik, ngadingdiut, ngageungeuik, ngageremet dan ngunek-ngunek sebagai kata kerja; hanya médénghél yang masuk data kecap anteuran. Ngajentul dan ngabecir dari Coolsma. Jenjang SMP adalah perkiraan.',
		items: [
			{
				su: 'diuk ngajentul',
				id: 'duduk termenung diam membungkuk',
				register: 'loma',
				class: 'pagawéan',
				example: {
					su: 'Ti isuk manéhna diuk ngajentul di tepas.',
					id: 'Sejak pagi dia duduk termenung di beranda.',
					note: DISUSUN
				},
				note: 'Coolsma: *jentul* tidak dipakai sendiri; *ngajentul* = duduk membungkuk, tenggelam dalam pikiran; juga benda besar yang berdiri diam. Kantétan *huleng jentul* (termenung) ada di blog Linuhung Sunda. Lemes *diuk*: S *calik*, B *linggih*.'
			},
			{
				su: 'lumpat ngabecir',
				id: 'lari kabur sekencang-kencangnya',
				register: 'loma',
				class: 'pagawéan',
				example: {
					su: 'Malingna kapergok, tuluy lumpat ngabecir.',
					id: 'Pencurinya kepergok, lalu lari kabur sekencang-kencangnya.',
					note: DISUSUN
				},
				note: 'Coolsma: *ngabecir* = lari cepat menjauh, kabur. Gabungan "*lumpat ngabecir*" dari pengetahuan umum; tidak ditemukan utuh di sumber.'
			},
			{
				su: 'ceurik ngabangingik',
				id: 'menangis terisak-isak lama (suara pelan)',
				register: 'loma',
				class: 'anteuran',
				example: {
					su: 'Budak téh ceurik ngabangingik di kamar.',
					id: 'Anak itu menangis terisak-isak di kamar.',
					note: DISUSUN
				},
				note: 'Muhsin memasukkan *ceurik ngabangingik* ke *kecap panganteb* (karena itu kelas anteuran); Wacana menyebut *ngabangingik* kata kerja tangis dengan suara pelan dan durasi lama.'
			},
			{
				su: 'ceurik ngadingdiut',
				id: 'menangis merengek lama (anak kecil)',
				register: 'loma',
				class: 'pagawéan',
				example: {
					su: 'Hayang jajan, budak téh ceurik ngadingdiut.',
					id: 'Ingin jajan, anak itu menangis merengek terus.',
					note: DISUSUN
				},
				note: 'Wacana (kata kerja tangis): mirip *ngabangingik*, khusus anak-anak.'
			},
			{
				su: 'ceurik ngageungeuik',
				id: 'menangis keras tak henti-henti',
				register: 'loma',
				class: 'pagawéan',
				example: {
					su: 'Orokna ceurik ngageungeuik ti tadi.',
					id: 'Bayinya menangis keras terus dari tadi.',
					note: DISUSUN
				},
				note: 'Wacana (kata kerja tangis): tangis keras dan terus-menerus.'
			},
			{
				su: 'médénghél',
				id: 'kesal dongkol berkepanjangan',
				register: 'loma',
				class: 'anteuran',
				example: {
					su: 'Usép médénghél teu ngeunah pedah anakna ditampik.',
					id: 'Usep dongkol tidak enak hati karena anaknya ditolak.',
					note: 'Wacana 2025, data (55).'
				},
				note: 'Masuk data kecap anteuran Djajasudarma (Wacana data 55, Tabel 4), walau teks Wacana juga menyebutnya kata kerja. Wacana sendiri tidak konsisten: teks = kesal berkepanjangan, Tabel 4 = marah hebat (kaatt, okoru). Wikipédia Sunda mencatat pasangan terpisah "*pédénghél keuheul*" (panganteur kaayaan); hubungan *médénghél* dan *pédénghél* perlu dicek.'
			},
			{
				su: 'ngageremet',
				id: 'kesal dipendam diam-diam',
				register: 'loma',
				class: 'pagawéan',
				example: {
					su: 'Teu ngomong nanaon, ngan ngageremet dina haté.',
					id: 'Tidak bicara apa-apa, hanya kesal dipendam dalam hati.',
					note: DISUSUN
				},
				note: 'Wacana 2025 (daftar kata kerja rasa kesal).'
			},
			{
				su: 'ngunek-ngunek',
				id: 'menyimpan ganjalan atau dendam di hati',
				register: 'loma',
				class: 'pagawéan',
				example: {
					su: 'Ulah sok ngunek-ngunek, mending dicaritakeun.',
					id: 'Jangan suka memendam ganjalan, lebih baik diceritakan.',
					note: DISUSUN
				},
				note: 'Wacana 2025 (daftar kata kerja rasa kesal). Wacana juga mencatat *neuteuli* = dendam lama.'
			}
		],
		sources: [
			'ant-src-wacana-2025',
			'ant-src-coolsma-1913',
			'ant-src-muhsin',
			'ant-src-wiki-kecap',
			'ant-src-almarwah-2012'
		]
	},
	{
		id: 'ant-kaayaan',
		title: 'Kata pengantar keadaan (panganteur kaayaan: bray, breg, jep, lés, pés...)',
		level: 'smp',
		description:
			'Panganteur untuk keadaan atau kejadian, bukan tindakan orang: bray beurang (hari pun terang), jep jempé (langsung hening). Pasangan dari tabel kecap panganteur Wikipédia Sunda (tabel tanpa rujukan) kecuali yang dicatat lain. Jenjang SMP adalah perkiraan.',
		items: [
			{
				su: 'bray beurang',
				id: 'hari pun terang, fajar menyingsing',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Teu karasa ngobrol téh, bray baé beurang.',
					id: 'Tidak terasa mengobrol, tahu-tahu hari sudah terang.',
					note: DISUSUN
				},
				note: 'Coolsma: *bray beurang* (atau *bray* saja) = hari mulai terang. Rigg: *brai* = fajar menyingsing, juga mulai berangkat.'
			},
			{
				su: 'bray caang',
				id: 'mendadak terang',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Listrik hurung deui, bray caang.',
					id: 'Listrik menyala lagi, langsung terang.',
					note: DISUSUN
				},
				note: 'Juga di daftar Akmal.'
			},
			{
				su: 'bray muka',
				id: 'terbuka lebar seketika',
				register: 'netral',
				class: 'panganteur',
				example: { su: 'Bray panto muka.', id: 'Pintu terbuka lebar.', note: DISUSUN }
			},
			{
				su: 'reup peuting',
				id: 'malam pun tiba, gelap turun',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Reup peuting, barudak arasup ka imah.',
					id: 'Malam tiba, anak-anak masuk ke rumah.',
					note: DISUSUN
				},
				note: 'Dari Coolsma (*reup peuting* = malam tiba; kebalikan *bray*). Tidak ada di tabel Wikipédia.'
			},
			{
				su: 'breg hujan',
				id: 'hujan turun deras seketika',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Kakara indit, breg hujan gedé.',
					id: 'Baru berangkat, hujan deras langsung turun.',
					note: DISUSUN
				},
				note: 'Coolsma: *breg* juga untuk menyerbu beramai-ramai (*breg narajang*).'
			},
			{
				su: 'paralak hujan',
				id: 'hujan mulai turun (titik-titik besar)',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Paralak hujan, jemuran can diangkat.',
					id: 'Hujan mulai turun, jemuran belum diangkat.',
					note: DISUSUN
				},
				note: 'Coolsma: *paralak* = bunyi tetes hujan besar yang jatuh.'
			},
			{
				su: 'lés leungit',
				id: 'hilang lenyap begitu saja',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Ditinggalkeun sakeudeung, dompétna lés leungit.',
					id: 'Ditinggal sebentar, dompetnya lenyap.',
					note: DISUSUN
				},
				note: 'Coolsma: *lés* = hilang dari pandangan, juga pingsan. Wikipédia Sunda menulis tanpa diakritik (*les*). Lemes *leungit*: B *ical*.'
			},
			{
				su: 'pés pareum',
				id: 'padam seketika (lampu, api)',
				register: 'netral',
				class: 'panganteur',
				example: { su: 'Pés lampu pareum.', id: 'Lampu langsung padam.', note: DISUSUN },
				note: 'Coolsma: *pés* juga untuk meninggal dunia. Wikipédia Sunda menulis tanpa diakritik (*pes*).'
			},
			{
				su: 'jep jempé',
				id: 'langsung diam, hening (ssst)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Jep jempé! Geus peuting ulah ngomong waé.',
					id: 'Ssst, diam! Sudah malam, jangan bicara terus.',
					note: 'Mahmud-Ampera 2017 (diakritik ditambahkan).'
				},
				note: 'Coolsma: *jep jempé-rehe* = langsung sunyi senyap.'
			},
			{
				su: 'plong ngemplong',
				id: 'jadi lapang terbuka, plong (pemandangan)',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Tatangkalan geus dituaran, plong ngemplong.',
					id: 'Pepohonan sudah ditebang, pemandangan langsung terbuka lapang.',
					note: DISUSUN
				},
				note: 'Coolsma: *plong* = (pemandangan) lapang, terang, leluasa. Pemakaian terpisah "*haté plong*" = hati lega (pengetahuan umum).'
			},
			{
				su: 'prung ngamimitian',
				id: 'langsung mulai',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Prung barudak ngamimitian ulin.',
					id: 'Anak-anak langsung mulai bermain.',
					note: DISUSUN
				},
				note: 'Coolsma: *prung* juga berarti berangkat lari, dan bercerai (*prung pegat*).'
			},
			{
				su: 'jeprut pegat',
				id: 'putus tiba-tiba (tes!)',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Tapi barang ditarik ujug-ujug jeprut baé pegat.',
					id: 'Tetapi begitu ditarik, tiba-tiba putus.',
					note: 'Wacana 2025, data (32).'
				},
				note: 'Wacana: untuk benda lentur seperti tali plastik.'
			},
			{
				su: 'béréwék soék',
				id: 'robek (bret)',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Calanana nyangsang kana paku, béréwék soék.',
					id: 'Celananya tersangkut paku, bret, robek.',
					note: DISUSUN
				}
			},
			{
				su: 'beleték peupeus',
				id: 'pecah (prak)',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Gelasna ragrag, beleték peupeus.',
					id: 'Gelasnya jatuh, prak, pecah.',
					note: DISUSUN
				},
				note: 'Wikikamus: *peupeus* untuk barang kaca atau gerabah yang pecah.'
			},
			{
				su: 'beletok potong',
				id: 'patah (krek)',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Dahanna kaincak, beletok potong.',
					id: 'Dahannya terinjak, krek, patah.',
					note: DISUSUN
				}
			},
			{
				su: 'beledug bitu',
				id: 'meletus, meledak (dum!)',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Ban motor beledug bitu di jalan.',
					id: 'Ban motor meletus di jalan.',
					note: DISUSUN
				},
				note: 'Wacana: *beledug* juga bunyi tembakan senapan.'
			},
			{
				su: 'rob ngarogrog',
				id: 'mengerumuni beramai-ramai',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Rob barudak ngarogrog tukang balon.',
					id: 'Anak-anak beramai-ramai mengerumuni penjual balon.',
					note: DISUSUN
				},
				note: 'Coolsma: *rob* = menyerbu beramai-ramai.'
			},
			{
				su: 'rup dirungkupan',
				id: 'langsung ditutup (dengan tudung)',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Rup dahareun dirungkupan ku tudung saji.',
					id: 'Makanan langsung ditutup dengan tudung saji.',
					note: DISUSUN
				},
				note: 'Coolsma: *rup* = menutupkan, menudungi.'
			},
			{
				su: 'nyel ambek',
				id: 'langsung naik darah',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Siswa téh geus kabeurangan deui, nyel wéh manéhna (guru) téh ambek.',
					id: 'Murid itu kesiangan lagi, dia (guru) pun langsung naik darah.',
					note: 'Wacana 2025, data (54); dalam sumber, *manéhna* = guru.'
				},
				note: 'Tidak ada di tabel Wikipédia (tabel memberi *pudigdig ambek*); pasangan dari Wacana 2025 data (54).'
			}
		],
		sources: [
			'ant-src-wiki-kecap',
			'ant-src-smanda-sukabumi',
			'ant-src-akmal-2017',
			'ant-src-wacana-2025',
			'ant-src-mahmud-ampera-2017',
			'ant-src-coolsma-1913',
			'ant-src-rigg-1862',
			'ant-src-wikt-peupeus'
		]
	},
	{
		id: 'ant-sora',
		title: 'Kata tiruan bunyi (sandisora)',
		level: 'smp',
		description:
			'Tiruan bunyi benda, hewan, dan manusia. Wirakusumah dkk. (1957, via Wacana 2025) menyebutnya kecap anteuran sandisora. Banyak yang dipakai di depan kata kerja seperti panganteur. Jenjang SMP adalah perkiraan.',
		items: [
			{
				su: 'jegug',
				id: 'guk! (gonggong anjing yang keras)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Jegug! Anjing téh ngagogog ka nu ngaliwat.',
					id: 'Guk! Anjing itu menggonggong ke orang yang lewat.',
					note: DISUSUN
				},
				note: 'Wikipédia: *jegug* sora anjing. Wacana: juga *gog-gog*.'
			},
			{
				su: 'jegur',
				id: 'dum! (dentuman meriam, guntur)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Jegur sora mariem ti kajauhan.',
					id: 'Dum, suara meriam dari kejauhan.',
					note: DISUSUN
				},
				note: 'Coolsma: bunyi guntur, longsor, meriam.'
			},
			{
				su: 'jelegur',
				id: 'duar! (dentuman sangat keras dan panjang)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Jelegur sora mariem tarik pisan.',
					id: 'Duar, suara meriam keras sekali.',
					note: 'Wacana 2025, data (42).'
				},
				note: 'Wacana: lebih keras dan lebih lambat daripada *jegur*.'
			},
			{
				su: 'dor',
				id: 'dor! (bunyi tembakan)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Bedil dor-dor dibekaskeun.',
					id: 'Dor, dor, senapan ditembakkan.',
					note: 'Wacana 2025, data (37).'
				},
				note: 'Mahmud-Ampera: *dor dibedil*.'
			},
			{
				su: 'beledag',
				id: 'duar (letusan keras berkepanjangan)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Sora pélor pating beledag patarik-tarik.',
					id: 'Suara peluru meledak di mana-mana, saling berlomba keras.',
					note: 'Wacana 2025, data (39).'
				},
				note: 'Wacana: lebih keras dan lebih panjang daripada *beledug*.'
			},
			{
				su: 'kérésék',
				id: 'kresek (gemerisik daun)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Kérésék sora daun garing kaincak.',
					id: 'Kresek, bunyi daun kering terinjak.',
					note: DISUSUN
				},
				note: 'Coolsma: gemerisik, misalnya hewan yang tidak terlihat.'
			},
			{
				su: 'ketruk',
				id: 'tuk-tuk (ketukan, langkah sepatu)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Ketruk-ketruk sora sapatu di lorong.',
					id: 'Tuk-tuk, bunyi sepatu di lorong.',
					note: DISUSUN
				},
				note: 'Coolsma: mengetuk dengan tongkat.'
			},
			{
				su: 'rekét',
				id: 'kriet (derit pintu)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Rekét sora panto dibuka.',
					id: 'Kriet, bunyi pintu dibuka.',
					note: DISUSUN
				},
				note: 'Coolsma: berderit (kayu, kulit).'
			},
			{
				su: 'trong',
				id: 'tong (bunyi kentongan)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Trong-trong kohkol ditakol.',
					id: 'Tong-tong, kentongan dipukul.',
					note: DISUSUN
				},
				note: 'Coolsma: bunyi kohkol atau kentongan tanda bahaya.'
			},
			{
				su: 'jentréng',
				id: 'jreng (petikan kecapi)',
				register: 'netral',
				class: 'anteuran',
				example: { su: 'Jentréng kacapi dipetik.', id: 'Jreng, kecapi dipetik.', note: DISUSUN },
				note: 'Coolsma: bunyi kacapi dan tarawangsa.'
			},
			{
				su: 'seguk',
				id: 'bunyi kincir angin (kolécér)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Seguk-seguk sora kolécér katebak angin.',
					id: 'Kolecer berbunyi diterpa angin.',
					note: DISUSUN
				},
				note: 'Coolsma: bunyi kolécér melawan angin.'
			},
			{
				su: 'sruk-srék',
				id: 'srek-srek (bunyi gergaji)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Sruk-srék sora ragaji di bengkel kai.',
					id: 'Srek-srek, bunyi gergaji di bengkel kayu.',
					note: DISUSUN
				}
			},
			{
				su: 'kecebuk',
				id: 'byur (ikan besar menyelam, bunyi air)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Kecebuk lauk luncat dina balong.',
					id: 'Byur, ikan melompat di kolam.',
					note: DISUSUN
				},
				note: 'Coolsma: ikan besar menyelam atau melompat.'
			},
			{
				su: 'plung',
				id: 'plung (benda jatuh ke air)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Plung kecemplung murag kana balong.',
					id: 'Plung, tercebur jatuh ke kolam.',
					note: 'Wacana 2025, data (6).'
				},
				note: 'Wacana: benda ringan, bunyi lembut, jatuh ke air. Mahmud-Ampera: *plung kecemplung kana walungan* (benda berat tapi kecil jatuh ke air). Sumber tidak sepakat soal berat benda.'
			},
			{
				su: 'gubrag',
				id: 'gubrak (benda berat jatuh keras)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Gubrag kai dibeubeutkeun.',
					id: 'Gubrak, kayu dibanting.',
					note: 'Wacana 2025, data (9).'
				},
				note: 'Wacana: *gudubrag* lebih keras lagi.'
			},
			{
				su: 'guprak',
				id: 'gubrak (benda agak ringan jatuh keras)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Guprak sapu murag.',
					id: 'Gubrak, sapu jatuh.',
					note: 'Wacana 2025, data (10).'
				}
			},
			{
				su: 'clak',
				id: 'tes (setetes jatuh)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Geus kitu clak aya cimata mapay kana beungeut.',
					id: 'Lalu setetes air mata mengalir di wajah.',
					note: 'Wacana 2025, data (15).'
				},
				note: 'Coolsma: bunyi tetesan. Wikipédia juga mencatat "*clak tumpak*" (naik kendaraan).'
			},
			{
				su: 'curulung',
				id: 'mengucur deras (air mata, air)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Curulung baé cisocana teu katahan.',
					id: 'Air matanya mengucur tak tertahan.',
					note: 'Wacana 2025, data (19).'
				}
			},
			{
				su: 'oho-oho',
				id: 'uhuk-uhuk (batuk berdahak orang dewasa)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Oho-oho Mang Nana batuk.',
					id: 'Uhuk-uhuk, Mang Nana batuk.',
					note: 'Wacana 2025, data (46).'
				},
				note: 'Wacana: *uhu-uhu* = batuk kering; *éhé-éhé* = batuk anak.'
			},
			{
				su: 'hiliwir',
				id: 'semilir (angin sepoi-sepoi)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Hiliwir angin asup tina sela-sela jandéla.',
					id: 'Angin semilir masuk dari celah jendela.',
					note: 'Wacana 2025, data (64).'
				}
			},
			{
				su: 'gelebug',
				id: 'angin kencang menerpa',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Gelebug angin ti beulah kidul nyebrut nubrukan tatangkalan.',
					id: 'Angin kencang dari selatan menerpa pepohonan.',
					note: 'Dipendekkan dari Wacana 2025, data (65).'
				}
			}
		],
		sources: [
			'ant-src-wiki-kecap',
			'ant-src-wacana-2025',
			'ant-src-mahmud-ampera-2017',
			'ant-src-coolsma-1913'
		]
	},
	{
		id: 'ant-rajekan',
		title: 'Kata ulang ekspresif (rajékan: dag-dig-dug, luak-lieuk, jul-jol)',
		level: 'smp',
		description:
			'Kata ulang berubah bunyi (dwireka), ulang tiga (trilingga), dan ulang suku akhir (dwisasana) yang menggambarkan gerak atau bunyi berulang. Kelas kata mengikuti fungsinya: barang untuk yang menunjukkan banyak, pagawéan untuk perbuatan berulang, anteuran untuk tiruan bunyi. Contoh dari blog Linuhung Sunda dan Wikipédia; arti beberapa kata dari pengetahuan umum (lihat catatan). Jenjang SMP adalah perkiraan.',
		items: [
			{
				su: 'dag-dig-dug',
				id: 'deg-degan (jantung berdebar)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Rék maju ka hareupeun kelas, haté téh dag-dig-dug.',
					id: 'Mau maju ke depan kelas, hati deg-degan.',
					note: DISUSUN
				},
				note: 'Trilingga. Arti dari pengetahuan umum.'
			},
			{
				su: 'hah-heh-hoh',
				id: 'terengah-engah',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Bérés lumpat, hah-heh-hoh kacapéan.',
					id: 'Selesai lari, terengah-engah kecapekan.',
					note: DISUSUN
				},
				note: 'Trilingga (Linuhung Sunda). Coolsma: *ha-he-ho* = mengeluarkan bunyi orang terengah-engah; *hah* = tiruan bunyi terengah.'
			},
			{
				su: 'pak-pik-pek',
				id: 'sibuk cekatan mengerjakan macam-macam (arti belum pasti)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Indung téh pak-pik-pek di dapur.',
					id: 'Ibu cekatan mengerjakan macam-macam di dapur.',
					note: DISUSUN
				},
				note: 'Trilingga (Linuhung Sunda, hanya bentuk). Perlu dicek: tidak ada sumber yang memberi arti *pak-pik-pek*; arti disimpulkan dari Coolsma (*pek* = mulai mengerjakan, *puk-pek* = berulang).'
			},
			{
				su: 'tang-ting-tung',
				id: 'bunyi denting berselang-seling',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Tang-ting-tung sora gamelan ti lapang.',
					id: 'Bunyi gamelan berdenting dari lapangan.',
					note: DISUSUN
				},
				note: 'Trilingga, contoh dari Wikipédia. Arti dari pengetahuan umum.'
			},
			{
				su: 'crung-creng',
				id: 'bunyi berdencing berulang, seperti angklung (arti belum pasti)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Crung-creng sora angklung ti buruan.',
					id: 'Bunyi angklung berdencing dari halaman.',
					note: DISUSUN
				},
				note: 'Dwireka (Linuhung Sunda, hanya bentuk, golongan "nuduhkeun ti hiji"). Coolsma: *crung* = *clung*, tiruan bunyi angklung. Perlu dicek: tidak ada sumber yang memberi arti *crung-creng*.'
			},
			{
				su: 'jul-jol',
				id: 'berdatangan silih berganti',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Tamu jul-jol ti isuk kénéh.',
					id: 'Tamu berdatangan silih berganti sejak pagi.',
					note: DISUSUN
				},
				note: 'Dwireka dari *jol* (datang). Rigg: *jal-jol* = datang berulang-ulang.'
			},
			{
				su: 'luak-lieuk',
				id: 'menoleh ke kiri dan kanan berulang',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Méméh meuntas, luak-lieuk heula.',
					id: 'Sebelum menyeberang, tengok kiri kanan dulu.',
					note: DISUSUN
				},
				note: 'Dwireka, perbuatan berulang (Linuhung Sunda, Wikipédia).'
			},
			{
				su: 'tumpa-tempo',
				id: 'melihat ke sana kemari berulang',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Di pasar, budak téh tumpa-tempo ka ditu ka dieu.',
					id: 'Di pasar, anak itu melihat ke sana kemari.',
					note: DISUSUN
				},
				note: 'Dwireka dari *tempo* (lihat).'
			},
			{
				su: 'pulang-pelong',
				id: 'memandang ke sana kemari dengan bingung',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Nyasab di kota, ngan pulang-pelong baé.',
					id: 'Tersesat di kota, hanya celingak-celinguk bingung.',
					note: DISUSUN
				},
				note: 'Dwireka (Wikipédia). Arti dari pengetahuan umum, perlu cek.'
			},
			{
				su: 'tual-toél',
				id: 'mencolek-colek berulang',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Ulah tual-toél dahareun nu rék dijual.',
					id: 'Jangan colek-colek makanan yang akan dijual.',
					note: DISUSUN
				},
				note: 'Dwireka dari *toél* (colek). Wikipédia menulis *tual-toel*.'
			},
			{
				su: 'unak-anik',
				id: 'pernak-pernik, seluk-beluk kecil',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Manéhna apal kana unak-anik pasar.',
					id: 'Dia hafal seluk-beluk pasar.',
					note: DISUSUN
				},
				note: 'Dwireka, menunjukkan banyak (Linuhung Sunda).'
			},
			{
				su: 'tulang-taleng',
				id: 'tulang-belulang',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Sésa lauk ngan kari tulang-taleng.',
					id: 'Sisa ikan tinggal tulang-belulang.',
					note: DISUSUN
				},
				note: 'Dwireka, menunjukkan banyak (Linuhung Sunda).'
			},
			{
				su: 'geleser-geleser',
				id: 'merayap pelan berulang (kutu di kepala)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Geleser-geleser kutu dina sirah kuring.',
					id: 'Kutu merayap pelan di kepala saya.',
					note: 'Wacana 2025, data (53).'
				},
				note: 'Wacana: rajékan menandai gerak berulang.'
			},
			{
				su: 'cakakak',
				id: 'tertawa ngakak keras',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Cakakak manéhna seuri nepi ka nyeri beuteung.',
					id: 'Dia tertawa ngakak sampai sakit perut.',
					note: DISUSUN
				},
				note: 'Dwisasana (Linuhung Sunda); dipakai sebagai panganteur sebelum *seuri*, pasangan *cakakak seuri* ada di tabel Wikipédia.'
			}
		],
		sources: [
			'ant-src-almarwah-2012',
			'ant-src-wiki-rajekan',
			'ant-src-wiki-kecap',
			'ant-src-wacana-2025',
			'ant-src-rigg-1862',
			'ant-src-coolsma-1913'
		]
	},
	{
		id: 'ant-nuansa',
		title: 'Nuansa kecap anteuran (kajian Djajasudarma)',
		level: 'kuliah',
		description:
			'Perbedaan halus antar-anteuran untuk kata kerja yang sama: berat benda, keras bunyi, kuat pukulan, cepat lambat. Dari 65 data Djajasudarma 1986 yang dibahas Wacana 2025, ditambah contoh cara makan dari Mahmud dan Ampera 2017.',
		items: [
			{
				su: 'bluk murag',
				id: 'buk, jatuh (benda besar berat seperti nangka)',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Bluk asa kadéngé sora nangka murag.',
					id: 'Buk, seperti terdengar suara nangka jatuh.',
					note: 'Wacana 2025, data (2).'
				},
				note: 'Bandingkan *blug* (orang, sangat keras) dan *bleg* (orang, keras).'
			},
			{
				su: 'bleg labuh',
				id: 'bruk, jatuh (orang, keras)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Manéhna bleg labuh.',
					id: 'Bruk, dia jatuh.',
					note: 'Wacana 2025, data (3).'
				},
				note: 'Wacana (dari Djajasudarma): *bleg* = bunyi benda berat dan keras; bandingkan *blek labuh* = benda berat tapi lunak. Lemes *labuh*: B *geubis*.'
			},
			{
				su: 'pluk murag',
				id: 'pluk, jatuh (benda kecil ringan)',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Pluk murag hareupeun irung.',
					id: 'Pluk, jatuh tepat di depan hidung.',
					note: 'Wacana 2025, data (5).'
				},
				note: 'Bunyi pelan, tidak ke air. Untuk jatuh ke air dipakai *plung*.'
			},
			{
				su: 'gebut labuh',
				id: 'buk, jatuh (orang atau hewan, bunyi teredam)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Gebut labuh kana leutak, hing ceurik.',
					id: 'Bruk jatuh ke lumpur, langsung menangis.',
					note: 'Soal PAS kelas VI (diakritik ditambahkan).'
				},
				note: 'Wacana data (7): *gebut* untuk jatuhnya manusia atau hewan, keras tapi teredam. Lemes *labuh*: B *geubis*.'
			},
			{
				su: 'kaplok nyabok',
				id: 'menampar (sedang)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Kaplok manéhna nyabok lalaki nu borongongong.',
					id: 'Plak, dia menampar laki-laki yang kurang ajar itu.',
					note: 'Wacana 2025, data (23).'
				},
				note: 'Urutan kekuatan menurut Wacana: *kaplok* < *gaplok* < *gampleng* < *jeprot*.'
			},
			{
				su: 'jeprot ditampiling',
				id: 'ditampar sekeras-kerasnya',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Jeprot Ikah ditampiling satakerna.',
					id: 'Ikah ditampar sekuat tenaga.',
					note: 'Wacana 2025, data (24).'
				}
			},
			{
				su: 'jebot ditonjok',
				id: 'ditinju keras (bunyi keras)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Jebot deui ditonjok pipi nu katuhu.',
					id: 'Buk, pipi kanan ditinju lagi.',
					note: 'Wacana 2025, data (27).'
				},
				note: 'Urutan menurut Wacana: *jebét* (sedang) < *jebot* < *jebrod* (paling keras).'
			},
			{
				su: 'jebrod',
				id: 'pukulan atau tinju yang sangat keras',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Jebrod kana sirahna aya peureup nyasab.',
					id: 'Buk, sebuah tinju nyasar ke kepalanya.',
					note: 'Wacana 2025, data (28).'
				},
				note: 'Rigg mencatat *jebrod* juga untuk tali yang putus.'
			},
			{
				su: 'rot diinum',
				id: 'langsung diminum, sekali teguk (bunyi lirih)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Teu talangké deui rot diinum.',
					id: 'Tanpa menunggu lagi, langsung diminum.',
					note: 'Wacana 2025, data (33).'
				},
				note: 'Wacana: *rot* paling lirih dan paling cepat; *regot* lebih keras dan sedikit lebih lambat; *leguk* lebih keras; *suruput* menyeruput lama.'
			},
			{
				su: 'suruput nginum',
				id: 'menyeruput (sruput)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Suruput nginum citeh nu aya di hareupeunana.',
					id: 'Sruput, dia menyeruput teh yang ada di depannya.',
					note: 'Wacana 2025, data (36).'
				}
			},
			{
				su: 'jeletot nyeri',
				id: 'nyut, sakit berdenyut (sedang)',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Sirah kuring jeletot nyeri.',
					id: 'Kepala saya nyut-nyutan sakit.',
					note: 'Dipendekkan dari Wacana 2025, data (48).'
				},
				note: 'Wacana: *jedud* = sakit sangat hebat; *celetit*, *celetot*, *cenut* lebih ringan. Perlu dicek: teks Wacana = sedang, tetapi Tabel 3 (padanan Jepang zukin) = intensitas tinggi.'
			},
			{
				su: 'celetit nyeri',
				id: 'sakit seperti tertusuk',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Celetit cangkéng karasa nyeri.',
					id: 'Pinggang terasa sakit seperti ditusuk.',
					note: 'Wacana 2025, data (49).'
				}
			},
			{
				su: 'tereleng lumpat',
				id: 'lari dengan langkah cepat',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Budak téh tereleng wéh lumpat.',
					id: 'Anak itu berlari cepat.',
					note: 'Wacana 2025, data (62).'
				},
				note: 'Wacana: *tirilik* = langkah kecil cepat; *torolong* = lari seperti hewan; *berebet* = lari umum.'
			},
			{
				su: 'telenjeng',
				id: 'lari bergegas (biasanya perempuan)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Telenjeng Ikin ka tepas deui.',
					id: 'Ikin bergegas lari ke beranda lagi.',
					note: 'Wacana 2025, data (63).'
				}
			},
			{
				su: 'langgéor mapah',
				id: 'berjalan anggun',
				register: 'netral',
				class: 'panganteur',
				example: {
					su: 'Langgéor nu geulis téh mapah.',
					id: 'Gadis cantik itu berjalan anggun.',
					note: 'Wacana 2025, data (60).'
				},
				note: '*Mapah* = kata yang lebih halus atau sastra untuk berjalan (pengetahuan umum, perlu cek).'
			},
			{
				su: 'gandeuang leumpang',
				id: 'berjalan gagah berwibawa (laki-laki)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Gandeuang dipirig angin leutik ngahiliwir.',
					id: 'Dia berjalan gagah diiringi angin semilir.',
					note: 'Wacana 2025, data (61).'
				},
				note: 'Wacana: *gidig* = berjalan cepat bergegas (Wikipédia: *gedig indit*).'
			},
			{
				su: 'séréngéh',
				id: 'tersenyum kecil, nyengir',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Séréngéh Maman ningali kalakuan Midun.',
					id: 'Maman nyengir melihat kelakuan Midun.',
					note: 'Wacana 2025, data (57).'
				},
				note: 'Wacana: *belenyéh* = senyum bahagia; *éléngéh* = senyum menutupi malu.'
			},
			{
				su: 'goléhé saré',
				id: 'tidur berbaring santai',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Goléhé manéhna saré dina kasur.',
					id: 'Dia tidur berbaring santai di kasur.',
					note: 'Wacana 2025, data (58).'
				},
				note: 'Wacana menyebut *goléhé* berbaring miring dan *golépak* telentang (setelah pingsan); keterangannya sedikit berbeda antarbagian, perlu cek.'
			},
			{
				su: 'clo diuk',
				id: 'duduk di lantai atau permukaan datar',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Teu lila manéhna geus clo diuk deukeut kotak.',
					id: 'Tak lama dia sudah duduk (di lantai) dekat kotak.',
					note: 'Mahmud-Ampera 2017 (diakritik ditambahkan).'
				},
				note: 'Mahmud-Ampera: bukan duduk di kursi atau bangku. Bandingkan *gék diuk*.'
			},
			{
				su: 'clé',
				id: 'duduk mungil (anak kecil di antara orang dewasa)',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Bari ngolomoh loli, clé waé éta budak awéwé anu lucu téh di antara kolotna.',
					id: 'Sambil mengulum permen, gadis kecil yang lucu itu duduk manis di antara orang tuanya.',
					note: 'Wacana 2025 (dari Chang 1990 dan Risagarniwa 2006).'
				}
			},
			{
				su: 'bek dahar',
				id: 'makan sampai kenyang',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Bek manéhna dahar.',
					id: 'Dia makan sampai kenyang.',
					note: 'Mahmud-Ampera 2017 (diakritik ditambahkan).'
				}
			},
			{
				su: 'belewek didahar',
				id: 'dimakan sekaligus satu suapan besar',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Belewek ku manéhna didahar.',
					id: 'Langsung dimakannya sekaligus.',
					note: 'Mahmud-Ampera 2017 (diakritik ditambahkan).'
				}
			},
			{
				su: 'kedewek dahar',
				id: 'makan dengan rakus',
				register: 'loma',
				class: 'panganteur',
				example: {
					su: 'Kedewek manéhna dahar.',
					id: 'Dia makan dengan rakus.',
					note: 'Mahmud-Ampera 2017 (diakritik ditambahkan).'
				}
			},
			{
				su: 'gilisir',
				id: 'merayap meliuk (ular)',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Gilisir oray kana suku.',
					id: 'Ular merayap meliuk di kaki.',
					note: 'Wacana 2025, data (50).'
				},
				note: 'Wacana: *gagaranyaman* = laba-laba merayap; *gegerenyeman* = semut merayap.'
			},
			{
				su: 'gegerenyeman',
				id: 'terasa seperti semut merayap',
				register: 'netral',
				class: 'anteuran',
				example: {
					su: 'Jigana aya sireum dina baju meni gegerenyeman.',
					id: 'Sepertinya ada semut di baju, terasa merayap-rayap.',
					note: 'Wacana 2025, data (52).'
				}
			}
		],
		sources: [
			'ant-src-wacana-2025',
			'ant-src-mahmud-ampera-2017',
			'ant-src-soal-sd6-pas',
			'ant-src-rigg-1862',
			'ant-src-wiki-kecap'
		]
	}
];
