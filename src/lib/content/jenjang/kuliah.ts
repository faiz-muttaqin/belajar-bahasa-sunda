import type { CurriculumUnit, GrammarPoint, Source, VocabTheme } from '../types.js';

/**
 * University level (kuliah): Sundanese linguistics as taught in Pendidikan Bahasa Sunda UPI
 * and Sastra Sunda Unpad.
 *
 * Course names come from the UPI curriculum portal (prodi C025) and the Unpad FIB guidebook
 * 2013/2014. Most grammar content comes from three kinds of source: the Sundanese linguistic
 * glossary by Yayat Sudaryat (Kamus Élmuning Basa, 2005, OCR on archive.org), the older
 * grammars of Coolsma (1904, Indonesian translation 1985) and Ardiwinata (1916, translation
 * 1984), and Sundanese Wikipedia articles that summarise Sudaryat and Yudibrata, Tata Basa
 * Sunda Kiwari (2007). Several Wikipedia articles are tagged "unreferenced"; where only such an
 * article supports a claim, the note says so.
 *
 * Spelling is normalised to é and eu. OCR errors in the archive.org texts were corrected by
 * hand; doubtful readings are listed in docs/research/jenjang/kuliah.md. Examples marked
 * "contoh disusun" were composed for this site; the others are quoted from the source named
 * in the note.
 *
 * Verified 8 December 2026 against the full text of the cited sources (web pages, the archive.org
 * OCR texts, and the PDFs of the Unpad guidebook, Sudaryat 2009, Heryadi 2014, Moriyama 1996 and
 * Metahumaniora 2025). Every term, example and note claim was matched with its source; the
 * mismatches found were corrected. Method, counts and the weak points that remain are in the
 * "Verifikasi" section of docs/research/jenjang/kuliah.md.
 */

const DISUSUN = 'contoh disusun';

export const kuliahSources: Source[] = [
	{
		id: 'kuliah-upi-kurikulum',
		title: 'Struktur Kurikulum Pendidikan Bahasa Sunda (S1), Portal Kurikulum UPI',
		url: 'https://kurikulum.upi.edu/struktur/prodi/C025',
		author: 'Universitas Pendidikan Indonesia',
		note: 'Daftar mata kuliah prodi dan semesternya: Tata Sora Basa Sunda, Élmuning Basa, Tatakrama Sunda, Tatabasa Sunda, Bahasa Sunda Kuna dan Tata Aksara, Ulikan Wacana, Ulikan Harti, Filologi, Folklor.'
	},
	{
		id: 'kuliah-unpad-pedoman',
		title:
			'Buku Pedoman Penyelenggaraan Pendidikan Fakultas Ilmu Budaya Unpad 2013/2014, bagian Program Studi Sastra Daerah (Sunda)',
		url: 'https://russian.fib.unpad.ac.id/wp-content/uploads/2024/04/BUKU-PEDOMAN-FIB-SASTRA-RUSIA.pdf',
		author: 'Fakultas Ilmu Budaya, Universitas Padjadjaran',
		note: 'Mata kuliah dan deskripsinya: Morfofonologi, Morfosintaksis, Wacana, Semantik, Rineka Basa, Dialektologi, Leksikografi, Produksi Kamus, Pragmatika Berbahasa, Sosiolinguistik, Bahasa Sunda Kuno, Keterampilan Aksara Sunda, Kritik Naskah. Berkas buku pedoman seluruh FIB, diunggah di situs prodi Sastra Rusia.'
	},
	{
		id: 'kuliah-sudaryat-2005',
		title: 'Kamus Élmuning Basa Sunda (2005), teks OCR di archive.org',
		url: 'https://archive.org/details/kamus-elmuning-basa-2005',
		author: 'Yayat Sudaryat',
		note: 'Kamus istilah linguistik Sunda dengan padanan Indonesia dan Inggris: istilah bunyi, kata, rarangkén, rajékan, frasa, kalimah, harti, ragam basa, gaya basa. Sumber utama tema istilah.'
	},
	{
		id: 'kuliah-sudaryat-2009-klausa',
		title: 'Unsur fungsional klausa dalam bahasa Sunda (Sosiohumaniora 11(2), 2009)',
		url: 'https://journals.unpad.ac.id/sosiohumaniora/article/view/5418',
		author: 'Yayat Sudaryat',
		note: 'Tiga unsur klausa (predikasi, subjek, komplementasi); tipe predikat verbal dan nonverbal; subjek psikologis, gramatikal, logis dengan contoh kalimat Sunda. URL adalah halaman artikel (hanya abstrak); isi dibaca dari PDF yang tertaut.'
	},
	{
		id: 'kuliah-coolsma-1985',
		title:
			'Tata Bahasa Sunda (terjemahan Soendaneesche Spraakkunst, 1904), seri ILDEP 1985, teks OCR',
		url: 'https://archive.org/details/tata-bahasa-sunda',
		author: 'S. Coolsma, diterjemahkan Husein Widjajakusumah dan Yus Rusyana',
		note: 'Pasal 137-138: kata bilangan bantu (sele, siki, hulu, leunjeur, lambar, sisir, dan lain-lain) dan urutan bilangan terhadap kata benda.'
	},
	{
		id: 'kuliah-ardiwinata-1984',
		title: 'Tata Bahasa Sunda (terjemahan Elmoening Basa Soenda, 1916), seri ILDEP 1984, teks OCR',
		url: 'https://archive.org/details/tata-bahasa-sunda-1984',
		author: 'D. K. Ardiwinata, diterjemahkan Ayatrohaédi',
		note: 'Bagian kata ulang: dwilingga, dwipurwa, dwiréka, trireka dengan banyak contoh. Penerjemah menyebut istilah dwipurwa dan seterusnya ia tambahkan sendiri.'
	},
	{
		id: 'kuliah-wiki-kecap',
		title: 'Kecap (basa Sunda) (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Kecap_(basa_Sunda)',
		author: 'Wikipédia Sunda, merujuk Sudaryat dan Yudibrata, Tata basa Sunda kiwari (2007)',
		note: 'Wangun kecap (asal, rundayan, rajékan, kantétan, memet, wancahan), warna kecap lulugu dan pancén, tabel kecap gaganti menurut undak-usuk, kecap pananya, ciri kecap pagawéan dan sipat.'
	},
	{
		id: 'kuliah-wiki-rundayan',
		title: 'Kecap rundayan (basa Sunda) (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Kecap_rundayan_(basa_Sunda)',
		author: 'Wikipédia Sunda',
		note: 'Daftar rarangkén hareup, tengah, tukang, barung dan tabel 86 turunan kata serat (nyerat, diserat, seratan, dipangnyeratkeun, ...).'
	},
	{
		id: 'kuliah-wiki-rk-n',
		title: 'Rarangkén N- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_N-',
		author: 'Wikipédia Sunda',
		note: 'Tabel alomorf m-, n-, ng-, nga-, ny-, nge- dan arti kata bentukan. Artikel ditandai tanpa rujukan.'
	},
	{
		id: 'kuliah-wiki-rk-di',
		title: 'Rarangkén di- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_di-',
		author: 'Wikipédia Sunda',
		note: 'di- aktif (digawé, diajar, disapatu) dan pasif (dibaca, dicokot, dipacul).'
	},
	{
		id: 'kuliah-wiki-rk-ka',
		title: 'Rarangkén ka- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_ka-',
		author: 'Wikipédia Sunda',
		note: 'ka- pasif (kabawa, katincak), kata benda (kanyaho, kahayang), bilangan tingkat (kahiji).'
	},
	{
		id: 'kuliah-wiki-rk-pa',
		title: 'Rarangkén pa- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_pa-',
		author: 'Wikipédia Sunda',
		note: 'pa- untuk pelaku dan alat (patani, panakol) serta keadaan (papisah).'
	},
	{
		id: 'kuliah-wiki-rk-pi',
		title: 'Rarangkén pi- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_pi-',
		author: 'Wikipédia Sunda',
		note: 'pi- untuk hasil (piwuruk, pituduh) dan "suka akan" (piduit).'
	},
	{
		id: 'kuliah-wiki-rk-ting',
		title: 'Rarangkén ting- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_ting-',
		author: 'Wikipédia Sunda',
		note: '(pa)ting- untuk banyak pelaku atau keadaan berulang (patinggorowok, patingburinyay).'
	},
	{
		id: 'kuliah-wiki-rk-pada',
		title: 'Rarangkén pada- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_pada-',
		author: 'Wikipédia Sunda',
		note: 'pada- "banyak yang" (padangepung) dan "sama-sama" (padabeunghar).'
	},
	{
		id: 'kuliah-wiki-rk-silih',
		title: 'Rarangkén silih- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_silih-',
		author: 'Wikipédia Sunda',
		note: 'silih- timbal balik (silihpelong, silihtajong, silihormat).'
	},
	{
		id: 'kuliah-wiki-rk-barang',
		title: 'Rarangkén barang- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_barang-',
		author: 'Wikipédia Sunda',
		note: 'barang- untuk tindakan tanpa objek tertentu (barangbeuli, barangdahar).'
	},
	{
		id: 'kuliah-wiki-rk-ti',
		title: 'Rarangkén ti- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_ti-',
		author: 'Wikipédia Sunda',
		note: 'ti- tidak sengaja (titajong, tidagor, tibalik).'
	},
	{
		id: 'kuliah-wiki-rk-sang',
		title: 'Rarangkén sang- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_sang-',
		author: 'Wikipédia Sunda',
		note: 'sang- keadaan (sanghareup, sangigir) yang menjadi nyang- (nyanghareup).'
	},
	{
		id: 'kuliah-wiki-rk-si',
		title: 'Rarangkén si- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_si-',
		author: 'Wikipédia Sunda',
		note: 'si- membentuk kata kerja aktif: "melakukan" (sideku, sidakep) dan "melakukan untuk diri sendiri" (sibeungeut, sidéang).'
	},
	{
		id: 'kuliah-wiki-rk-ba',
		title: 'Rarangkén ba- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_ba-',
		author: 'Wikipédia Sunda',
		note: 'ba- membentuk kata kerja aktif "melakukan" (bajoang, balayar, badarat, barempug).'
	},
	{
		id: 'kuliah-wiki-rk-para',
		title: 'Rarangkén para- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_para-',
		author: 'Wikipédia Sunda',
		note: 'para- membentuk kata benda berarti "banyak" atau "semua" (paramitra, parasadérék, paraibu). Artikel pendek tanpa rujukan.'
	},
	{
		id: 'kuliah-wiki-rk-per',
		title: 'Rarangkén per- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_per-',
		author: 'Wikipédia Sunda',
		note: 'per- membentuk kata benda berarti "yang menjadi" (pertanda, perlambang). Artikel pendek tanpa rujukan.'
	},
	{
		id: 'kuliah-wiki-rk-ar',
		title: 'Rarangkén -ar- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_-ar-',
		author: 'Wikipédia Sunda',
		note: 'Sisipan jamak -ar- dengan alomorf -al-, ar-, ra- dan contohnya.'
	},
	{
		id: 'kuliah-wiki-rk-um',
		title: 'Rarangkén -um- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_-um-',
		author: 'Wikipédia Sunda',
		note: 'Sisipan -um- (lumampah, gumeulis, umamis).'
	},
	{
		id: 'kuliah-wiki-rk-in',
		title: 'Rarangkén -in- (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_-in-',
		author: 'Wikipédia Sunda',
		note: 'Sisipan -in- pasif hasil (tinulis, sinerat) dan pemanis (tinangtos).'
	},
	{
		id: 'kuliah-wiki-rk-an',
		title: 'Rarangkén -an (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_-an',
		author: 'Wikipédia Sunda',
		note: 'Tujuh belas arti -an: tempat, hasil, perintah pasif (bawaan, tulungan), sifat (daékan), bilangan (ratusan).'
	},
	{
		id: 'kuliah-wiki-rk-eun',
		title: 'Rarangkén -eun (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_-eun',
		author: 'Wikipédia Sunda',
		note: '-eun: "yang akan di-" (dahareun), tempat (hareupeun), keadaan (tinggaleun), giliran (kuringeun).'
	},
	{
		id: 'kuliah-wiki-rk-keun',
		title: 'Rarangkén -keun (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_-keun',
		author: 'Wikipédia Sunda',
		note: '-keun sebagai perintah pasif (alungkeun, catetkeun, leutikkeun, sarungkeun).'
	},
	{
		id: 'kuliah-wiki-rk-na',
		title: 'Rarangkén -na (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_-na',
		author: 'Wikipédia Sunda',
		note: 'Alomorf -ana dan -nana (bawaeunana, duanana) serta arti -na.'
	},
	{
		id: 'kuliah-wiki-rk-ka-an',
		title: 'Rarangkén ka--an (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_ka--an',
		author: 'Wikipédia Sunda',
		note: 'ka-...-an: kata benda abstrak (kaéndahan), wilayah (kacamatan), pasif tak sengaja (kacopétan), sifat (kapeutingan).'
	},
	{
		id: 'kuliah-wiki-rk-pa-an',
		title: 'Rarangkén pa--an (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_pa--an',
		author: 'Wikipédia Sunda',
		note: 'pa-...-an: kumpulan dan tempat (pasawahan, pajagalan), hal (pausahaan).'
	},
	{
		id: 'kuliah-wiki-rk-pang-keun',
		title: 'Rarangkén pang--keun (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_pang--keun',
		author: 'Wikipédia Sunda',
		note: 'pang-...-keun "tolong lakukan untuk" (pangmawakeun, pangagambarkeun).'
	},
	{
		id: 'kuliah-wiki-rk-pi-eun',
		title: 'Rarangkén pi--eun (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_pi--eun',
		author: 'Wikipédia Sunda',
		note: 'pi-...-eun "calon, bakal" (piimaheun, pigeuliseun).'
	},
	{
		id: 'kuliah-wiki-rk-pika-eun',
		title: 'Rarangkén pika--eun (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Rarangk%C3%A9n_pika--eun',
		author: 'Wikipédia Sunda',
		note: 'pika-...-eun "menimbulkan rasa" (pikabungaheun, pikasediheun).'
	},
	{
		id: 'kuliah-wiki-rajekan',
		title: 'Kecap rajékan (basa Sunda) (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Kecap_raj%C3%A9kan_(basa_Sunda)',
		author: 'Wikipédia Sunda',
		note: 'Jenis rajékan: dwipurwa, dwimadya, dwilingga (dwimurni, dwiréka), trilingga. Artikel ditandai tanpa rujukan.'
	},
	{
		id: 'kuliah-wiki-kantetan',
		title: 'Kecap kantétan (basa Sunda) (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Kecap_kant%C3%A9tan_(basa_Sunda)',
		author: 'Wikipédia Sunda',
		note: 'Ciri kantétan (katanseselan, katanmulangan, katanjembaran), rakitan dalit dan rakitan anggang, cara pembentukan.'
	},
	{
		id: 'kuliah-wiki-kekecapan',
		title: 'Kekecapan (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Kekecapan',
		author: 'Wikipédia Sunda, merujuk Sudaryat',
		note: 'Beda kekecapan dan babasan; ciri kecap barang, pagawéan, sipat, bilangan.'
	},
	{
		id: 'kuliah-wiki-frasa',
		title: 'Frasa (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Frasa',
		author: 'Wikipédia Sunda',
		note: 'Frasa éndoséntris (koordinatif, apositif, atributif, objéktif, konéktif) dan éksoséntris, dengan contoh.'
	},
	{
		id: 'kuliah-wiki-kalimah',
		title: 'Kalimah (basa Sunda) (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Kalimah_(basa_Sunda)',
		author: 'Wikipédia Sunda',
		note: 'Kalimah salancar dan ngantét (satata, sélér-sumélér), kalimah wawaran, pananya, paréntah dan subjenisnya, aktif-pasif, résiprokatif, langsung, warna kalimah.'
	},
	{
		id: 'kuliah-wiki-klausa',
		title: 'Klausa (basa Sunda) (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Klausa_(basa_Sunda)',
		author: 'Wikipédia Sunda',
		note: 'Definisi klausa, klausa lengkep dan teu lengkep, bébas dan kauger. Artikel pendek.'
	},
	{
		id: 'kuliah-wiki-fonologi',
		title: 'Fonologi (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Fonologi',
		author: 'Wikipédia Sunda, merujuk Suwondo 2018',
		note: 'Fonologi (tata sora) meliputi fonétik dan fonémik; foném sebagai bunyi terkecil pembeda arti.'
	},
	{
		id: 'kuliah-enwiki-sundanese',
		title: 'Sundanese language (Wikipedia bahasa Inggris)',
		url: 'https://en.wikipedia.org/wiki/Sundanese_language',
		author: 'Wikipedia, merujuk Müller-Gotama 2001',
		note: 'Tujuh vokal, delapan belas konsonan menurut Müller-Gotama 2001, semivokal sisipan, pembagian dialek, sejarah tingkat tutur dan Kongres 1988.'
	},
	{
		id: 'kuliah-enwiki-banten',
		title: 'Banten Sundanese (Wikipedia bahasa Inggris)',
		url: 'https://en.wikipedia.org/wiki/Banten_Sundanese',
		author: 'Wikipedia',
		note: 'Bahasa Sunda Banten tanpa tingkat tutur; tabel kosakata Banten dan Priangan (jasa/pisan, gati/hésé, kotok/hayam) dan contoh kalimat.'
	},
	{
		id: 'kuliah-wiki-basa-sunda',
		title: 'Basa Sunda (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Basa_Sunda',
		author: 'Wikipédia Sunda',
		note: 'Daftar dialék menurut wilayah: Banten, Bogor, Parahyangan, Ciamis, Cirebon, Brebes.'
	},
	{
		id: 'kuliah-metahum-2025-indramayu',
		title:
			'Analisis perbandingan bahasa Sunda dialek Indramayu dengan bahasa Sunda dialek Priangan (Metahumaniora 15(3), 2025)',
		url: 'https://jurnal.fib.unpad.ac.id/index.php/metahumaniora/article/download/58655/25550/251618',
		author: 'Imam Akhmad, Iip Sarip Hidayana',
		note: "Dialek Indramayu tanpa bunyi [h] dan [eu] (ketu'u/katuhu, burum/beureum), akhiran -é/-né untuk -na, -kun untuk -keun, nge- untuk nga-."
	},
	{
		id: 'kuliah-heryadi-2014-majalaya',
		title:
			'Ragam dialek geografis nama jenis makanan dan minuman tradisional di Kecamatan Majalaya, Kabupaten Bandung (Widyariset 17(1), 2014)',
		url: 'https://ejournal.brin.go.id/widyariset/article/view/16505',
		author: 'Toni Heryadi',
		note: 'Gejala metatesis, protesis, epentesis, aferesis, sinkop, apokop pada nama makanan, dan ambang persentase beda ragam wicara (21-30%) dan dialek (51-80%). URL adalah halaman artikel (hanya abstrak); isi dibaca dari PDF yang tertaut di halaman itu.'
	},
	{
		id: 'kuliah-moriyama-1996',
		title:
			"Discovering the 'Language' and the 'Literature' of West Java (Southeast Asian Studies 34(1), 1996)",
		url: 'https://repository.kulib.kyoto-u.ac.jp/dspace/handle/2433/56588',
		author: 'Mikihiro Moriyama',
		note: 'Sejarah kamus Sunda abad 19 (De Wilde 1841, Rigg 1862) dan cara sarjana Belanda menetapkan bahasa Sunda "murni" sebagai bahasa sekolah. URL adalah halaman repositori; teks dibaca dari PDF yang tertaut.'
	},
	{
		id: 'kuliah-wiki-aksara-baku',
		title: 'Aksara Sunda Baku (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Aksara_Sunda_Baku',
		author: 'Wikipédia Sunda',
		note: 'Aksara swara, aksara ngalagena, rarangkén luhur, handap, sajajar dengan fungsinya, angka, sejarah aksara di tatar Sunda, Unicode.'
	},
	{
		id: 'kuliah-wiki-aksara-kuna',
		title: 'Aksara Sunda kuna (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Aksara_Sunda_Kuna',
		author: 'Wikipédia Sunda',
		note: 'Aksara abad 14-18 dari Pallawa, prasasti Kawali dan Kabantenan, naskah lontar (Bujangga Manik, Carita Parahiyangan).'
	},
	{
		id: 'kuliah-wiki-cacarakan',
		title: 'Cacarakan (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Cacarakan',
		author: 'Wikipédia Sunda',
		note: 'Aksara Jawa yang dipakai untuk bahasa Sunda abad 16 sampai awal abad 20; nama dari caraka dengan dwipurwa dan -an.'
	},
	{
		id: 'kuliah-wiki-ejahan',
		title: 'Sajarah éjahan basa Sunda (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Sajarah_%C3%A9jahan_basa_Sunda',
		author: 'Wikipédia Sunda',
		note: 'Ejaan 1912 (Ardiwinata), 1959 (LBSS), 1974, 1989 (Palanggeran Éjahan Basa Sunda, IKIP Bandung).'
	},
	{
		id: 'kuliah-wiki-tatakrama',
		title: 'Tatakrama basa Sunda (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Tatakrama_basa_Sunda',
		author: 'Wikipédia Sunda',
		note: 'Istilah tatakrama basa menggantikan undak-usuk sejak Kongres Basa Sunda 1988 di Cipayung; basa hormat, basa loma, basa kasar.'
	},
	{
		id: 'kuliah-wiki-polemik',
		title: 'Polemik Undak Usuk Basa Sunda (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Polemik_Undak_Usuk_Basa%E2%80%8B_Sunda',
		author: 'Wikipédia Sunda',
		note: 'Ringkasan buku polemik: usul Ajip Rosidi menghapus undak-usuk karena dianggap feodal, dan bantahan bahwa tatakrama tetap perlu.'
	},
	{
		id: 'kuliah-wiki-kamus',
		title: 'Kamus (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Kamus',
		author: 'Wikipédia Sunda',
		note: 'Jenis kamus (ékabasa, dwibasa, anéka basa; mini, kecil, besar), unsur kamus, leksikografi, perkembangan kamus Sunda (Sacadibrata, LBSS 1976, Danadibrata).'
	},
	{
		id: 'kuliah-wiki-rigg',
		title: 'A Dictionary of the Sunda Language (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/A_Dictionary_of_the_Sunda_Language',
		author: 'Wikipédia Sunda',
		note: 'Kamus Sunda-Inggris Jonathan Rigg (Batavia, 1862), penyusunnya pengusaha kebun di Jasinga.'
	},
	{
		id: 'kuliah-wiki-carita-pantun',
		title: 'Carita Pantun (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Carita_Pantun',
		author: 'Wikipédia Sunda',
		note: 'Carita pantun dibawakan juru pantun dengan kacapi; disebut dalam Sanghyang Siksa Kandang Karesian 1518; struktur dan judul-judulnya.'
	},
	{
		id: 'kuliah-wiki-papantunan',
		title: 'Puisi papantunan (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Puisi_papantunan',
		author: 'Wikipédia Sunda',
		note: 'Bentuk puisi dalam carita pantun, termasuk rajah pamuka.'
	},
	{
		id: 'kuliah-wiki-wawacan',
		title: 'Wawacan (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Wawacan',
		author: 'Wikipédia Sunda',
		note: 'Wawacan sebagai cerita panjang dalam pupuh (dangding), masuk lewat pengaruh Mataram abad 17; seni membacanya disebut beluk.'
	},
	{
		id: 'kuliah-wiki-pupuh',
		title: 'Pupuh (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Pupuh',
		author: 'Wikipédia Sunda',
		note: 'Tujuh belas pupuh dan wataknya; guru wilangan dan guru lagu.'
	},
	{
		id: 'kuliah-wiki-sisindiran',
		title: 'Sisindiran (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Sisindiran',
		author: 'Wikipédia Sunda',
		note: 'Sisindiran punya cangkang dan eusi; tiga jenis: rarakitan, paparikan, wawangsalan.'
	},
	{
		id: 'kuliah-wiki-bujangga-manik',
		title: 'Bujangga Manik (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Bujangga_Manik',
		author: 'Wikipédia Sunda',
		note: 'Naskah lontar puisi naratif Sunda kuna di Bodleian Oxford sejak 1627, delapan suku kata per baris, lebih dari 450 nama tempat.'
	},
	{
		id: 'kuliah-wiki-sskk',
		title: 'Sanghyang Siksa Kandang Karesian (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Sanghyang_Siksa_Kandang_Karesian',
		author: 'Wikipédia Sunda',
		note: 'Naskah ensiklopedis 1440 Saka (1518 M); tahun ditulis sebagai kronogram nora catur sagara wulan.'
	},
	{
		id: 'kuliah-wikt-jejer',
		title: 'jejer (Wiktionary)',
		url: 'https://en.wiktionary.org/wiki/jejer',
		author: 'Wiktionary',
		note: 'jejer = subjek kalimat; istilah setara: caritaan, udagan, katerangan.'
	},
	{
		id: 'kuliah-wikt-dwipurwa',
		title: 'rajékan dwipurwa (Wiktionary)',
		url: 'https://en.wiktionary.org/wiki/raj%C3%A9kan_dwipurwa',
		author: 'Wiktionary',
		note: 'Contoh dwipurwa dengan perubahan arti: langit/lalangit, tangga/tatangga, mobil/momobilan, rusuh/rurusuhan.'
	}
];

