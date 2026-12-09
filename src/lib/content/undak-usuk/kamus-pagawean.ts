import type { LevelEntry, Source } from '../types.js';

/**
 * Kamus undak-usuk untuk kecap pagawéan (kata kerja) dan kegiatan sehari-hari yang
 * dipakai seperti kata kerja (haid, haus, capé). Melengkapi levels.ts: arti yang sudah
 * ada di sana (makan, tidur, pergi, pulang, duduk, beri, dan lain-lain) tidak diulang.
 * Keadaan yang berupa kata sifat (lapar, kenyang, marah, malu, rindu, hamil) ada di
 * kamus-lain.ts. Catatan riset: docs/research/undak-usuk/kamus-pagawean.md.
 *
 * Sumber utama: tabel Wikipédia Sunda "Tatakrama basa Sunda" (loma / hormat ka sorangan /
 * hormat ka batur), dicek silang dengan Wikikamus (templat suword: hs = untuk diri sendiri,
 * hb = untuk orang lain, h = hormat umum, ch = cohag atau kasar), tata bahasa dan kamus
 * Coolsma, Kats & Soeriadiradja, dan daftar Arifin 2016. Daftar Arifin dan blog Rupa
 * Sundapura berasal dari satu daftar yang sama, jadi dihitung sebagai satu saksi.
 *
 * Aturan pengisian kolom:
 * - lemesSorangan = untuk perbuatan diri sendiri (merendah), lemesBatur = untuk orang yang
 *   dihormati. Bila sumber memberi satu bentuk hormat tanpa membedakan (Wikikamus h=),
 *   kedua kolom diisi bentuk itu.
 * - Bila sumber hanya memberi pasangan loma dan lemes (Coolsma k. dan l.), kolom diri sendiri
 *   diisi kata biasa, mengikuti pola Djajasudarma 1994 (persona I: nginum, diuk, bukan
 *   ngaleueut, calik). Ini ditandai "pola persona I" di catatan.
 * - Kata yang di kamus Coolsma 1913 tidak bertanda tingkat diisi sama di semua kolom dan
 *   ditandai "netral" di catatan.
 * - kasar = kasar pisan atau cohag (bukan "kasar" dalam arti loma seperti di buku lama).
 * Ejaan dinormalkan ke é dan eu.
 */
export const uuVerbSources: Source[] = [
	{
		id: 'uu-vs-suwiki-tatakrama',
		title: 'Tatakrama basa Sunda (Wikipédia basa Sunda)',
		url: 'https://su.wikipedia.org/wiki/Tatakrama_basa_Sunda',
		author: 'Wikipédia Sunda',
		note: 'Tabel loma / hormat ka sorangan / hormat ka batur per bidang (pagawéan awak, lalampahan, méré jeung nyokot, ibadah, laki rabi, kaséhatan). Dibaca dari wikitext citakan tatakrama_*. Sumber utama file ini.'
	},
	{
		id: 'uu-vs-idwikt-lemes',
		title:
			'Wikikamus bahasa Indonesia: Kategori Kata lemes, Kata sedeng, Kata panengah (entri bahasa Sunda)',
		url: 'https://id.wiktionary.org/wiki/Kategori:Kata_lemes',
		author: 'Wikikamus',
		note: 'Sekitar 700 entri Sunda dengan templat suword (loma, hormat untuk diri sendiri, hormat untuk orang lain, cohag). Dipakai untuk lirén, gugurah, guyon, ngaregepkeun, nambutkeun, ngamanah, kaseuit, dan lain-lain.'
	},
	{
		id: 'uu-vs-idwikt-cohag',
		title: 'Wikikamus bahasa Indonesia: Kategori Kata cohag (entri bahasa Sunda)',
		url: 'https://id.wiktionary.org/wiki/Kategori:Kata_cohag',
		author: 'Wikikamus',
		note: 'Kata kasar pisan (cohag): ngajedog, ngagubug, nyékér, ngowér, medut, podaran.'
	},
	{
		id: 'uu-vs-coolsma-1985',
		title: 'Tata Bahasa Sunda (terjemahan 1985 dari Soendaneesche Spraakkunst 1904)',
		url: 'https://archive.org/details/tata-bahasa-sunda',
		author: 'S. Coolsma (terj. Husein Widjajakusumah dan Yus Rusyana)',
		note: 'Pasal 12 sampai 27: daftar kata lemes dan padanan kasarnya, termasuk bidang "Sifat dan Tindakan" dan daftar kasar pisan. Dibaca dari teks OCR.'
	},
	{
		id: 'uu-vs-coolsma-1913',
		title: 'Soendaneesch-Hollandsch woordenboek (1913)',
		url: 'https://archive.org/details/soendaneesch-hollandsch-woordenboek',
		author: 'S. Coolsma',
		note: 'Kamus Sunda-Belanda dengan tanda k. (kasar/loma), s. (sedeng), l. (lemes). Lema tanpa tanda tidak terikat tingkat. Dibaca dari teks OCR berejaan lama.'
	},
	{
		id: 'uu-vs-djajasudarma-1994',
		title: 'Tata Bahasa Acuan Bahasa Sunda (Pusat Pembinaan dan Pengembangan Bahasa, 1994)',
		url: 'https://archive.org/details/tata-bahasa-acuan-bahasa-sunda',
		author: 'T. Fatimah Djajasudarma, Gugun Gunardi, Undang A. Darsa',
		note: 'Bab 2.2 undak-usuk: tabel persona I/II/III (neda, nginum, diuk, mios, udur untuk diri sendiri; tuang, ngaleueut, calik, angkat, teu damang untuk orang lain) dan adanya kata netral yang sama di semua tingkat.'
	},
	{
		id: 'uu-vs-kats-1982',
		title: 'Tata Bahasa dan Ungkapan Bahasa Sunda (terjemahan 1982 dari edisi 1927)',
		url: 'https://archive.org/details/tata-bahasa-dan-ungkapan-bahasa-sunda',
		author: 'J. Kats dan M. Soeriadiradja (terj. Ayatrohaedi)',
		note: 'Bab tingkat bahasa: kolom kasar (umum), sedeng (untuk diri sendiri) dan lemes (untuk orang lain), mis. wangsul/mulih, ngajurung/miwarang, isin/lingsem. Dibaca dari teks OCR.'
	},
	{
		id: 'uu-vs-suherman-2022',
		title:
			'Contrastive analysis of errors analysis in the use of Japanese and Sundanese speech level categories for themselves (Kenjougo and Lemes Keur Sorangan) (JRLLC 5(1), 2022)',
		url: 'https://publikasi.dinus.ac.id/index.php/jrllc/article/download/6706/pdf',
		author: 'Eman Suherman',
		note: 'Kesalahan umum: mulih, ngadamel, nyandak, ngagaleuh dipakai untuk diri sendiri padahal lemes keur batur. Tabel kata yang sama di kedua kolom lemes.'
	},
	{
		id: 'uu-vs-arifin-2016',
		title: 'Bahasa Sunda dialek Priangan (Jurnal Pujangga 2(1), 2016), tabel undak-usuk basa',
		url: 'https://journal.unas.ac.id/pujangga/article/view/379/278',
		author: 'E. Zaenal Arifin',
		note: 'Tabel loma / lemes untuk diri sendiri / lemes untuk orang lain dengan arti Indonesia, tanpa diakritik.'
	},
	{
		id: 'uu-vs-rupasundapura',
		title: 'Undak-usuk basa (Rupa Sundapura)',
		url: 'https://rupasundapura.blogspot.com/p/undak-usuk-basa.html',
		author: 'Rupa Sundapura',
		note: 'Daftar basa loma / basa lemes keur ka sorangan / keur ka batur. Isinya sama dengan tabel Arifin 2016; dipakai untuk mengecek salah ketik.'
	},
	{
		id: 'uu-vs-idwiki-kata-loma',
		title: 'Kata loma (Wikipedia bahasa Indonesia)',
		url: 'https://id.wikipedia.org/wiki/Kata_loma',
		author: 'Wikipedia',
		note: 'Pasangan loma-lemes (mandi/siram, leumpang/nyacat) dan tabel enam tingkat (cohag sampai lemes pisan) untuk bicara, pergi, datang, mati.'
	},
	{
		id: 'uu-vs-idwiki-kata-lemes',
		title: 'Kata lemes (Wikipedia bahasa Indonesia)',
		url: 'https://id.wikipedia.org/wiki/Kata_lemes',
		author: 'Wikipedia',
		note: 'Tabel singkat loma-lemes: mandi/siram, minum/ngaleueut, berjalan kaki leumpang/nyacat.'
	},
	{
		id: 'uu-vs-idwiki-lemes-pisan',
		title: 'Kata lemes pisan (Wikipedia bahasa Indonesia)',
		url: 'https://id.wikipedia.org/wiki/Kata_lemes_pisan',
		author: 'Wikipedia',
		note: 'Tingkat lemes pisan: sakit gering / teu damang / ngangluh, berbicara ngomong / nyarios / ngandika.'
	},
	{
		id: 'uu-vs-idwiki-lemes-dusun',
		title: 'Kata lemes dusun (Wikipedia bahasa Indonesia)',
		url: 'https://id.wikipedia.org/wiki/Kata_lemes_dusun',
		author: 'Wikipedia',
		note: 'Bentuk lemes tidak baku buatan penutur, mis. bantu menjadi bantos, jadi menjadi janten.'
	},
	{
		id: 'uu-vs-enwiki-sundanese',
		title: 'Sundanese language (Wikipedia), bagian root verb',
		url: 'https://en.wikipedia.org/wiki/Sundanese_language',
		author: 'Wikipedia',
		note: 'Tabel kata kerja formal-sopan: nangtung/ngadeg, leumpang/nyacat, poho/hilap/lali, diuk/calik/linggih.'
	},
	{
		id: 'uu-vs-detik-istilah-makan',
		title: '20 istilah makan dalam bahasa Sunda, disertai contoh kalimat dan artinya',
		url: 'https://www.detik.com/jabar/budaya/d-6556576/20-istilah-makan-dalam-bahasa-sunda-disertai-contoh-kalimat-dan-artinya',
		author: 'detikJabar (Tya Eka Yulianti)',
		note: 'neda halus untuk diri sendiri, tuang halus untuk orang lain, emam untuk anak, wareg (halus) vs seubeuh (loma).'
	},
	{
		id: 'uu-vs-detik-kata-tidur',
		title: '5 kata tidur dalam bahasa Sunda',
		url: 'https://www.detik.com/jabar/budaya/d-6593306/5-kata-tidur-dalam-bahasa-sunda',
		author: 'detikJabar (Istawa Faqih Atthoriq)',
		note: 'kulem halus untuk orang lain, mondok lemes untuk diri sendiri, saré dan hees loma, bobo untuk anak.'
	},
	{
		id: 'uu-vs-detik-lemes-30',
		title: '30 kosakata bahasa Sunda lemes atau halus, disertai arti dan contohnya',
		url: 'https://www.detik.com/jabar/budaya/d-6374874/30-kosakata-bahasa-sunda-lemes-atau-halus-disertai-arti-dan-contohnya/amp',
		author: 'detikJabar',
		note: 'Contoh lemes sehari-hari: neda/tuang, bantun/candak, ngajajapkeun (mengantarkan).'
	},
	{
		id: 'uu-vs-mamikos-170',
		title: '170+ kosakata bahasa Sunda sehari-hari dan artinya dari halus hingga kasar',
		url: 'https://mamikos.com/info/kosakata-bahasa-sunda-sehari-hari-dan-artinya-gnr/',
		author: 'Mamikos Info (Lintang Filia)',
		note: 'Daftar populer halus/sedang/kasar. Dipakai hanya untuk bentuk kasar dan dengan hati-hati: beberapa contoh kalimatnya salah tingkat.'
	},
	{
		id: 'uu-vs-hibersunda',
		title: 'hibersunda: undakUsukBasa.json (data dikutip dari Sundapedia, kamus undak usuk basa)',
		url: 'https://github.com/hiberin/hibersunda/blob/main/undakUsukBasa.json',
		author: 'Rumah Inovasi Hiberin Digital (data dari Sundapedia)',
		note: '412 baris tabel loma / lemes untuk diri sendiri / lemes untuk orang lain dengan arti Indonesia. Salinan ada di data/third-party/hibersunda/. Dipakai sebagai pembanding tabel Arifin; kolomnya kadang berbeda dari Arifin (mis. wiat sanggem).'
	},
	{
		id: 'uu-vs-husnul-latihan',
		title: 'Pangajaran Kasundaan: undak usuk basa Sunda / tatakrama basa',
		url: 'https://husnuliistri.blogspot.com/2012/02/undak-usuk-basa-sunda-tatakrama-basa.html',
		author: 'Husnul Khotimah',
		note: 'Dialog latihan guru: "Mulih ti mana Bu?", "Wangsul ti dinya", "kakantun di rorompok", "nambut pulpen".'
	},
	{
		id: 'uu-vs-ardiansah-2016',
		title:
			'Larapna undak usuk basa Sunda dina nulis surat pribadi siswa kelas VIII A SMP Kartika Siliwangi XIX-1 Bandung (skripsi UPI 2016), bab V',
		url: 'https://repository.upi.edu/23218/8/S_BD_1206213_Chapter5.pdf',
		author: 'Alex Ardiansah',
		note: 'Aturan pakai: lemes keur sorangan untuk diri sendiri dan orang ketiga yang setara saat bicara ke yang lebih tinggi; lemes keur batur untuk lawan bicara dan orang ketiga yang dihormati.'
	}
];