export const kuliahUnits: CurriculumUnit[] = [
	{
		id: 'kuliah-u-tata-sora',
		level: 'kuliah',
		grade:
			'Mata kuliah Tata Sora Basa Sunda (UPI, semester 1) dan Morfofonologi (Unpad, semester I)',
		title: 'Fonologi: foném, vokal é dan eu, engang',
		summary:
			'Bisa membedakan tujuh vokal Sunda, terutama é, e (pepet) dan eu yang tidak ada di ejaan Indonesia, mengenali konsonan dan pola suku kata, dan tahu bahwa perbedaan vokal mengubah arti.',
		topics: [
			'Fonétik dan fonémik; foném sebagai bunyi terkecil pembeda arti',
			'Tujuh vokal: a, i, u, é, e, eu, o; vokal hareup, puseur, tukang',
			'Delapan belas konsonan asli dan konsonan serapan (f, v, z, q)',
			'Adegan engang: V, VK, KV, KVK, KKV, KKVK; kluster pr, bl, jr',
			'Semivokal sisipan w dan y (kuéh, miang) dan diftong',
			'Lentong (intonasi) dan randegan (jeda)',
			'Gejala morfofonemis: alomorf N- dan -ar-'
		],
		vocabThemeIds: ['kuliah-istilah-sora-kecap'],
		grammarIds: ['kuliah-vokal', 'kuliah-konsonan-engang', 'kuliah-nasal-alomorf'],
		idiomIds: [],
		sources: [
			'kuliah-upi-kurikulum',
			'kuliah-unpad-pedoman',
			'kuliah-wiki-fonologi',
			'kuliah-enwiki-sundanese',
			'kuliah-sudaryat-2005'
		]
	},
	{
		id: 'kuliah-u-morfologi',
		level: 'kuliah',
		grade: 'Mata kuliah Tatabasa Sunda (UPI, semester 2) dan Morfofonologi (Unpad, semester I)',
		title: 'Morfologi: rarangkén, kecap rundayan, rajékan, kantétan',
		summary:
			'Bisa membongkar kata Sunda yang panjang menjadi kata dasar dan rarangkén, mengenali jenis rajékan dan kantétan, dan menebak arti kata turunan yang belum pernah dilihat.',
		topics: [
			'Morfém bébas, morfém kauger, cakal (bakal kecap)',
			'Kecap asal dan kecap jembar',
			'Rarangkén hareup, tengah, tukang, barung, dan gabung',
			'Kecap rundayan: satu kata dasar menjadi puluhan turunan (serat, nyerat, diserat, ...)',
			'Rajékan dwipurwa, dwimadya, dwilingga (dwimurni, dwiréka), trilingga, rajékan binarung rarangkén',
			'Kecap kantétan: rakitan dalit dan rakitan anggang',
			'Kecap wancahan: singgetan, tingkesan, sirnaan, memet'
		],
		vocabThemeIds: ['kuliah-istilah-sora-kecap'],
		grammarIds: [
			'kuliah-morfem-rundayan',
			'kuliah-rarangken-hareup',
			'kuliah-nasal-alomorf',
			'kuliah-rarangken-tengah',
			'kuliah-rarangken-tukang',
			'kuliah-rarangken-barung',
			'kuliah-rajekan',
			'kuliah-kantetan',
			'kuliah-wancahan',
			'prefiks-nasal',
			'jamak-ar',
			'ka-an',
			'keun-an-pang'
		],
		idiomIds: [],
		sources: [
			'kuliah-upi-kurikulum',
			'kuliah-unpad-pedoman',
			'kuliah-sudaryat-2005',
			'kuliah-wiki-rundayan',
			'kuliah-wiki-rajekan',
			'kuliah-wiki-kantetan'
		]
	},
	{
		id: 'kuliah-u-warna-kecap',
		level: 'kuliah',
		grade:
			'Mata kuliah Tatabasa Sunda (UPI, semester 2) dan Morfofonologi: penggolongan kata (Unpad)',
		title: 'Warna kecap: kecap lulugu dan kecap pancén',
		summary:
			'Bisa menggolongkan kata Sunda menurut tata bahasa Sunda sendiri (kecap barang, pagawéan, sipat, bilangan, gaganti, dan kecap pancén) dan memakai kata bilangan bantu seperti siki, hulu, leunjeur.',
		topics: [
			'Kecap lulugu (kata penuh): barang, sulur/gaganti, pananya, pagawéan, sipat, bilangan',
			'Kecap pancén (kata tugas): panganteb, panganteur, panambah aspék, panambah modalitas, pangantét, panyambung, panyeluk',
			'Ciri kecap pagawéan dan kecap sipat (uji pisan, leuwih, pang-...-na)',
			'Kecap pagawéan tanlaju, ékalaju, dwilaju, madialaju',
			'Kecap gaganti jalma menurut undak-usuk',
			'Kecap bilangan: utama, tahapan, kumpulan, recahan, panangtu (bilangan bantu)'
		],
		vocabThemeIds: ['kuliah-istilah-sora-kecap'],
		grammarIds: [
			'kuliah-warna-kecap',
			'kuliah-kecap-pagawean',
			'kuliah-kecap-gaganti',
			'kuliah-pangantet-panyambung',
			'kuliah-kecap-panambah',
			'kuliah-kecap-bilangan',
			'kalimat-tanya',
			'aspek'
		],
		idiomIds: [],
		sources: [
			'kuliah-upi-kurikulum',
			'kuliah-unpad-pedoman',
			'kuliah-wiki-kecap',
			'kuliah-sudaryat-2005'
		]
	},
	{
		id: 'kuliah-u-sintaksis',
		level: 'kuliah',
		grade: 'Mata kuliah Morfosintaksis (Unpad, semester II) dan Tatabasa Sunda (UPI, semester 2)',
		title: 'Sintaksis: frasa, klausa, kalimah',
		summary:
			'Bisa menandai jejer, caritaan, obyék, panglengkep dan katerangan dalam kalimat Sunda, membedakan frasa dari klausa, dan menyusun kalimah salancar maupun kalimah ngantét dengan kecap panyambung yang tepat.',
		topics: [
			'Frasa éndoséntris (koordinatif, apositif, atributif) dan éksoséntris (pangantét)',
			'Klausa: predikasi, jejer, komplementasi; klausa bébas dan kauger',
			'Fungsi: jejer (J), caritaan (C), obyék (O), panglengkep (Pa), katerangan (Kat)',
			'Kalimah salancar basajan dan jembar',
			'Kalimah ngantét satata, ngantét sumélér, campuran',
			'Kalimah wawaran, pananya, paréntah, panyeluk',
			'Kalimah aktif, pasif (dipigawé), silihbales; susun baku dan susun mulang'
		],
		vocabThemeIds: ['kuliah-istilah-kalimah-harti'],
		grammarIds: [
			'kuliah-frasa',
			'kuliah-klausa',
			'kuliah-kalimah-salancar-ngantet',
			'kuliah-kalimah-fungsi',
			'kuliah-kalimah-pasif',
			'pola-dasar',
			'topik-komentar',
			'penghubung',
			'perintah-ajakan',
			'di-ka'
		],
		idiomIds: [],
		sources: [
			'kuliah-unpad-pedoman',
			'kuliah-upi-kurikulum',
			'kuliah-sudaryat-2009-klausa',
			'kuliah-sudaryat-2005',
			'kuliah-wiki-frasa',
			'kuliah-wiki-kalimah'
		]
	},
	{
		id: 'kuliah-u-semantik',
		level: 'kuliah',
		grade: 'Mata kuliah Ulikan Harti (UPI, semester 4) dan Semantik (Unpad, semester IV)',
		title: 'Semantik: harti, relasi makna, perubahan makna',
		summary:
			'Bisa membedakan harti saujratna dan harti injeuman, mengenali sinonim, antonim, homonim dan polisemi dalam bahasa Sunda, dan menjelaskan pergeseran makna seperti bapa atau sarjana.',
		topics: [
			'Harti léksikal dan harti gramatikal',
			'Harti saujratna (denotatif) dan harti injeuman (konotatif, kiasan)',
			'Kecap saharti, sabalikna, sangaran, sasora, sawangun, sawengku, anékaharti',
			'Parobahan harti: ngajembaran, ngaheureutan, ngaluhuran, ngahandapan, matukeurkeun',
			'Pakeman basa: babasan, paribasa, kekecapan'
		],
		vocabThemeIds: ['kuliah-istilah-kalimah-harti'],
		grammarIds: ['kuliah-harti'],
		idiomIds: [],
		sources: [
			'kuliah-upi-kurikulum',
			'kuliah-unpad-pedoman',
			'kuliah-sudaryat-2005',
			'kuliah-wiki-kekecapan'
		]
	},
	{
		id: 'kuliah-u-tatakrama-pragmatik',
		level: 'kuliah',
		grade:
			'Mata kuliah Tatakrama Sunda (UPI, semester 1); Pragmatika Berbahasa dan Pengantar Sosiopragmatik (Unpad)',
		title: 'Undak-usuk (tatakrama basa) dan pragmatik',
		summary:
			'Paham sistem tingkat tutur Sunda sebagai sistem, bukan daftar kata: siapa yang dihormati, bentuk untuk diri sendiri dan untuk orang lain, kapan memakai basa panengah, serta konteks dan maksim dalam percakapan.',
		topics: [
			'Dari undak-usuk ke tatakrama basa (Kongres Basa Sunda 1988)',
			'Basa hormat (lemes), basa loma, basa kasar',
			'Lemes keur ka sorangan dan lemes keur ka batur',
			'Basa panengah dan basa lemes dusun',
			'Kecap gaganti jalma menurut tingkat',
			'Polemik undak-usuk (Ajip Rosidi)',
			'Kontéks, déiksis, praduga, prinsip kerja sama dan maksim'
		],
		vocabThemeIds: ['kuliah-istilah-tatakrama-sosling'],
		grammarIds: ['kuliah-tatakrama-ragam', 'kuliah-kecap-gaganti'],
		idiomIds: [],
		sources: [
			'kuliah-upi-kurikulum',
			'kuliah-unpad-pedoman',
			'kuliah-wiki-tatakrama',
			'kuliah-wiki-polemik',
			'kuliah-enwiki-sundanese',
			'kuliah-sudaryat-2005'
		]
	},
	{
		id: 'kuliah-u-dialektologi',
		level: 'kuliah',
		grade: 'Mata kuliah Dialektologi (Unpad, semester I)',
		title: 'Dialék basa Sunda: Priangan, Banten, Cirebon dan Indramayu, Bogor, dan lainnya',
		summary:
			'Bisa mengenali dialek utama bahasa Sunda dari kosakata dan bunyinya, misalnya Banten yang tidak memakai undak-usuk dan Indramayu yang menghilangkan [h] dan [eu], serta memahami cara kerja geografi dialek.',
		topics: [
			'Variasi bahasa, dialék, basa wewengkon, batas dialek',
			'Geografi dialek, peta bahasa, dialéktométri (ambang persentase beda)',
			'Priangan sebagai dasar basa lulugu',
			'Banten (Bantenese): tanpa tingkat tutur, kosakata khas',
			'Indramayu: tanpa [h] dan [eu], akhiran -é/-né, -kun',
			'Kosakata wewengkon Bogor, Ciamis, Cirebon, Kuningan, Sumedang, dan lainnya',
			'Gejala fonologis antardesa: metatesis, protesis, epentesis, sinkop, apokop'
		],
		grammarIds: ['kuliah-dialek'],
		idiomIds: [],
		vocabThemeIds: ['kuliah-istilah-tatakrama-sosling'],
		sources: [
			'kuliah-unpad-pedoman',
			'kuliah-enwiki-sundanese',
			'kuliah-enwiki-banten',
			'kuliah-metahum-2025-indramayu',
			'kuliah-heryadi-2014-majalaya',
			'kuliah-sudaryat-2005'
		]
	},
	{
		id: 'kuliah-u-sosiolinguistik',
		level: 'kuliah',
		grade: 'Mata kuliah Sosiolinguistik (Unpad, semester IV)',
		title: 'Sosiolinguistik: basa lulugu, minda basa, kontak bahasa',
		summary:
			'Paham bagaimana bahasa Sunda baku terbentuk (peran sarjana Belanda abad 19), apa itu basa indung, minda basa (alih kode) dan pasosok basa (interferensi), dan dari mana kata serapan Sunda berasal.',
		topics: [
			'Basa indung, basa lulugu, basa baku',
			'Penetapan bahasa Sunda "murni" untuk sekolah pada masa kolonial',
			'Minda basa (alih kode) dan pasosok basa (interferensi)',
			'Basa Sunda kéndonésén dan kamalayon',
			'Kecap serepan dari Arab, Jawa, Belanda, Sanskerta, Cina, Portugis',
			'Catatan: deskripsi mata kuliah Sosiolinguistik di pedoman Unpad 2013/2014 ternyata berisi deskripsi sosiologi sastra (salah salin), jadi topik di sini disusun dari sumber lain'
		],
		vocabThemeIds: ['kuliah-istilah-tatakrama-sosling'],
		grammarIds: ['kuliah-tatakrama-ragam', 'kuliah-dialek'],
		idiomIds: [],
		sources: [
			'kuliah-unpad-pedoman',
			'kuliah-moriyama-1996',
			'kuliah-sudaryat-2005',
			'kuliah-metahum-2025-indramayu'
		]
	},
	{
		id: 'kuliah-u-aksara',
		level: 'kuliah',
		grade:
			'Mata kuliah Keterampilan Aksara Sunda I dan II (Unpad, semester I-II); Bahasa Sunda Kuna dan Tata Aksara (UPI, semester 3)',
		title: 'Aksara Sunda: ngalagena, swara, rarangkén, cacarakan, pégon',
		summary:
			'Bisa membaca dan menulis kata sederhana dalam Aksara Sunda Baku (aksara ngalagena ka-ga-nga dan seterusnya, aksara swara, rarangkén seperti panghulu dan panéléng) dan tahu sejarah aksara lain yang pernah dipakai di tatar Sunda.',
		topics: [
			'Aksara Sunda kuna (abad 14-18): prasasti Kawali, naskah lontar',
			'Cacarakan (aksara Jawa untuk Sunda) dan pégon (Arab)',
			'Aksara Latin dan sejarah éjahan 1912, 1959, 1974, 1989',
			'Aksara Sunda Baku: aksara swara, aksara ngalagena, angka',
			'Rarangkén luhur, handap, sajajar dan fungsinya',
			'Unicode Aksara Sunda (U+1B80 sampai U+1BBF)'
		],
		vocabThemeIds: ['kuliah-istilah-aksara'],
		grammarIds: ['kuliah-vokal'],
		idiomIds: [],
		sources: [
			'kuliah-unpad-pedoman',
			'kuliah-upi-kurikulum',
			'kuliah-wiki-aksara-baku',
			'kuliah-wiki-aksara-kuna',
			'kuliah-wiki-cacarakan',
			'kuliah-wiki-ejahan'
		]
	},
	{
		id: 'kuliah-u-leksikografi',
		level: 'kuliah',
		grade: 'Mata kuliah Leksikografi dan Produksi Kamus (Unpad, semester II-III)',
		title: 'Leksikografi: kamus Sunda dari Rigg sampai LBSS',
		summary:
			'Tahu jenis kamus dan unsur entri kamus, dan bisa memakai kamus-kamus Sunda penting (Rigg 1862, Coolsma, Danadibrata, LBSS) dengan sadar akan ejaan dan zamannya.',
		topics: [
			'Jenis kamus menurut bahasa: ékabasa, dwibasa, anéka basa (tiga bahasa atau lebih); menurut isi: mini, kecil, besar',
			'Unsur kamus: léma, ucapan dan éjahan, warna kecap, wangenan, conto',
			'Kamus Sunda abad 19: De Wilde 1841, Rigg 1862, Coolsma 1884 dan 1913',
			'Kamus berbahasa Sunda pertama: Sacadibrata 1949 dan 1954',
			'Kamus Umum Basa Sunda LBSS 1976 dan Kamus Basa Sunda Danadibrata',
			'Kamus istilah: Kamus Élmuning Basa Sunda (Sudaryat 2005)'
		],
		vocabThemeIds: ['kuliah-istilah-sora-kecap'],
		grammarIds: ['kuliah-harti'],
		idiomIds: [],
		sources: [
			'kuliah-unpad-pedoman',
			'kuliah-wiki-kamus',
			'kuliah-wiki-rigg',
			'kuliah-moriyama-1996',
			'kuliah-sudaryat-2005'
		]
	},
	{
		id: 'kuliah-u-sastra-buhun',
		level: 'kuliah',
		grade:
			'Mata kuliah Bahasa Sunda Kuno I-II dan Pengantar Filologi (Unpad); Filologi dan Folklor (UPI, semester 5)',
		title: 'Sastra Sunda buhun dan naskah',
		summary:
			'Kenal bentuk sastra Sunda lama (carita pantun, papantunan, wawacan dalam pupuh, sisindiran) dan naskah lontar Sunda kuna seperti Bujangga Manik dan Sanghyang Siksa Kandang Karesian, serta dasar kerja filologi.',
		topics: [
			'Carita pantun: juru pantun, kacapi, rajah pamuka',
			'Puisi papantunan',
			'Naskah lontar Sunda kuna: Bujangga Manik, Sanghyang Siksa Kandang Karesian (1518)',
			'Candrasangkala (kronogram) dan tahun Saka',
			'Wawacan, dangding, 17 pupuh, guru wilangan dan guru lagu, beluk',
			'Sisindiran: rarakitan, paparikan, wawangsalan',
			'Filologi: transliterasi, suntingan teks, kritik naskah'
		],
		vocabThemeIds: ['kuliah-istilah-sastra'],
		grammarIds: [],
		idiomIds: [],
		sources: [
			'kuliah-unpad-pedoman',
			'kuliah-upi-kurikulum',
			'kuliah-wiki-carita-pantun',
			'kuliah-wiki-papantunan',
			'kuliah-wiki-bujangga-manik',
			'kuliah-wiki-sskk',
			'kuliah-wiki-wawacan',
			'kuliah-wiki-pupuh',
			'kuliah-wiki-sisindiran'
		]
	},
	{
		id: 'kuliah-u-wacana-rineka-basa',
		level: 'kuliah',
		grade:
			'Mata kuliah Ulikan Wacana (UPI, semester 3); Wacana dan Rineka Basa (Majas) (Unpad, semester III dan V)',
		title: 'Wacana dan gaya basa',
		summary:
			'Bisa melihat teks Sunda sebagai wacana (topik dan komén, struktur paguneman) dan mengenali gaya basa Sunda seperti ngupamakeun, lalandian, mijalma, rarahulan dan ngasor.',
		topics: [
			'Wacana sebagai satuan bahasa terbesar; adegan wacana',
			'Adegan paguneman: panyatur, pamiarsa, purwaucap, pascaucap',
			'Topik dan komén; téma dan réma',
			'Gaya basa babandingan: ngupamakeun, lalandian, mijalma',
			'Gaya basa pertentangan dan sindiran: rarahulan, ngasor, ngomong dua, nyungkun, silib',
			'Gaya basa raguman: tunggalan, hurunan; ocon dan rautan'
		],
		vocabThemeIds: ['kuliah-istilah-sastra', 'kuliah-istilah-kalimah-harti'],
		grammarIds: ['kuliah-harti', 'kuliah-kalimah-fungsi'],
		idiomIds: [],
		sources: ['kuliah-upi-kurikulum', 'kuliah-unpad-pedoman', 'kuliah-sudaryat-2005']
	}
];

export const kuliahGrammar: GrammarPoint[] = [
	{
		id: 'kuliah-vokal',
		title: 'Tujuh vokal: a, i, u, é, e, eu, o',
		explanation:
			'Bahasa Sunda punya tujuh vokal: a, i, u, é /ɛ/ (e taling, seperti e pada "bebek"), e /ə/ (pepet, seperti e pada "kemarin"), eu /ɨ/ dan o. Bunyi eu tidak ada dalam bahasa Indonesia: ucapkan seperti e pepet, tetapi lidah ditarik ke belakang dan bibir tidak dibulatkan (perbandingan dengan kata Indonesia dan petunjuk cara ucap ini penjelasan umum, bukan kutipan sumber). Sudaryat menyebut eu satu bunyi vokal yang ditulis dengan dua huruf. Lambang bunyi eu berbeda antarsumber: Wikipedia bahasa Inggris menulis fonem /ɨ/ dengan realisasi [ɯ], [ɘ] atau [ɤ] (di Bandung /ɤ/, di Tangerang /ɯ/), tabel abjadnya memakai [ɤ], Wikipédia Sunda (Aksara Sunda Baku) menulis [ɤ] untuk *paneuleung*, sedangkan tabel Kamus Élmuning memakai lambang lain (tercetak seperti /Ò/ di teks OCR) dan menulis e pepet sebagai /ə/. Situs ini memakai /ɨ/ sebagai lambang fonem. Karena ejaan Indonesia hanya punya satu huruf e, tulisan Sunda membedakan é dan e dengan tanda; banyak sumber daring menghilangkan tanda ini, jadi kenali kata dari konteks. Dalam Aksara Sunda ketiga vokal ini punya rarangkén sendiri (*panéléng*, *pamepet*, *paneuleung*). Menurut Kamus Élmuning, semua vokal bisa muncul di awal, tengah dan akhir kata, kecuali e pepet yang tidak dipakai di akhir kata, sehingga kata serapan seperti *métode* diucapkan dan ditulis *métodeu*.',
		pattern: 'a, i, u, é /ɛ/, e /ə/, eu /ɨ/, o',
		examples: [
			{
				su: 'ka, ké, ke, keu',
				id: 'empat suku kata yang hanya dibedakan vokalnya (a, é, e, eu)',
				note: 'Dari Wikipédia Aksara Sunda Baku: ka dengan *panéléng*, *pamepet*, *paneuleung*.'
			},
			{
				su: 'métode > métodeu',
				id: 'kata serapan dengan e pepet di akhir berubah menjadi eu',
				note: 'Dari Kamus Élmuning (distribusi vokal): vokal /ə/ tidak bisa di akhir kata, dan kata serapan seperti *métode* diucapkan dan ditulis *métodeu*. Dicocokkan dengan gambar halaman 29 buku.'
			},
			{
				su: 'Manéhna keur meuli peuyeum.',
				id: 'Dia sedang membeli tapai.',
				literal: 'é (manéhna), e (keur), eu (meuli, peuyeum)',
				note: DISUSUN
			}
		],
		level: 'kuliah',
		sources: [
			'kuliah-enwiki-sundanese',
			'kuliah-sudaryat-2005',
			'kuliah-wiki-aksara-baku',
			'kuliah-wiki-fonologi'
		]
	},
	{
		id: 'kuliah-konsonan-engang',
		title: 'Konsonan, engang (suku kata), dan kluster',
		explanation:
			'Menurut Müller-Gotama (2001, dikutip Wikipedia) konsonan asli Sunda ada 18: p, b, t, d, k, g, c, j, h, s, m, n, ny, ng, l, r, w, y. Huruf f, v, q, z, x hanya muncul di kata serapan dan sering disesuaikan: f dan v menjadi p, sy menjadi s, z menjadi j di awal kata atau s di akhir, kh menjadi h. Di antara vokal tinggi dan vokal lain muncul semivokal sisipan w atau y: *kuéh* diucapkan [kuwɛh], *miang* [mijaŋ]. Kamus Élmuning menyusun pola *engang* dari vokal (V) dan konsonan (K): V, VK, KV, KVK, KKV, KKVK, sampai KKKVK pada kata serapan (struk-tur). Gugus konsonan (kluster) Sunda biasanya berunsur r atau l (pr, br, tr, kl, bl). Menurut jumlah *engang*, kata asal Sunda ada yang satu *engang* (*ah*, *rék*, *jung*), dua (*abah*, *datang*), tiga (*awéwé*, *boboko*), empat (*atanapi*), bahkan lima (*murukusunu*).',
		pattern: 'V, VK, KV, KVK, KKV, KKVK',
		examples: [
			{
				su: 'a-ya, ab-di, ba-pa, gu-yur, pra-ja, nga-cleng',
				id: 'pola V-KV, VK-KV, KV-KV, KV-KVK, KKV-KV, KV-KKVK',
				note: 'Dari Kamus Élmuning (adegan engang).'
			},
			{
				su: 'kuéh [kuwɛh], miang [mijaŋ]',
				id: 'kue, berangkat',
				note: 'Dari Wikipedia: semivokal sisipan.'
			},
			{
				su: 'rék, datang, awéwé, atanapi',
				id: 'kata asal satu, dua, tiga, dan empat engang',
				note: 'Dari Kamus Élmuning (kecap asal).'
			}
		],
		level: 'kuliah',
		sources: ['kuliah-enwiki-sundanese', 'kuliah-sudaryat-2005']
	},
	{
		id: 'kuliah-nasal-alomorf',
		title: 'Rarangkén N-: semua alomorf dan artinya',
		explanation:
			'Kamus Élmuning menyebut m-, n-, ng-, ny-, nga- sebagai alomorf, yaitu wujud nyata satu morfém N- (nasal). Wikipédia merinci: m- di depan b dan p (*baca* > *maca*, *pacul* > *macul*), n- di depan t (*takol* > *nakol*), ng- di depan k dan vokal (*kaca* > *ngaca*, *ais* > *ngais*), ny- di depan c dan s (*cutat* > *nyutat*, *sapu* > *nyapu*), nga- di depan b, d, g, h, j, l, m, n, w, y (*degung* > *ngadegung*, *wuluku* > *ngawuluku*), dan nge- pada kata satu engang (*tik* > *ngetik*, *bor* > *ngebor*). Wikipédia mencatat kekecualian: kata berawalan b lebih sering menjadi ngab- daripada m-, dan w kadang menjadi ng- (*wétan* > *ngétan*) tetapi lebih sering ngaw-. Arti N- jauh lebih luas daripada me- Indonesia: melakukan (*maca*), memakai alat (*macul*, *ngawuluku*), bekerja di suatu tempat (*nyawah*, *masantrén*), makan atau minum sesuatu (*ngopi*, *ngabaso*), menuju arah (*ngalér*, *ngidul*), membuat (*nyambel*), bersuara (*ngagogog*), dan membentuk kata sifat (*nyeni*). Di dialek Indramayu nga- diganti nge-.',
		pattern:
			'N- + b/p > m- ; t > n- ; k/vokal > ng- ; c/s > ny- ; b, d, g, h, j, l, m, n, w, y > nga- ; satu engang > nge-',
		examples: [
			{
				su: 'baca > maca, takol > nakol, kaca > ngaca, sapu > nyapu',
				id: 'baca > membaca, pukul > memukul, cermin > bercermin, sapu > menyapu',
				note: 'Dari Wikipédia Rarangkén N-.'
			},
			{
				su: 'nyawah, ngopi, ngalér, ngagogog',
				id: 'bekerja di sawah, minum kopi, menuju utara, menggonggong',
				note: 'Dari Wikipédia Rarangkén N- (arti tempat, minuman, arah, suara).'
			},
			{
				su: 'Isuk-isuk Bapa geus nyawah.',
				id: 'Pagi-pagi Bapak sudah pergi ke sawah.',
				note: DISUSUN
			}
		],
		level: 'kuliah',
		sources: ['kuliah-wiki-rk-n', 'kuliah-sudaryat-2005', 'kuliah-metahum-2025-indramayu']
	},
	{
		id: 'kuliah-rarangken-hareup',
		title: 'Rarangkén hareup (awalan): inventaris dan fungsi',
		explanation:
			'Kamus Élmuning mendaftar awalan ba-, di-, ka-, N-, pa-, pang-, per-, pi-, sa-, sang-, si-, ti-, ting-; Wikipédia menambah barang-, silih-, pada-, para-. Fungsinya: di- membentuk pasif (*dibaca*) tetapi juga aktif "memakai" (*dibaju*, *disapatu*) dan beberapa kata kerja aktif (*digawé*, *diajar*). ka- membentuk pasif tak sengaja (*katincak*) atau "bisa di-" (*kabawa*, *karasa*), kata benda (*kanyaho*, *kahayang*) dan bilangan tingkat (*kahiji*). pa- membentuk pelaku (*patani*, *pamingpin*) dan alat (*panakol*). pi- membentuk hasil (*piwuruk*, *pituduh*) dan sifat "suka akan" (*piduit*). barang- = melakukan tanpa objek tertentu (*barangbeuli*, *barangdahar*). silih- = saling (*silihtajong*). ti- = tidak sengaja (*titajong*, *tibalik*). (pa)ting- = banyak pelaku atau berulang (*patinggorowok*, *patingburinyay*). pada- = banyak yang melakukan (*padamelong*) atau sama-sama (*padabeunghar*). para- = "banyak" atau "semua" (*paramitra*, *parasadérék*). sang- membentuk keadaan dan biasanya menjadi nyang- (*sanghareup* > *nyanghareup*). si- = melakukan untuk diri sendiri (*sibeungeut*, *sidéang*). ba- (*balayar*, *barempug*) dan per- (*pertanda*, *perlambang*) sudah tidak produktif.',
		pattern: 'rarangkén hareup + wangun dasar',
		examples: [
			{
				su: 'dibaca, dibaju, katincak, kabawa',
				id: 'dibaca, memakai baju, terinjak, terbawa',
				note: 'Dari Wikipédia Rarangkén di- dan ka-.'
			},
			{
				su: 'patani, panakol, piwuruk, piduit',
				id: 'petani, alat pemukul, nasihat, suka uang',
				note: 'Dari Wikipédia Rarangkén pa- dan pi-.'
			},
			{
				su: 'silihtajong, titajong, patinggorowok, padabeunghar',
				id: 'saling tendang, tersandung, berteriak-teriak (banyak orang), sama-sama kaya',
				note: 'Dari Wikipédia (silih-, ti-, ting-, pada-).'
			},
			{
				su: 'Ulah silihtajong, bisi aya nu titajong.',
				id: 'Jangan saling tendang, nanti ada yang tersandung.',
				note: DISUSUN
			}
		],
		level: 'kuliah',
		sources: [
			'kuliah-sudaryat-2005',
			'kuliah-wiki-rundayan',
			'kuliah-wiki-rk-di',
			'kuliah-wiki-rk-ka',
			'kuliah-wiki-rk-pa',
			'kuliah-wiki-rk-pi',
			'kuliah-wiki-rk-barang',
			'kuliah-wiki-rk-silih',
			'kuliah-wiki-rk-ti',
			'kuliah-wiki-rk-ting',
			'kuliah-wiki-rk-pada',
			'kuliah-wiki-rk-sang',
			'kuliah-wiki-rk-si',
			'kuliah-wiki-rk-ba',
			'kuliah-wiki-rk-para',
			'kuliah-wiki-rk-per'
		]
	},
	{
		id: 'kuliah-rarangken-tengah',
		title: 'Rarangkén tengah (sisipan): -ar-/-al-, -um-, -in-',
		explanation:
			'-ar- menambah arti "banyak": pada kata benda (*barudak*), pada kata kerja banyak pelaku (*daratang*, *arulin*, *dalahar*), pada kata sifat banyak atau terus-menerus (*laleuleus*, *garedé*). Alomorfnya: -al- jika kata dasar berawalan l (*lieur* > *lalieur*), berakhiran r (*bageur* > *balageur*), atau mengandung gugus dengan r (*kecrék* > *kalecrék*); ar- jika berawalan vokal (*asup* > *arasup*); ra- jika kata dasar satu engang (*cleng* > *racleng*). -um- membentuk kata kerja (*lumampah*, *sumujud*), keadaan (*gumantung*) dan sifat "seperti, berlagak" (*gumeulis*, *kumasép*); di depan vokal menjadi um- (*amis* > *umamis*). -in- membentuk pasif hasil (*tinulis*, *sinerat*), sifat "seperti" (*pinandita*), dan pada kata tugas hanya pemanis tanpa arti baru (*tinangtos*). -um- dan -in- banyak dipakai di ragam tulis, sastra dan lemes.',
		pattern: 'K + ar/al + sisa kata ; K + um + sisa kata ; K + in + sisa kata',
		examples: [
			{
				su: 'lieur > lalieur, bageur > balageur, asup > arasup, cleng > racleng',
				id: 'alomorf -al-, ar-, ra- dari -ar-',
				note: 'Dari Wikipédia Rarangkén -ar-.'
			},
			{
				su: 'lumampah, gumeulis, tinulis, sinerat',
				id: 'berjalan, berlagak cantik, tertulis, tertulis (lemes)',
				note: 'Dari Wikipédia Rarangkén -um- dan -in-. Glos "berlagak cantik" dari keterangan "*saperti nu* ...".'
			},
			{
				su: 'Barudak arulin di buruan.',
				id: 'Anak-anak bermain di halaman.',
				literal: 'b-AR-udak AR-ulin di halaman',
				note: DISUSUN
			}
		],
		level: 'kuliah',
		sources: ['kuliah-wiki-rk-ar', 'kuliah-wiki-rk-um', 'kuliah-wiki-rk-in', 'kuliah-sudaryat-2005']
	},
	{
		id: 'kuliah-rarangken-tukang',
		title: 'Rarangkén tukang (akhiran): -an, -eun, -keun, -na',
		explanation:
			'-an punya banyak arti: tempat (*kuburan*), hasil (*tulisan*, *karangan*), satuan (*kiloan*), perintah pasif "suruh supaya di-" (*bawaan*, *alaan*, *tulungan*), "jadikan" (*gedéan*, *leutikan*), "pakaikan" (*bajuan*, *calanaan*), sifat (*daékan*, *wanian*) dan bilangan (*ratusan*). -eun berarti "yang akan atau bisa di-" (*dahareun*, *bawaeun*), letak (*hareupeun*, *handapeun*), sakit karena (*cacingeun*), keadaan (*tinggaleun*, *leungiteun*), perasaan orang ketiga (*hayangeun*, *éraeun*) dan giliran (*kuringeun* = giliran saya). -keun membentuk perintah pasif seperti -kan Indonesia (*alungkeun*, *catetkeun*, *leutikkeun*, *sarungkeun*). -na menandai milik orang ketiga (*imahna*) dan berubah menjadi -ana setelah -eun, -an, -keun (*bawaeunana*) atau -nana pada *dua* dan *éta* (*duanana*, *étanana*). Kamus Élmuning juga mencatat -ing/-ning yang hanya tersisa dalam kata seperti *éstuning*.',
		pattern: 'wangun dasar + -an / -eun / -keun / -na',
		examples: [
			{
				su: 'tulisan, dahareun, hareupeun, kuringeun',
				id: 'tulisan, makanan (yang akan dimakan), di depan, giliran saya',
				note: 'Dari Wikipédia Rarangkén -an dan -eun.'
			},
			{
				su: 'bawaeunana, duanana',
				id: 'barang bawaannya, keduanya',
				note: 'Dari Wikipédia Rarangkén -na (alomorf -ana dan -nana).'
			},
			{
				su: 'Alungkeun bolana ka dieu!',
				id: 'Lemparkan bolanya ke sini!',
				note: DISUSUN
			},
			{
				su: 'Manéhna mah hayangeun, ngan éraeun.',
				id: 'Dia sebenarnya ingin, hanya malu.',
				note: 'Contoh disusun dari kata *hayangeun* dan *éraeun* di Wikipédia (-eun untuk perasaan orang ketiga).'
			}
		],
		level: 'kuliah',
		sources: [
			'kuliah-wiki-rk-an',
			'kuliah-wiki-rk-eun',
			'kuliah-wiki-rk-keun',
			'kuliah-wiki-rk-na',
			'kuliah-sudaryat-2005'
		]
	},
	{
		id: 'kuliah-rarangken-barung',
		title: 'Rarangkén barung (konfiks) dan rarangkén gabung',
		explanation:
			'Kamus Élmuning membedakan dua hal. *Rarangkén barung*: dua rarangkén dipakai bersamaan dan baru bermakna jika bersama, seperti ka-...-an dalam *kadaharan*; daftarnya ka-an, pa-an, pa-keun, pa-na, pi-an, ting-ar-, pika-, pika-eun, sa-an, sa-eun, sa-na. *Rarangkén gabung*: beberapa rarangkén ditempel bertahap dan maknanya tidak dibentuk bersama, seperti di- + pang- + N- + -keun dalam *dipangmeulikeun*. Wikipédia menyebut yang kedua "*rarangkén gabungan*". Istilah "*rarangkén bareng*" tidak ditemukan dalam sumber yang dibaca. Fungsi konfiks utama: ka-...-an untuk kata benda abstrak (*kaéndahan*), wilayah (*kacamatan*), kena tanpa sengaja (*kacopétan*) dan keadaan (*kapeutingan*); pa-...-an untuk tempat dan kumpulan (*pasawahan*, *pajagalan*) serta hal (*pausahaan*); pang-...-keun untuk "tolong lakukan untuk" (*pangmawakeun*), menjadi pa-...-keun di depan kata kerja berawalan nga- (*pangagambarkeun*); pi-...-eun untuk "calon, bakal" (*piimaheun*, *pigeuliseun*); pika-...-eun untuk "menimbulkan rasa" (*pikabungaheun*).',
		pattern: 'rarangkén hareup + wangun dasar + rarangkén tukang (dipakai bersamaan)',
		examples: [
			{
				su: 'kaéndahan, kacamatan, kacopétan, kapeutingan',
				id: 'keindahan, kecamatan, kecopetan, kemalaman',
				note: 'Dari Wikipédia Rarangkén ka--an.'
			},
			{
				su: 'piimaheun, pigeuliseun, pikabungaheun, pikasediheun',
				id: 'calon rumah, bakal cantik, menggembirakan, menyedihkan',
				note: 'Dari Wikipédia Rarangkén pi--eun dan pika--eun.'
			},
			{
				su: 'Ajat dipangmeulikeun buku ku Angga.',
				id: 'Ajat dibelikan buku oleh Angga.',
				literal: 'Ajat DI-PANG-(N)beuli-KEUN buku oleh Angga',
				note: 'Dari Kamus Élmuning (contoh rarangkén gabung dalam kalimah dwilaju).'
			},
			{
				su: 'Béjana téh pikasediheun pisan.',
				id: 'Kabarnya sangat menyedihkan.',
				note: DISUSUN
			}
		],
		level: 'kuliah',
		sources: [
			'kuliah-sudaryat-2005',
			'kuliah-wiki-rundayan',
			'kuliah-wiki-rk-ka-an',
			'kuliah-wiki-rk-pa-an',
			'kuliah-wiki-rk-pang-keun',
			'kuliah-wiki-rk-pi-eun',
			'kuliah-wiki-rk-pika-eun'
		]
	},
	{
		id: 'kuliah-morfem-rundayan',
		title: 'Morfém, cakal, dan kecap rundayan: satu dasar, puluhan kata',
		explanation:
			'*Kecap* adalah bentuk bebas terkecil yang bermakna. *Morfém bébas* bisa berdiri sendiri (*kuring*, *imah*); *morfém kauger* tidak bisa (rarangkén). *Cakal* atau *bakal kecap* adalah akar yang bermakna leksikal tetapi belum bisa berdiri sendiri dan belum jelas kelasnya (*ajar*, *gapay*, *guling*). *Kecap* asal terdiri dari satu morfém bebas; *kecap* jembar adalah hasil proses morfologis, yaitu *kecap* rundayan (berimbuhan), *rajékan* (ulang) dan *kantétan* (majemuk). *Kecap* rundayan sangat produktif: tabel Wikipédia menurunkan 86 kata dari satu kata *serat* (tulis, lemes), dengan menumpuk rarangkén. Untuk membaca kata panjang, kupas dari luar ke dalam: Kamus Élmuning memakai contoh *pangpadangagaronjakna* = pang-...-na + *padangagaronjak*. Morfém unik hanya muncul bersama morfém tertentu, misalnya *keumeuh* dalam *geuleuh keumeuh*.',
		pattern: 'kecap = (rarangkén) + wangun dasar + (rarangkén)',
		examples: [
			{
				su: 'serat > nyerat > diserat > seratan > diseratkeun > dipangnyeratkeun',
				id: 'tulis > menulis > ditulis > tulisan > dituliskan > dituliskan untuk (orang lain)',
				note: 'Dari tabel Wikipédia Kecap rundayan (nomor 1, 2, 3, 5, 15, 39).'
			},
			{
				su: 'digawé, dudupak, hampang birit',
				id: 'bekerja, menyepak-nyepak, mudah disuruh (harfiah: ringan pantat)',
				note: 'Contoh *kecap jembar* dari Kamus Élmuning; glos *dudupak* dari Ardiwinata; glos *hampang birit* "*babari dititah*" dari Kamus Élmuning.'
			},
			{
				su: 'Suratna parantos diserat ku Bapa.',
				id: 'Suratnya sudah ditulis oleh Bapak.',
				note: DISUSUN
			}
		],
		level: 'kuliah',
		sources: [
			'kuliah-sudaryat-2005',
			'kuliah-wiki-rundayan',
			'kuliah-wiki-kecap',
			'kuliah-ardiwinata-1984'
		]
	},
	{
		id: 'kuliah-rajekan',
		title: 'Kecap rajékan: dwipurwa, dwimadya, dwilingga, dwimurni, dwiréka, trilingga',
		explanation:
			'*Rajékan* adalah kata ulang. Kamus Élmuning membaginya: *rajékan* sabagian, yaitu mengulang suku awal (*dwipurwa*: *tatajong*, *hihideung*), suku tengah (*dwimadya*: *sababaraha*) atau suku akhir (*dwiwasana* atau *dwiwekas*); *rajékan* sagemblengna, yaitu mengulang seluruh kata tanpa perubahan bunyi (*dwimurni*: *imah-imah*) atau dengan perubahan bunyi (*dwiréka*: *tulas-tulis*, *tujang-tajong*); *trilingga*, diulang tiga kali dengan perubahan vokal (*dar-dér-dor*); dan *rajékan* binarung rarangkén, ulangan plus imbuhan (*diawut-awut*, *babawaan*, *sapeupeuting*). *Dwilingga* dipakai sebagai nama umum untuk ulang utuh (murni maupun réka); Wiktionary justru menaruh *dwilingga* di bawah *dwimurni*, jadi hierarki istilah berbeda antarsumber. Ardiwinata (1916) memberi banyak contoh *dwiréka* untuk gerak berulang ke sana kemari (*alak-ilik*, *gura-garo*) dan *trireka* untuk bunyi (*trangtrengtrong*, bunyi piring beradu). *Dwipurwa* bisa mengubah arti, bukan hanya mengulang: *langit* > *lalangit* (langit-langit rumah), *tangga* > *tatangga* (tetangga), *mobil* > *momobilan* (mobil mainan).',
		pattern:
			'dwipurwa: Ka + KaKa ; dwilingga: D-D ; dwiréka: D(vokal berubah)-D ; trilingga: D-D-D',
		examples: [
			{
				su: 'tajong > tatajong, sabaraha > sababaraha',
				id: 'tendang > menendang-nendang, berapa > beberapa',
				note: 'Dari Kamus Élmuning (dwipurwa dan dwimadya).'
			},
			{
				su: 'imah-imah, tulas-tulis, tujang-tajong',
				id: 'rumah-rumah, menulis berulang-ulang, menendang berulang-ulang',
				note: 'Dari Kamus Élmuning (dwilingga). Glos *tulas-tulis* dan *tujang-tajong* disusun.'
			},
			{
				su: 'langit > lalangit, tangga > tatangga, mobil > momobilan',
				id: 'langit > langit-langit rumah, tangga > tetangga, mobil > mobil mainan',
				note: 'Dari Wiktionary (rajékan dwipurwa).'
			},
			{
				su: 'alak-ilik, gura-garo',
				id: 'melihat-lihat, menggaruk-garuk',
				note: 'Dari Ardiwinata 1984 (dwiréka).'
			},
			{
				su: 'Budak téh ulin momobilan di tepas.',
				id: 'Anak itu bermain mobil-mobilan di beranda.',
				note: DISUSUN
			}
		],
		level: 'kuliah',
		sources: [
			'kuliah-sudaryat-2005',
			'kuliah-ardiwinata-1984',
			'kuliah-wiki-rajekan',
			'kuliah-wikt-dwipurwa'
		]
	},
	{
		id: 'kuliah-kantetan',
		title: 'Kecap kantétan: rakitan dalit dan rakitan anggang',
		explanation:
			'*Kecap kantétan* (kata majemuk) dibentuk dari dua unsur (*cakal* + *cakal*, *kecap* + *kecap*, atau campuran) dan punya arti sendiri. Wikipédia memberi tiga uji: *katanseselan* (tidak bisa disisipi kata lain), *katanmulangan* (urutan tidak bisa dibalik: *gedé hulu* berbeda dengan *hulu gedé*), *katanjembaran* (kedua unsur tidak bisa diperluas sendiri-sendiri, harus bersama; Wikipédia memberi *huleng jentul* > *panghuleng jentulna*, *panghulengna jentul*, *huleng pangjentulna* tanpa menjelaskan mana yang tidak lazim). Ada dua jenis: *kantétan* yang unsurnya sudah lebur sehingga artinya tidak bisa ditebak (*panonpoé*, *kacapiring*) dan *kantétan* yang arti unsurnya masih terlihat (*sangu konéng*, *kacang héjo*, *indung bapa*). Hati-hati: label "*rakitan dalit*" dan "*rakitan anggang*" dipakai terbalik antarsumber. Wikipédia menyebut yang lebur *rakitan dalit* (éksoséntris), Kamus Élmuning (teks OCR) menyebut yang lebur *kantétan anggang* tetapi di bagian lain menyamakan éndoséntris dengan *rakitan dalit*. Pegang contohnya, lalu cek istilah di buku yang dipakai dosen. Cara membentuk: *kecap* + *kecap* (*beureum panon*), *kecap* + *cakal* (*anjang sono*), *cakal* + *cakal* (*huleng jentul*, *pakan kundang*), *kecap* + morfém unik (*hésé béléké*, *bérés roés*).',
		pattern: 'unsur 1 + unsur 2 = arti baru',
		examples: [
			{
				su: 'panonpoé, kacapiring',
				id: 'matahari (harfiah: mata hari), bunga kacapiring',
				note: 'Dari Wikipédia dan Kamus Élmuning (kantétan yang unsurnya lebur).'
			},
			{
				su: 'sangu konéng, kacang héjo, indung bapa',
				id: 'nasi kuning, kacang hijau, ibu bapak',
				note: 'Dari Kamus Élmuning dan Wikipédia (arti unsur masih terlihat).'
			},
			{
				su: 'amis budi',
				id: 'ramah, murah senyum',
				note: 'Dari Wikipédia: bukan "budinya manis" tetapi *marahmay*, *someah*.'
			},
			{
				su: 'Jalma nu amis budi mah loba baturna.',
				id: 'Orang yang ramah itu banyak temannya.',
				note: DISUSUN
			}
		],
		level: 'kuliah',
		sources: ['kuliah-wiki-kantetan', 'kuliah-sudaryat-2005']
	},
	{
		id: 'kuliah-wancahan',
		title: 'Kecap wancahan: sirnaan, singgetan, tingkesan, memet',
		explanation:
			'*Kecap* wancahan adalah bentuk pendek dari kata atau ungkapan lain. Kamus Élmuning membaginya: *kecap* sirnaan, membuang sebagian fonem tanpa mengubah arti (*umilu* > *milu*, *niyata* > *nyata*, *bénzine* > *béngsin*); *kecap* singgetan, singkatan yang dibaca huruf demi huruf (RRI, jsb. = *jeung sajabana*, jst. = *jeung saterusna*); *kecap tingkesan* atau akronim, diucapkan sebagai kata (Depkes, rudal); dan bentuk yang menyatu karena bicara cepat (*atuh da* > *atuda*). *Kecap* memet mengambil suku penting dari frasa: *comro* (*oncom di jero*), *misro* (*amis di jero*), *kirata* (*dikira-kira nyata*). Wikipédia memberi contoh lisan *déwék mah* > *dékah*. Dalam teks OCR Kamus Élmuning istilah *tingkesan* dan *tangkesan* tertukar di beberapa tempat; di sini akronim = *tingkesan*, mengikuti rujukan silang "akronim > *kecap tingkesan*".',
		pattern: 'frasa > potongan suku atau huruf',
		examples: [
			{
				su: 'comro, misro, kirata',
				id: 'oncom di dalam, manis di dalam, dikira-kira nyata',
				note: 'Dari Kamus Élmuning (kecap memet).'
			},
			{
				su: 'atuh da > atuda, déwék mah > dékah',
				id: 'bentuk lisan yang menyatu karena bicara cepat',
				note: '*atuda* dari Kamus Élmuning, *dékah* dari Wikipédia.'
			},
			{
				su: 'Atuda kuring mah teu nyaho.',
				id: 'Habis, saya tidak tahu.',
				note: 'Contoh disusun; glos *atuda* "habis, soalnya" dari pengetahuan umum.'
			}
		],
		level: 'kuliah',
		sources: ['kuliah-sudaryat-2005', 'kuliah-wiki-kecap']
	},
	{
		id: 'kuliah-warna-kecap',
		title: 'Warna kecap: kecap lulugu dan kecap pancén',
		explanation:
			'Tata bahasa Sunda (Sudaryat dan Yudibrata 2007, diringkas Wikipédia) membagi kelas kata menjadi dua kelompok. *Kecap* lulugu (kata penuh) punya makna leksikal dan bisa berubah bentuk: *kecap* barang, *kecap* sulur atau gaganti, *kecap* pananya, *kecap* pagawéan, *kecap* sipat, *kecap* bilangan. *Kecap* pancén (kata tugas) punya makna gramatikal dan kelasnya tertutup: *panganteb*, *panganteur*, *panambah aspék*, *panambah modalitas*, *pangantét*, *panyambung*, *panyeluk*. Uji kelasnya: *kecap* barang bisa didahului bilangan (*lima imah*) dan *pangantét* (di Bandung); *kecap* pagawéan bisa didahului *bari* (*bari lumpat*) dan kata aspek, tetapi tidak bisa didahului *paling*; *kecap* sipat bisa didahului *leuwih* atau *mani*, diikuti *pisan*, *kacida*, *naker*, dan bisa dibentuk pang-...-na; *kecap* bilangan bisa diikuti kali (lima kali). Jumlah dan nama kelas berbeda antarbuku; label class pada kosakata situs ini memakai nama sekolah yang lebih sederhana.',
		pattern: 'kecap lulugu (barang, gaganti, pananya, pagawéan, sipat, bilangan) + kecap pancén',
		examples: [
			{
				su: 'lima imah, di Bandung',
				id: 'lima rumah, di Bandung',
				note: 'Dari Wikipédia Kekecapan: uji *kecap barang*.'
			},
			{
				su: 'leuwih ageung, mani luhur, bageur pisan',
				id: 'lebih besar, tinggi sekali, baik sekali',
				note: 'Dari Wikipédia Kekecapan: uji *kecap sipat*.'
			},
			{
				su: 'bari lumpat',
				id: 'sambil berlari',
				note: 'Dari Wikipédia Kekecapan: uji *kecap pagawéan*.'
			}
		],
		level: 'kuliah',
		sources: ['kuliah-wiki-kecap', 'kuliah-wiki-kekecapan', 'kuliah-sudaryat-2005']
	},
	{
		id: 'kuliah-kecap-pagawean',
		title: 'Kecap pagawéan: tanlaju, ékalaju, dwilaju, madialaju, dan jenis lain',
		explanation:
			'Kamus Élmuning menggolongkan kata kerja menurut kebutuhan pendampingnya: *tanlaju* (intransitif, tanpa objek: *datang*, *diuk*, *nangtung*), *ékalaju* (satu objek: *maca*, *nulis*, *ngala*), *dwilaju* (objek dan pelengkap: *ngajak*, *mangmacakeun*, *dipangmawakeun*) dan *madialaju* (semitransitif, butuh pelengkap yang tidak bisa jadi subjek pasif: *boga*, *dagang*, *diajar*, *jadi*, *tumpak*). Menurut maknanya ada kata kerja dinamis (gerak: *leumpang*; proses: *lilir*; rasa badan: *pegel*; perpindahan: *ragrag*, *hiber*; sesaat: *takol*) dan statis (*aya*, *euweuh*, *nyaho*, *diuk*). Ada juga *kecap pagawéan migawé manéh*, yaitu pelaku sekaligus kena tindakan (*moyan* berjemur, *siduru* berdiang, *sibeungeut* cuci muka), *silihbales* atau timbal balik (*paudag-udag*, *silihteuteup*) dan kata kerja kejadian alam (*hujan*, *poék*).',
		pattern:
			'J + C (tanlaju) ; J + C + O (ékalaju) ; J + C + Pa (madialaju) ; J + C + O + Pa (dwilaju)',
		examples: [
			{
				su: 'Mang Juhdi dagang béas.',
				id: 'Mang Juhdi berdagang beras.',
				literal: 'J - C (madialaju) - Pa',
				note: 'Dari Kamus Élmuning: *béas* adalah *panglengkep*, bukan *obyék*.'
			},
			{
				su: 'Angga mangmeulikeun buku keur Ajat.',
				id: 'Angga membelikan buku untuk Ajat.',
				note: 'Dari Kamus Élmuning (kalimah dwilaju).'
			},
			{
				su: 'Anggara keur moyan.',
				id: 'Anggara sedang berjemur.',
				note: 'Dari Kamus Élmuning (kecap pagawéan migawé manéh).'
			},
			{
				su: 'Ari sibeungeut téh sing bener atuh!',
				id: 'Kalau cuci muka yang benar dong!',
				note: 'Dari Kamus Élmuning.'
			}
		],
		level: 'kuliah',
		sources: ['kuliah-sudaryat-2005', 'kuliah-wiki-kecap']
	},
	{
		id: 'kuliah-kecap-gaganti',
		title: 'Kecap gaganti jalma menurut undak-usuk',
		explanation:
			'Kata ganti Sunda dibedakan menurut orang, jumlah, dan tingkat tutur. Orang pertama tunggal: *sim kuring* (lemes, resmi), *abdi* (lemes, tidak resmi), *kuring*, *déwék*, *urang* (loma), *kami* atau *kaula* (loma, "*ngaluhurkeun ajén sorangan*", meninggikan nilai diri sendiri), *aing* (kasar). Orang kedua tunggal: *bapa*, ibu dan sapaan kekerabatan lain (lemes, kepada yang dihormati), *anjeun* (lemes, kepada yang sebaya), *manéh* atau *silaing* (loma), *sia* (kasar). Orang kedua jamak: *aranjeun* (lemes), *maranéh* (loma), *hidep saréréa* (lemes, kepada yang lebih muda). Orang ketiga: *mantenna* (lemes, kepada yang sangat dihormati), *anjeunna* (lemes), *manéhna* atau *inyana* (loma); jamak *aranjeunna* dan *maranéhna*. Kata ganti milik: *pun* untuk milik sendiri yang merendah (*pun biang*, ibu saya), *tuang* untuk milik lawan bicara yang dihormati (*tuang putra*, putra Anda), dan -na. Dialek Banten punya bentuk lain (*dia*, *kumanéh* untuk "kamu"). *Kecap* panuduh wacana (diletakkan sebelum kata yang diterangkan) adalah *ieu*, *éta*, *itu*, dan *kieu*, *kitu*; *kecap* panuduh luar wacana menunjuk tempat: *dieu* (dekat), *dinya* (agak dekat), *ditu* (jauh).',
		pattern: 'jalma kahiji/kadua/katilu × tunggal/loba × lemes/loma/kasar',
		examples: [
			{
				su: 'Sim kuring baris nyarengan lumangsungna ieu acara dugi ka réngsé.',
				id: 'Saya akan menemani jalannya acara ini sampai selesai.',
				note: 'Dari Wikipédia Kecap (*sim kuring*: lemes, resmi).'
			},
			{
				su: 'Abdi wangsul ti Buah Batu, Bandung.',
				id: 'Saya pulang dari Buah Batu, Bandung.',
				note: 'Dari Wikipédia Kecap (*abdi*: lemes, tidak resmi).'
			},
			{
				su: 'Manéh mah dibéjaan téh tara ngagugu.',
				id: 'Kamu itu dikasih tahu tidak pernah menurut.',
				note: 'Dari Wikipédia Kecap (*manéh*: loma).'
			},
			{
				su: 'Hidep saréréa adi-adi bapa sing junun lamun dialajarna téh.',
				id: 'Kalian semua, adik-adik Bapak, tekunlah dalam belajar.',
				note: 'Dari Wikipédia Kecap (*hidep*: lemes kepada yang lebih muda).'
			},
			{
				su: 'pun biang, tuang putra',
				id: 'ibu saya, putra Anda',
				note: 'Dari Kamus Élmuning (kecap gaganti milik).'
			}
		],
		level: 'kuliah',
		sources: ['kuliah-wiki-kecap', 'kuliah-sudaryat-2005', 'kuliah-enwiki-banten']
	},
	{
		id: 'kuliah-pangantet-panyambung',
		title: 'Kecap pangantét (preposisi) dan kecap panyambung (konjungsi)',
		explanation:
			'*Kecap pangantét* berdiri di depan kata benda dan membentuk frasa *pangantét*: *di, dina, ka, kana, ti, tina, ku*. Kamus Élmuning memberi pasangan *di imah* dan *dina méja*, *ka dayeuh* dan *kana béca*, *ti sakola* dan *tina kulit*; dari contoh itu tampak bentuk -na (*dina, kana, tina*) dipakai untuk benda atau bahan, bukan tempat atau kota. Aturan ini disimpulkan dari contoh dan pengetahuan umum, perlu dicek. Untuk tujuan dipakai *pikeun*, *keur*, *kanggo*; untuk perbandingan *jiga*, *kawas*, *saperti*. *Kecap panyambung* dibagi: *satata*, menghubungkan unsur sederajat (*jeung*, *atawa*, *tapi*, *boh* ... *boh*), dan *sumélér*, menghubungkan klausa utama dan anak kalimat menurut hubungannya: waktu (*basa*, *sabot*, *saméméh*, *sanggeus*, *nepi ka*), syarat (*lamun*, *mun*, *upama*, *asal*), tujuan (*sangkan*, *supaya*, *ambéh*, *malar*), sebab (*sabab*, *lantaran*, *margi*, *dumeh*), konsesif (*sanajan*, *sanaos*, *najan*), akibat (*nepi ka*, *akibatna*, *balukarna*), cara (*bari*, *kalawan*), perbandingan (*asa*, *kawas*, *siga*), pengecualian (*iwal*, *kajaba*), dan "apalagi" (*boro-boro*, *bujeng-bujeng*).',
		pattern: 'pangantét + kecap barang ; klausa + panyambung + klausa',
		examples: [
			{
				su: 'di imah, dina méja, ka dayeuh, kana béca, ti sakola, tina kulit, ku kuring',
				id: 'di rumah, di (atas) meja, ke kota, ke (atas) becak, dari sekolah, dari kulit, oleh saya',
				note: 'Dari Kamus Élmuning.'
			},
			{
				su: 'Jaketna tina kulit.',
				id: 'Jaketnya dari kulit.',
				note: 'Dari Wikipédia Kalimah (kalimah pangantét).'
			},
			{
				su: 'Kuring hayang milu tapi teu boga duit.',
				id: 'Saya ingin ikut tapi tidak punya uang.',
				note: 'Dari Kamus Élmuning (panyambung satata).'
			},
			{
				su: 'Manéh pasti junun sakola lamun diajarna rajin.',
				id: 'Kamu pasti berhasil sekolah kalau belajarnya rajin.',
				note: 'Dari Wikipédia Kalimah (panyambung sumélér, hubungan syarat).'
			}
		],
		level: 'kuliah',
		sources: ['kuliah-sudaryat-2005', 'kuliah-wiki-kalimah', 'kuliah-wiki-kecap']
	},
	{
		id: 'kuliah-kecap-panambah',
		title: 'Kecap panambah: aspék, modalitas, panahap, panganteb, panangtu',
		explanation:
			'Kamus Élmuning menyebut *kecap panambah* sebagai kata tugas yang menjadi pewatas dalam frasa. Jenisnya: *panambah aspék*, menandai waktu kejadian secara objektif (*geus*, *arék*, *keur*, *ujug-ujug*); *panambah cara* atau modalitas, menandai sikap pembicara (*ulah*, *henteu*, *kudu*, *bisa*, *tangtu*, *ilahar*, *hayang*, *mugia*, *piraku*); *panahap*, menandai tingkat sifat: komparatif (*leuwih*, *langkung*, *kurang*, *kirang*), superlatif (*paling*), elatif atau sangat (*mani*, *pohara* ...-na, *kacida* ...-na, *pisan*, *naker*, *temen*, *kabina-bina*), eksesif atau terlalu (*teuing*), atenuatif atau agak (*rada*, *teu pati*, *teu patos*), intensif (*éstu*, *tétéla*, *enya-enya*), ekuatif (*sarua* ...-na), dan augmentatif (*beuki* ... *beuki*, *mingkin*); *panganteb*, penegas (*baé*, *waé*, *wé*, *ogé*, *gé*, *mah*, *téh*, *téa*); *panganteur*, pengantar kata kerja (*jung*, *gék*, *dug*); dan *panangtu*, penentu nama (*si*, *ki*, *sakadang*). Lihat juga halaman partikel dan kecap anteuran.',
		pattern: 'panambah + kecap pagawéan/sipat ; kecap sipat + panambah',
		examples: [
			{
				su: 'tétéla alus, mahal teuing, rada hésé',
				id: 'ternyata bagus, terlalu mahal, agak sulit',
				note: '*tétéla alus* dan *mahal teuing* dari Kamus Élmuning; *rada hésé* disusun.'
			},
			{
				su: 'Budak téh beuki gedé beuki goréng haté baé.',
				id: 'Anak itu makin besar makin jahat saja.',
				note: 'Dari Kamus Élmuning (*beuki* ... *beuki*).'
			},
			{
				su: 'jung nangtung, gék diuk, Sakadang Kuya',
				id: 'langsung berdiri, duduk, Si Kura-kura (tokoh dongeng)',
				note: 'Dari Kamus Élmuning (kecap panganteur dan panangtu).'
			}
		],
		level: 'kuliah',
		sources: ['kuliah-sudaryat-2005', 'kuliah-wiki-kecap']
	},
	{
		id: 'kuliah-kecap-bilangan',
		title: 'Kecap bilangan dan kata bilangan bantu (siki, hulu, leunjeur, sisir)',
		explanation:
			'Kamus Élmuning membagi *kecap bilangan*: utama (*hiji, dua, salosin, salikur, sawidak*), tahapan (*kahiji*, *katujuh*), kumpulan (*sorangan*, *duaan*, *tujuhan*), recahan (*saparapat*, *satengah*, *sapertilu*), *réndon* (*dua welas*, *tilu puluh*), *titikelan* (*sakali*, *dua kali*), *wincikan* atau distributif (*hiji-hiji*, *lima-lima*), *teu tangtu* (*réa*, *kabéh*), *gangsal* (ganjil) dan *jangkep* (genap). *Kecap bilangan panangtu* atau kata bilangan bantu menyertai benda yang dihitung: *sasiki*, *saurang*, *sahulu*. Coolsma (pasal 137) menjelaskan bahwa tiap jenis benda punya kata bantunya sendiri tetapi pemakaiannya tidak wajib; kalau tidak ada, dipakai *hiji*. Daftarnya antara lain: *sele* untuk hewan (*siki* juga dipakai, tetapi Coolsma menganggapnya kurang baik), *siki* "biji" untuk benda bulat kecil yang lalu meluas, *hulu* untuk orang dan buah seperti kelapa, *leunjeur* untuk batang bambu dan tebu, *lambar* untuk lembaran dan helai rambut, *sisir* untuk pisang, *heulay* untuk tikar, *huntu* untuk butir garam, *keureut* untuk irisan, *regot* atau *leguk* untuk tegukan. Kata *urang* tidak dipakai sebagai kata bantu, kecuali dalam pertanyaan sabaraha *urang*? Urutan: dengan kata bantu, benda biasanya di depan (*kalapa sahulu*, *papan dua bebek*). Daftar Coolsma berasal dari tahun 1904; sebagian kata bantu mungkin sudah jarang.',
		pattern: 'kecap barang + bilangan + kata bantu (kalapa lima hulu)',
		examples: [
			{
				su: 'kalapa lima hulu, awi lima leunjeur',
				id: 'lima butir kelapa, lima batang bambu',
				note: 'Dari Coolsma 1985 (pasal 137).'
			},
			{
				su: 'munding tujuh sele',
				id: 'tujuh ekor kerbau',
				note: 'Dari Coolsma 1985.'
			},
			{
				su: 'cau tilu sisir, kertas salambar, uyah sahuntu',
				id: 'tiga sisir pisang, selembar kertas, sebutir garam',
				note: 'Dari Coolsma 1985.'
			},
			{
				su: 'kahiji, duaan, saparapat, hiji-hiji',
				id: 'pertama, berdua, seperempat, satu per satu',
				note: 'Dari Kamus Élmuning.'
			},
			{
				su: 'Ema meuli cau dua sisir jeung kalapa sahulu.',
				id: 'Ibu membeli dua sisir pisang dan sebutir kelapa.',
				note: DISUSUN
			}
		],
		level: 'kuliah',
		sources: ['kuliah-coolsma-1985', 'kuliah-sudaryat-2005']
	},
	{
		id: 'kuliah-frasa',
		title: 'Frasa: éndoséntris dan éksoséntris',
		explanation:
			'Frasa adalah dua kata atau lebih yang tidak predikatif dan mengisi satu fungsi kalimat (jejer, caritaan, udagan, katerangan). Frasa éndoséntris berperilaku sama dengan salah satu unsurnya: koordinatif (unsur setara, dengan *jeung*, *tur*, *atawa*: *gancang tur bérés*), apositif (unsur kedua menjelaskan unsur pertama: *urang, bangsa Indonésia*), atributif (inti + penjelas: *budak pinter*), objéktif atau kompleméntatif (*maca koran*), konéktif (*jadi dokter*). Pada frasa atributif penjelas umumnya di belakang inti, dan bisa disisipi *nu*. Frasa éksoséntris tidak punya inti yang bisa berdiri sendiri: *ka Mesir* tidak bisa dipotong menjadi *ka* atau Mesir saja. Menurut kelas ada frasa barang (*rak sapatu*), *pagawéan* (*keur digawé*), sipat (*alus pisan*), bilangan (*sarébu lima*) dan *pangantét* (*ti Cisaga*). Kamus Élmuning juga menggolongkan frasa menurut hubungan makna antarunsur (bahan, asal, alat, hasil, milik, jumlah): *imah panggung* dan *imah kuring* berbentuk sama, tetapi yang pertama menyatakan jenis atau bahan dan yang kedua milik.',
		pattern: 'inti + penjelas (budak pinter) ; pangantét + sumbu (ti Cisaga)',
		examples: [
			{
				su: 'Indung beurang mah keur nungkulan nu geus orokan di Kampung Kubang.',
				id: 'Dukun beranak sedang menangani orang yang baru melahirkan di Kampung Kubang.',
				literal: 'frasa "indung beurang" mengisi jejer',
				note: 'Dari Wikipédia Frasa.'
			},
			{
				su: 'budak pinter, gancang tur bérés, urang, bangsa Indonésia',
				id: 'anak pintar (atributif), cepat dan beres (koordinatif), kita, bangsa Indonesia (apositif)',
				note: 'Dari Wikipédia Frasa.'
			},
			{
				su: 'Kuring rék indit ka Mesir.',
				id: 'Saya mau pergi ke Mesir.',
				literal: 'frasa éksoséntris "ka Mesir"',
				note: 'Dari Wikipédia Frasa.'
			},
			{
				su: 'imah panggung, imah kuring',
				id: 'rumah panggung, rumah saya',
				note: 'Dari Kamus Élmuning (bentuk sama, hubungan makna berbeda).'
			}
		],
		level: 'kuliah',
		sources: ['kuliah-wiki-frasa', 'kuliah-sudaryat-2005']
	},
	{
		id: 'kuliah-klausa',
		title: 'Klausa dan fungsi kalimat: jejer, caritaan, obyék, panglengkep, katerangan',
		explanation:
			'Klausa adalah gugus kata predikatif yang menjadi inti kalimat: *jejer* (subjek) + *caritaan* (predikat), boleh ditambah *obyék* atau *udagan* (objek), *panglengkep* (pelengkap) dan *katerangan* (keterangan). *Jejer* sering dihilangkan dalam kalimat majemuk, jawaban dan perintah. Sudaryat (2009) merumuskan unsur klausa sebagai predikasi, subjek dan komplementasi. *Caritaan* bisa berupa frasa barang (*Anjeunna téh guru basa Sunda*), pagawéan (*Anggara keur ngala lauk*), sipat (*Awakna jangkung lenjang*), bilangan (*Sapatuna tujuh rampasan*), atau pangantét (*Pun biang mah ka pasar*); jadi kalimat Sunda tidak butuh kata "adalah". *Obyék* bisa menjadi *jejer* dalam kalimat pasif, *panglengkep* tidak (*dagang béas*). Sudaryat juga membedakan subjek psikologis (topik, sering ditandai *téh*), subjek gramatikal, dan subjek logis (pelaku). Urutan baku adalah *jejer* lalu *caritaan* (*susun baku*), tetapi *caritaan* sering didahulukan untuk penekanan (*susun mulang*).',
		pattern: '(Kat) + J + C + (O/Pa) + (Kat)',
		examples: [
			{
				su: 'Kuring ngala lauk kamari.',
				id: 'Saya mengambil ikan kemarin.',
				literal: 'J - C - O - Kat',
				note: 'Dari Kamus Élmuning (adegan kalimah).'
			},
			{
				su: 'Mang Ewo téh ti Ciamis.',
				id: 'Mang Ewo itu dari Ciamis.',
				literal: 'caritaan berupa frasa pangantét',
				note: 'Dari Sudaryat 2009.'
			},
			{
				su: 'Mobil manéhna téh, radiona aya nu maling.',
				id: 'Mobilnya itu, radionya ada yang mencuri.',
				literal: 'subjek psikologis, subjek gramatikal, subjek logis',
				note: 'Dari Sudaryat 2009.'
			},
			{
				su: 'Gering ripuh Imas téh.',
				id: 'Sakit parah si Imas itu.',
				literal: 'C - J (susun mulang)',
				note: 'Dari Kamus Élmuning.'
			}
		],
		level: 'kuliah',
		sources: [
			'kuliah-sudaryat-2009-klausa',
			'kuliah-sudaryat-2005',
			'kuliah-wiki-klausa',
			'kuliah-wikt-jejer'
		]
	},
	{
		id: 'kuliah-kalimah-salancar-ngantet',
		title: 'Kalimah salancar dan kalimah ngantét (satata, sumélér, campuran)',
		explanation:
			'*Kalimah salancar* (kalimat tunggal) terdiri dari satu klausa bebas: *basajan* jika hanya J C (O/Pa), *jembar* jika ditambah keterangan. *Kalimah ngantét* (kalimat majemuk) terdiri dari dua klausa atau lebih. *Ngantét satata* menggabungkan klausa sederajat, dengan hubungan jumlahan (*jeung*, *sarta*, *tur*, *boh* ... *boh*), *lalawanan* (*tapi*, *ngan*, *padahal*, *sedengkeun*, *ari*), pilihan (*atawa*, *atanapi*), *tumuluy* (*tuluy*, *teras*), *sinambung* (*beuki* ... *beuki*) dan *panandes* (*malah*, *samalah*). *Ngantét sumélér* terdiri dari *klausa lulugu* (induk kalimat) dan *klausa sélér* (anak kalimat), dengan hubungan waktu, syarat, tujuan, perbandingan, sebab, akibat, cara, kenyataan, penjelas (*yén*), atributif (*anu*) dan konsesif (*sanajan*). Mana yang jadi induk bergantung pada apa yang mau ditonjolkan. *Kalimah ngantét campuran* memuat keduanya. *Kalimah tingkesan* menghilangkan bagian yang sama (*Manéhna maca bari udud*).',
		pattern: 'salancar: (Kat) J C (O/Pa) (Kat) ; ngantét: klausa + panyambung + klausa',
		examples: [
			{
				su: 'Manéhna diuk di korsi, kuring nangtung sisi jandéla.',
				id: 'Dia duduk di kursi, saya berdiri di sisi jendela.',
				note: 'Dari Kamus Élmuning (ngantét satata tanpa panyambung).'
			},
			{
				su: 'Lanceukna jangkung, tapi ari adina mah pendék.',
				id: 'Kakaknya tinggi, tetapi adiknya pendek.',
				note: 'Dari Kamus Élmuning (satata lalawanan).'
			},
			{
				su: 'Kuring keuna ku panyakit saprak jalan-jalan ka Talaga Bodas.',
				id: 'Saya terkena penyakit sejak jalan-jalan ke Talaga Bodas.',
				note: 'Dari Wikipédia Kalimah (sumélér, hubungan waktu).'
			},
			{
				su: 'Awéwé anu maké baju batik téh geulis kacida.',
				id: 'Perempuan yang memakai baju batik itu cantik sekali.',
				note: 'Dari Wikipédia Kalimah (klausa sélér atributif dengan anu).'
			},
			{
				su: 'Manéhna téh henteu ngan ukur bageur, malah balabah deuih.',
				id: 'Dia tidak hanya baik, bahkan juga dermawan.',
				note: 'Dari Kamus Élmuning (satata panandes).'
			}
		],
		level: 'kuliah',
		sources: ['kuliah-wiki-kalimah', 'kuliah-sudaryat-2005']
	},
	{
		id: 'kuliah-kalimah-fungsi',
		title: 'Kalimah wawaran, pananya, paréntah, dan panyeluk',
		explanation:
			'Menurut fungsinya ada *kalimah wawaran* (memberi tahu, ditutup titik), *kalimah pananya*, *kalimah paréntah* dan *kalimah panyeluk*. Wikipédia memberi lima cara membuat pertanyaan: ubah *lentong* (intonasi); tambah *naha enya* di depan; balik urutan J C menjadi C J; pakai kata tanya (*saha*, *naon*, *iraha*, di mana, *kumaha*, *naha*, *sabaraha*) di depan atau di belakang; atau tambah *lain*? (lemes: *sanés*?) di akhir. *Kalimah paréntah* punya banyak subjenis: *panitah*, menyuruh (*cik*, *cing*, *punten*); *pangajak*, mengajak (*hayu*, *yu*, *mangga*); *panyaram*, melarang (*ulah*, *entong*, *teu meunang*); *pangjurung*, mendorong segera (*geura*, *gancang*, *buru*); *pangwawadi*, menyarankan (*alusna*, *hadéna*, *sawadina*); *panggeuri*, memohon dengan lirih (*emh*, *cing atuh*); dan *pangharepan*, harapan (*mugi*, *muga-muga*). Kalimah panyeluk mengungkapkan emosi (*Euleuh*, ...), memanggil (*Asep*!), atau salam (*Wilujeng énjing*! *Sampurasun*!). Wikipédia memasukkan *pangharepan* ke *kalimah paréntah*, Kamus Élmuning memisahkannya.',
		pattern: 'pananya: lentong / naha enya + ... / C J / kecap pananya / ..., lain?',
		examples: [
			{
				su: 'Naha enya baheula Habibie téh présidén?',
				id: 'Benarkah dulu Habibie itu presiden?',
				note: 'Dari Wikipédia Kalimah (pananya dengan *naha enya*).'
			},
			{
				su: 'Baheula Habibie téh présidén di Indonésia, sanés?',
				id: 'Dulu Habibie itu presiden di Indonesia, bukan?',
				note: 'Dari Wikipédia Kalimah (*sanés*, bentuk hormat dari *lain*).'
			},
			{
				su: 'Cing, pangmeulikeun roko, Jang!',
				id: 'Coba, tolong belikan rokok, Jang!',
				note: 'Dari Kamus Élmuning (kalimah panitah).'
			},
			{
				su: 'Entong garandéng teuing, Bapa nuju kulem!',
				id: 'Jangan terlalu berisik, Bapak sedang tidur!',
				note: 'Dari Kamus Élmuning (kalimah panyaram).'
			},
			{
				su: 'Sawadina mah Sadérék téh lapor heula ka pupuhu!',
				id: 'Sebaiknya Saudara lapor dulu ke ketua!',
				note: 'Dari Kamus Élmuning (kalimah pangwawadi).'
			},
			{
				su: 'Euleuh, aya ku pinter éta budak téh!',
				id: 'Wah, pintar sekali anak itu!',
				note: 'Dari Kamus Élmuning (kalimah panyeluk).'
			}
		],
		level: 'kuliah',
		sources: ['kuliah-wiki-kalimah', 'kuliah-sudaryat-2005']
	},
	{
		id: 'kuliah-kalimah-pasif',
		title: 'Ragam kalimah pasif (kalimah dipigawé)',
		explanation:
			'Dalam *kalimah dipigawé jejer* menjadi penderita (*pangrandap*). Bentuknya lebih beragam daripada di- Indonesia: (1) di- dengan pelaku *ku*: *Daging dibeuli ku Titi*; bisa digabung -keun atau -an (*diseratkeun*, *diseratan*) dan -ar- untuk pelaku banyak (*dibaraca*). (2) ka-: tidak sengaja (*katincak*) atau "bisa di-" (*kabaca*, *kabawa*). (3) ti-: kejadian tidak sengaja pada diri pelaku (*tidagor*, *titajong*). (4) ka-...-an: kena sesuatu tanpa sengaja (*kacopétan*, *kadiukan*). (5) -in-: pasif hasil dalam ragam tulis (*tinulis*, *sinerat*). (6) dipang-...-keun: pasif kalimat dwilaju, "dibuatkan untuk" (*dipangmeulikeun*). (7) pada-: dikenai banyak orang (*padamelong*). (8) Perintah pasif tanpa di-: *bawaan*, *alungkeun*. Pelaku dengan *ku* juga bisa diletakkan di depan: *Ku manéhna mobil téh dibawa ka kota* (Sudaryat 2009).',
		pattern: 'J (pangrandap) + di-/ka-/ti-/-in-/ka-...-an + C + (ku + palaku)',
		examples: [
			{
				su: 'Daging dibeuli ku Titi.',
				id: 'Daging dibeli oleh Titi.',
				note: 'Dari Wikipédia Kalimah (pasif dari Titi meuli daging).'
			},
			{
				su: 'Buku keur dibaraca ku barudak.',
				id: 'Buku sedang dibaca oleh anak-anak.',
				literal: 'di- + b-AR-aca (pelaku banyak)',
				note: 'Dari Kamus Élmuning (kalimah dipigawé).'
			},
			{
				su: 'Ku manéhna mobil téh dibawa ka kota.',
				id: 'Oleh dia mobil itu dibawa ke kota.',
				note: 'Dari Sudaryat 2009.'
			},
			{
				su: 'katincak, tidagor, kacopétan, tinulis, padamelong',
				id: 'terinjak, terantuk, kecopetan, tertulis, dipandangi banyak orang',
				note: 'Kata dari Wikipédia (ka-, ti-, ka--an, -in-, pada-); glos *tidagor* "terantuk" dari pengetahuan umum.'
			},
			{
				su: 'Kuring kacopétan di pasar.',
				id: 'Saya kecopetan di pasar.',
				note: DISUSUN
			}
		],
		level: 'kuliah',
		sources: [
			'kuliah-wiki-kalimah',
			'kuliah-sudaryat-2005',
			'kuliah-sudaryat-2009-klausa',
			'kuliah-wiki-rk-di',
			'kuliah-wiki-rk-ka',
			'kuliah-wiki-rk-ti',
			'kuliah-wiki-rk-ka-an',
			'kuliah-wiki-rk-in',
			'kuliah-wiki-rk-pada',
			'kuliah-wiki-rundayan'
		]
	},
	{
		id: 'kuliah-dialek',
		title: 'Perbedaan dialek: Priangan, Banten, Indramayu, dan basa wewengkon lain',
		explanation:
			"Wikipedia membagi dialek Sunda menurut wilayah: Baduy; barat (Banten, Bogor bagian barat); utara (Bogor, pesisir barat laut); selatan atau Priangan (Sukabumi, Cianjur, Bandung, Sumedang, Garut, Tasikmalaya); tengah timur (Cirebon, Majalengka, Indramayu selatan); timur laut (Kuningan, Brebes); tenggara (Ciamis, Pangandaran, Banjar, Cilacap). Priangan menjadi dasar bahasa sekolah (*basa lulugu*). Dialek Banten tidak memakai tingkat tutur dan punya kosakata sendiri: *jasa* (*pisan*), *gati* (*hésé*), *kotok* (*hayam*), *dangdeur* (*sampeu*), *noong* (*nénjo*), *kuari* (*ayeuna*), *endung* (*embung*), *dia* atau *kumanéh* (*manéh*). Dialek Indramayu (Akhmad dan Hidayana 2025) menghilangkan [h] di awal, tengah, akhir kata (*arep* untuk *hareup*, *ketu'u* untuk *katuhu*, *uya* untuk *uyah*) dan tidak mengenal [eu] (*burum* untuk *beureum*, *siun* untuk *sieun*), memakai -é/-né untuk -na, -kun untuk -keun, dan nge- untuk nga-. Kamus Élmuning mencatat kata *wewengkon* seperti *sumbaha* (Bogor, *sorabi*), *ambrin* (Ciamis, *béak*), *dekung* (Cirebon, *tuur*), *engkin* (Sukabumi, *engké*), *endék* (Sumedang, *arék*). Bahkan antardesa ada beda bunyi: Heryadi (2014) mencatat di Majalaya *nagasari* > *ganasari* (metatesis), bubur ayam > *bubur hayam* (protesis), *comro* > *combro* (epentesis), *cam cauh* > *cam cau* (apokop), dan memakai ambang dialektometri: beda 21-30% dianggap beda ragam wicara, 51-80% beda dialek.",
		examples: [
			{
				su: 'Jeuh aing mah endung jasa jadi doang jelma nu kedul!',
				id: 'Aku benar-benar tidak mau jadi orang yang malas!',
				note: 'Dialek Banten, dari Wikipedia Banten Sundanese. Kata *doang* di sini diberi arti "seperti" di tabel kosakata Wikipedia yang sama, tetapi perannya dalam kalimat ini tidak dijelaskan; terjemahan mengikuti terjemahan Inggris Wikipedia.'
			},
			{
				su: 'Ah urang mah embung pisan jadi jelema nu ngedul téh.',
				id: 'Aku benar-benar tidak mau jadi orang yang malas.',
				note: 'Versi Priangan dari kalimat yang sama, dari Wikipedia Banten Sundanese.'
			},
			{
				su: 'Téh, deuk ngakan teu?',
				id: 'Kak, mau makan tidak?',
				note: 'Dialek Banten; versi Priangan: *Téh, rék baranghakan moal*? (Wikipedia). Di sini *téh* = kakak perempuan.'
			},
			{
				su: 'arep, untu, burum, siun',
				id: 'depan, gigi, merah, takut (Priangan: hareup, huntu, beureum, sieun)',
				note: 'Dialek Indramayu, dari Akhmad dan Hidayana 2025.'
			},
			{
				su: 'asalé, artiné',
				id: 'asalnya, artinya (Priangan: asalna, artina)',
				note: 'Dialek Indramayu, dari Akhmad dan Hidayana 2025.'
			}
		],
		level: 'kuliah',
		sources: [
			'kuliah-enwiki-sundanese',
			'kuliah-enwiki-banten',
			'kuliah-wiki-basa-sunda',
			'kuliah-metahum-2025-indramayu',
			'kuliah-heryadi-2014-majalaya',
			'kuliah-sudaryat-2005'
		]
	},
	{
		id: 'kuliah-tatakrama-ragam',
		title: 'Tatakrama basa: hormat, loma, kasar, dan arah hormat',
		explanation:
			'Ragam basa dipilih menurut tiga pihak: yang berbicara, yang diajak bicara, dan yang dibicarakan. Menurut Wikipedia, dulu dikenal enam tingkat (kasar, sedeng, lemes, lemes pisan, kasar pisan, panengah); Kongres Basa Sunda 1988 di Cipayung, Bogor, menyederhanakannya menjadi *basa hormat* dan *basa loma*, dan mengganti istilah undak-usuk dengan *tatakrama basa* karena undak-usuk dianggap membedakan status sosial, sedangkan tatakrama dimaksudkan untuk saling menghormati. *Basa kasar* (*garihal*, *cohag*) dipakai saat marah atau kepada hewan dan tidak termasuk tatakrama. Kunci sistemnya: kata lemes dibagi dua arah. Lemes *keur ka sorangan* merendahkan diri sendiri (*Abdi badé wangsul heula*), lemes *keur ka batur* meninggikan orang lain (*Bapa Bupati badé sumping*). Kesalahan umum pemula adalah memakai kata hormat untuk diri sendiri. Contoh tiga bentuk: *imah* (loma), *rorompok* (rumah sendiri, lemes), *bumi* (rumah orang lain, lemes). *Basa panengah* dipakai pada hubungan canggung, misalnya orang tua kepada orang muda yang berpangkat. *Basa lemes dusun* adalah bentuk lemes buatan setempat yang meniru pola (*agama* > *agami*). Dialek Banten tidak memakai tingkat tutur. Buku Polemik Undak Usuk Basa merekam usul Ajip Rosidi menghapus undak-usuk karena feodal, dan pandangan bahwa tatakrama tetap perlu untuk saling menghargai.',
		examples: [
			{
				su: 'Abdi badé wangsul heula, wios énjing dongkap deui.',
				id: 'Saya pulang dulu, biar besok datang lagi.',
				note: 'Dari Kamus Élmuning (lemes keur ka sorangan).'
			},
			{
				su: 'Kuring rék balik heula, keun isukan datang deui.',
				id: 'Saya pulang dulu, nanti besok datang lagi.',
				note: 'Dari Kamus Élmuning (versi loma kalimat yang sama).'
			},
			{
				su: 'Saurna Bapa Bupati téh badé sumpingna dinten ieu?',
				id: 'Katanya Bapak Bupati akan datang hari ini?',
				note: 'Dari Kamus Élmuning (lemes keur ka batur).'
			},
			{
				su: 'Mang, iraha rék mulang téh?',
				id: 'Mang, kapan mau pulang?',
				note: 'Dari Kamus Élmuning (basa panengah).'
			},
			{
				su: 'imah, rorompok, bumi',
				id: 'rumah (loma), rumah saya (lemes), rumah Anda atau orang lain (lemes)',
				note: 'Dari Wikipedia Sundanese language.'
			}
		],
		level: 'kuliah',
		sources: [
			'kuliah-wiki-tatakrama',
			'kuliah-enwiki-sundanese',
			'kuliah-sudaryat-2005',
			'kuliah-wiki-polemik',
			'kuliah-enwiki-banten'
		]
	},
	{
		id: 'kuliah-harti',
		title: 'Harti: relasi makna, perubahan makna, dan pakeman basa',
		explanation:
			'Kamus Élmuning membedakan *harti léksikal* (makna kata seperti di kamus) dan *harti gramatikal* (makna yang muncul dari pertemuan unsur, misalnya dari *rarangkén*), serta *harti saujratna* (denotatif, langsung) dan *harti injeuman* (konotatif, kiasan). Relasi makna: *kecap saharti* (sinonim: *beunghar* = *jegud* = *sugih*), *kecap sabalikna* (antonim: *beurang* x *peuting*), *kecap sangaran* (homonim: *manah* "hati" dan *manah* "memanah"), *kecap sasora* (homofon: *bang* x bank), *kecap sawangun* (homograf), *kecap sawengku* (hiponim: *malati*, *campaka*, dahlia termasuk kembang), *kecap anékaharti* (polisemi: *korban* = *wadal*, barang persembahan, orang yang menderita, orang yang celaka). Parobahan harti: *ngajembaran* (meluas: *bapa* dari "ayah" menjadi juga sapaan lelaki terhormat), *ngaheureutan* (menyempit: *sarjana* dari "orang berilmu" menjadi gelar perguruan tinggi), *ngaluhuran* (ameliorasi), *ngahandapan* (peyorasi), *matukeurkeun* (sinestesia). *Pakeman basa*: *babasan* adalah frasa tetap dengan arti kiasan (*hampang birit* = mudah disuruh), *paribasa* adalah kalimat tetap yang berisi perbandingan hidup, *kekecapan* adalah ungkapan tetap tanpa arti kiasan.',
		examples: [
			{
				su: 'beunghar = jegud = sugih',
				id: 'kaya (sinonim)',
				note: 'Dari Kamus Élmuning (kecap saharti).'
			},
			{
				su: 'manah',
				id: '1) hati (lemes); 2) memanah',
				note: 'Dari Kamus Élmuning (kecap sangaran).'
			},
			{
				su: 'bapa',
				id: '1) ayah; 2) sapaan untuk lelaki yang pantas dihormati',
				note: 'Dari Kamus Élmuning (ngajembaran).'
			},
			{
				su: 'sarjana',
				id: '1) orang yang luas ilmunya; 2) gelar dari perguruan tinggi',
				note: 'Dari Kamus Élmuning (ngaheureutan).'
			},
			{
				su: 'Cikaracak ninggang batu, laun-laun jadi legok.',
				id: 'Tetesan air menimpa batu, lama-lama batu itu cekung.',
				note: 'Paribasa dari Kamus Élmuning; maksudnya usaha kecil yang tekun lama-lama berhasil (pengetahuan umum).'
			}
		],
		level: 'kuliah',
		sources: ['kuliah-sudaryat-2005', 'kuliah-wiki-kekecapan']
	}
];