const SW = 'uu-vs-suwiki-tatakrama';
const WK = 'uu-vs-idwikt-lemes';
const WC = 'uu-vs-idwikt-cohag';
const CG = 'uu-vs-coolsma-1985';
const CD = 'uu-vs-coolsma-1913';
const TB = 'uu-vs-djajasudarma-1994';
const KT = 'uu-vs-kats-1982';
const SH = 'uu-vs-suherman-2022';
const AR = 'uu-vs-arifin-2016';
const RS = 'uu-vs-rupasundapura';

/** Shared notes, so the same caveat is worded the same everywhere. */
const NETRAL =
	'Netral: Coolsma 1913 tidak memberi tanda tingkat, jadi kata ini dipakai sama di semua tingkat; Djajasudarma 1994 juga menyebut adanya kata netral seperti ini. Kesopanan datang dari kata di sekitarnya (*badé*, *nuju*, *parantos*, *mangga*). Perlu cek apakah kini ada bentuk lemes baru.';
const POLA_PERSONA =
	'Kolom diri sendiri diisi kata biasa (pola persona I, Djajasudarma 1994), karena sumber hanya memberi satu bentuk lemes.';

export const uuVerbLevels: LevelEntry[] = [
	// Pagawéan awak: kegiatan badan sehari-hari di rumah
	{
		id: 'uu-v-istirahat',
		meaning: 'istirahat, rehat',
		loma: 'ngaso, reureuh',
		lemesSorangan: 'ngaso, reureuh',
		lemesBatur: 'leleson, ngaso',
		note: 'Wikipédia Sunda memberi dua baris: *aso*, *ngaso*, *leleson* dan *reureuh*, *reureuh*, *ngaso*. Wikikamus: *reureuh* (loma), *ngaso* (diri sendiri, sedeng), *leleson* (orang lain). Jadi *ngaso* aman untuk diri sendiri; untuk orang tua pakai *leleson*.',
		sources: [SW, WK, AR, RS]
	},
	{
		id: 'uu-v-berhenti',
		meaning: 'berhenti',
		loma: 'eureun',
		lemesSorangan: 'lirén',
		lemesBatur: 'lirén',
		note: 'Wikikamus dan Coolsma: *lirén* lemes untuk *eureun*. Coolsma juga memberi arti beristirahat.',
		sources: [WK, CG, CD]
	},
	{
		id: 'uu-v-berbaring',
		meaning: 'berbaring, tiduran',
		loma: 'ngedeng',
		lemesSorangan: 'ngedeng',
		lemesBatur: 'ébog, ngébog',
		note: '*ébog* ada di Wikipédia Sunda dan Coolsma; Wikikamus memberi *ngébog*. Mamikos memasukkan *ngedeng* ke daftar loma dengan arti "tidur".',
		sources: [SW, WK, CG, 'uu-vs-mamikos-170']
	},
	{
		id: 'uu-v-bangkit',
		meaning: 'bangkit, mengangkat kepala (dari berbaring)',
		loma: 'cengkat',
		lemesSorangan: 'tumenga',
		lemesBatur: 'tumenga',
		note: 'Wikikamus mengartikan "bangkit", Coolsma "tengadah, mengangkat kepala". Sumber tidak membedakan diri sendiri dan orang lain.',
		sources: [WK, CG]
	},
	{
		id: 'uu-v-terjaga',
		meaning: 'terjaga, belum tidur (malam hari)',
		loma: 'nyaring',
		lemesSorangan: 'nyaring',
		lemesBatur: 'teu acan kulem, gugah',
		note: 'Arifin memberi glos "bangun". *gugah* tambahan dari Wikipédia Sunda. *kulem* = tidur (lemes untuk orang lain) menurut detikJabar.',
		sources: [SW, AR, RS, 'uu-vs-detik-kata-tidur']
	},
	{
		id: 'uu-v-menguap',
		meaning: 'menguap (karena kantuk)',
		loma: 'heuay',
		lemesSorangan: 'heuay',
		lemesBatur: 'angob, engab',
		note: '*engab* hanya di Wikikamus.',
		sources: [SW, WK, CG, AR, RS]
	},
	{
		id: 'uu-v-bermimpi',
		meaning: 'bermimpi',
		loma: 'ngimpi',
		lemesSorangan: 'ngimpén',
		lemesBatur: 'ngimpén',
		note: 'Mimpi (benda): *impi* (loma), *impén* (lemes).',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-sarapan',
		meaning: 'sarapan',
		loma: 'sasarap',
		lemesSorangan: 'sasarap, neda',
		lemesBatur: 'tuang',
		note: 'Wikipédia Sunda menambahkan keterangan waktu: *neda énjing-énjing* (diri sendiri), *tuang énjing-énjing* (orang lain). detikJabar: *neda* untuk diri sendiri, *tuang* untuk orang lain.',
		sources: [SW, AR, RS, 'uu-vs-detik-istilah-makan']
	},
	{
		id: 'uu-v-minum-teh',
		meaning: 'minum kopi atau teh (santai)',
		loma: 'nyaneut',
		lemesSorangan: 'nyaneut',
		lemesBatur: 'ngaleueut',
		note: 'Wikipédia Sunda tanpa glos; Wikikamus mengartikan *nyaneut* "minum kopi" dan menandainya panengah (menengah).',
		sources: [SW, WK]
	},
	{
		id: 'uu-v-haus',
		meaning: 'haus',
		loma: 'halabhab',
		lemesSorangan: 'halabhab',
		lemesBatur: 'palay ngaleueut',
		note: 'Coolsma: *palay ngaleueut* lemes untuk *halabhab*; Wikikamus juga memasukkannya ke kata lemes. Bentuk untuk diri sendiri tidak diberikan sumber; diisi *halabhab* mengikuti pola lapar (lapar / *palay tuang*) di Wikipédia Sunda. Asumsi, perlu cek.',
		sources: [CG, WK]
	},
	{
		id: 'uu-v-capek',
		meaning: 'capek, lelah',
		loma: 'capé',
		lemesSorangan: 'capé',
		lemesBatur: 'palay',
		note: 'Wikipédia Sunda, Coolsma (*palay* lemes untuk capé) dan Wikikamus (*palay*: ingin, lapar, lelah) sepakat. *palay* juga berarti ingin, jadi artinya ditentukan konteks.',
		sources: [SW, CG, WK]
	},
	{
		id: 'uu-v-cuci-tangan',
		meaning: 'mencuci tangan (sebelum atau sesudah makan)',
		loma: 'sibanyo',
		lemesSorangan: 'sibanyo',
		lemesBatur: 'wawasuh',
		note: 'Arifin hanya memberi glos "mencuci"; rincian "tangan" dari pengetahuan umum, perlu cek.',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-membasuh',
		meaning: 'mencuci, membasuh (anggota badan, sayur, piring)',
		loma: 'kumbah, ngumbah',
		lemesSorangan: 'kumbah',
		lemesBatur: 'wasuh, ngawasuh',
		note: 'Wikikamus: *ngawasuh* lemes untuk *ngumbah*, dengan contoh "*Kumbah heula atuh sayurna*!" (loma). Untuk mencuci pakaian lihat entri *nyeuseuh*.',
		sources: [SW, WK, AR, RS]
	},
	{
		id: 'uu-v-berkumur',
		meaning: 'berkumur',
		loma: 'kekemu',
		lemesSorangan: 'gugurah',
		lemesBatur: 'gugurah',
		note: 'Sumber tidak membedakan diri sendiri dan orang lain.',
		sources: [WK, CG]
	},
	{
		id: 'uu-v-keramas',
		meaning: 'keramas (mencuci rambut)',
		loma: 'angir, diangir',
		lemesSorangan: 'dikuramas',
		lemesBatur: 'dikujamas',
		note: 'Wikikamus memberi pembagian yang sama (*kuramas* untuk diri sendiri, *kujamas* untuk orang lain). Coolsma hanya memberi *kuramas* sebagai lemes. *dikujamas* jarang terdengar, perlu cek.',
		sources: [SW, WK, CG]
	},
	{
		id: 'uu-v-buang-air-besar',
		meaning: 'buang air besar',
		loma: 'ngising, bubuang',
		lemesSorangan: 'miceun, kabeuratan',
		lemesBatur: 'kabeuratan',
		kasar: 'modol',
		note:
			'Diperiksa 9 Desember 2026 (kamus-27). Halaman Wikikamus *ngising* menaruh *modol* sebagai cohag (ch), sedangkan halaman *modol* sendiri berlabel loma dan memakai *modol* sebagai l. Dua halaman Wikikamus saling bertentangan, dan Mamikos menaruh *modol* di daftar kasar, jadi kolom kasar dipertahankan. ' +
			'Wikipédia Sunda punya dua baris, jadi *kabeuratan* aman untuk keduanya. Sumber berbeda soal *modol*: Mamikos menaruhnya di daftar kasar, Wikikamus menaruhnya di kolom loma (dengan *bubuang* sebagai sedeng). Hindari *modol* di depan orang tua.',
		sources: [SW, WK, CG, AR, RS, 'uu-vs-mamikos-170']
	},
	{
		id: 'uu-v-buang-air-kecil',
		meaning: 'buang air kecil, kencing',
		loma: 'kiih',
		lemesSorangan: 'kahampangan',
		lemesBatur: 'kahampangan',
		kasar: 'ngowér',
		note: 'Air kencing: *cikiih* (loma), *cikahampangan* (lemes). *ngowér* dari Wikikamus (cohag).',
		sources: [SW, WK, WC, CG, AR, RS]
	},
	{
		id: 'uu-v-cebok',
		meaning: 'cebok',
		loma: 'cécéwok',
		lemesSorangan: 'obéh, ombéh',
		lemesBatur: 'obéh, ombéh',
		note: 'Hanya Wikipédia Sunda.',
		sources: [SW]
	},
	{
		id: 'uu-v-kentut',
		meaning: 'kentut',
		loma: 'hitut',
		lemesSorangan: 'hitut',
		lemesBatur: 'kabobosan',
		kasar: 'medut, mejus',
		note: '*kabobosan* dari Wikipédia Sunda dan Wikikamus; Coolsma memberi *lolos* sebagai lemes. Kasar dari Wikikamus (cohag).',
		sources: [SW, WK, WC, CG]
	},
	{
		id: 'uu-v-meludah',
		meaning: 'meludah',
		loma: 'nyiduh',
		lemesSorangan: 'nyiduh',
		lemesBatur: 'ngaludah',
		note: 'Wikipédia Sunda memberi bentuk dasar *ciduh* / *ciduh* / ludah; Wikikamus: *ngaludah* lemes untuk *nyiduh*. Ludah (benda) ada di kamus kata lain.',
		sources: [SW, WK, AR, RS]
	},
	{
		id: 'uu-v-menelan',
		meaning: 'menelan',
		loma: 'teureuy, teleg',
		lemesSorangan: 'teureuy, teleg',
		lemesBatur: 'telen',
		note: 'Sumber memberi bentuk dasar. Arifin hanya memberi *teleg* di kolom diri sendiri; Coolsma memberi *teleg* dan *telen* sebagai lemes untuk *teureuy*.',
		sources: [SW, CG, AR, RS]
	},
	{
		id: 'uu-v-menggigit',
		meaning: 'menggigit',
		loma: 'ngégél',
		lemesSorangan: 'ngégél',
		lemesBatur: 'ngalandep',
		note: 'Wikipédia Sunda memberi bentuk dasar *gégél* / *gégél* / *landep*; Wikikamus dan Coolsma memberi *ngalandep*.',
		sources: [SW, WK, CG]
	},
	{
		id: 'uu-v-cukur',
		meaning: 'dicukur (rambut)',
		loma: 'dicukur',
		lemesSorangan: 'dicukur',
		lemesBatur: 'diparas',
		sources: [SW, CG, AR, RS]
	},
	{
		id: 'uu-v-berdandan',
		meaning: 'berdandan, berhias',
		loma: 'dangdan',
		lemesSorangan: 'dangdan',
		lemesBatur: 'dangdos',
		note: 'Kats dan Coolsma memasukkan *dangdan* ke *dangdos* dalam pola perubahan bunyi -os.',
		sources: [SW, WK, KT, CG, AR, RS]
	},
	{
		id: 'uu-v-memakai',
		meaning: 'memakai (baju, barang)',
		loma: 'maké',
		lemesSorangan: 'nganggo',
		lemesBatur: 'nganggo',
		note: 'Coolsma 1913: *paké* (loma), *anggo* (lemes). Bajunya sendiri tetap *baju*; *baju* orang yang dihormati: *raksukan* (Wikipédia Sunda).',
		sources: [SW, CD, AR, RS]
	},
	{
		id: 'uu-v-ganti-pakaian',
		meaning: 'berganti pakaian',
		loma: 'salin, disalin',
		lemesSorangan: 'disalin',
		lemesBatur: 'gentos',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-merokok',
		meaning: 'merokok',
		loma: 'ngaroko, ngudud',
		lemesSorangan: 'ngaroko',
		lemesBatur: 'nyesep',
		note: 'Rokok milik orang yang dihormati: *sesepeun*. Kats juga memberi *ngalelet* untuk orang lain. Wikikamus dan Coolsma: *sesep* juga lemes untuk *seuseup* (mengisap).',
		sources: [SW, WK, KT, CG, AR, RS]
	},
	{
		id: 'uu-v-makan-sirih',
		meaning: 'makan sirih, menyirih',
		loma: 'nyeupah',
		lemesSorangan: 'nyeupah',
		lemesBatur: 'ngalemar',
		note: 'Hanya Wikipédia Sunda, tanpa glos; arti dari pengetahuan umum, perlu cek. Berguna bila nenek atau kakek masih menyirih.',
		sources: [SW]
	},
	{
		id: 'uu-v-mencium-bau',
		meaning: 'mencium (bau), membaui',
		loma: 'ngambeu',
		lemesSorangan: 'ngambeu',
		lemesBatur: 'ngambung, ngangseu',
		note: '*ngangseu* hanya di Wikipédia Sunda. Coolsma: *ambung* lemes untuk *ambeu* dan cium.',
		sources: [SW, CG, AR, RS]
	},
	{
		id: 'uu-v-mencium-kecup',
		meaning: 'mencium (mengecup)',
		loma: 'nyium',
		lemesSorangan: 'nyium',
		lemesBatur: 'ngambung',
		sources: [SW, CG, AR, RS]
	},
	{
		id: 'uu-v-memeluk',
		meaning: 'memeluk',
		loma: 'nangkeup, ngarangkul',
		lemesSorangan: 'nangkeup, ngarangkul',
		lemesBatur: 'nangkeup, ngarangkul',
		note: NETRAL,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-menyentuh',
		meaning: 'menyentuh, meraba',
		loma: 'nyabak',
		lemesSorangan: 'nyabak',
		lemesBatur: 'nyepeng',
		note: 'Arifin dan Rupa Sundapura menulis *cepeng* (bentuk dasar); Wikipédia Sunda *nyepeng*.',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-memegang',
		meaning: 'memegang',
		loma: 'nyekel',
		lemesSorangan: 'nyekel',
		lemesBatur: 'nyepeng',
		note: 'Wikikamus dan Coolsma memberi *cepeng* dan *cangking* sebagai lemes untuk *cekel*.',
		sources: [SW, WK, CG, AR, RS]
	},
	{
		id: 'uu-v-memijat',
		meaning: 'memijat',
		loma: 'mencétan',
		lemesSorangan: 'meuseulan',
		lemesBatur: 'meuseulan',
		note: 'Coolsma: *peuseul* lemes untuk *pencét*.',
		sources: [SW, CG, AR, RS]
	},
	{
		id: 'uu-v-memangku',
		meaning: 'memangku (anak, cucu)',
		loma: 'mangku, ngalahun',
		lemesSorangan: 'mangku, ngalahun',
		lemesBatur: 'mangkon',
		sources: [SW, WK, AR, RS]
	},
	{
		id: 'uu-v-menggendong',
		meaning: 'menggendong (dengan kain atau selendang)',
		loma: 'ngais',
		lemesSorangan: 'ngais',
		lemesBatur: 'ngemban',
		note: 'Arti dari Coolsma: menggendong anak dengan kain atau selendang di depan dada.',
		sources: [SW, CG, CD]
	},
	{
		id: 'uu-v-menyusu',
		meaning: 'menyusu (bayi); menyusui',
		loma: 'nyusu; nyusuan',
		lemesSorangan: 'nginang; nginangan',
		lemesBatur: 'minareup, nyesep; minareupan, nyesepan',
		note: 'Coolsma 1913: susu (loma), *inang* (sedeng, untuk pihak sendiri), *pinareup* (lemes). Wikikamus menandai *nginang* sebagai lemes. Hati-hati: dalam bahasa Jawa nginang berarti menyirih.',
		sources: [CD, WK]
	},
	{
		id: 'uu-v-menginap',
		meaning: 'menginap, bermalam',
		loma: 'ngéndong',
		lemesSorangan: 'ngéndong',
		lemesBatur: 'ngawengi',
		note: 'Hanya Wikipédia Sunda. Berguna saat orang tua atau mertua menginap: pakai *ngawengi* untuk mereka (*wengi* = malam, lemes).',
		sources: [SW]
	},
	{
		id: 'uu-v-menyimpan',
		meaning: 'menyimpan',
		loma: 'teundeun, neundeun',
		lemesSorangan: 'simpen, nyimpen',
		lemesBatur: 'simpen, nyimpen',
		note: 'Kats memberi *ngampihan* (umum) dan *nyimpenan* (lemes). Coolsma: *simpen* lemes untuk *teundeun*.',
		sources: [SW, KT, CG, AR, RS]
	},
	{
		id: 'uu-v-menonton',
		meaning: 'menonton',
		loma: 'lalajo',
		lemesSorangan: 'nongton',
		lemesBatur: 'nongton',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-bermain',
		meaning: 'bermain, main',
		loma: 'ulin',
		lemesSorangan: 'ulin',
		lemesBatur: 'ameng, ameng-ameng',
		note: '*ameng-ameng* dari Coolsma. *ulin* juga dipakai untuk main ke rumah orang atau jalan-jalan (pengetahuan umum). Jangan pakai *ameng* untuk diri sendiri.',
		sources: [SW, CG, AR, RS]
	},
	{
		id: 'uu-v-menari',
		meaning: 'menari',
		loma: 'ngigel',
		lemesSorangan: 'ngigel',
		lemesBatur: 'ngibing',
		sources: [SW, WK, AR, RS]
	},
	{
		id: 'uu-v-menembang',
		meaning: 'menembang, menyanyikan tembang',
		loma: 'nembang',
		lemesSorangan: 'nembang',
		lemesBatur: 'mamaos',
		note: 'Arifin memberi glos "menyanyi".',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-berdiri',
		meaning: 'berdiri',
		loma: 'nangtung',
		lemesSorangan: 'nangtung',
		lemesBatur: 'ngadeg',
		sources: [KT, WK, CG, 'uu-vs-enwiki-sundanese', AR, RS]
	},
	{
		id: 'uu-v-berbalik',
		meaning: 'berbalik (badan)',
		loma: 'malik',
		lemesSorangan: 'malik',
		lemesBatur: 'mayun',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-jatuh',
		meaning: 'jatuh',
		loma: 'labuh, ragrag',
		lemesSorangan: 'labuh',
		lemesBatur: 'geubis',
		note: '*ragrag* dari Kats dan Coolsma. Untuk orang tua yang jatuh, pakai *geubis*.',
		sources: [SW, WK, KT, CG, AR, RS]
	},
	{
		id: 'uu-v-kelihatan',
		meaning: 'kelihatan, tampak',
		loma: 'katara, kaciri',
		lemesSorangan: 'katawis',
		lemesBatur: 'katawis',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-melihat-sekilas',
		meaning: 'melihat sekilas, kelihatan oleh (memergoki)',
		loma: 'mireungeuh, bireungeuh',
		lemesSorangan: 'mireungeuh',
		lemesBatur: 'ningali',
		note: 'Wikikamus menandai *mireungeuh* sebagai panengah. Untuk melihat biasa (*nénjo*, *ningal*, *ningali*) lihat entri lihat.',
		sources: [SW, WK]
	},
	{
		id: 'uu-v-menengok',
		meaning: 'menengok, melihat-lihat',
		loma: 'ngilikan',
		lemesSorangan: 'ningal, ningalian',
		lemesBatur: 'ningal, ningalian',
		note: 'Hanya Wikipédia Sunda; kedua kolom lemes sama.',
		sources: [SW]
	},
	{
		id: 'uu-v-kebetulan-ada',
		meaning: 'kebetulan sedang ada (di tempat), didapati',
		loma: 'nyampak',
		lemesSorangan: 'nyampak',
		lemesBatur: 'nyondong, kasondong',
		note: 'Arifin memberi glos "sedang berada". Wikikamus dan Coolsma: *sondong* lemes untuk *sampak*.',
		sources: [SW, WK, CG, AR, RS]
	},
	{
		id: 'uu-v-berdiang',
		meaning: 'berdiang, menghangatkan badan dekat api',
		loma: 'siduru',
		lemesSorangan: 'sidéang',
		lemesBatur: 'sidéang',
		note: 'Sumber tidak membedakan diri sendiri dan orang lain.',
		sources: [WK, CG]
	},
	{
		id: 'uu-v-mendengarkan',
		meaning: 'mendengarkan, menyimak',
		loma: 'ngabandungan',
		lemesSorangan: 'ngaregepkeun',
		lemesBatur: 'ngaregepkeun',
		note: 'Hanya Wikikamus. Untuk mendengar biasa (*ngadéngé*, *nguping*, *ngadangu*) lihat entri dengar.',
		sources: [WK]
	},
	{
		id: 'uu-v-mengingatkan',
		meaning: 'mengingatkan, menegur halus',
		loma: 'ngageuing',
		lemesSorangan: 'ngageuing',
		lemesBatur: 'ngémutan',
		note: 'Hanya Wikipédia Sunda, tanpa glos; arti dari pengetahuan umum. *émut* = ingat (lemes).',
		sources: [SW]
	},
	{
		id: 'uu-v-haid',
		meaning: 'haid, datang bulan',
		loma: 'bolonan, kotoran, palangan, héd',
		lemesSorangan: 'udur sasih, kareseban',
		lemesBatur: 'kareseban',
		note: 'Hanya Wikipédia Sunda.',
		sources: [SW]
	},

	// Rasa jeung sikep: perasaan dan sikap yang dinyatakan dengan kata kerja
	{
		id: 'uu-v-bercanda',
		meaning: 'bercanda, berkelakar',
		loma: 'heureuy',
		lemesSorangan: 'guyon',
		lemesBatur: 'guyon',
		note: 'Wikikamus memberi *guyon* sebagai hormat umum; Coolsma: *heureuy* (loma), *guyon* (lemes).',
		sources: [WK, CG, CD]
	},
	{
		id: 'uu-v-terkejut',
		meaning: 'terkejut, kaget',
		loma: 'reuwas',
		lemesSorangan: 'kagét',
		lemesBatur: 'kagét',
		note: 'Coolsma 1913: *kagét* sebenarnya lemes untuk *reuwas*, tetapi sering disamakan. Wikikamus memberi *kagét* sebagai hormat umum.',
		sources: [WK, CG, CD]
	},
	{
		id: 'uu-v-menyayangi',
		meaning: 'menyayangi, sayang',
		loma: 'nyaah',
		lemesSorangan: 'nyaah',
		lemesBatur: 'asih',
		note: 'Coolsma: *asih* lemes untuk *nyaah*. ' + POLA_PERSONA,
		sources: [CG, TB]
	},
	{
		id: 'uu-v-mengalah',
		meaning: 'mengalah',
		loma: 'ngéléhan',
		lemesSorangan: 'ngawonan',
		lemesBatur: 'ngawonan',
		note: 'Hanya Wikikamus. Kalah: *éléh* / *kawon* (lihat kamus kata lain).',
		sources: [WK]
	},
	{
		id: 'uu-v-bertengkar',
		meaning: 'bertengkar, cekcok',
		loma: 'padu, pasea',
		lemesSorangan: 'paben',
		lemesBatur: 'paben, sendat',
		note: 'Wikikamus: *paben* lemes untuk *padu*. Coolsma: *sendat* lemes untuk *pasea*.',
		sources: [WK, CG]
	},
	{
		id: 'uu-v-bercengkerama',
		meaning: 'bercengkerama, bersantai bersama',
		loma: 'macangkrama',
		lemesSorangan: 'macangkrami',
		lemesBatur: 'macangkrami',
		note: 'Hanya Wikikamus.',
		sources: [WK]
	},
	{
		id: 'uu-v-berbohong',
		meaning: 'berbohong',
		loma: 'bohong, ngabohong',
		lemesSorangan: 'bohong, ngabohong',
		lemesBatur: 'bohong, ngabohong',
		note: NETRAL,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-memuji',
		meaning: 'memuji',
		loma: 'muji',
		lemesSorangan: 'muji',
		lemesBatur: 'muji',
		note: NETRAL,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-menolak',
		meaning: 'menolak',
		loma: 'nolak',
		lemesSorangan: 'nolak',
		lemesBatur: 'nolak',
		note:
			NETRAL + ' Untuk menolak tawaran dengan halus lihat entri tidak mau (*alim*, *teu kersa*).',
		sources: [CD, TB]
	},

	// Lalampahan: bepergian dan berpindah tempat
	{
		id: 'uu-v-berjalan-kaki',
		meaning: 'berjalan kaki',
		loma: 'leumpang',
		lemesSorangan: 'leumpang',
		lemesBatur: 'angkat, nyacat',
		kasar: 'nyékér',
		note: 'Wikipédia Sunda memberi *angkat*; Wikipedia Indonesia dan Inggris memberi *nyacat*; Kats memberi keduanya. Ingat *angkat* juga berarti pergi (lemes batur). *nyékér* dari Wikikamus (cohag).',
		sources: [
			SW,
			WK,
			WC,
			KT,
			'uu-vs-idwiki-kata-loma',
			'uu-vs-idwiki-kata-lemes',
			'uu-vs-enwiki-sundanese'
		]
	},
	{
		id: 'uu-v-berlari',
		meaning: 'berlari',
		loma: 'lumpat',
		lemesSorangan: 'lumpat',
		lemesBatur: 'lumpat',
		note: NETRAL,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-melompat',
		meaning: 'melompat',
		loma: 'luncat',
		lemesSorangan: 'luncat',
		lemesBatur: 'luncat',
		note: NETRAL,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-pamit',
		meaning: 'permisi, pamit (minta diri)',
		loma: 'amit, amitan, permisi',
		lemesSorangan: 'permios',
		lemesBatur: 'permios',
		sources: [SW, KT, SH, AR, RS]
	},
	{
		id: 'uu-v-mengantar',
		meaning: 'mengantar (orang)',
		loma: 'nganteur',
		lemesSorangan: 'jajap, ngajajapkeun',
		lemesBatur: 'nyarengan',
		note: '*nyarengan* = menyertai orang yang dihormati. detikJabar memakai *ngajajapkeun* untuk mengantar orang yang sebaya. Wikikamus dan Coolsma: *jajap* lemes untuk *anteur*.',
		sources: [SW, WK, CG, AR, RS, 'uu-vs-detik-lemes-30']
	},
	{
		id: 'uu-v-menuntun',
		meaning: 'menuntun (orang tua, anak)',
		loma: 'nungtun',
		lemesSorangan: 'nungtun',
		lemesBatur: 'nuyun',
		note: 'Coolsma (tata bahasa dan kamus): *tuyun* lemes untuk *tungtun*. ' + POLA_PERSONA,
		sources: [CG, CD, TB]
	},
	{
		id: 'uu-v-menjemput',
		meaning: 'menjemput, menyongsong',
		loma: 'mapag, nyampeur',
		lemesSorangan: 'mapag, nyampeur',
		lemesBatur: 'mapag, nyampeur',
		note:
			'*mapag* = pergi menyongsong atau menjemput; *nyampeur* = mampir menjemput (Coolsma 1913). ' +
			NETRAL,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-mampir',
		meaning: 'mampir, singgah',
		loma: 'nyimpang',
		lemesSorangan: 'nyimpang',
		lemesBatur: 'nyindang, nyingkah',
		note: 'Coolsma: *sindang* dan *singkah* lemes untuk *simpang*. ' + POLA_PERSONA,
		sources: [CG, CD, TB]
	},
	{
		id: 'uu-v-menyingkir',
		meaning: 'menyingkir, minggir',
		loma: 'nyingkir',
		lemesSorangan: 'nyingkah',
		lemesBatur: 'nyingkah',
		note: 'Wikikamus dan Coolsma: *singkah* lemes untuk *singkir*.',
		sources: [WK, CG]
	},
	{
		id: 'uu-v-sampai',
		meaning: 'sampai, tiba',
		loma: 'nepi',
		lemesSorangan: 'cunduk',
		lemesBatur: 'dugi',
		note: 'Wikikamus: *tepi* (loma), *cunduk* (diri sendiri, ditandai panengah), *dugi* (orang lain). hibersunda memberi *dugi* di kedua kolom lemes. Coolsma memberi *dongkap* sebagai lemes untuk *tepi*. Di levels.ts *cunduk* tercatat sebagai loma untuk datang. Sumber berbeda, perlu cek.',
		sources: [WK, CG, 'uu-vs-hibersunda']
	},
	{
		id: 'uu-v-tinggal',
		meaning: 'tinggal, bertempat tinggal, diam di rumah',
		loma: 'cicing, matuh',
		lemesSorangan: 'matuh, mindel',
		lemesBatur: 'calik, linggih',
		kasar: 'ngajedog',
		note: 'Untuk bertanya alamat orang tua atau mertua pakai *linggih*. *calik* dan *linggih* juga berarti duduk. *mindel* dari Wikikamus. *ngajedog* kasar pisan menurut Coolsma dan Wikikamus.',
		sources: [SW, WK, WC, CG, AR, RS]
	},
	{
		id: 'uu-v-menuju',
		meaning: 'menuju, menyusul (ke suatu tempat)',
		loma: 'ngajugjug, buru',
		lemesSorangan: 'ngabujeng',
		lemesBatur: 'ngabujeng',
		note: 'Kats dan Coolsma: *buru* menjadi *bujeng*.',
		sources: [SW, KT, CG, AR, RS]
	},
	{
		id: 'uu-v-tertinggal',
		meaning: 'tertinggal, ketinggalan',
		loma: 'kari, tinggal',
		lemesSorangan: 'kantun, kakantun',
		lemesBatur: 'kantun, kakantun',
		note: 'Contoh dialog latihan: "*kakantun di rorompok*" (tertinggal di rumah). Sisa (benda) ada di kamus kata lain.',
		sources: [SW, KT, SH, RS, 'uu-vs-husnul-latihan']
	},
	{
		id: 'uu-v-meninggalkan',
		meaning: 'meninggalkan',
		loma: 'ninggalkeun',
		lemesSorangan: 'ninggalkeun',
		lemesBatur: 'ngantunkeun',
		note:
			'Wikikamus: *ngantunkeun* lemes untuk mati, meninggal, meninggalkan. Coolsma: tinggal (loma) menjadi *tilar* (lemes), seperti dalam *tilar dunya*. ' +
			POLA_PERSONA,
		sources: [WK, CG, CD, TB]
	},
	{
		id: 'uu-v-keluar',
		meaning: 'keluar',
		loma: 'kaluar, bijil',
		lemesSorangan: 'kaluar, lugay',
		lemesBatur: 'medal, lugay',
		note: 'Wikikamus memberi *lugay* sebagai hormat umum. Coolsma 1913 memberi *medal* atau *wedal* (juga *mijos*) sebagai lemes untuk *bijil*. Kolom diri sendiri: *kaluar* mengikuti pola persona I (Djajasudarma 1994), perlu cek.',
		sources: [WK, CG, CD, TB]
	},
	{
		id: 'uu-v-naik',
		meaning: 'naik (ke atas, tangga, panggung)',
		loma: 'naék, unggah',
		lemesSorangan: 'naék',
		lemesBatur: 'munggah',
		note:
			'Coolsma 1913: *munggah* lemes untuk *unggah* dan *naék*. Untuk naik kendaraan lihat entri tumpak. ' +
			POLA_PERSONA,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-maju',
		meaning: 'maju',
		loma: 'maju',
		lemesSorangan: 'majeng',
		lemesBatur: 'majeng',
		sources: [SW, KT, AR, RS]
	},
	{
		id: 'uu-v-pindah',
		meaning: 'pindah (rumah, tempat)',
		loma: 'pindah',
		lemesSorangan: 'pindah',
		lemesBatur: 'ngalih',
		note: 'Coolsma 1913: *pindah* (loma), *ngalih* (lemes).',
		sources: [SW, CD, AR, RS]
	},
	{
		id: 'uu-v-bepergian',
		meaning: 'bepergian, sering keluar rumah',
		loma: 'nyaba',
		lemesSorangan: 'nyanyabaan',
		lemesBatur: 'angkat-angkatan',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-merantau',
		meaning: 'merantau',
		loma: 'ngumbara',
		lemesSorangan: 'ngumbara',
		lemesBatur: 'ngumbara',
		note: NETRAL,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-naik-kendaraan',
		meaning: 'naik (kendaraan, tunggangan)',
		loma: 'tumpak, numpak',
		lemesSorangan: 'tumpak',
		lemesBatur: 'tunggang, nitih',
		note: '*nitih* dari Kats; Wikikamus menandai *titih* sebagai lemes pisan.',
		sources: [SW, WK, KT, CG, AR, RS]
	},
	{
		id: 'uu-v-turun',
		meaning: 'turun',
		loma: 'turun',
		lemesSorangan: 'turun',
		lemesBatur: 'lungsur',
		sources: [SW, WK, KT, CG, AR, RS]
	},
	{
		id: 'uu-v-terhalang',
		meaning: 'terhalang, tertahan (urung berangkat)',
		loma: 'kapegat, kagok',
		lemesSorangan: 'kapegat',
		lemesBatur: 'kaandeg',
		note: 'Wikipédia Sunda: *pegat*, *kapegat* / *kapegat* / *kaandeg*. Coolsma 1913: *kagok* (loma), *kandeg* (lemes).',
		sources: [SW, CD]
	},
	{
		id: 'uu-v-kabur',
		meaning: 'kabur, minggat',
		loma: 'kabur, minggat',
		lemesSorangan: 'minggat',
		lemesBatur: 'lolos',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-terburu-buru',
		meaning: 'terburu-buru, tergesa-gesa',
		loma: 'rurusuhan, gura-giru',
		lemesSorangan: 'énggal-énggalan',
		lemesBatur: 'énggal-énggalan',
		sources: [SW, AR, RS]
	},

	// Bertamu, keluarga, dan acara
	{
		id: 'uu-v-bertamu',
		meaning: 'bertamu, berkunjung',
		loma: 'nganjang',
		lemesSorangan: 'ngadeuheus',
		lemesBatur: 'natamu',
		note: '*ngadeuheus* = datang menghadap orang yang lebih tinggi (pengetahuan umum, perlu cek). Coolsma 1913 memberi *calik* dan *linggih* sebagai lemes untuk *nganjang*.',
		sources: [SW, CD, AR, RS]
	},
	{
		id: 'uu-v-kedatangan',
		meaning: 'kedatangan (tamu)',
		loma: 'kasanding',
		lemesSorangan: 'kasanding',
		lemesBatur: 'kasumpingan',
		note: '*kasumpingan* dibentuk dari *sumping* (datang, lemes batur).',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-mengundang',
		meaning: 'mengundang, diundang',
		loma: 'ngondang, ngogan',
		lemesSorangan: 'ngondang',
		lemesBatur: 'ngulem, ngahaturanan',
		note: 'Bentuk pasif menurut Wikipédia Sunda: *diondang* atau *disaur* (diri sendiri), *diulem* atau *disaur* (orang yang dihormati). Coolsma 1913: *ngondang* (loma), *ngahaturanan* (lemes) untuk mengundang makan atau ke pesta.',
		sources: [SW, CD, AR, RS]
	},
	{
		id: 'uu-v-mengajak',
		meaning: 'mengajak',
		loma: 'ngajak',
		lemesSorangan: 'ngajak',
		lemesBatur: 'ngahaturanan',
		note:
			'Coolsma 1913: *ngajak* (loma), *ngahaturanan* (lemes). Kolom orang lain dipakai bila yang diajak adalah orang yang dihormati. ' +
			POLA_PERSONA,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-menghadiri',
		meaning: 'menghadiri',
		loma: 'ngahadiran',
		lemesSorangan: 'nungkulan',
		lemesBatur: 'ngaluuhan',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-berkumpul',
		meaning: 'berkumpul',
		loma: 'kumpul',
		lemesSorangan: 'kempel',
		lemesBatur: 'kempel',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-bubar',
		meaning: 'bubar (acara, kumpulan)',
		loma: 'bubar',
		lemesSorangan: 'gimbar',
		lemesBatur: 'gimbar',
		note: 'Wikikamus dan Coolsma: *gimbar* lemes untuk *bubar*.',
		sources: [WK, CG]
	},
	{
		id: 'uu-v-bertemu',
		meaning: 'bertemu',
		loma: 'tepung, papanggih',
		lemesSorangan: 'tepang, patepang',
		lemesBatur: 'tepang, patepang, pependak',
		note: '*pependak* dari Wikikamus; Coolsma: *pendak* lemes untuk *panggih*.',
		sources: [SW, WK, KT, SH, CG, RS]
	},
	{
		id: 'uu-v-kenal',
		meaning: 'kenal',
		loma: 'wawuh, wanoh',
		lemesSorangan: 'wanoh, kenal',
		lemesBatur: 'kenal',
		note: 'Arifin dan Rupa Sundapura memberi *wanoh* untuk diri sendiri; Wikikamus menandai *wanoh* sebagai panengah dan *kenal* sebagai lemes.',
		sources: [WK, AR, RS]
	},
	{
		id: 'uu-v-menjenguk',
		meaning: 'menjenguk (orang sakit, keluarga)',
		loma: 'ngalongok',
		lemesSorangan: 'ngalongok',
		lemesBatur: 'ngalongok',
		note:
			'Wikikamus memberi contoh kalimat lemes "*Kumaha Ibu parantos ngalongok putrana pak Camat*?". ' +
			NETRAL,
		sources: [CD, WK, TB]
	},
	{
		id: 'uu-v-melayat',
		meaning: 'melayat, berkunjung untuk turut berduka atau memberi selamat',
		loma: 'ngalayad',
		lemesSorangan: 'ngalayad',
		lemesBatur: 'ngalayad',
		note:
			'Coolsma 1913: berkunjung ke rumah yang sedang berduka, ke ibu yang baru melahirkan, atau ke orang yang pulang haji. ' +
			NETRAL,
		sources: [CD, WK, TB]
	},
	{
		id: 'uu-v-memberi-salam',
		meaning: 'memberi salam (lebih dulu)',
		loma: 'uluk salam',
		lemesSorangan: 'uluk salam',
		lemesBatur: 'unjuk salam',
		note:
			'Coolsma 1913: *uluk salam* (loma), *unjuk salam* (lemes); membalas salam: *ngajawab salam* (loma), *ngawalon salam* (lemes); mengirim salam: *ngirim salam*, tanpa tanda tingkat. Kirim menjadi *kintun* dalam lemes, jadi *ngintun salam* masuk akal, tetapi tidak ditemukan di sumber. ' +
			POLA_PERSONA,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-menikah',
		meaning: 'menikah',
		loma: 'kawin',
		lemesSorangan: 'nikah, jatukrami',
		lemesBatur: 'jatukrami, réndéngan, nikah',
		note: 'Coolsma 1913: *kawin* (loma), *nikah* (lemes). Wikikamus memberi *ngadahup* (sedeng) untuk diri sendiri dan menandai *réndéngan* sebagai lemes pisan.',
		sources: [SW, WK, CG, CD, AR, RS]
	},
	{
		id: 'uu-v-melamar',
		meaning: 'melamar, meminang',
		loma: 'nanyaan',
		lemesSorangan: 'nanyaan',
		lemesBatur: 'ngalamar',
		note: 'Coolsma (tata bahasa dan kamus): *ngalamar* lemes untuk *nanyaan*. ' + POLA_PERSONA,
		sources: [CG, CD, TB]
	},
	{
		id: 'uu-v-berjanji',
		meaning: 'berjanji, menjanjikan',
		loma: 'jangji, ngajangjian',
		lemesSorangan: 'subaya, nyubayaan',
		lemesBatur: 'subaya, nyubayaan',
		note: 'Coolsma 1913: *jangji* (loma), *subaya* (lemes); membuat janji: *nyieun jangji* (loma), *ngadamel jangji* (lemes). Wikikamus: *subaya* lemes untuk *jangji*.',
		sources: [CD, WK]
	},
	{
		id: 'uu-v-beristri',
		meaning: 'beristri, berumah tangga',
		loma: 'rarabi',
		lemesSorangan: 'rarabi',
		lemesBatur: 'garwaan',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-mengasuh',
		meaning: 'mengasuh, merawat anak',
		loma: 'ngasuh',
		lemesSorangan: 'ngasuh',
		lemesBatur: 'ngatik',
		note:
			'Coolsma (tata bahasa dan kamus): *atik* lemes untuk *asuh*. Wikipédia Sunda memakai *ngatik* sebagai bentuk untuk diri sendiri dari *ngadidik* (lihat entri mendidik). ' +
			POLA_PERSONA,
		sources: [CG, CD, TB]
	},
	{
		id: 'uu-v-merawat',
		meaning: 'merawat, mengurus (orang sakit, barang)',
		loma: 'ngarawat',
		lemesSorangan: 'ngarawat',
		lemesBatur: 'ngarawat',
		note: NETRAL,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-melahirkan',
		meaning: 'melahirkan',
		loma: 'ngajuru',
		lemesSorangan: 'ngalahirkeun',
		lemesBatur: 'babar, ngowo',
		note:
			'Diperiksa 9 Desember 2026 (kamus-27). Coolsma 1913: *ngowo* l. van *ngajuru*, jadi *ngajuru* adalah bentuk biasa; label lemes di Wikikamus untuk *ngajuru* bertentangan dengan Coolsma dan Wikipédia Sunda. ' +
			'*ngowo* dari Coolsma (lemes untuk *ngajuru*). Wikikamus justru menandai *ngajuru* sebagai lemes. Saat mengabarkan istri sendiri melahirkan kepada mertua, pakai kolom diri sendiri: Ardiansah 2016 mencatat lemes keur sorangan juga dipakai untuk orang di pihak kita saat bicara ke yang lebih tinggi.',
		sources: [SW, CG, CD, WK, AR, RS, 'uu-vs-ardiansah-2016']
	},
	{
		id: 'uu-v-keguguran',
		meaning: 'keguguran',
		loma: 'udul',
		lemesSorangan: 'udul',
		lemesBatur: 'kaluron',
		note: 'Coolsma (tata bahasa dan kamus): *kaluron* lemes untuk *udul*. ' + POLA_PERSONA,
		sources: [CG, CD, TB]
	},
	{
		id: 'uu-v-lahir',
		meaning: 'lahir',
		loma: 'wedal',
		lemesSorangan: 'wedal',
		lemesBatur: 'weton',
		note: 'Hanya baris Arifin/Rupa Sundapura, dan barisnya meragukan: Coolsma 1913 memberi *wedal* atau *medal* sebagai lemes untuk *bijil* (keluar), bukan loma. Kata lahir juga umum dipakai (pengetahuan umum). Perlu cek penutur asli.',
		sources: [AR, RS, CD]
	},
	{
		id: 'uu-v-disunat',
		meaning: 'disunat, menyunat (khitan)',
		loma: 'sunat, nyunatan',
		lemesSorangan: 'ngabersihan',
		lemesBatur: 'nyepitan',
		note: 'Coolsma: *sepit* lemes untuk sunat. *ngabersihan* hanya di Arifin dan Rupa Sundapura.',
		sources: [CG, AR, RS]
	},
	{
		id: 'uu-v-bercerai',
		meaning: 'menceraikan, bercerai',
		loma: 'nyerahkeun',
		lemesSorangan: 'mirak',
		lemesBatur: 'mirak, ngésér',
		note: 'Arti dari glos Arifin "menceraikan". Jangan tertukar dengan *nyéléhkeun* atau *masrahkeun* (menyerahkan barang).',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-menguburkan',
		meaning: 'menguburkan, dimakamkan',
		loma: 'dikubur',
		lemesSorangan: 'dikaluat',
		lemesBatur: 'dikaluat, dikurebkeun',
		note: 'Hanya Wikipédia Sunda. Makam ada di kamus kata lain.',
		sources: [SW]
	},
	{
		id: 'uu-v-selamatan',
		meaning: 'bersedekah, mengadakan selamatan',
		loma: 'sidekah',
		lemesSorangan: 'sidekah',
		lemesBatur: 'hajat',
		note:
			'Coolsma (tata bahasa dan kamus): *hajat* lemes untuk *sidekah* (sedekah, selamatan, jamuan). ' +
			POLA_PERSONA,
		sources: [CG, CD, TB]
	},
	{
		id: 'uu-v-membunuh',
		meaning: 'membunuh, mematikan (hewan)',
		loma: 'maéhan',
		lemesSorangan: 'nelasan, niwas',
		lemesBatur: 'nelasan, niwas',
		kasar: 'podaran',
		note: 'Hanya Wikikamus; sumber tidak membedakan diri sendiri dan orang lain.',
		sources: [WK, WC]
	},

	// Ibadah
	{
		id: 'uu-v-salat',
		meaning: 'salat',
		loma: 'solat, salat',
		lemesSorangan: 'sambéang',
		lemesBatur: 'netepan',
		note: 'Untuk bertanya ke orang tua apakah sudah salat, pakai *netepan*; untuk diri sendiri *sambéang*. Wikikamus menandai *sambéang* sebagai sedeng. Baris yang sama ada di kamus kata lain sebagai kata benda.',
		sources: [SW, WK, AR, RS]
	},
	{
		id: 'uu-v-berwudu',
		meaning: 'berwudu',
		loma: 'wudu, wulu',
		lemesSorangan: 'wudu, wulu',
		lemesBatur: 'abdas',
		sources: [SW, WK, AR, RS]
	},
	{
		id: 'uu-v-mengaji',
		meaning: 'mengaji',
		loma: 'ngaji',
		lemesSorangan: 'ngaji',
		lemesBatur: 'ngaos',
		note: '*ngaos* juga lemes untuk membaca.',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-berdoa',
		meaning: 'berdoa; mendoakan',
		loma: 'ngadoa; ngadoakeun',
		lemesSorangan: 'ngadoa; ngadoakeun',
		lemesBatur: 'ngadoa; ngadoakeun',
		note: NETRAL,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-berpuasa',
		meaning: 'berpuasa',
		loma: 'puasa',
		lemesSorangan: 'puasa',
		lemesBatur: 'saum',
		note: 'Bulan puasa: *sasih siam* (lemes). Baris yang sama ada di kamus kata lain sebagai kata benda.',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-berbuka',
		meaning: 'berbuka puasa',
		loma: 'buka',
		lemesSorangan: 'buka',
		lemesBatur: 'bobor',
		note: 'Lebaran: *boboran siam* (lemes).',
		sources: [SW, AR, RS]
	},

	// Sasauran: berbicara, mengabari, mengajar, berpikir
	{
		id: 'uu-v-kata-si',
		meaning: 'kata (si A), menurut (si A)',
		loma: 'ceuk',
		lemesSorangan: 'sanggem',
		lemesBatur: 'saur',
		note: 'Suherman menulis *sangem* dan *sanggem*; dinormalkan ke *sanggem*. Jadi "*ceuk Bapa*" menjadi "*saur Bapa*", "*ceuk kuring*" menjadi "*sanggem abdi*". *sanggem* juga berarti sanggup.',
		sources: [SH]
	},
	{
		id: 'uu-v-menceritakan',
		meaning: 'menceritakan; diceritakan',
		loma: 'nyaritakeun; kacaritakeun',
		lemesSorangan: 'nyarioskeun; kacarioskeun',
		lemesBatur: 'nyarioskeun; kacarioskeun',
		note: 'Wikipédia Sunda memberi *kacaritakeun* menjadi *kacarioskeun* di kedua kolom; Coolsma: *carita* (loma), *carios* (lemes). Untuk berbicara biasa lihat entri bicara.',
		sources: [SW, CG, CD]
	},
	{
		id: 'uu-v-mendongeng',
		meaning: 'mendongeng, bercerita dongeng',
		loma: 'ngadongéng',
		lemesSorangan: 'ngadongéng',
		lemesBatur: 'ngadongéng',
		note: NETRAL,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-mengabarkan',
		meaning: 'memberi kabar, memberi tahu',
		loma: 'bébéja, ngabéjaan',
		lemesSorangan: 'wawartos, popoyan',
		lemesBatur: 'wawartos, pupulih',
		note: 'Arifin dan Rupa Sundapura hanya memberi *wawartos* di dua kolom. Wikikamus menandai *unjuk* dan *ngunjukkeun* (memberi tahu) sebagai lemes pisan. Kabar (benda) ada di kamus kata lain.',
		sources: [SW, WK, SH, AR, RS]
	},
	{
		id: 'uu-v-memanggil',
		meaning: 'memanggil',
		loma: 'nyeluk, ngageroan',
		lemesSorangan: 'nyauran',
		lemesBatur: 'ngagentraan',
		note: 'Wikikamus: *digentra* dan *digentraan* lemes untuk *digero* dan *digeroan* (dipanggil).',
		sources: [SW, WK, AR, RS]
	},
	{
		id: 'uu-v-menjawab',
		meaning: 'menjawab, membalas',
		loma: 'ngajawab',
		lemesSorangan: 'ngawalon',
		lemesBatur: 'ngawaler',
		note: 'Sumber memberi bentuk dasar *jawab*, *walon*, *waler*. Jadi "*Bapa ngawaler*" tetapi "*abdi ngawalon*". Coolsma tidak membedakan dan memberi *walon* sebagai lemes umum.',
		sources: [SW, CG, AR, RS]
	},
	{
		id: 'uu-v-berunding',
		meaning: 'berunding, bermusyawarah',
		loma: 'badami, barempug',
		lemesSorangan: 'badanten',
		lemesBatur: 'badanten, barempag',
		note: '*barempag* dari Wikikamus.',
		sources: [SW, WK, SH, AR, RS]
	},
	{
		id: 'uu-v-setuju',
		meaning: 'setuju, sepakat',
		loma: 'rempug, mupakat, satuju',
		lemesSorangan: 'rempug, mupakat',
		lemesBatur: 'rempag, sapagodos',
		note: 'Kats dan Coolsma: *rempug* menjadi *rempag*. *sapagodos* dari Wikikamus (lemes untuk *satuju*, *sapuk*).',
		sources: [SW, WK, KT, CG, AR, RS]
	},
	{
		id: 'uu-v-mengucapkan',
		meaning: 'mengucapkan',
		loma: 'ucap',
		lemesSorangan: 'ucap',
		lemesBatur: 'kedal, lisan',
		note: 'Hanya Arifin dan Rupa Sundapura (satu daftar); bentuk dasar.',
		sources: [AR, RS]
	},
	{
		id: 'uu-v-titip-pesan',
		meaning: 'titip pesan (lisan)',
		loma: 'talatah',
		lemesSorangan: 'wiat sanggem',
		lemesBatur: 'wiat saur, sangsang piunjuk',
		note: 'Diperiksa ulang 8 Desember 2026. Tabel Arifin 2016 menulis *wiat saur* di kedua kolom lemes, tetapi hibersunda (dari Sundapedia) memberi *wiat sanggem* untuk diri sendiri dan *wiat saur* untuk orang lain. Pasangan *sanggem* (diri sendiri) dan *saur* (orang lain) juga ada di tabel Suherman 2022 untuk kata (*ceuk*), jadi *wiat saur* untuk diri sendiri kemungkinan salah tempat di Arifin. Diambil *wiat sanggem*; perlu cek penutur asli. *sangsang piunjuk* dari Coolsma (lemes untuk *talatah*, pesan lisan). Untuk titip salam lihat entri memberi salam.',
		sources: [AR, RS, CG, SH, 'uu-vs-hibersunda']
	},
	{
		id: 'uu-v-menyebut',
		meaning: 'menyebut',
		loma: 'nyebut',
		lemesSorangan: 'nyebat',
		lemesBatur: 'nyebat',
		note: 'Sumber memberi bentuk dasar *sebut* menjadi *sebat*.',
		sources: [SW, KT, SH, CG, AR, RS]
	},
	{
		id: 'uu-v-mengaku',
		meaning: 'mengaku',
		loma: 'ngaku',
		lemesSorangan: 'ngaku',
		lemesBatur: 'ngangken',
		sources: [SW, CG, AR, RS]
	},
	{
		id: 'uu-v-mengerti',
		meaning: 'mengerti, paham',
		loma: 'ngarti, paham',
		lemesSorangan: 'paham, ngartos',
		lemesBatur: 'ngartos',
		sources: [SW, KT, AR, RS]
	},
	{
		id: 'uu-v-hafal',
		meaning: 'hafal, tahu di luar kepala',
		loma: 'apal',
		lemesSorangan: 'apal',
		lemesBatur: 'apal',
		note:
			NETRAL +
			' Wikikamus memakai *apal* sebagai padanan loma untuk tahu (*terang*, *uninga*) dan menandai *nyaho* sebagai kasar; tabel lain memberi *nyaho* sebagai loma.',
		sources: [CD, WK, TB]
	},
	{
		id: 'uu-v-mengira',
		meaning: 'mengira, menyangka',
		loma: 'ngira, nyangka',
		lemesSorangan: 'nginten',
		lemesBatur: 'nginten',
		note: 'Arifin menulis *nginten-nginten* (menaksir).',
		sources: [SW, KT, AR, RS]
	},
	{
		id: 'uu-v-berpikir',
		meaning: 'berpikir, memikirkan',
		loma: 'mikir',
		lemesSorangan: 'mikir',
		lemesBatur: 'ngamanah',
		note: 'Wikikamus: *ngamanah* lemes untuk mikir. Wikipédia Sunda dan Arifin hanya memberi bentuk dasar *pikir* / *manah* (*manah* juga berarti hati).',
		sources: [SW, WK, AR, RS]
	},
	{
		id: 'uu-v-memperhatikan',
		meaning: 'memperhatikan, memedulikan',
		loma: 'maliré, miroséa',
		lemesSorangan: 'maliré',
		lemesBatur: 'merhatoskeun',
		note: '*miroséa* dari Wikikamus.',
		sources: [SW, WK, AR, RS]
	},
	{
		id: 'uu-v-mencoba',
		meaning: 'mencoba',
		loma: 'nyoba, mecakan',
		lemesSorangan: 'nyobi',
		lemesBatur: 'nyobi',
		sources: [SW, KT, CG, AR, RS]
	},
	{
		id: 'uu-v-mengajar',
		meaning: 'mengajar',
		loma: 'ngajar',
		lemesSorangan: 'ngajar',
		lemesBatur: 'ngawulang, ngawurukan',
		note: 'Arifin menulis bentuk dasar *wulang*, *wuruk*. Coolsma 1913: *ngajar* (loma), *ngawuruk* (lemes). Wikikamus menandai *ngawejang* sebagai lemes pisan.',
		sources: [SW, WK, CD, AR, RS]
	},
	{
		id: 'uu-v-mendidik',
		meaning: 'mendidik',
		loma: 'ngadidik',
		lemesSorangan: 'ngatik',
		lemesBatur: 'miwuruk, mitutur, miwejang',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-menasihati',
		meaning: 'menasihati',
		loma: 'mapagahan',
		lemesSorangan: 'mapagahan',
		lemesBatur: 'ngawurukan, miwejang',
		note: 'Nasihat (benda) ada di kamus kata lain.',
		sources: [SW]
	},
	{
		id: 'uu-v-menghitung',
		meaning: 'menghitung',
		loma: 'ngitung, milang',
		lemesSorangan: 'ngétang',
		lemesBatur: 'ngétang',
		sources: [SW, WK, KT, SH, CG, AR, RS]
	},

	// Méré jeung nyokot: mengambil, menerima, meminjam, membayar
	{
		id: 'uu-v-mengambil',
		meaning: 'mengambil',
		loma: 'nyokot',
		lemesSorangan: 'ngabantun',
		lemesBatur: 'nyandak, ngajayak',
		kasar: 'ngagubug',
		note: 'Pasangannya sama dengan bawa. Suherman: *nyandak* sering salah dipakai untuk diri sendiri. *ngajayak* dan *ngagubug* (cohag) dari Wikikamus.',
		sources: [SW, WK, WC, KT, SH, AR, RS]
	},
	{
		id: 'uu-v-menerima',
		meaning: 'menerima',
		loma: 'narima, nampa',
		lemesSorangan: 'nampi',
		lemesBatur: 'nampi',
		note: 'Sumber memberi bentuk dasar *tarima* atau *tampa* menjadi *tampi*.',
		sources: [SW, KT, CG, AR, RS]
	},
	{
		id: 'uu-v-menyerahkan',
		meaning: 'menyerahkan (barang, urusan)',
		loma: 'nyéléhkeun',
		lemesSorangan: 'masrahkeun',
		lemesBatur: 'nyanggakeun, ngahaturkeun',
		note: 'Untuk kata kerja dua pihak, kolom batur memuliakan pihak yang dihormati, bisa juga penerima: *ngahaturkeun* dipakai saat kamu menyerahkan sesuatu kepada orang tua (penafsiran, perlu cek).',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-menitipkan',
		meaning: 'menitipkan',
		loma: 'mihapé',
		lemesSorangan: 'wiat',
		lemesBatur: 'ngaweweratan',
		note: 'Coolsma juga memberi *ngaweweratan* sebagai lemes untuk *mihapé*.',
		sources: [SW, CG, AR, RS]
	},
	{
		id: 'uu-v-meminjam',
		meaning: 'meminjam',
		loma: 'nginjeum',
		lemesSorangan: 'nambut',
		lemesBatur: 'nambut',
		note: 'Contoh dialog latihan: "*abdi ogé badé nambut pulpén ka Ibu*".',
		sources: [SW, WK, CG, AR, RS, 'uu-vs-husnul-latihan']
	},
	{
		id: 'uu-v-meminjamkan',
		meaning: 'meminjamkan',
		loma: 'nginjeumkeun',
		lemesSorangan: 'nambutkeun',
		lemesBatur: 'nambutkeun',
		note: 'Hanya Wikikamus.',
		sources: [WK]
	},
	{
		id: 'uu-v-membayar',
		meaning: 'membayar',
		loma: 'mayar',
		lemesSorangan: 'mayar',
		lemesBatur: 'mayar',
		note: NETRAL,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-membagi',
		meaning: 'membagi, membagikan',
		loma: 'ngabagi',
		lemesSorangan: 'ngabagi',
		lemesBatur: 'ngabagi',
		note: NETRAL,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-menukar',
		meaning: 'menukar, bertukar',
		loma: 'tukeur, hili',
		lemesSorangan: 'liron',
		lemesBatur: 'liron, gentos',
		note: 'Arifin hanya memberi *gentos* untuk orang lain; Wikipédia Sunda memberi *liron* atau *gentos*. Coolsma juga memberi *singlur*.',
		sources: [SW, CG, AR, RS]
	},
	{
		id: 'uu-v-mengganti',
		meaning: 'mengganti, berganti',
		loma: 'ganti, ngaganti',
		lemesSorangan: 'ganti',
		lemesBatur: 'gentos',
		note: 'Kats: *ganti* menjadi *gentos* (perubahan bunyi akhir).',
		sources: [SW, WK, KT, AR, RS]
	},
	{
		id: 'uu-v-mengirim',
		meaning: 'mengirim',
		loma: 'ngirim',
		lemesSorangan: 'ngintun',
		lemesBatur: 'ngintun',
		note: 'Kats, Suherman dan Coolsma: *kirim* menjadi *kintun* (perubahan bunyi akhir).',
		sources: [KT, SH, WK, CG]
	},
	{
		id: 'uu-v-memenuhi',
		meaning: 'memenuhi (permintaan, janji)',
		loma: 'nyumponan, nohonan, nedunan',
		lemesSorangan: 'nyumponan, nyaosan',
		lemesBatur: 'nyaosan',
		note: 'Hanya Wikipédia Sunda.',
		sources: [SW]
	},
	{
		id: 'uu-v-berdagang',
		meaning: 'berdagang, berjualan',
		loma: 'dagang',
		lemesSorangan: 'dagang',
		lemesBatur: 'icalan',
		note: 'Coolsma 1913 tidak memberi tanda tingkat untuk *dagang*.',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-laku',
		meaning: 'laku, terjual',
		loma: 'laku, payu',
		lemesSorangan: 'pajeng',
		lemesBatur: 'pajeng',
		note: 'Coolsma: *payu* menjadi *pajeng* (perubahan bunyi akhir). *pajeng* juga lemes untuk *payung*.',
		sources: [SW, CG]
	},
	{
		id: 'uu-v-mendapat',
		meaning: 'mendapat, memperoleh',
		loma: 'meunang, beunang',
		lemesSorangan: 'kénging',
		lemesBatur: 'kénging',
		note: 'Coolsma: *kénging* lemes untuk *beunang* dan *meunang*. Arti "boleh" ada di kamus kata lain.',
		sources: [SW, SH, CG, AR, RS]
	},
	{
		id: 'uu-v-menemukan',
		meaning: 'menemukan, mendapati',
		loma: 'manggih, nimu',
		lemesSorangan: 'mendak',
		lemesBatur: 'mendak',
		sources: [SW, KT, CG, AR, RS]
	},
	{
		id: 'uu-v-mencari',
		meaning: 'mencari',
		loma: 'néangan, nyiar',
		lemesSorangan: 'milari',
		lemesBatur: 'milari',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-menambah',
		meaning: 'menambah, tambah',
		loma: 'nambah',
		lemesSorangan: 'nambih',
		lemesBatur: 'nambih, wuwuh',
		note: 'Wikipédia Sunda memberi *tambih* di kedua kolom; Arifin memberi *wuwuh* untuk orang lain.',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-mencicipi',
		meaning: 'mencicipi',
		loma: 'nyician',
		lemesSorangan: 'nyician',
		lemesBatur: 'mairan',
		note: 'Wikipédia Sunda tanpa glos. Wikikamus memberi *pair* sebagai lemes untuk *cici* dengan glos "*tuang*", yang bisa berarti makan (lemes) atau menuang. Arti mencicipi dari pengetahuan umum, perlu cek.',
		sources: [SW, WK]
	},

	// Pagawéan di imah jeung séjénna: menyuruh, membantu, memasak, mengurus
	{
		id: 'uu-v-membuat',
		meaning: 'membuat',
		loma: 'nyieun',
		lemesSorangan: 'nyieun',
		lemesBatur: 'ngadamel',
		note:
			'Coolsma: *damel* lemes untuk *jieun* (buat) dan *gawé* (kerja); contoh kamus: *nyieun jangji* (loma), *ngadamel jangji* (lemes). Suherman 2022 mencatat *ngadamel* sering salah dipakai untuk diri sendiri padahal lemes keur batur. ' +
			POLA_PERSONA,
		sources: [CG, CD, SH, TB]
	},
	{
		id: 'uu-v-memasak',
		meaning: 'memasak',
		loma: 'masak, ngolah',
		lemesSorangan: 'masak, ngolah',
		lemesBatur: 'masak, ngolah',
		note:
			'Coolsma 1913 memberi *ngolah* dan *ngasakan* (memasak) tanpa tanda tingkat; kata masak sendiri tidak ada sebagai lema dan diambil dari pengetahuan umum. ' +
			NETRAL,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-menanak-nasi',
		meaning: 'menanak nasi',
		loma: 'nyangu',
		lemesSorangan: 'nyangu',
		lemesBatur: 'nyangu',
		note: 'Wikikamus memberi *nyangu* sama untuk loma dan lemes, dengan contoh "*Mamah keur nyangu di imah nini*". Coolsma: *sangu* adalah lemes untuk *kéjo* (nasi), jadi kata ini sudah sopan.',
		sources: [WK, CD]
	},
	{
		id: 'uu-v-mencuci-pakaian',
		meaning: 'mencuci pakaian',
		loma: 'nyeuseuh',
		lemesSorangan: 'nyeuseuh',
		lemesBatur: 'nyeuseuh',
		note: NETRAL,
		sources: [CD, WK, TB]
	},
	{
		id: 'uu-v-membereskan',
		meaning: 'membereskan, merapikan (rumah, barang)',
		loma: 'beberes',
		lemesSorangan: 'beberes',
		lemesBatur: 'beberes',
		note: NETRAL,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-membuka',
		meaning: 'membuka',
		loma: 'muka',
		lemesSorangan: 'muka',
		lemesBatur: 'muka',
		note: NETRAL,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-menutup',
		meaning: 'menutup',
		loma: 'nutup',
		lemesSorangan: 'nutup',
		lemesBatur: 'nutup',
		note: NETRAL,
		sources: [CD, TB]
	},
	{
		id: 'uu-v-membiarkan',
		meaning: 'membiarkan',
		loma: 'ingkeun',
		lemesSorangan: 'ingkeun',
		lemesBatur: 'antep',
		note: 'Coolsma: *antep* lemes untuk *ingkeun*. ' + POLA_PERSONA,
		sources: [CG, TB]
	},
	{
		id: 'uu-v-mulai',
		meaning: 'mulai, memulai',
		loma: 'mimiti',
		lemesSorangan: 'ngawitan',
		lemesBatur: 'ngawitan',
		note: 'Coolsma (tata bahasa dan kamus) memberi bentuk dasar *awit* sebagai lemes untuk *mimiti*, tanpa membedakan diri sendiri dan orang lain.',
		sources: [CG, CD]
	},
	{
		id: 'uu-v-menyuruh',
		meaning: 'menyuruh',
		loma: 'nitah',
		lemesSorangan: 'ngajurung, ngajurungan',
		lemesBatur: 'miwarang, miwarangan',
		note:
			'Diperiksa 9 Desember 2026 (kamus-27). Coolsma 1913: *ngajurung* s. (sedeng, diri sendiri), *nitah* k., *miwarang* l. Ini mendukung tabel; hibersunda menaruh *ngajurung* di kolom loma pada baris *titah*, *nitah*, *ngajurung*. ' +
			'Kats dan Arifin: *ngajurung* untuk diri sendiri, *miwarang* untuk orang lain. Wikipédia Sunda bergeser satu kolom (*nitah*, *ngajurung*). Diambil bentuk mayoritas. Wikikamus menandai *nimbalan* sebagai lemes pisan.',
		sources: [SW, WK, KT, AR, RS]
	},
	{
		id: 'uu-v-membantu',
		meaning: 'membantu',
		loma: 'ngabantu, babantu',
		lemesSorangan: 'babantu',
		lemesBatur: 'babantos',
		note: 'Wikipédia Sunda mencantumkan *babantos*, tetapi Wikipedia Indonesia menyebut *bantos* sebagai lemes dusun (tidak baku). Perlu cek.',
		sources: [SW, 'uu-vs-idwiki-lemes-dusun']
	},
	{
		id: 'uu-v-menolong',
		meaning: 'menolong, pertolongan',
		loma: 'tulung, nulungan',
		lemesSorangan: 'pitulung',
		lemesBatur: 'pitandang',
		note:
			'Diperiksa 9 Desember 2026 (kamus-27). Coolsma 1913: *tulung* k., *pitulung* dan *pitandang* l. (keduanya lemes). hibersunda menaruh *pitulung* di kolom loma pada baris *tulung*, *pitulung*; Arifin menaruhnya di kolom diri sendiri. Tabel mengikuti Arifin. ' +
			'Hanya Arifin dan Rupa Sundapura; *pitulung* dan *pitandang* adalah kata benda (pertolongan).',
		sources: [AR, RS]
	},
	{
		id: 'uu-v-menurut',
		meaning: 'menurut, patuh',
		loma: 'nurut, ngagugu',
		lemesSorangan: 'nurut',
		lemesBatur: 'tumut',
		note:
			'Diperiksa 9 Desember 2026 (kamus-27). Coolsma 1913: *gugu* (*ngagugu*) tanpa tanda tingkat. Wikikamus melabelinya lemes pada glos hormat. Tabel tetap loma. ' +
			'Wikikamus menandai *ngagugu* dan *tumut* sebagai lemes, berbeda dengan Wikipédia Sunda yang menaruh *ngagugu* di kolom loma. Coolsma memberi *anut* sebagai lemes untuk *turut*.',
		sources: [SW, WK, CG, AR, RS]
	},
	{
		id: 'uu-v-melaksanakan',
		meaning: 'melaksanakan, menaati (perintah, nasihat)',
		loma: 'ngéstukeun, nurut',
		lemesSorangan: 'ngéstokeun',
		lemesBatur: 'ngéstokeun',
		note: 'Hanya Wikipédia Sunda.',
		sources: [SW]
	},
	{
		id: 'uu-v-melarang',
		meaning: 'melarang',
		loma: 'nyaram, nyarék',
		lemesSorangan: 'nyaram, nyarék',
		lemesBatur: 'ngawagel, ngalarang',
		note: '*ngalarang* dari Coolsma (*larang* lemes untuk *caram*).',
		sources: [SW, CG, AR, RS]
	},
	{
		id: 'uu-v-memarahi',
		meaning: 'memarahi',
		loma: 'nyarékan',
		lemesSorangan: 'nyarékan',
		lemesBatur: 'nyeuseul',
		note: 'Wikipédia Sunda juga mencantumkan *nyauran* di kolom orang lain (biasanya berarti memanggil). Coolsma 1913 memberi *nyeuseul* (lemes pisan) dan *nyauran* (lemes) untuk arti ini.',
		sources: [SW, CD, AR, RS]
	},
	{
		id: 'uu-v-memeriksa',
		meaning: 'memeriksa',
		loma: 'mariksa',
		lemesSorangan: 'mariksa',
		lemesBatur: 'marios',
		note: '*mariksa* juga lemes keur batur untuk bertanya (lihat entri tanya). Kats memberi *mariksa* dan *marios* untuk orang lain yang bertanya.',
		sources: [SW, KT, AR, RS]
	},
	{
		id: 'uu-v-memperbaiki',
		meaning: 'memperbaiki, membereskan, mengurus',
		loma: 'ngoméan, ngurus',
		lemesSorangan: 'ngalereskeun',
		lemesBatur: 'ngalereskeun',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-mengisi',
		meaning: 'mengisi',
		loma: 'ngeusian',
		lemesSorangan: 'ngalebetan',
		lemesBatur: 'ngalebetan',
		sources: [SW, SH, AR, RS]
	},
	{
		id: 'uu-v-menjaga',
		meaning: 'menjaga',
		loma: 'jaga, ngajaga',
		lemesSorangan: 'jaga',
		lemesBatur: 'jagi',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-melindungi',
		meaning: 'melindungi, memelihara',
		loma: 'raksa, ngaraksa',
		lemesSorangan: 'raksa',
		lemesBatur: 'tangtayungan',
		note: 'Arifin memberi bentuk benda *pangraksa* dan *panangtayungan* (bimbingan, perlindungan).',
		sources: [SW, AR, RS]
	},
	{
		id: 'uu-v-bergiliran',
		meaning: 'bergiliran',
		loma: 'bagilir',
		lemesSorangan: 'bagilir',
		lemesBatur: 'bagentos',
		note: 'Hanya Wikipédia Sunda.',
		sources: [SW]
	},
	{
		id: 'uu-v-selesai',
		meaning: 'selesai',
		loma: 'anggeus, enggeus',
		lemesSorangan: 'réngsé, parantos',
		lemesBatur: 'parantos',
		note: 'Lihat juga entri sudah (*geus*). *réngsé* hanya untuk diri sendiri; Wikikamus menandainya sedeng.',
		sources: [SW, WK, KT, AR, RS]
	},
	{
		id: 'uu-v-izin',
		meaning: 'mengizinkan, diizinkan',
		loma: 'ngidinan, diidinan',
		lemesSorangan: 'ngawidian, diwidian',
		lemesBatur: 'ngawidian, diwidian',
		note: 'Sumber memberi bentuk dasar *idin* menjadi *widi*; bentuk kata kerja diturunkan dari situ. Suherman mengutip "*Upami diwidian*" (kalau diizinkan). Izin (benda) ada di kamus kata lain.',
		sources: [SW, SH, AR, RS]
	},
	{
		id: 'uu-v-percaya',
		meaning: 'percaya',
		loma: 'percaya',
		lemesSorangan: 'percanten',
		lemesBatur: 'percanten',
		sources: [SW, WK, KT, CG, AR, RS]
	},
	{
		id: 'uu-v-merasa',
		meaning: 'merasa',
		loma: 'rumasa, ngarasa',
		lemesSorangan: 'rumaos, ngaraos',
		lemesBatur: 'rumaos, ngaraos',
		note: 'Kats dan Coolsma: *rasa* menjadi *raos* (perubahan bunyi -os).',
		sources: [SW, KT, CG, AR, RS]
	},
	{
		id: 'uu-v-berharap',
		meaning: 'berharap, menanti-nanti',
		loma: 'ngarep-ngarep',
		lemesSorangan: 'ngajeng-ngajeng',
		lemesBatur: 'ngajeng-ngajeng',
		note: 'Kats dan Coolsma: *arep* menjadi *ajeng*.',
		sources: [SW, KT, SH, CD]
	},
	{
		id: 'uu-v-berubah',
		meaning: 'berubah',
		loma: 'robah',
		lemesSorangan: 'robah, robih',
		lemesBatur: 'robih',
		sources: [SW, AR, RS]
	},

	// Kaséhatan: sakit, kambuh, sembuh
	{
		id: 'uu-v-mengeluh-sakit',
		meaning: 'mengeluh atau merintih karena sakit',
		loma: 'nguluwut, nguyung',
		lemesSorangan: 'nguluwut, nguyung',
		lemesBatur: 'ngangluh',
		note: 'Wikipedia Indonesia dan Wikikamus menyebut *ngangluh* sebagai lemes pisan untuk "sakit".',
		sources: [SW, WK, 'uu-vs-idwiki-lemes-pisan']
	},
	{
		id: 'uu-v-kambuh',
		meaning: 'kambuh (penyakit)',
		loma: 'karugrag',
		lemesSorangan: 'kanceuh',
		lemesBatur: 'kaseuit',
		note: 'Hanya Wikikamus (*kanceuh* ditandai sedeng). Berguna saat bertanya tentang penyakit orang tua.',
		sources: [WK]
	},
	{
		id: 'uu-v-pingsan',
		meaning: 'pingsan',
		loma: 'kalenger, kapaéhan, kapiuhan',
		lemesSorangan: 'kapaéhan, kapiuhan',
		lemesBatur: 'kapidara',
		note: 'Hanya Wikipédia Sunda.',
		sources: [SW]
	},
	{
		id: 'uu-v-sembuh',
		meaning: 'mulai sembuh, membaik (dari sakit)',
		loma: 'mamayu',
		lemesSorangan: 'mamayu',
		lemesBatur: 'mamajeng',
		note: 'Wikipédia Sunda dan Coolsma sepakat. Untuk sembuh atau sehat (*cageur*, *damang*) lihat entri sehat di levels.ts dan entri sembuh di kamus kata lain.',
		sources: [SW, CG, CD]
	},
	{
		id: 'uu-v-menyembuhkan',
		meaning: 'menyembuhkan',
		loma: 'nyageurkeun',
		lemesSorangan: 'nyageurkeun',
		lemesBatur: 'ngawaraskeun',
		note:
			'Coolsma 1913: *waras* sama dengan *damang*, lemes untuk *cageur*. Arifin justru memberi *waras* sebagai loma untuk sembuh. Sumber berbeda. ' +
			POLA_PERSONA,
		sources: [CD, TB]
	}
];