export const kuliahVocab: VocabTheme[] = [
	{
		id: 'kuliah-istilah-sora-kecap',
		title: 'Istilah tata sora dan tata kecap (fonologi dan morfologi)',
		level: 'kuliah',
		description:
			'Istilah linguistik Sunda untuk bunyi dan pembentukan kata, dengan padanan Indonesia, terutama dari Kamus Élmuning Basa Sunda (Sudaryat 2005).',
		items: [
			{
				su: 'tata sora',
				id: 'fonologi, tata bunyi',
				register: 'netral',
				class: 'barang',
				note: 'Nama mata kuliah di UPI (Tata Sora Basa Sunda). Wikipédia: *tata sora* meliputi fonétik dan fonémik.'
			},
			{
				su: 'foném',
				id: 'fonem',
				register: 'netral',
				class: 'barang',
				note: 'Bentuk bahasa terkecil yang membedakan arti (Kamus Élmuning).'
			},
			{
				su: 'fonémik',
				id: 'fonemik',
				register: 'netral',
				class: 'barang',
				note: 'Bagian fonologi yang meneliti pola bunyi atau fonem (Kamus Élmuning).'
			},
			{
				su: 'vokal',
				id: 'vokal',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Vokal dina basa Sunda aya tujuh.',
					id: 'Vokal dalam bahasa Sunda ada tujuh.',
					note: 'Disusun dari keterangan Kamus Élmuning.'
				},
				note: 'Istilah lama: *aksara hirup* (Kamus Élmuning).'
			},
			{
				su: 'konsonan',
				id: 'konsonan',
				register: 'netral',
				class: 'barang',
				note: 'Istilah lama: *aksara paéh* (Kamus Élmuning).'
			},
			{
				su: 'engang',
				id: 'suku kata',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Kecap budak diwangun ku dua engang: bu-dak.',
					id: 'Kata budak terdiri atas dua suku kata: bu-dak.',
					note: DISUSUN
				},
				note: 'Kamus Élmuning. *Engang mimiti, panengah, panungtung* = suku awal, tengah, akhir.'
			},
			{
				su: 'adegan engang',
				id: 'struktur suku kata',
				register: 'netral',
				class: 'barang',
				note: 'Pola V, VK, KV, KVK, KKV dan seterusnya (Kamus Élmuning).'
			},
			{
				su: 'kluster',
				id: 'gugus konsonan',
				register: 'netral',
				class: 'barang',
				note: 'Disebut juga konsonan *réndon*; dua konsonan atau lebih dalam satu suku kata, misalnya pr dalam *pra-ja* (Kamus Élmuning).'
			},
			{
				su: 'diftong',
				id: 'diftong',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning membedakan diftong *naék* dan diftong turun.'
			},
			{
				su: 'lentong',
				id: 'intonasi',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Kalimah pananya bisa dijieun ku cara ngarobah lentong.',
					id: 'Kalimat tanya bisa dibuat dengan mengubah intonasi.',
					note: 'Disusun dari keterangan Wikipédia Kalimah.'
				},
				note: 'Kamus Élmuning.'
			},
			{
				su: 'randegan',
				id: 'jeda',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning: jeda, kesenyapan, sendi.'
			},
			{
				su: 'tata kecap',
				id: 'morfologi, tata kata',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'morfém',
				id: 'morfem',
				register: 'netral',
				class: 'barang',
				note: 'Bentuk gramatikal terkecil yang bermakna (Kamus Élmuning).'
			},
			{
				su: 'morfém bébas',
				id: 'morfem bebas',
				register: 'netral',
				class: 'barang',
				note: 'Bisa berdiri sendiri: *kuring*, *boga*, *imah* (Kamus Élmuning).'
			},
			{
				su: 'morfém kauger',
				id: 'morfem terikat',
				register: 'netral',
				class: 'barang',
				note: 'Tidak bisa berdiri sendiri, misalnya *rarangkén* (Kamus Élmuning).'
			},
			{
				su: 'alomorf',
				id: 'alomorf',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'm-, n-, ng-, ny-, nga- jeung nge- téh alomorf tina rarangkén N-.',
					id: 'm-, n-, ng-, ny-, nga- dan nge- adalah alomorf dari imbuhan N-.',
					note: 'Disusun dari keterangan Kamus Élmuning (entri morf dan alomorf).'
				},
				note: 'Kamus Élmuning.'
			},
			{
				su: 'cakal',
				id: 'akar kata, prakategorial',
				register: 'netral',
				class: 'barang',
				note: 'Disebut juga *bakal kecap* atau morfém dasar; contoh *ajar*, *gapay*, *guling* (Kamus Élmuning).'
			},
			{
				su: 'kecap asal',
				id: 'kata dasar',
				register: 'netral',
				class: 'barang',
				note: 'Kata satu morfém yang belum diolah (Kamus Élmuning).'
			},
			{
				su: 'kecap jembar',
				id: 'kata kompleks (berimbuhan, ulang, atau majemuk)',
				register: 'netral',
				class: 'barang',
				note: 'Hasil proses morfologis: *digawé*, *dudupak*, *hampang birit* (Kamus Élmuning). Padanan Indonesia disusun dari definisinya.'
			},
			{
				su: 'wangun dasar',
				id: 'bentuk dasar',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning; Wikipédia memakainya dalam tabel rarangkén.'
			},
			{
				su: 'kecap rundayan',
				id: 'kata berimbuhan, kata turunan',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Ditulis, tinulis, jeung tulisan téh kecap rundayan.',
					id: 'Ditulis, tinulis, dan tulisan adalah kata berimbuhan.',
					note: 'Disusun dari contoh Kamus Élmuning.'
				},
				note: 'Kamus Élmuning dan Wikipédia.'
			},
			{
				su: 'rarangkén',
				id: 'imbuhan, afiks',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning. Kata yang sama juga berarti tanda vokal atau konsonan dalam aksara Sunda (lihat tema aksara).'
			},
			{
				su: 'rarangkén hareup',
				id: 'awalan, prefiks',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'rarangkén tengah',
				id: 'sisipan, infiks',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'rarangkén tukang',
				id: 'akhiran, sufiks',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'rarangkén barung',
				id: 'konfiks',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning: dipakai bersama, contoh ka-...-an dalam *kadaharan*.'
			},
			{
				su: 'rarangkén gabung',
				id: 'gabungan imbuhan',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning: *dipangmeulikeun*. Wikipédia menyebutnya *rarangkén gabungan*.'
			},
			{
				su: 'ngararangkénan',
				id: 'mengimbuhi, afiksasi',
				register: 'netral',
				class: 'pagawéan',
				note: 'Kamus Élmuning: menempelkan rarangkén pada bentuk dasar.'
			},
			{
				su: 'kecap rajékan',
				id: 'kata ulang',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning dan Wikipédia.'
			},
			{
				su: 'ngarajék',
				id: 'mengulang, reduplikasi',
				register: 'netral',
				class: 'pagawéan',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'dwipurwa',
				id: 'pengulangan suku awal',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Tatajong téh rajékan dwipurwa tina tajong.',
					id: 'Tatajong adalah kata ulang suku awal dari tajong.',
					note: 'Disusun dari contoh Kamus Élmuning.'
				},
				note: 'Sanskerta dwi "dua" + purwa "awal" (Kamus Élmuning).'
			},
			{
				su: 'dwimadya',
				id: 'pengulangan suku tengah',
				register: 'netral',
				class: 'barang',
				note: '*sabaraha* > *sababaraha* (Kamus Élmuning, Wikipédia). Teks OCR menulis *dwimadia* di satu tempat.'
			},
			{
				su: 'dwilingga',
				id: 'pengulangan seluruh bentuk dasar',
				register: 'netral',
				class: 'barang',
				note: 'Mencakup *dwimurni* dan *dwiréka* (Kamus Élmuning); Wiktionary menaruhnya di bawah *dwimurni*.'
			},
			{
				su: 'dwimurni',
				id: 'pengulangan utuh tanpa perubahan bunyi',
				register: 'netral',
				class: 'barang',
				note: '*budak-budak*, *imah-imah* (Kamus Élmuning).'
			},
			{
				su: 'dwiréka',
				id: 'pengulangan utuh dengan perubahan bunyi',
				register: 'netral',
				class: 'barang',
				note: '*tulas-tulis*, *tujang-tajong* (Kamus Élmuning); *alak-ilik* (Ardiwinata).'
			},
			{
				su: 'trilingga',
				id: 'pengulangan tiga kali',
				register: 'netral',
				class: 'barang',
				note: '*dar-dér-dor* (Kamus Élmuning); Ardiwinata menyebutnya *trireka*.'
			},
			{
				su: 'kecap kantétan',
				id: 'kata majemuk',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Panonpoé jeung kacapiring téh kecap kantétan.',
					id: 'Panonpoé dan kacapiring adalah kata majemuk.',
					note: 'Disusun dari contoh Kamus Élmuning.'
				},
				note: 'Kamus Élmuning dan Wikipédia. Prosesnya disebut *ngantétkeun* (komposisi).'
			},
			{
				su: 'kecap wancahan',
				id: 'singkatan, bentuk pendek',
				register: 'netral',
				class: 'barang',
				note: 'Mencakup *kecap sirnaan*, *singgetan*, *tingkesan* (akronim) dan *memet* (Kamus Élmuning).'
			},
			{
				su: 'kecap serepan',
				id: 'kata serapan',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning memberi contoh dari Arab (*abdi*, *korsi*), Jawa (*bisa*, *kulem*), Belanda (*béngkél*, *duit*), Sanskerta (*agama*, *bumi*). Bahwa *abdi* dari Arab adalah pendapat kamus itu.'
			}
		],
		sources: [
			'kuliah-sudaryat-2005',
			'kuliah-wiki-fonologi',
			'kuliah-wiki-rundayan',
			'kuliah-wiki-kalimah',
			'kuliah-wiki-rajekan',
			'kuliah-ardiwinata-1984',
			'kuliah-upi-kurikulum'
		]
	},
	{
		id: 'kuliah-istilah-kalimah-harti',
		title: 'Istilah tata kalimah dan tata harti (sintaksis dan semantik)',
		level: 'kuliah',
		description:
			'Istilah untuk frasa, klausa, kalimat dan makna yang dipakai buku tata bahasa Sunda, dengan padanan Indonesia.',
		items: [
			{
				su: 'tata kalimah',
				id: 'sintaksis, tata kalimat',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning; Wikipédia Tata kalimah.'
			},
			{
				su: 'frasa',
				id: 'frasa',
				register: 'netral',
				class: 'barang',
				note: 'Dua kata atau lebih yang tidak predikatif (Kamus Élmuning, Wikipédia Frasa).'
			},
			{
				su: 'klausa',
				id: 'klausa',
				register: 'netral',
				class: 'barang',
				note: 'Inti kalimat yang predikatif: *jejer* + *caritaan* (Kamus Élmuning).'
			},
			{
				su: 'kalimah',
				id: 'kalimat',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'jejer',
				id: 'subjek',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Dina kalimah "Manéhna gering", jejerna nyaéta manéhna.',
					id: 'Dalam kalimat "Dia sakit", subjeknya adalah dia.',
					note: 'Disusun dari contoh Kamus Élmuning.'
				},
				note: 'Kamus Élmuning; Wiktionary. Singkatan J.'
			},
			{
				su: 'caritaan',
				id: 'predikat',
				register: 'netral',
				class: 'barang',
				note: 'Bagian yang menyatakan apa yang dikatakan tentang jejer; singkatan C (Kamus Élmuning). Juga berarti "omongan" (Wikipédia -an).'
			},
			{
				su: 'obyék',
				id: 'objek',
				register: 'netral',
				class: 'barang',
				note: 'Bisa menjadi jejer kalimat pasif; singkatan O (Kamus Élmuning).'
			},
			{
				su: 'udagan',
				id: 'objek (istilah lain)',
				register: 'netral',
				class: 'barang',
				note: 'Wiktionary mendaftarnya sejajar dengan *jejer*, *caritaan*, *katerangan*; Kamus Élmuning memakai singkatan U untuk *udagan*.'
			},
			{
				su: 'panglengkep',
				id: 'pelengkap',
				register: 'netral',
				class: 'barang',
				note: 'Singkatan Pa; *béas* dalam *dagang béas* (Kamus Élmuning).'
			},
			{
				su: 'katerangan',
				id: 'keterangan',
				register: 'netral',
				class: 'barang',
				note: 'Bagian tambahan kalimat; singkatan Kat (Kamus Élmuning).'
			},
			{
				su: 'frasa éndoséntris',
				id: 'frasa endosentris',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Frasa, Kamus Élmuning.'
			},
			{
				su: 'frasa éksoséntris',
				id: 'frasa eksosentris',
				register: 'netral',
				class: 'barang',
				note: 'Contoh *ka Mesir, ti Cisaga* (Wikipédia Frasa).'
			},
			{
				su: 'frasa pangantét',
				id: 'frasa preposisional',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Frasa; Kamus Élmuning.'
			},
			{
				su: 'klausa lulugu',
				id: 'klausa utama, induk kalimat',
				register: 'netral',
				class: 'barang',
				note: 'Disebut juga *indung kalimah* (Kamus Élmuning).'
			},
			{
				su: 'klausa sélér',
				id: 'klausa bawahan, anak kalimat',
				register: 'netral',
				class: 'barang',
				note: 'Disebut juga *anak kalimah* (Kamus Élmuning).'
			},
			{
				su: 'kalimah salancar',
				id: 'kalimat tunggal',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning, Wikipédia Kalimah.'
			},
			{
				su: 'kalimah ngantét',
				id: 'kalimat majemuk',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Basa kuring maca koran, adi kuring nulis surat.',
					id: 'Ketika saya membaca koran, adik saya menulis surat.',
					note: 'Dari Kamus Élmuning (contoh *kalimah ngantét*).'
				},
				note: 'Kamus Élmuning, Wikipédia Kalimah.'
			},
			{
				su: 'kalimah wawaran',
				id: 'kalimat berita, deklaratif',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'kalimah pananya',
				id: 'kalimat tanya, interogatif',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'kalimah paréntah',
				id: 'kalimat perintah, imperatif',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning; subjenis *panitah*, *pangajak*, *panyaram*, *pangjurung*, dan lainnya.'
			},
			{
				su: 'kalimah panyeluk',
				id: 'kalimat seru',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'kalimah dipigawé',
				id: 'kalimat pasif',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning; lawannya *kalimah migawé* (aktif).'
			},
			{
				su: 'kalimah silihbales',
				id: 'kalimat resiprokal',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning; Wikipédia menyebutnya *kalimah résiprokatif*.'
			},
			{
				su: 'wacana',
				id: 'wacana',
				register: 'netral',
				class: 'barang',
				note: 'Satuan bahasa terbesar (Kamus Élmuning); nama mata kuliah Ulikan Wacana (UPI) dan Wacana (Unpad).'
			},
			{
				su: 'paguneman',
				id: 'percakapan, dialog',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'topik',
				id: 'topik',
				register: 'netral',
				class: 'barang',
				note: '*Jejer* atau inti pembicaraan; pasangannya *komén* (Kamus Élmuning).'
			},
			{
				su: 'tata harti',
				id: 'semantik, tata makna',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning; mata kuliah UPI disebut Ulikan Harti.'
			},
			{
				su: 'harti',
				id: 'makna, arti',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'harti léksikal',
				id: 'makna leksikal',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'harti gramatikal',
				id: 'makna gramatikal',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'harti saujratna',
				id: 'makna denotatif, makna sebenarnya',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'harti injeuman',
				id: 'makna konotatif, makna kiasan',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning; *babasan* memakai *harti injeuman* (Wikipédia Kekecapan).'
			},
			{
				su: 'kecap saharti',
				id: 'sinonim',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Beunghar, jegud, jeung sugih téh kecap saharti.',
					id: 'Beunghar, jegud, dan sugih adalah sinonim (kaya).',
					note: 'Disusun dari contoh Kamus Élmuning.'
				},
				note: 'Kamus Élmuning.'
			},
			{
				su: 'kecap sabalikna',
				id: 'antonim',
				register: 'netral',
				class: 'barang',
				note: '*beurang* x *peuting* (Kamus Élmuning).'
			},
			{
				su: 'kecap sangaran',
				id: 'homonim',
				register: 'netral',
				class: 'barang',
				note: '*manah*: hati, dan memanah (Kamus Élmuning).'
			},
			{
				su: 'kecap sawengku',
				id: 'hiponim',
				register: 'netral',
				class: 'barang',
				note: '*malati*, *campaka*, dahlia termasuk kembang (Kamus Élmuning).'
			},
			{
				su: 'kecap anékaharti',
				id: 'polisemi, kata bermakna ganda',
				register: 'netral',
				class: 'barang',
				note: '*korban*: *wadal*, persembahan, penderita, *korban* kecelakaan (Kamus Élmuning).'
			},
			{
				su: 'parobahan harti',
				id: 'perubahan makna',
				register: 'netral',
				class: 'barang',
				note: 'Jenisnya *ngajembaran* (generalisasi), *ngaheureutan* (spesifikasi), *ngaluhuran* (ameliorasi), *ngahandapan* (peyorasi), *matukeurkeun* (sinestesia) (Kamus Élmuning).'
			}
		],
		sources: [
			'kuliah-sudaryat-2005',
			'kuliah-wiki-frasa',
			'kuliah-wiki-kalimah',
			'kuliah-wikt-jejer',
			'kuliah-wiki-kekecapan',
			'kuliah-wiki-rk-an',
			'kuliah-upi-kurikulum',
			'kuliah-unpad-pedoman'
		]
	},
	{
		id: 'kuliah-istilah-tatakrama-sosling',
		title: 'Istilah undak-usuk, ragam basa, dan sosiolinguistik',
		level: 'kuliah',
		description:
			'Istilah tentang tingkat tutur, ragam bahasa, dialek dan pemakaian bahasa dalam masyarakat, dari Kamus Élmuning dan artikel tatakrama basa.',
		items: [
			{
				su: 'undak-usuk basa',
				id: 'tingkat tutur, etika berbahasa',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning: aturan sopan santun berbahasa yang berkaitan dengan kekuasaan, kedudukan, keakraban. Sejak 1988 diganti istilah *tatakrama basa*.'
			},
			{
				su: 'tatakrama basa',
				id: 'tata krama berbahasa',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Istilah tatakrama basa dipaké ti saprak Kongrés Basa Sunda taun 1988.',
					id: 'Istilah tatakrama basa dipakai sejak Kongres Bahasa Sunda tahun 1988.',
					note: 'Disusun dari keterangan Wikipédia Tatakrama basa Sunda.'
				},
				note: 'Wikipédia Tatakrama basa Sunda.'
			},
			{
				su: 'basa hormat',
				id: 'ragam hormat',
				register: 'netral',
				class: 'barang',
				note: 'Sama dengan *basa lemes*; dipakai dalam suasana resmi, kepada yang dihormati atau yang belum dikenal (Wikipédia Tatakrama).'
			},
			{
				su: 'basa lemes',
				id: 'ragam halus',
				register: 'netral',
				class: 'barang',
				note: 'Dipakai kepada yang lebih tua atau belum dikenal (Kamus Élmuning).'
			},
			{
				su: 'basa loma',
				id: 'ragam akrab, ragam biasa',
				register: 'netral',
				class: 'barang',
				note: 'Dipakai kepada teman akrab dan di koran, majalah, pidato umum (Kamus Élmuning). Istilah lama: *basa sedeng*, *basa wajar*.'
			},
			{
				su: 'basa kasar',
				id: 'ragam kasar',
				register: 'netral',
				class: 'barang',
				note: 'Dipakai saat marah atau kepada hewan; disebut juga *basa cohag* atau *garihal* (Kamus Élmuning, Wikipédia Tatakrama).'
			},
			{
				su: 'basa lemes keur ka sorangan',
				id: 'ragam halus untuk diri sendiri (merendah)',
				register: 'netral',
				class: 'barang',
				note: 'Contoh: *Abdi badé wangsul heula* (Kamus Élmuning).'
			},
			{
				su: 'basa lemes keur ka batur',
				id: 'ragam halus untuk orang lain (meninggikan)',
				register: 'netral',
				class: 'barang',
				note: 'Contoh: *Bapa Bupati badé sumping* (Kamus Élmuning).'
			},
			{
				su: 'basa panengah',
				id: 'ragam tengah (untuk hubungan canggung)',
				register: 'netral',
				class: 'barang',
				note: 'Misalnya orang tua kepada orang muda yang berpangkat; contoh: *Mang, iraha rék mulang téh*? (Kamus Élmuning).'
			},
			{
				su: 'basa lemes dusun',
				id: 'ragam halus buatan setempat',
				register: 'netral',
				class: 'barang',
				note: 'Bentuk lemes yang dibuat meniru pola, misalnya *agama* > *agami* (Kamus Élmuning).'
			},
			{
				su: 'kecap lemes',
				id: 'kata halus',
				register: 'netral',
				class: 'barang',
				note: 'Contoh *abdi*, *mios*, *angkat* (Kamus Élmuning).'
			},
			{
				su: 'kecap loma',
				id: 'kata akrab, kata biasa',
				register: 'netral',
				class: 'barang',
				note: 'Contoh *kuring*, *indit*, *manéhna* (Kamus Élmuning).'
			},
			{
				su: 'kecap kasar',
				id: 'kata kasar',
				register: 'netral',
				class: 'barang',
				note: 'Contoh *cokor* (kaki) dan *montong* (Kamus Élmuning).'
			},
			{
				su: 'basa lulugu',
				id: 'bahasa standar',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning: bahasa Sunda Bandung dan sekitarnya, ditetapkan pemerintah kolonial tahun 1912. Akhmad dan Hidayana (2025) menyebut pembakuan sekitar 1872; sumber berbeda.'
			},
			{
				su: 'basa baku',
				id: 'bahasa baku',
				register: 'netral',
				class: 'barang',
				note: 'Ragam yang punya vitalitas dan intelektualitas (Kamus Élmuning).'
			},
			{
				su: 'basa wewengkon',
				id: 'bahasa daerah setempat, dialek regional',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Di Sukabumi aya kecap engkin pikeun engké.',
					id: 'Di Sukabumi ada kata engkin untuk engké (nanti).',
					note: 'Disusun dari daftar *basa wewengkon* di Kamus Élmuning.'
				},
				note: 'Kamus Élmuning.'
			},
			{
				su: 'dialék',
				id: 'dialek',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning; mata kuliah Dialektologi di Unpad.'
			},
			{
				su: 'basa indung',
				id: 'bahasa ibu',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Basa indung kuring mah basa Sunda.',
					id: 'Bahasa ibu saya bahasa Sunda.',
					note: DISUSUN
				},
				note: 'Kamus Élmuning.'
			},
			{
				su: 'basa dulur',
				id: 'bahasa serumpun',
				register: 'netral',
				class: 'barang',
				note: 'Bahasa daerah yang sekerabat: Jawa, Bali, Batak, Madura (Kamus Élmuning).'
			},
			{
				su: 'basa kosta',
				id: 'bahasa asing',
				register: 'netral',
				class: 'barang',
				note: 'Bahasa yang tidak serumpun: Inggris, Arab, Jerman (Kamus Élmuning).'
			},
			{
				su: 'minda basa',
				id: 'alih kode',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'pasosok basa',
				id: 'interferensi',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning (bacaan OCR "interfenesi").'
			},
			{
				su: 'basa Sunda kéndonésén',
				id: 'bahasa Sunda yang sangat terpengaruh bahasa Indonesia',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning; pasangannya *basa Sunda kamalayon* (terpengaruh Melayu).'
			},
			{
				su: 'basa budak',
				id: 'bahasa anak-anak',
				register: 'netral',
				class: 'barang',
				note: 'Contoh *emam* (makan), *eueut* (minum) (Kamus Élmuning).'
			},
			{
				su: 'basa sastra',
				id: 'bahasa sastra',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning: intuitif, estetis, implisit, konotatif.'
			},
			{
				su: 'basa paélmuan',
				id: 'bahasa ilmiah',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning: logis, objektif, tuntas, teliti, eksplisit, denotatif.'
			},
			{
				su: 'kecap panggentra',
				id: 'kata sapaan',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Kang, iraha sumping ti Bogor?',
					id: 'Kang, kapan datang dari Bogor?',
					note: 'Dari Kamus Élmuning.'
				},
				note: '*jang*, *kang*, *mang* (Kamus Élmuning).'
			},
			{
				su: 'kontéks',
				id: 'konteks',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning; kontéks situasi = konteks situasi.'
			},
			{
				su: 'déiksis',
				id: 'deiksis',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'praduga',
				id: 'praanggapan, presuposisi',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'pragmatik',
				id: 'pragmatik',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning; mata kuliah Pragmatika Berbahasa di Unpad.'
			}
		],
		sources: [
			'kuliah-sudaryat-2005',
			'kuliah-wiki-tatakrama',
			'kuliah-metahum-2025-indramayu',
			'kuliah-unpad-pedoman'
		]
	},
	{
		id: 'kuliah-istilah-sastra',
		title: 'Istilah sastra Sunda dan gaya basa',
		level: 'kuliah',
		description:
			'Istilah bentuk sastra Sunda lama dan baru, ungkapan tetap, dan gaya bahasa, dari Wikipédia Sunda dan Kamus Élmuning.',
		items: [
			{
				su: 'pupuh',
				id: 'bentuk puisi tembang berpatokan (macapat)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Pupuh Kinanti ngagambarkeun nu keur nungguan.',
					id: 'Pupuh Kinanti menggambarkan orang yang sedang menunggu.',
					note: 'Disusun dari daftar watak pupuh di Wikipédia Pupuh.'
				},
				note: 'Ada 17 pupuh: Asmarandana, Balakbak, Dangdanggula, Durma, Gambuh, Gurisa, Jurudemung, Kinanti, Ladrang, Lambang, Magatru, Maskumambang, Mijil, Pangkur, Pucung, Sinom, Wirangrong (Wikipédia Pupuh).'
			},
			{
				su: 'guru wilangan',
				id: 'patokan jumlah baris per bait dan suku kata per baris',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Pupuh.'
			},
			{
				su: 'guru lagu',
				id: 'patokan bunyi vokal di akhir tiap baris',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Pupuh.'
			},
			{
				su: 'pada',
				id: 'bait (dalam pupuh)',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Pupuh: *jumlah padalisan dina unggal pada*.'
			},
			{
				su: 'padalisan',
				id: 'baris (dalam pupuh)',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Pupuh dan Bujangga Manik.'
			},
			{
				su: 'wawacan',
				id: 'cerita panjang yang ditulis dalam pupuh',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Wawacan: dari *waca* "baca"; masuk lewat pengaruh Mataram abad 17.'
			},
			{
				su: 'dangding',
				id: 'karangan dalam bentuk pupuh',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Wawacan dan Pupuh.'
			},
			{
				su: 'beluk',
				id: 'seni membacakan wawacan dengan dilagukan',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Wawacan.'
			},
			{
				su: 'carita pantun',
				id: 'cerita pantun (puisi naratif lisan Sunda kuna)',
				register: 'netral',
				class: 'barang',
				note: 'Dibawakan *juru pantun* dengan *kacapi*; berbeda dengan pantun Melayu (Wikipédia Carita Pantun).'
			},
			{
				su: 'juru pantun',
				id: 'pembawa cerita pantun',
				register: 'netral',
				class: 'barang',
				note: 'Naskah 1518 menyebutnya *prépantun* (Wikipédia Carita Pantun).'
			},
			{
				su: 'rajah',
				id: 'mantra pembuka atau penutup pertunjukan pantun',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Puisi papantunan: *rajah pamuka* dibacakan saat mulai *mantun*.'
			},
			{
				su: 'puisi papantunan',
				id: 'puisi dalam cerita pantun',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Puisi papantunan.'
			},
			{
				su: 'sisindiran',
				id: 'puisi bersampiran (seperti pantun Melayu)',
				register: 'netral',
				class: 'barang',
				note: 'Dari kata sindir; punya *cangkang* dan *eusi* (Wikipédia Sisindiran).'
			},
			{
				su: 'cangkang',
				id: 'sampiran',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Sisindiran. Arti harfiah: kulit, cangkang.'
			},
			{
				su: 'eusi',
				id: 'isi',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Sisindiran.'
			},
			{
				su: 'rarakitan',
				id: 'sisindiran yang kata awal sampiran dan isinya sama',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Aya roda na tanjakan, katinggang ku pangpung jengkol.',
					id: 'Ada roda di tanjakan, tertimpa dahan jengkol.',
					note: 'Cangkang *rarakitan sésébréd* dari Wikipédia Sisindiran.'
				},
				note: 'Wikipédia Sisindiran. Ciri "kata awal sama" (*aya ... aya ...*) disimpulkan dari contoh.'
			},
			{
				su: 'paparikan',
				id: 'sisindiran yang sampiran dan isinya hanya bersajak bunyi',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Sisindiran. Ciri ini disimpulkan dari contoh (*masigit* / *alit*), perlu dicek.'
			},
			{
				su: 'wawangsalan',
				id: 'sisindiran teka-teki yang jawabannya disembunyikan',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Kendang gedé pakauman, dag dig dug rasaning ati.',
					id: 'Gendang besar di kampung masjid, dag dig dug rasa hati.',
					note: 'Dari Wikipédia Sisindiran; *wangsalna* (jawabannya): *bedug*.'
				},
				note: 'Wikipédia Sisindiran.'
			},
			{
				su: 'babasan',
				id: 'ungkapan, idiom',
				register: 'netral',
				class: 'barang',
				note: 'Frasa tetap berarti kiasan: *hampang birit*, *atung-atung kénéh* (Kamus Élmuning).'
			},
			{
				su: 'paribasa',
				id: 'peribahasa',
				register: 'netral',
				class: 'barang',
				note: 'Kalimat tetap berisi perbandingan hidup: *Cikaracak ninggang batu, laun-laun jadi legok* (Kamus Élmuning).'
			},
			{
				su: 'kekecapan',
				id: 'ungkapan lazim tanpa makna kiasan',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Kekecapan: Sudaryat mendaftar 727 *kekecapan*.'
			},
			{
				su: 'candrasangkala',
				id: 'kronogram (angka tahun dalam kata)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Nora catur sagara wulan.',
					id: 'nora 0, catur 4, sagara 4, wulan 1, dibaca terbalik: 1440 Saka (1518 M)',
					note: 'Kronogram naskah Sanghyang Siksa Kandang Karesian, dari Wikipédia.'
				},
				note: 'Kamus Élmuning: tahun Saka, tambah 78 untuk tahun Masehi. Contoh Kamus Élmuning: *Panca Pandawa ngemban bumi* = 1255 Saka.'
			},
			{
				su: 'cacandran',
				id: 'ungkapan tentang sifat suatu tempat',
				register: 'netral',
				class: 'barang',
				note: 'Contoh: *Bandung heurin ku tangtung, Sumedang ngarangrangan* (Kamus Élmuning).'
			},
			{
				su: 'naskah',
				id: 'naskah, manuskrip',
				register: 'netral',
				class: 'barang',
				note: 'Naskah Sunda kuna ditulis di daun lontar atau gebang (Wikipédia Bujangga Manik, Sanghyang Siksa Kandang Karesian); mata kuliah Kritik Naskah di Unpad.'
			},
			{
				su: 'gaya basa',
				id: 'gaya bahasa, majas',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning; mata kuliah Rineka Basa (Majas) di Unpad.'
			},
			{
				su: 'gaya basa ngupamakeun',
				id: 'simile, perumpamaan',
				register: 'netral',
				class: 'barang',
				note: 'Perbandingan terang-terangan dengan kata *asa*, *cara*, *kawas*, *lir*, *siga* (Kamus Élmuning).'
			},
			{
				su: 'gaya basa lalandian',
				id: 'metafora',
				register: 'netral',
				class: 'barang',
				note: 'Perbandingan tersamar dengan memberi julukan (Kamus Élmuning).'
			},
			{
				su: 'gaya basa mijalma',
				id: 'personifikasi',
				register: 'netral',
				class: 'barang',
				note: 'Benda mati diperlakukan seperti makhluk hidup (Kamus Élmuning).'
			},
			{
				su: 'gaya basa rarahulan',
				id: 'hiperbola',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'gaya basa ngasor',
				id: 'litotes, merendahkan diri',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'gaya basa ngomong dua',
				id: 'ironi',
				register: 'netral',
				class: 'barang',
				note: 'Sindiran yang mengatakan kebalikan maksudnya (Kamus Élmuning).'
			},
			{
				su: 'gaya basa nyungkun',
				id: 'sarkasme',
				register: 'netral',
				class: 'barang',
				note: 'Sindiran kasar yang menyakitkan (Kamus Élmuning).'
			},
			{
				su: 'gaya basa rautan',
				id: 'eufemisme, penghalusan',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning (teks OCR mengeja judulnya "gaga basa rautan").'
			},
			{
				su: 'gaya basa ocon',
				id: 'metonimia',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'gaya basa silib',
				id: 'alegori',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'tiruan sora',
				id: 'onomatope, tiruan bunyi',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning. Lihat juga kecap anteuran.'
			}
		],
		sources: [
			'kuliah-wiki-pupuh',
			'kuliah-wiki-wawacan',
			'kuliah-wiki-carita-pantun',
			'kuliah-wiki-papantunan',
			'kuliah-wiki-sisindiran',
			'kuliah-wiki-kekecapan',
			'kuliah-wiki-bujangga-manik',
			'kuliah-wiki-sskk',
			'kuliah-sudaryat-2005',
			'kuliah-unpad-pedoman'
		]
	},
	{
		id: 'kuliah-istilah-aksara',
		title: 'Istilah aksara Sunda',
		level: 'kuliah',
		description:
			'Nama aksara dan rarangkén (tanda vokal dan konsonan) dalam Aksara Sunda Baku, serta istilah sejarah tulisan Sunda.',
		items: [
			{
				su: 'aksara',
				id: 'aksara, sistem tulisan',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'abjad',
				id: 'alfabet',
				register: 'netral',
				class: 'barang',
				note: 'Kamus Élmuning.'
			},
			{
				su: 'aksara Sunda kuna',
				id: 'aksara Sunda kuno',
				register: 'netral',
				class: 'barang',
				note: 'Dipakai abad 14-18; turunan Pallawa; ada di prasasti Kawali dan Kabantenan (Wikipédia Aksara Sunda kuna).'
			},
			{
				su: 'Aksara Sunda Baku',
				id: 'aksara Sunda baku (versi resmi modern)',
				register: 'netral',
				class: 'barang',
				note: 'Didukung Perda Jawa Barat 2003; Unicode sejak 2008 (Wikipédia Aksara Sunda Baku).'
			},
			{
				su: 'cacarakan',
				id: 'aksara Jawa yang dipakai menulis bahasa Sunda',
				register: 'netral',
				class: 'barang',
				note: 'Abad 16 sampai awal abad 20; dari caraka dengan *dwipurwa* dan -an (Wikipédia Cacarakan).'
			},
			{
				su: 'pégon',
				id: 'aksara Arab untuk bahasa daerah (pegon)',
				register: 'netral',
				class: 'barang',
				note: 'Dipakai di pesantren dan untuk menulis wawacan (Kamus Élmuning, Wikipédia Aksara Sunda Baku).'
			},
			{
				su: 'aksara Latén',
				id: 'aksara Latin',
				register: 'netral',
				class: 'barang',
				note: 'Mulai dipakai untuk Sunda akhir abad 19 (Wikipédia Aksara Sunda Baku).'
			},
			{
				su: 'aksara swara',
				id: 'aksara vokal (berdiri sendiri)',
				register: 'netral',
				class: 'barang',
				note: 'a, é, i, o, u, e, eu, ditambah reu dan leu (Wikipédia Aksara Sunda Baku).'
			},
			{
				su: 'aksara ngalagena',
				id: 'aksara konsonan (berbunyi a)',
				register: 'netral',
				class: 'barang',
				note: 'Urutan tabel Wikipédia mulai *ka, ga, nga, ca, ja, nya*; Kamus Élmuning: aksara yang diucapkan bersama vokal.'
			},
			{
				su: 'rarangkén',
				id: 'tanda pengubah bunyi pada aksara Sunda (sandangan)',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Aksara Sunda Baku menyebut 14 rarangkén dalam tiga kelompok, tetapi tabelnya memuat lebih (*pamintel*, *papasangan*); lihat catatan riset. Padanan sandangan dari pengetahuan umum tentang aksara Jawa.'
			},
			{
				su: 'rarangkén luhur',
				id: 'rarangkén di atas aksara',
				register: 'netral',
				class: 'barang',
				note: '*panghulu, pamepet, paneuleung, panglayar, panyecek* (Wikipédia Aksara Sunda Baku).'
			},
			{
				su: 'rarangkén handap',
				id: 'rarangkén di bawah aksara',
				register: 'netral',
				class: 'barang',
				note: '*panyuku, panyakra, panyiku* (Wikipédia Aksara Sunda Baku).'
			},
			{
				su: 'rarangkén sajajar',
				id: 'rarangkén sejajar aksara',
				register: 'netral',
				class: 'barang',
				note: '*panéléng, panolong, pamingkal, pangwisad, pamaéh* (Wikipédia Aksara Sunda Baku).'
			},
			{
				su: 'panghulu',
				id: 'tanda vokal i',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'ka + panghulu = ki',
					id: 'ka dengan panghulu dibaca ki',
					note: 'Wikipédia.'
				},
				note: '*Rarangkén luhur* (Wikipédia Aksara Sunda Baku).'
			},
			{
				su: 'pamepet',
				id: 'tanda vokal e pepet',
				register: 'netral',
				class: 'barang',
				example: { su: 'ka + pamepet = ke', id: 'ka dengan pamepet dibaca ke', note: 'Wikipédia.' },
				note: '*Rarangkén luhur*.'
			},
			{
				su: 'paneuleung',
				id: 'tanda vokal eu',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'ka + paneuleung = keu',
					id: 'ka dengan paneuleung dibaca keu',
					note: 'Wikipédia.'
				},
				note: '*Rarangkén luhur*.'
			},
			{
				su: 'panglayar',
				id: 'tanda konsonan r di akhir suku kata',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'ka + panglayar = kar',
					id: 'ka dengan panglayar dibaca kar',
					note: 'Wikipédia.'
				},
				note: '*Rarangkén luhur*.'
			},
			{
				su: 'panyecek',
				id: 'tanda konsonan ng di akhir suku kata',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'ka + panyecek = kang',
					id: 'ka dengan panyecek dibaca kang',
					note: 'Wikipédia.'
				},
				note: '*Rarangkén luhur*.'
			},
			{
				su: 'panyuku',
				id: 'tanda vokal u',
				register: 'netral',
				class: 'barang',
				example: { su: 'ka + panyuku = ku', id: 'ka dengan panyuku dibaca ku', note: 'Wikipédia.' },
				note: '*Rarangkén handap*.'
			},
			{
				su: 'panyakra',
				id: 'tanda sisipan r (gugus -r-)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'ka + panyakra = kra',
					id: 'ka dengan panyakra dibaca kra',
					note: 'Wikipédia.'
				},
				note: '*Rarangkén handap*.'
			},
			{
				su: 'panyiku',
				id: 'tanda sisipan l (gugus -l-)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'ka + panyiku = kla',
					id: 'ka dengan panyiku dibaca kla',
					note: 'Wikipédia.'
				},
				note: '*Rarangkén handap*.'
			},
			{
				su: 'panéléng',
				id: 'tanda vokal é',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'ka + panéléng = ké',
					id: 'ka dengan panéléng dibaca ké',
					note: 'Wikipédia.'
				},
				note: '*Rarangkén sajajar*.'
			},
			{
				su: 'panolong',
				id: 'tanda vokal o',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'ka + panolong = ko',
					id: 'ka dengan panolong dibaca ko',
					note: 'Wikipédia.'
				},
				note: '*Rarangkén sajajar*.'
			},
			{
				su: 'pamingkal',
				id: 'tanda sisipan y (gugus -y-)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'ka + pamingkal = kya',
					id: 'ka dengan pamingkal dibaca kya',
					note: 'Wikipédia.'
				},
				note: '*Rarangkén sajajar*.'
			},
			{
				su: 'pangwisad',
				id: 'tanda konsonan h di akhir suku kata',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'ka + pangwisad = kah',
					id: 'ka dengan pangwisad dibaca kah',
					note: 'Wikipédia.'
				},
				note: '*Rarangkén sajajar*.'
			},
			{
				su: 'pamaéh',
				id: 'tanda pemati vokal (seperti virama)',
				register: 'netral',
				class: 'barang',
				example: { su: 'ka + pamaéh = k', id: 'ka dengan pamaéh dibaca k', note: 'Wikipédia.' },
				note: 'Disebut juga *patén* (Wikipédia Aksara Sunda Baku).'
			},
			{
				su: 'éjahan',
				id: 'ejaan',
				register: 'netral',
				class: 'barang',
				note: 'Ejaan Sunda 1912 (Ardiwinata), 1959 (LBSS), 1974, 1989 (Wikipédia Sajarah éjahan).'
			},
			{
				su: 'ngéjah',
				id: 'mengeja',
				register: 'netral',
				class: 'pagawéan',
				note: 'Mengucapkan huruf atau aksara satu per satu (Kamus Élmuning).'
			},
			{
				su: 'prasasti',
				id: 'prasasti',
				register: 'netral',
				class: 'barang',
				note: 'Prasasti Kawali dan Kabantenan memakai aksara Sunda kuna (Wikipédia Aksara Sunda Baku).'
			}
		],
		sources: [
			'kuliah-wiki-aksara-baku',
			'kuliah-wiki-aksara-kuna',
			'kuliah-wiki-cacarakan',
			'kuliah-wiki-ejahan',
			'kuliah-sudaryat-2005'
		]
	}
];
