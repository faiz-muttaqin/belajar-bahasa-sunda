import type { Idiom, Source } from '../types.js';

/**
 * Babasan (ungkapan, idiom) and paribasa (peribahasa).
 *
 * Kind: Wikipédia Sunda ("Babasan jeung paribasa", after Hidayat dkk. 2005) says a babasan
 * is a compound word or short phrase and a paribasa is a sentence. Sources do not always
 * agree (Rancagé V lists bérés roés under paribasa, Pamekar VI lists ngabuntut bangkong as
 * paribasa while a kelas 6 SD summary lists it as babasan). Here the kind follows the
 * school source where there is one, otherwise the form; conflicts are noted.
 *
 * Level: set only when a textbook, a curriculum exam paper or a class summary places the
 * expression at that level (sd: Pamekar V and VI, Rancagé V, kelas 6 SD summary and exam
 * papers; smp: SMP and MTs exam papers and kisi-kisi; sma: Pamekar kelas XII). When a source
 * places it at more than one level, the earliest is used and the others are noted.
 *
 * Meanings are paraphrased in Indonesian from the cited sources. The `literal` reading is
 * built from basic Sundanese vocabulary (general knowledge, not quoted from the sources);
 * where a word in it is unclear the note says so. Spelling normalised to é and eu (most
 * sources write without diacritics). Examples marked "contoh disusun" were composed for this
 * site; the others are quoted from the source named in the note.
 *
 * Verified on 2026-12-08: every entry was matched against the text of the sources it
 * cites, and citations that did not contain the saying were removed. Not yet checked by a
 * native speaker. Method and results: docs/research/jenjang/babasan.md.
 */
export const idiomSources: Source[] = [
	{
		id: 'bp-src-suwiki-babasan',
		title: 'Babasan (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Babasan',
		author: 'Wikipédia Sunda, merujuk Sudaryat (Pakeman Basa Sunda, 2016) dan Luthfiyani (2016)',
		note: 'Definisi babasan (kantétan kecap nu ngandung harti injeuman) dan daftar 37 babasan dengan arti Sunda, dari amis budi sampai laér gado.'
	},
	{
		id: 'bp-src-suwiki-paribasa',
		title: 'Paribasa (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Paribasa',
		author: 'Wikipédia Sunda, merujuk Kamus Umum Basa Sunda LBSS (1976)',
		note: 'Definisi paribasa dari LBSS dan daftar 55 paribasa dengan arti Sunda dan Indonesia (adat kakurung ku iga sampai wiwirang di kolong catang).'
	},
	{
		id: 'bp-src-suwiki-daptar',
		title: 'Daptar babasan jeung paribasa (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Daptar_babasan_jeung_paribasa',
		author: 'Wikipédia Sunda',
		note: 'Babasan dan paribasa tentang hubungan antarmanusia: buruk-buruk papan jati, galéhgéh gado, handap asor, kawas gula jeung peueut, lantip budi, pindah cai pindah tampian, nepi ka pakotrek iteuk.'
	},
	{
		id: 'bp-src-suwiki-babasan-paribasa',
		title: 'Babasan jeung paribasa (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Babasan_jeung_paribasa',
		author:
			'Wikipédia Sunda, merujuk Satjadibrata (2005), LBSS (1995), Hidayat dkk. (Peperenian Urang Sunda, 2005), Salmun (1958), Rusyana (1984)',
		note: 'Beda babasan (kantétan) dan paribasa (kalimah); paribasa dibagi pangjurung laku hadé, panyaram lampah salah, wawaran luang. Contoh buntut kasiran, cécéndét mandé kiara, carincing pageuh kancing, ari diarah supana.'
	},
	{
		id: 'bp-src-rani-6sd',
		title: 'Rangkuman Basa Sunda kelas 6 SD: Babasan (blog Rani Ibenk, 2021)',
		url: 'http://rani-ibenk.blogspot.com/2021/11/rangkuman-basa-sunda-kelas-6-sd-babasan.html',
		author: 'Rani (blog pribadi, kategori Materi SD)',
		note: 'Rangkuman materi kelas 6 SD: 31 babasan dengan arti Sunda (ahli leleb, akal koja, amis budi, beurat birit, élmu ajug, héjo tihang, kembang buruan, ngabuntut bangkong). Dasar level sd.'
	},
	{
		id: 'bp-src-jatisunda',
		title: 'Mengenal idiom (ungkapan kata) dalam bahasa Sunda (blog V Bay, 2021)',
		url: 'http://jatisundangabuana.blogspot.com/2021/03/mengenal-idiom-ungkapan-kata-dalam.html',
		author: 'Blog guru (jatisundangabuana)',
		note: 'Pakeman basa: paribasa, babasan, cacandran, uga, caturangga, rakitan lantip; 11 paribasa dan 12 babasan dengan arti Sunda dan Indonesia (gedé hulu, kulak canggeum, panjang léngkah, saur manuk).'
	},
	{
		id: 'bp-src-sb-babasan-a',
		title: '59 babasan Sunda dan artinya, adab lanyap hingga ahli leleb (Sukabumi Update, 2023)',
		url: 'https://www.sukabumiupdate.com/life/116188/59-babasan-sunda-dan-artinya-adab-lanyap-hingga-ahli-leleb',
		author: 'Nida Salma, mengutip Sundapedia.com',
		note: 'Babasan berhuruf A dengan arti Sunda dan Indonesia (adigung adiguna, akal bulus, anak emas, apal cangkem, ateul biwir, awét rajét, aya garad).'
	},
	{
		id: 'bp-src-sb-babasan-b',
		title:
			'65 babasan Sunda dan artinya: beurat birit, beuteung karet dan buntut kasir (Sukabumi Update, 2023)',
		url: 'https://www.sukabumiupdate.com/life/116418/65-babasan-sunda-dan-artinya-beurat-birit-beutung-karet-dan-buntut-kasir',
		author: 'Nida Salma, mengutip Sundapedia.com',
		note: 'Babasan berhuruf B dengan arti Sunda dan Indonesia (babalik pikir, bau lisung, bérés roés, beuteung karet, bisa lolondokan, bodas ceuli, bulu taneuh). Mengutip definisi babasan dari Kamus Umum Basa Sunda LBSS.'
	},
	{
		id: 'bp-src-sb-babasan-conto',
		title: 'Babasan Sunda, arti dan contoh kalimat (Sukabumi Update)',
		url: 'https://www.sukabumiupdate.com/life/152414/babasan-sunda-arti-dan-contoh-kalimat-sanajan-wareg-tatang-mah-jelemana-laer-gado',
		author: 'Sukabumi Update, mengutip kanal YouTube lustiana anwar',
		note: 'Sepuluh babasan dengan contoh kalimat dan terjemahan: hampang leungeun, hampang birit, gurat batu, atah anjang, épés méér, peujit koréseun, laér gado, lésang kuras, héjo tihang, beurat birit.'
	},
	{
		id: 'bp-src-sb-paribasa-c',
		title:
			'31 contoh paribasa Sunda dan artinya, salah satunya caang bulan opat welas (Sukabumi Update, 2023)',
		url: 'https://www.sukabumiupdate.com/life/114485/31-contoh-paribasa-sunda-dan-artinya-salah-satunya-caang-bulan-opat-welas',
		author: 'Nida Salma, mengutip Sundapedia.com',
		note: 'Paribasa berhuruf C dengan arti Sunda dan Indonesia (caang bulan dadamaran, cai di hilir, cara gaang katincak, ciri sabumi cara sadésa, cueut ka nu hideung, cukang tara néangan nu ngising).'
	},
	{
		id: 'bp-src-sb-paribasa-d',
		title:
			'39 contoh paribasa Sunda dan artinya, dibere sabuku menta sajeungkal (Sukabumi Update, 2023)',
		url: 'https://www.sukabumiupdate.com/life/114551/39-contoh-paribasa-sunda-dan-artinya-dibere-sabuku-menta-sajeungkal',
		author: 'Nida Salma, mengutip Sundapedia.com',
		note: 'Paribasa berhuruf D (dagang oncom rancatan emas, datang katénjo tarang, dibéré sabuku ménta sajeungkal, dihin pinasti anyar pinanggih, ditiung méméh hujan).'
	},
	{
		id: 'bp-src-sb-paribasa-u',
		title:
			'19 paribasa Sunda dan artinya, contohnya uyah mah tara téés ka luhur (Sukabumi Update, 2023)',
		url: 'https://www.sukabumiupdate.com/life/116028/19-paribasa-sunda-dan-artinya-contohnya-uyah-mah-tara-tees-ka-luhur',
		author: 'Nida Salma, mengutip Sundapedia.com',
		note: 'Paribasa berhuruf U dan W (ulah keok méméh dipacok, ulah tiis-tiis jahé, uncal tara ridu ku tanduk, uyah mah tara téés ka luhur, wiwirang di kolong catang).'
	},
	{
		id: 'bp-src-mamikos',
		title:
			'70 peribahasa Sunda pendek dan artinya dalam kehidupan sehari-hari (Mamikos Info, 2025)',
		url: 'https://mamikos.com/info/peribahasa-sunda-pendek-dan-artinya-pljr/',
		author: 'Bella Carla (Mamikos Info), merangkum detikJabar, Kompas dan Kumparan',
		note: 'Paribasa dengan arti Indonesia (haripeut ku teuteureuyeun, adat kakurung ku iga, anjing ngagogoan kalong, bengkung ngariung). Judulnya menyebut 70, tetapi halaman yang terbaca saat verifikasi hanya memuat 42, dan beberapa tercampur dengan kalimat arti. Dipakai sebagai pendukung.'
	},
	{
		id: 'bp-src-pamekar-5',
		title:
			'Pamekar Diajar Basa Sunda pikeun murid SD/MI kelas V (Dinas Pendidikan Jawa Barat, 2014)',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-v-9786021300008-9786021300053.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Pangajaran 4 Hirup sauyunan: soal tentang paribasa rempug jukung sauyunan dan ulah pagiri-giri calik; kawih "Hayu urang rempug jukung". Dasar level sd.'
	},
	{
		id: 'bp-src-pamekar-6',
		title: 'Pamekar Diajar Basa Sunda pikeun murid SD/MI kelas VI (Dinas Pendidikan Jawa Barat)',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-vi-9786021300008-9786021300060.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Pangajaran 1: Ngalarapkeun paribasa (kurung batok, nyiuk cai ku ayakan) dan Paribasa apalkeuneun dengan nama binatang (ayakan tara meunang kancra, anak merak kukuncungan, sentak badakeun, ngabuntut bangkong, cara gaang katincak). Dasar level sd.'
	},
	{
		id: 'bp-src-rancage-5',
		title:
			'Rancagé Diajar Basa Sunda kelas 5 SD/MI, Kurikulum 2013 edisi revisi 2017 (teks OCR archive.org)',
		url: 'https://archive.org/details/rancage-diajar-basa-sunda-kelas-5-sd-mi-kurikulum-2013-edisi-revisi-2017',
		note: 'Téma 3 Hirup akur, C. Paribasa: paheuyeuk-heuyeuk leungeun (dengan contoh kalimat), bérés roés, ka cai jadi saleuwi, kawas gula jeung peueut, sareundeuk saigel, sapapait samamanis; bacaan Oncom: dagang oncom rancatan emas. Dasar level sd.'
	},
	{
		id: 'bp-src-pamekar-12',
		title: 'Pamekar Diajar Basa Sunda pikeun murid SMA/SMK/MA/MAK kelas XII (teks OCR archive.org)',
		url: 'https://archive.org/details/SUNDA',
		author: 'Dinas Pendidikan Provinsi Jawa Barat (unggahan "Buku B. Sunda kelas 12")',
		note: 'Bab artikel: babasan dan paribasa dalam tulisan (kudu boga saku rangkepan, dihin pinasti anyar pinanggih, banda sasampiran nyawa gagaduhan); bab MC: ngeupeul ngahuapan manéh, bérés roés, hadé budi hadé basa. Dasar level sma.'
	},
	{
		id: 'bp-src-natawisastra',
		title:
			'Saratus paribasa jeung babasan, jilid II (Mas Natawisastra, cetak ulang Depdikbud 1979, teks OCR archive.org)',
		url: 'https://archive.org/details/saratus-paribasa-jeung-babasan-ii',
		author: 'Mas Natawisastra, guru sakola klas II Bandung (terbitan Balai Pustaka)',
		note: 'Seratus paribasa dan babasan, masing-masing dengan "hartina" dan cerita contoh berejaan lama: héjo tihang, hadé gogog hadé tagog, haripeut ku teuteureuyeun, monyét ngagugulung kalapa, cara kuda leupas ti gedogan, paanteur-anteur julang. Buku lama; isinya dipakai untuk arti dan gambaran.'
	},
	{
		id: 'bp-src-masduki-2015',
		title:
			'Kearifan lokal orang Sunda dalam ungkapan tradisional di Kampung Kuta Kabupaten Ciamis (Patanjala 7(2), 2015)',
		url: 'https://archive.org/details/aam-masduki-kearifan-lokal-orang-sunda-dalam-ungkapan-tradisional',
		author: 'Aam Masduki, Balai Pelestarian Nilai Budaya Bandung',
		note: 'Babasan dan paribasa yang masih dipakai sehari-hari di Kampung Kuta, dengan arti Indonesia dan penjelasan nilai (silih asih silih asah silih asuh, nyaur kudu diukur, kudu paheuyeuk-heuyeuk leungeun, mending kendor ngagembol).'
	},
	{
		id: 'bp-src-suherman-2017',
		title: 'Nationality values of Sundanese words and proverbs (CONAPLIN dan ICOLLITE 2017)',
		url: 'https://www.scitepress.org/PublishedPapers/2017/71709/71709.pdf',
		author: 'Agus Suherman, Pendidikan Bahasa Daerah UPI',
		note: 'Babasan dan paribasa dari Sumarsono (2001) dan Sudaryat (2016) dengan arti Inggris, dikelompokkan menurut nilai (runtut raut, sapapait samamanis, ciri sabumi cara sadésa, leuleus jeujeur liat tali).'
	},
	{
		id: 'bp-src-soal-sd6-sumatif',
		title: 'Sumatif akhir semester I Bahasa Sunda SD/MI kelas 6 (dokumen Google)',
		url: 'https://docs.google.com/document/d/1Q4AeEE8NHGuuDADvQuKv-98DByh4O8EV/export?format=pdf',
		author: 'Penyusun soal tidak disebut',
		note: 'Soal babasan (tiis ceuli, lara balangsak, beurat beunghar, kembang buruan, lembur singkur, kalimah rumpang untuk bodo aléwoh) dan paribasa (bibilintik ti leuleutik, indung tunggul rahayu, bengkung ngariung, buruk-buruk papan jati, moal unggut kalinduan). Dasar level sd.'
	},
	{
		id: 'bp-src-soal-sd6-us',
		title:
			'Lembar soal ujian sekolah Bahasa Sunda kelas VI tahun pelajaran 2021/2022 (dokumen Google)',
		url: 'https://docs.google.com/document/d/1vBmnXc9Up_aA9ghLcilQkASmrGFWUbgn/export?format=pdf',
		author: 'Penyusun soal tidak disebut',
		note: 'Soal 43: tuliskan arti paribasa cikaracak ninggang batu, laun-laun jadi legok.'
	},
	{
		id: 'bp-src-soal-smp7-kisi',
		title:
			'Kisi-kisi Kurikulum Merdeka Bahasa Sunda SMP kelas VII semester genap 2024/2025 (dokumen Google)',
		url: 'https://docs.google.com/document/d/1ckiCU0tw4LQIwnGf5GRHprHDWuomWb7b/export?format=pdf',
		author: 'Penyusun tidak disebut',
		note: 'Materi pedaran paribasa: arti ngajul béntang ku asiwung, ngadék sacékna nilas saplasna, monyét ngagugulung kalapa. Dasar level smp.'
	},
	{
		id: 'bp-src-soal-smp8-pat',
		title: 'Soal prediksi PAT Bahasa Sunda SMP/MTs kelas VIII/2, Kurikulum 2013 (dokumen Google)',
		url: 'https://docs.google.com/document/d/1LNc6Z1XlrDGh1fyofWMxpit--nTjRKQm/export?format=pdf',
		author: 'Penyusun soal tidak disebut',
		note: 'Soal 31: paribasa tentang tabiat anak yang mirip orang tua, pilihan uncal tara ridueun ku tanduk, umur gagaduhan banda sasampiran, uyah mah tara téés ka luhur, ulah kuméok méméh dipacok.'
	},
	{
		id: 'bp-src-soal-smp9-pas',
		title:
			'Kisi-kisi soal penilaian akhir semester Bahasa Sunda kelas IX/I 2022/2023, Kurikulum 2013 (dokumen Google)',
		url: 'https://docs.google.com/document/d/14SNcwhYHLoy4ft3qfDkcoSpiGblS7oyZ/export?format=pdf',
		author: 'Penyusun tidak disebut',
		note: 'Indikator: arti babasan hujan cipanon dan héjo tihang, melengkapi paribasa ka cai jadi saleuwi.'
	},
	{
		id: 'bp-src-soal-smp9-uas',
		title:
			'Soal prediksi UAS/PAS Bahasa Sunda SMP/MTs kelas IX semester 1, 2018/2019 (dokumen Google)',
		url: 'https://docs.google.com/document/d/1SdaPjOIOEm5GwbCIV26IDTvRqk8SyCBK/export?format=pdf',
		author: 'Penyusun soal tidak disebut',
		note: 'Soal 16: paribasa tentang ibu sebagai sumber kemuliaan anak, pilihan mipit kudu amit ngala kudu bébéja, indung tunggul rahayu bapa tangkal darajat, buruk-buruk papan jati.'
	},
	{
		id: 'bp-src-soal-mts-um',
		title: 'Soal ujian madrasah Bahasa Sunda MTs tahun pelajaran 2021/2022 (dokumen Google)',
		url: 'https://docs.google.com/document/d/1fo1mcdb66Qs1e5xDpdUy9mhJMYwSoJMV/export?format=pdf',
		author: 'Penyusun soal tidak disebut',
		note: 'Soal 11 sampai 20: paribasa bermakna mustahil (piit ngeundeuk-ngeundeuk pasir, ngudag-ngudag kalangkang heulang, ngajul béntang ku asiwung) dan pengecualiannya bonténg ngalawan kadu; arti kokolot begog; jenis paribasa (cul dogdog tinggal igel, batok bulu eusi madu, halodo sataun lantis ku hujan sapoé, kudu bisa ngeureut neundeun).'
	},
	{
		id: 'bp-src-soal-mts9-usbn',
		title: 'Kisi-kisi USBN Bahasa Sunda MTs kelas IX/2 tahun pelajaran 2021/2022 (dokumen Google)',
		url: 'https://docs.google.com/document/d/1lcqyJjBVKwUG1mO2YVTP1PyzphkT2p6v/export?format=pdf',
		author: 'Penyusun tidak disebut',
		note: 'Indikator: arti mapatahan ngojay ka meri dan moro julang ngaleupaskeun peusing; melengkapi pagiri-giri calik ... tampian, kudu tungkul ka ... tanggah ka sadapan, ... ngahuapan manéh, kawas ... leupas ti gedogan; arti hadé goréng ku basa.'
	},
	{
		id: 'bp-src-soal-1k5',
		title: 'Kumpulan soal pilihan ganda Bahasa Sunda, jenjang tidak tertulis (dokumen Google)',
		url: 'https://docs.google.com/document/d/1K5-n9mFzm7zEX7vxnclhwSZPrdReQi8X/export?format=pdf',
		author: 'Penyusun soal tidak disebut',
		note: 'Soal 31: "ngomongna hadé, padahal maksudna ngahina" dengan pilihan indit sirib, hawar biwir, getas harupateun, handap lanyap; soal 32: batok bulu eusi madu. Bacaannya tentang murid SMP, tetapi kelas tidak disebut.'
	},
	{
		id: 'bp-src-kompas',
		title: '50 contoh paribasa Sunda dan artinya (Kompas.com Skola, 2024)',
		url: 'https://www.kompas.com/skola/read/2024/11/20/130000469/50-contoh-paribasa-sunda-dan-artinya?page=all',
		author: 'Kompas.com',
		note: 'Paribasa dengan arti Indonesia (mapatahan ngojay ka meri, neukteuk curuk dina pingping, kawas nanggeuy endog beubeureumna, nyeungeut damar di suhunan, sato busana daging).'
	},
	{
		id: 'bp-src-bundalia',
		title: 'Babasan jeung paribasa basa Sunda (blog YasPeMaInsidi, 2012)',
		url: 'https://bundaliainsidi.blogspot.com/2012/02/babasan-jeung-paribasa-basa-sunda.html',
		author: 'Blog sekolah (YasPeMaInsidi)',
		note: 'Daftar panjang dengan arti Sunda (hujan cipanon, lembur singkur mandala singkah).'
	},
	{
		id: 'bp-src-esensihati',
		title: 'Peribahasa Sunda dan artinya, bagian 11 (blog Lantunan Kata, 2015)',
		url: 'http://esensihati.blogspot.com/2015/06/peribahasa-sunda-dan-artinya-part-11.html',
		author: 'Blog pribadi',
		note: 'Arti Indonesia untuk rempug jukung.'
	}
];

const DISUSUN = 'contoh disusun';
const SB_CONTO = 'Dikutip dari Sukabumi Update (contoh dari kanal YouTube lustiana anwar).';

export const idioms: Idiom[] = [
	// Babasan
	{
		id: 'bp-ahli-leleb',
		kind: 'babasan',
		su: 'ahli leleb',
		meaning: 'suka sekali makan, tukang makan',
		literal: 'ahli makan (leleb dari lelebok)',
		level: 'sd',
		example: {
			su: 'Si Ujang mah ahli leleb, naon waé didahar.',
			id: 'Si Ujang itu tukang makan, apa saja dimakan.',
			note: DISUSUN
		},
		note: 'Sukabumi Update: singkatan dari *ahli lelebok*.',
		sources: ['bp-src-rani-6sd', 'bp-src-sb-babasan-a']
	},
	{
		id: 'bp-akal-koja',
		kind: 'babasan',
		su: 'akal koja',
		meaning: 'akal jahat atau licik',
		literal: 'akal + koja',
		level: 'sd',
		note: 'Arti kata *koja* tidak dijelaskan sumber. Sukabumi Update juga memuat *akal keling* dan *akal bulus* dengan arti yang sama.',
		sources: ['bp-src-rani-6sd', 'bp-src-sb-babasan-a']
	},
	{
		id: 'bp-akal-bulus',
		kind: 'babasan',
		su: 'akal bulus',
		meaning: 'akal licik',
		literal: 'akal labi-labi (bulus)',
		note: 'Sama dengan ungkapan Indonesia akal bulus.',
		sources: ['bp-src-sb-babasan-a']
	},
	{
		id: 'bp-amis-budi',
		kind: 'babasan',
		su: 'amis budi',
		meaning: 'ramah, murah senyum, baik budi',
		literal: 'manis budi',
		level: 'sd',
		example: {
			su: 'Bu guru anyar téh amis budi, unggal papanggih sok seuri.',
			id: 'Bu guru baru itu ramah, setiap bertemu selalu tersenyum.',
			note: DISUSUN
		},
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-babasan', 'bp-src-jatisunda', 'bp-src-sb-babasan-a']
	},
	{
		id: 'bp-amis-daging',
		kind: 'babasan',
		su: 'amis daging',
		meaning: 'kulitnya mudah kena penyakit, luka kecil cepat jadi borok atau bisul',
		literal: 'manis daging',
		level: 'sd',
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-babasan', 'bp-src-sb-babasan-a']
	},
	{
		id: 'bp-asa-bucat-bisul',
		kind: 'babasan',
		su: 'asa bucat bisul',
		meaning: 'merasa lega setelah menyelesaikan pekerjaan berat',
		literal: 'terasa (seperti) bisul pecah',
		level: 'sd',
		example: {
			su: 'Sanggeus ujian réngsé, asa bucat bisul.',
			id: 'Setelah ujian selesai, rasanya lega sekali.',
			note: DISUSUN
		},
		sources: ['bp-src-rani-6sd']
	},
	{
		id: 'bp-atah-adol',
		kind: 'babasan',
		su: 'atah adol',
		meaning: 'kurang ajar, kurang didikan sehingga menyebalkan',
		literal: 'mentah + adol',
		level: 'sd',
		note: 'Arti kata *adol* tidak dijelaskan sumber. Sukabumi Update: *kurang pangawarah*, *pikakeuheuleun*; juga memuat *atah warah* dengan arti mirip.',
		sources: ['bp-src-rani-6sd', 'bp-src-sb-babasan-a']
	},
	{
		id: 'bp-atah-anjang',
		kind: 'babasan',
		su: 'atah anjang',
		meaning: 'jarang berkunjung ke rumah saudara atau orang lain',
		literal: 'mentah (dalam hal) berkunjung',
		level: 'sd',
		example: {
			su: 'Boga dulur téh atah anjang, terahir datang ka dieu téh dua taun katukang.',
			id: 'Punya saudara jarang berkunjung, terakhir datang ke sini dua tahun lalu.',
			note: SB_CONTO
		},
		sources: [
			'bp-src-rani-6sd',
			'bp-src-suwiki-babasan',
			'bp-src-jatisunda',
			'bp-src-sb-babasan-a',
			'bp-src-sb-babasan-conto'
		]
	},
	{
		id: 'bp-aya-bagja-teu-daulat',
		kind: 'babasan',
		su: 'aya bagja teu daulat',
		meaning: 'mendapat keberuntungan tetapi tidak jadi atau tidak sampai menikmatinya',
		literal: 'ada untung, tidak berdaulat (tidak ditakdirkan)',
		level: 'sd',
		note: 'Natawisastra: *nurek meunang untung teu tulus*. Bentuknya klausa, tetapi rangkuman kelas 6 SD menggolongkannya babasan.',
		sources: ['bp-src-rani-6sd', 'bp-src-natawisastra']
	},
	{
		id: 'bp-ayem-tengtrem',
		kind: 'babasan',
		su: 'ayem tengtrem',
		meaning: 'tenteram, hati senang tanpa rasa takut atau khawatir',
		literal: 'tenang tenteram',
		level: 'sd',
		note: 'Wikipédia menulis *ayeum tengtrem*.',
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-babasan', 'bp-src-sb-babasan-a']
	},
	{
		id: 'bp-babalik-pikir',
		kind: 'babasan',
		su: 'babalik pikir',
		meaning: 'sadar dari kesalahan, insaf, berubah dari buruk menjadi baik',
		literal: 'berbalik pikiran',
		level: 'sd',
		example: {
			su: 'Ayeuna mah manéhna geus babalik pikir, teu bangor deui.',
			id: 'Sekarang dia sudah insaf, tidak nakal lagi.',
			note: DISUSUN
		},
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-babasan', 'bp-src-jatisunda', 'bp-src-sb-babasan-b']
	},
	{
		id: 'bp-beak-dengkak',
		kind: 'babasan',
		su: 'béak déngkak',
		meaning: 'sudah berusaha dengan segala cara tetapi belum berhasil',
		literal: 'habis + déngkak',
		level: 'sd',
		example: {
			su: 'Geus béak déngkak néangan pagawéan, tapi can meunang waé.',
			id: 'Sudah berusaha segala cara mencari pekerjaan, tetapi belum dapat juga.',
			note: DISUSUN
		},
		note: 'Arti kata *déngkak* tidak dijelaskan sumber.',
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-babasan', 'bp-src-sb-babasan-b']
	},
	{
		id: 'bp-bengkok-tikoro',
		kind: 'babasan',
		su: 'béngkok tikoro',
		meaning: 'tidak kebagian makanan atau rezeki karena datang terlambat',
		literal: 'bengkok kerongkongan',
		level: 'sd',
		example: {
			su: 'Datang kabeurangan, antukna béngkok tikoro, dahareun geus béak.',
			id: 'Datang kesiangan, akhirnya tidak kebagian, makanan sudah habis.',
			note: DISUSUN
		},
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-babasan', 'bp-src-sb-babasan-b']
	},
	{
		id: 'bp-beurat-birit',
		kind: 'babasan',
		su: 'beurat birit',
		meaning: 'malas, susah disuruh',
		literal: 'berat pantat',
		level: 'sd',
		example: {
			su: 'Kudu ngarumasakeun manéh, urang mah jalma teu boga, ulah beurat birit.',
			id: 'Harus tahu diri, kita orang tidak punya, jangan malas kalau disuruh.',
			note: SB_CONTO
		},
		note: 'Lawannya *hampang birit*.',
		sources: [
			'bp-src-rani-6sd',
			'bp-src-suwiki-babasan',
			'bp-src-jatisunda',
			'bp-src-sb-babasan-b',
			'bp-src-sb-babasan-conto'
		]
	},
	{
		id: 'bp-hampang-birit',
		kind: 'babasan',
		su: 'hampang birit',
		meaning: 'mudah disuruh, tidak malas (juga dipahami: rajin)',
		literal: 'ringan pantat',
		level: 'sd',
		example: {
			su: 'Jalma nu hampang birit mah déét rejekina, sabab loba nu mikanyaah.',
			id: 'Orang yang rajin mudah rezekinya, sebab banyak yang menyayangi.',
			note: SB_CONTO
		},
		note: 'Lawannya *beurat birit*. Arti inti di semua sumber: *babari dititah* (mudah disuruh), *heunteu kedul* (tidak malas). Kata rajin hanya ada di Jatisunda dan Sukabumi Update; Kamus Élmuning hanya memberi *babari dititah*.',
		sources: [
			'bp-src-rani-6sd',
			'bp-src-suwiki-babasan',
			'bp-src-jatisunda',
			'bp-src-sb-babasan-conto'
		]
	},
	{
		id: 'bp-hampang-leungeun',
		kind: 'babasan',
		su: 'hampang leungeun',
		meaning: 'suka memukul',
		literal: 'ringan tangan',
		level: 'sd',
		example: {
			su: 'Ulah diheureuyan si Ujang mah, jelemana hampang leungeun, bisi nyabok.',
			id: 'Jangan diganggu si Ujang, orangnya suka memukul, nanti menampar.',
			note: SB_CONTO
		},
		note: 'Jebakan: "ringan tangan" dalam bahasa Indonesia berarti suka menolong, sedangkan *hampang leungeun* berarti suka memukul.',
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-babasan', 'bp-src-sb-babasan-conto']
	},
	{
		id: 'bp-bodo-alewoh',
		kind: 'babasan',
		su: 'bodo aléwoh',
		meaning: 'kurang pengetahuan tetapi mau bertanya, tidak malu bertanya',
		literal: 'bodoh + aléwoh',
		level: 'sd',
		example: {
			su: 'Mending gé bodo aléwoh, daék tatanya ka nu nyaho, batan akon-akon pinter.',
			id: 'Lebih baik tidak tahu tapi mau bertanya kepada yang tahu, daripada mengaku pintar.',
			note: 'contoh disusun, meniru kalimat rumpang di soal SD kelas 6'
		},
		note: 'Sumber berbeda: Wikipédia, Sukabumi Update dan kalimat rumpang soal SD kelas 6 ("*daék tatanya*") memberi arti bodoh tapi mau bertanya; rangkuman kelas 6 SD menulis "*teu daek tatanya*". Di sini diikuti mayoritas. Lawannya *bodo katotoloyoh*.',
		sources: [
			'bp-src-suwiki-babasan',
			'bp-src-sb-babasan-b',
			'bp-src-soal-sd6-sumatif',
			'bp-src-rani-6sd'
		]
	},
	{
		id: 'bp-bodo-katotoloyoh',
		kind: 'babasan',
		su: 'bodo katotoloyoh',
		meaning: 'bodoh dan tidak mau bertanya atau mendengar nasihat orang yang tahu',
		literal: 'bodoh + katotoloyoh',
		note: 'Satu sumber saja. Lawannya *bodo aléwoh*.',
		sources: ['bp-src-sb-babasan-b']
	},
	{
		id: 'bp-buntut-kasiran',
		kind: 'babasan',
		su: 'buntut kasiran',
		meaning: 'pelit, kikir, susah memberi',
		literal: 'ekor + kasiran',
		level: 'sd',
		example: {
			su: 'Ménta saeutik gé teu dibéré, buntut kasiran pisan.',
			id: 'Minta sedikit pun tidak diberi, pelit sekali.',
			note: DISUSUN
		},
		note: 'Sukabumi Update menulis *buntut kasir*. Arti kata *kasiran* tidak dijelaskan sumber.',
		sources: [
			'bp-src-rani-6sd',
			'bp-src-suwiki-babasan',
			'bp-src-suwiki-babasan-paribasa',
			'bp-src-jatisunda',
			'bp-src-sb-babasan-b',
			'bp-src-natawisastra'
		]
	},
	{
		id: 'bp-cueut-ka-hareup',
		kind: 'babasan',
		su: 'cueut ka hareup',
		meaning: 'sudah tua, mendekati ajal',
		literal: 'condong ke depan',
		level: 'sd',
		note: 'Arti harfiah *cueut* sebagai condong atau meruncing ke depan dari pengetahuan umum, belum dicek. Sukabumi Update memuatnya di daftar paribasa.',
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-babasan', 'bp-src-sb-paribasa-c']
	},
	{
		id: 'bp-dogdog-pangrewong',
		kind: 'babasan',
		su: 'dogdog pangréwong',
		meaning: 'sekadar omongan tambahan, ikut menimpali atau menambah-nambah cerita',
		literal: 'gendang dogdog pengiring',
		level: 'sd',
		note: 'Rangkuman kelas 6 SD menulis *dogdog parewong*.',
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-babasan']
	},
	{
		id: 'bp-elmu-ajug',
		kind: 'babasan',
		su: 'élmu ajug',
		meaning: 'pandai menasihati orang lain, tetapi dirinya sendiri tidak berbuat benar',
		literal: 'ilmu ajug (kaki pelita)',
		level: 'sd',
		example: {
			su: 'Ulah élmu ajug, nyarék batur ngaroko padahal sorangan ngaroko.',
			id: 'Jangan cuma pandai menasihati: melarang orang merokok padahal sendiri merokok.',
			note: DISUSUN
		},
		note: 'Gambaran *ajug* (menerangi sekeliling, bagian bawahnya sendiri gelap) dari pengetahuan umum, tidak disebut sumber.',
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-babasan', 'bp-src-jatisunda', 'bp-src-masduki-2015']
	},
	{
		id: 'bp-epes-meer',
		kind: 'babasan',
		su: 'épés méér',
		meaning: 'cengeng, mudah menangis, mudah putus asa',
		level: 'sd',
		example: {
			su: 'Ulah sok épés méér lamun paménta teu diturutan téh.',
			id: 'Jangan cengeng kalau permintaan tidak dituruti.',
			note: SB_CONTO
		},
		note: 'Tidak ada bacaan harfiah yang jelas.',
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-babasan', 'bp-src-sb-babasan-conto']
	},
	{
		id: 'bp-harewos-bojong',
		kind: 'babasan',
		su: 'haréwos bojong',
		meaning: 'berbisik tetapi terdengar oleh orang lain',
		literal: 'bisikan + bojong',
		level: 'sd',
		note: 'Arti *bojong* dalam babasan ini tidak dijelaskan sumber.',
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-babasan']
	},
	{
		id: 'bp-haripeut-ku-teuteureuyeun',
		kind: 'babasan',
		su: 'haripeut ku teuteureuyeun',
		meaning: 'mudah tergoda iming-iming (terutama makanan atau pemberian) tanpa berpikir panjang',
		literal: 'rakus oleh yang bisa ditelan',
		level: 'sd',
		example: {
			su: 'Ulah haripeut ku teuteureuyeun, can tangtu nu méré téh boga maksud hadé.',
			id: 'Jangan mudah tergoda pemberian, belum tentu yang memberi bermaksud baik.',
			note: DISUSUN
		},
		note: 'Mamikos memasukkannya ke peribahasa; Wikipédia dan rangkuman SD ke babasan. Natawisastra: *nu gancang narima henteu dipikir*.',
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-babasan', 'bp-src-mamikos', 'bp-src-natawisastra']
	},
	{
		id: 'bp-hejo-tihang',
		kind: 'babasan',
		su: 'héjo tihang',
		meaning: 'suka berpindah-pindah pekerjaan atau tempat tinggal',
		literal: 'hijau tiang',
		level: 'sd',
		example: {
			su: 'Maman mah asana héjo tihang, kamari jadi supir, ayeuna jadi tukang daging.',
			id: 'Maman sering pindah pekerjaan, kemarin jadi sopir, sekarang jadi tukang daging.',
			note: SB_CONTO
		},
		note: 'Natawisastra menjelaskan gambarannya: tiang bambu rumah baru masih hijau, penghuninya sudah pindah lagi. Juga diuji di kisi-kisi SMP kelas IX.',
		sources: [
			'bp-src-rani-6sd',
			'bp-src-suwiki-babasan',
			'bp-src-jatisunda',
			'bp-src-sb-babasan-conto',
			'bp-src-natawisastra',
			'bp-src-soal-smp9-pas'
		]
	},
	{
		id: 'bp-heuras-genggerong',
		kind: 'babasan',
		su: 'heuras genggerong',
		meaning: 'bicaranya kasar',
		literal: 'keras tenggorokan',
		level: 'sd',
		example: {
			su: 'Najan heuras genggerong, haténa mah hadé.',
			id: 'Meski bicaranya kasar, hatinya baik.',
			note: DISUSUN
		},
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-babasan']
	},
	{
		id: 'bp-heurin-ku-letah',
		kind: 'babasan',
		su: 'heurin ku létah',
		meaning: 'tidak berani mengatakan hal yang perlu dikatakan karena takut',
		literal: 'sesak oleh lidah',
		note: 'Hanya dari Natawisastra (buku lama, ejaan lama dinormalkan).',
		sources: ['bp-src-natawisastra']
	},
	{
		id: 'bp-kembang-buruan',
		kind: 'babasan',
		su: 'kembang buruan',
		meaning: 'anak yang sedang senang-senangnya bermain di halaman',
		literal: 'bunga halaman',
		level: 'sd',
		example: {
			su: 'Barudak nu keur kembang buruan mah resepna ulin waé.',
			id: 'Anak-anak yang sedang masa bermain senangnya main terus.',
			note: DISUSUN
		},
		note: 'Soal SD kelas 6 menanyakan arti babasan ini.',
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-babasan', 'bp-src-soal-sd6-sumatif']
	},
	{
		id: 'bp-leumpeuh-yuni',
		kind: 'babasan',
		su: 'leumpeuh yuni',
		meaning: 'tidak kuat melihat hal yang menakutkan atau mengagetkan',
		literal: 'lemas + yuni',
		level: 'sd',
		note: 'Satu sumber saja; arti kata *yuni* tidak dijelaskan.',
		sources: ['bp-src-rani-6sd']
	},
	{
		id: 'bp-ngabuntut-bangkong',
		kind: 'babasan',
		su: 'ngabuntut bangkong',
		meaning: 'tidak jelas ujungnya, tidak selesai (cerita atau pekerjaan)',
		literal: 'berekor (seperti) kodok',
		level: 'sd',
		example: {
			su: 'Caritana ngabuntut bangkong, teu puguh tungtungna.',
			id: 'Ceritanya tidak selesai, tidak jelas ujungnya.',
			note: DISUSUN
		},
		note: 'Pamekar VI memasukkannya ke daftar paribasa: karena tidak tahu perkaranya, tidak bisa meneruskan ceritanya. Kodok dewasa tidak berekor (pengetahuan umum).',
		sources: ['bp-src-rani-6sd', 'bp-src-pamekar-6']
	},
	{
		id: 'bp-nyoo-gado',
		kind: 'babasan',
		su: 'nyoo gado',
		meaning: 'kurang ajar, melunjak, mempermainkan orang yang pantas dihormati',
		literal: 'nyoo + dagu',
		level: 'sd',
		note: 'Arti kata *nyoo* tidak dijelaskan sumber. Rangkuman SD: *ngunghak*, *ngalunjak*; Wikipédia: *ngaheureuykeun jalma nu pantes dihormat*.',
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-daptar']
	},
	{
		id: 'bp-era-parada',
		kind: 'babasan',
		su: 'éra parada',
		meaning: 'malu karena kelakuan orang lain',
		literal: 'malu + parada',
		level: 'sd',
		note: 'Satu sumber, ditulis *era paradah*; ejaan dan arti kata *parada* perlu dicek.',
		sources: ['bp-src-rani-6sd']
	},
	{
		id: 'bp-geulis-gunung',
		kind: 'babasan',
		su: 'geulis gunung',
		meaning: 'tampak cantik dari jauh, dari dekat tidak',
		literal: 'cantik (seperti) gunung',
		level: 'sd',
		note: 'Gunung tampak indah dari jauh (pengetahuan umum).',
		sources: ['bp-src-rani-6sd']
	},
	{
		id: 'bp-gede-hulu',
		kind: 'babasan',
		su: 'gedé hulu',
		meaning: 'sombong, angkuh',
		literal: 'besar kepala',
		example: {
			su: 'Kakara meunang juara sakali geus gedé hulu.',
			id: 'Baru sekali juara sudah sombong.',
			note: DISUSUN
		},
		note: 'Sama dengan "besar kepala" dalam bahasa Indonesia. Contoh babasan dalam Kamus Umum Basa Sunda LBSS (dikutip Sukabumi Update): urutannya tetap, *huluna gedé* bukan babasan.',
		sources: ['bp-src-jatisunda', 'bp-src-sb-babasan-a']
	},
	{
		id: 'bp-kulak-canggeum',
		kind: 'babasan',
		su: 'kulak canggeum',
		meaning: 'rezeki dan nasib tiap orang sudah ditentukan Tuhan',
		literal: 'takaran + canggeum',
		note: '*Kulak* adalah takaran beras (pengetahuan umum); arti *canggeum* tidak dijelaskan sumber.',
		sources: ['bp-src-jatisunda']
	},
	{
		id: 'bp-panjang-lengkah',
		kind: 'babasan',
		su: 'panjang léngkah',
		meaning: 'banyak pengalaman, sering bepergian jauh',
		literal: 'panjang langkah',
		example: {
			su: 'Pa Haji mah panjang léngkah, geus ngumbara ka mana-mana.',
			id: 'Pak Haji itu banyak pengalaman, sudah mengembara ke mana-mana.',
			note: DISUSUN
		},
		sources: ['bp-src-jatisunda']
	},
	{
		id: 'bp-saur-manuk',
		kind: 'babasan',
		su: 'saur manuk',
		meaning: 'menjawab atau bersuara serempak',
		literal: 'sahutan burung',
		example: {
			su: 'Ditanya ku guru, barudak ngajawab saur manuk.',
			id: 'Ditanya guru, anak-anak menjawab serempak.',
			note: DISUSUN
		},
		note: 'Blog Jatisunda: bisa juga berarti aklamasi dalam musyawarah.',
		sources: ['bp-src-jatisunda']
	},
	{
		id: 'bp-gurat-batu',
		kind: 'babasan',
		su: 'gurat batu',
		meaning: 'keras kepala, hanya mau menurut kehendak sendiri',
		literal: 'goresan (di) batu',
		example: {
			su: 'Percuma méré saran ka si Kabayan mah, moal narimakeun da jelemana gurat batu.',
			id: 'Percuma memberi saran kepada si Kabayan, tidak akan diterima karena dia keras kepala.',
			note: SB_CONTO
		},
		sources: ['bp-src-suwiki-babasan', 'bp-src-sb-babasan-conto']
	},
	{
		id: 'bp-laer-gado',
		kind: 'babasan',
		su: 'laér gado',
		meaning: 'suka meminta, mudah tergiur makanan orang lain',
		literal: 'panjang dagu',
		example: {
			su: 'Sanajan geus wareg, Tatang mah laér gado ka dahareun Asép.',
			id: 'Walaupun sudah kenyang, Tatang tergiur makanan Asep.',
			note: SB_CONTO
		},
		note: 'Judul di sumber tertulis *laer gadog*, kalimatnya *laer gado*.',
		sources: ['bp-src-suwiki-babasan', 'bp-src-sb-babasan-conto']
	},
	{
		id: 'bp-peujit-koreseun',
		kind: 'babasan',
		su: 'peujit koréseun',
		meaning: 'sering makan tetapi cepat lapar lagi',
		literal: 'usus + koréseun',
		example: {
			su: 'Jajang mah budakna peujit koréseun, bieu kakara dahar geus lapar deui.',
			id: 'Jajang itu anaknya cepat lapar, baru saja makan sudah lapar lagi.',
			note: SB_CONTO
		},
		note: 'Satu sumber; arti kata *koréseun* tidak dijelaskan.',
		sources: ['bp-src-sb-babasan-conto']
	},
	{
		id: 'bp-lesang-kuras',
		kind: 'babasan',
		su: 'lésang kuras',
		meaning: 'tidak bisa memegang uang, berapa pun selalu habis',
		literal: 'lésang (lepas) + kuras',
		example: {
			su: 'Ari jalma anu lésang kuras mah atuh ulah dijadikeun bendahara.',
			id: 'Orang yang tidak bisa memegang uang jangan dijadikan bendahara.',
			note: SB_CONTO
		},
		note: 'Satu sumber; arti harfiah kedua kata belum dicek.',
		sources: ['bp-src-sb-babasan-conto']
	},
	{
		id: 'bp-kurung-batok',
		kind: 'babasan',
		su: 'kurung batok',
		meaning: 'jarang keluar rumah sehingga kurang pengalaman, tidak tahu apa-apa',
		literal: 'kurung tempurung',
		level: 'sd',
		example: {
			su: 'Rumasa kuring mah kurung batok.',
			id: 'Saya sadar diri, saya ini jarang ke mana-mana (kurang pengalaman).',
			note: 'Dikutip dari Pamekar VI (Ngalarapkeun paribasa).'
		},
		note: 'Pamekar VI: *teu kungsi indit ka nu jauh, tetep di lemburna*. Buku itu menyebutnya paribasa, Wikipédia babasan.',
		sources: ['bp-src-suwiki-babasan', 'bp-src-pamekar-6']
	},
	{
		id: 'bp-gantung-denge',
		kind: 'babasan',
		su: 'gantung déngé',
		meaning: 'tidak selesai mendengar, baru mendengar setengahnya',
		literal: 'gantung dengar',
		example: {
			su: 'Kuring mah gantung déngé, teu nyaho tungtungna kumaha.',
			id: 'Saya hanya dengar setengah, tidak tahu ujungnya bagaimana.',
			note: DISUSUN
		},
		sources: ['bp-src-suwiki-babasan']
	},
	{
		id: 'bp-gantung-teureuyeun',
		kind: 'babasan',
		su: 'gantung teureuyeun',
		meaning: 'makan tidak puas karena makanannya kurang',
		literal: 'gantung telanan',
		sources: ['bp-src-suwiki-babasan']
	},
	{
		id: 'bp-getas-harupateun',
		kind: 'babasan',
		su: 'getas harupateun',
		meaning: 'mudah menuduh atau menghukum orang',
		literal: 'getas (rapuh seperti) harupat',
		note: '*Harupat* (lidi ijuk) dari pengetahuan umum; gambaran ini belum dicek.',
		sources: ['bp-src-suwiki-babasan', 'bp-src-soal-1k5']
	},
	{
		id: 'bp-handap-lanyap',
		kind: 'babasan',
		su: 'handap lanyap',
		meaning: 'bicaranya halus dan sopan, padahal maksudnya menghina',
		literal: 'rendah + lanyap',
		note: 'Soal pilihan ganda menulis *handap lanayap*. Sukabumi Update memuat *adab lanyap* dengan arti mirip.',
		sources: ['bp-src-suwiki-babasan', 'bp-src-soal-1k5', 'bp-src-sb-babasan-a']
	},
	{
		id: 'bp-hawara-biwir',
		kind: 'babasan',
		su: 'hawara biwir',
		meaning: 'suka memberi tahu orang lain sebelum rencananya dikerjakan',
		literal: 'hawara + bibir',
		note: 'Soal pilihan ganda menulis *hawar biwir*; arti kata *hawara* tidak dijelaskan sumber.',
		sources: ['bp-src-suwiki-babasan', 'bp-src-soal-1k5']
	},
	{
		id: 'bp-heureut-pakeun',
		kind: 'babasan',
		su: 'heureut pakeun',
		meaning: 'sedikit yang dimiliki, serba kekurangan',
		literal: 'sempit + pakeun',
		sources: ['bp-src-suwiki-babasan']
	},
	{
		id: 'bp-indit-sirib',
		kind: 'babasan',
		su: 'indit sirib',
		meaning: 'pergi sekeluarga',
		literal: 'pergi + sirib',
		example: {
			su: 'Lebaran kamari urang indit sirib ka lembur.',
			id: 'Lebaran kemarin kami pergi sekeluarga ke kampung.',
			note: DISUSUN
		},
		note: 'Arti kata *sirib* tidak dijelaskan sumber.',
		sources: ['bp-src-suwiki-babasan', 'bp-src-soal-1k5']
	},
	{
		id: 'bp-kokolot-begog',
		kind: 'babasan',
		su: 'kokolot begog',
		meaning: 'anak yang meniru omongan atau kelakuan orang tua, sok tua',
		literal: 'meniru orang tua + begog',
		level: 'smp',
		example: {
			su: 'Budak téh kokolot begog, ngomongna siga aki-aki.',
			id: 'Anak itu sok tua, bicaranya seperti kakek-kakek.',
			note: DISUSUN
		},
		note: 'Soal ujian madrasah MTs menanyakan pemakaian babasan ini.',
		sources: ['bp-src-suwiki-babasan', 'bp-src-soal-mts-um']
	},
	{
		id: 'bp-adigung-adiguna',
		kind: 'babasan',
		su: 'adigung adiguna',
		meaning: 'sombong, merasa paling unggul',
		example: {
			su: 'Sanajan geus beunghar, ulah adigung adiguna.',
			id: 'Meskipun sudah kaya, jangan sombong.',
			note: DISUSUN
		},
		note: 'Tidak ada bacaan harfiah yang jelas. Juga muncul dalam arti paribasa *ulah pangkat méméh jeneng* (Sukabumi Update).',
		sources: ['bp-src-sb-babasan-a', 'bp-src-sb-paribasa-u']
	},
	{
		id: 'bp-anak-emas',
		kind: 'babasan',
		su: 'anak emas',
		meaning: 'orang kepercayaan atau anak yang paling disayang dan diistimewakan',
		literal: 'anak emas',
		note: 'Sama dengan ungkapan Indonesia.',
		sources: ['bp-src-sb-babasan-a']
	},
	{
		id: 'bp-anak-bawang',
		kind: 'babasan',
		su: 'anak bawang',
		meaning: 'hanya ikut-ikutan, tidak termasuk inti',
		literal: 'anak bawang',
		note: 'Sama dengan ungkapan Indonesia.',
		sources: ['bp-src-sb-babasan-a']
	},
	{
		id: 'bp-apal-cangkem',
		kind: 'babasan',
		su: 'apal cangkem',
		meaning: 'hafal di mulut saja tanpa mengerti artinya',
		literal: 'hafal mulut',
		example: {
			su: 'Ulah ngan apal cangkem, kudu ngarti hartina.',
			id: 'Jangan cuma hafal di mulut, harus mengerti artinya.',
			note: DISUSUN
		},
		sources: ['bp-src-sb-babasan-a']
	},
	{
		id: 'bp-ateul-biwir',
		kind: 'babasan',
		su: 'ateul biwir',
		meaning: 'selalu ingin bicara meskipun tidak perlu',
		literal: 'gatal bibir',
		example: {
			su: 'Ulah ateul biwir, teu kabéh kudu dicaritakeun.',
			id: 'Jangan gatal mulut, tidak semua harus diceritakan.',
			note: DISUSUN
		},
		sources: ['bp-src-sb-babasan-a']
	},
	{
		id: 'bp-asak-jeujeuhan',
		kind: 'babasan',
		su: 'asak jeujeuhan',
		meaning: 'matang pertimbangannya',
		literal: 'matang pertimbangan',
		note: 'Sukabumi Update juga memuat *asak pikir*, *asak rampa* dan *asak sasar* dengan arti mirip.',
		sources: ['bp-src-sb-babasan-a']
	},
	{
		id: 'bp-awet-rajet',
		kind: 'babasan',
		su: 'awét rajét',
		meaning: 'awet (lama bersama) tetapi sering bertengkar, biasanya dalam rumah tangga',
		literal: 'awet + robek',
		note: '*Rajét* sebagai robek dari pengetahuan umum.',
		sources: ['bp-src-sb-babasan-a']
	},
	{
		id: 'bp-aya-garad',
		kind: 'babasan',
		su: 'aya garad',
		meaning: 'ada maksud tersembunyi, ada pamrih, tidak ikhlas',
		literal: 'ada garad',
		note: 'Arti kata *garad* tidak dijelaskan sumber.',
		sources: ['bp-src-sb-babasan-a']
	},
	{
		id: 'bp-bau-lisung',
		kind: 'babasan',
		su: 'bau lisung',
		meaning: 'kampungan',
		literal: 'bau lesung',
		sources: ['bp-src-sb-babasan-b']
	},
	{
		id: 'bp-banting-tulang',
		kind: 'babasan',
		su: 'banting tulang',
		meaning: 'bekerja keras mati-matian',
		literal: 'banting tulang',
		note: 'Sama dengan ungkapan Indonesia.',
		sources: ['bp-src-sb-babasan-b']
	},
	{
		id: 'bp-beuteung-karet',
		kind: 'babasan',
		su: 'beuteung karet',
		meaning: 'kuat makan banyak',
		literal: 'perut karet',
		example: {
			su: 'Si Dadan mah beuteung karet, dahar tilu piring gé béak.',
			id: 'Si Dadan itu kuat makan, tiga piring pun habis.',
			note: DISUSUN
		},
		sources: ['bp-src-sb-babasan-b']
	},
	{
		id: 'bp-beureum-beungeut',
		kind: 'babasan',
		su: 'beureum beungeut',
		meaning: 'menanggung malu di depan orang banyak',
		literal: 'merah muka',
		example: {
			su: 'Asa beureum beungeut dicarékan hareupeun babaturan.',
			id: 'Rasanya malu sekali dimarahi di depan teman-teman.',
			note: DISUSUN
		},
		sources: ['bp-src-sb-babasan-b']
	},
	{
		id: 'bp-bodas-ceuli',
		kind: 'babasan',
		su: 'bodas ceuli',
		meaning: 'penakut, tidak punya nyali',
		literal: 'putih telinga',
		sources: ['bp-src-sb-babasan-b']
	},
	{
		id: 'bp-bulu-taneuh',
		kind: 'babasan',
		su: 'bulu taneuh',
		meaning: 'petani',
		literal: 'bulu tanah',
		sources: ['bp-src-sb-babasan-b']
	},
	{
		id: 'bp-buah-ati',
		kind: 'babasan',
		su: 'buah ati',
		meaning: 'kekasih, orang yang sangat disayang',
		literal: 'buah hati',
		note: 'Sukabumi Update juga menulis *buah haté*.',
		sources: ['bp-src-sb-babasan-b']
	},
	{
		id: 'bp-bisa-lolondokan',
		kind: 'babasan',
		su: 'bisa lolondokan',
		meaning: 'pandai menyesuaikan diri dengan siapa saja dan di mana saja',
		literal: 'bisa (berubah seperti) bunglon',
		example: {
			su: 'Manéhna mah bisa lolondokan, gaul jeung saha waé gé akur.',
			id: 'Dia pandai menyesuaikan diri, bergaul dengan siapa saja pun akur.',
			note: DISUSUN
		},
		note: '*Londok* adalah bunglon (Wikipédia menautkan *lolondokan* ke artikel *Londok*). Natawisastra: *campur jeung nu kolot siga kolot, jeung nu ngora siga ngora*.',
		sources: [
			'bp-src-sb-babasan-b',
			'bp-src-suwiki-daptar',
			'bp-src-natawisastra',
			'bp-src-masduki-2015'
		]
	},
	{
		id: 'bp-birit-aseupan',
		kind: 'babasan',
		su: 'birit aseupan',
		meaning: 'tidak mau diam, duduk miring ke sana ke mari',
		literal: 'pantat kukusan (aseupan)',
		sources: ['bp-src-sb-babasan-b']
	},
	{
		id: 'bp-beurat-beunghar',
		kind: 'babasan',
		su: 'beurat beunghar',
		meaning: 'kaya raya',
		literal: 'berat (karena) kaya',
		level: 'sd',
		sources: ['bp-src-sb-babasan-b', 'bp-src-soal-sd6-sumatif']
	},
	{
		id: 'bp-lara-balangsak',
		kind: 'babasan',
		su: 'lara balangsak',
		meaning: 'hidup susah dan sengsara',
		literal: 'sakit + sengsara',
		level: 'sd',
		note: 'Soal SD kelas 6 memuatnya sebagai babasan keadaan tanpa arti; arti dari pengetahuan umum (*lara* = sakit, *balangsak* = sengsara), perlu dicek.',
		sources: ['bp-src-soal-sd6-sumatif']
	},
	{
		id: 'bp-lembur-singkur',
		kind: 'babasan',
		su: 'lembur singkur',
		meaning: 'kampung terpencil, jauh dari keramaian',
		literal: 'kampung terpencil',
		level: 'sd',
		example: {
			su: 'Baheula mah ieu téh lembur singkur, can aya jalan aspal.',
			id: 'Dulu ini kampung terpencil, belum ada jalan aspal.',
			note: DISUSUN
		},
		note: 'Bentuk lengkapnya *lembur singkur, mandala singkah*. Soal SD kelas 6 juga menanyakan artinya.',
		sources: ['bp-src-soal-sd6-sumatif', 'bp-src-bundalia']
	},
	{
		id: 'bp-hujan-cipanon',
		kind: 'babasan',
		su: 'hujan cipanon',
		meaning: 'banyak tangis, suasana penuh air mata',
		literal: 'hujan air mata',
		level: 'smp',
		example: {
			su: 'Basa paturay téh hujan cipanon.',
			id: 'Saat perpisahan itu penuh air mata.',
			note: DISUSUN
		},
		note: 'Kisi-kisi kelas IX juga menanyakan artinya.',
		sources: ['bp-src-soal-smp9-pas', 'bp-src-bundalia']
	},
	{
		id: 'bp-beres-roes',
		kind: 'babasan',
		su: 'bérés roés',
		meaning: 'beres tuntas tanpa buntut masalah; rukun',
		literal: 'beres (dengan pengulangan bunyi roés)',
		level: 'sd',
		example: {
			su: 'Acarana bérés roés, teu aya nu kuciwa.',
			id: 'Acaranya beres tuntas, tidak ada yang kecewa.',
			note: DISUSUN
		},
		note: 'Rancagé V memasukkannya ke daftar paribasa *hirup sauyunan* (arti: runtut raut); Sukabumi Update ke babasan. Pamekar XII memakainya untuk acara yang tertib.',
		sources: ['bp-src-rancage-5', 'bp-src-sb-babasan-b', 'bp-src-pamekar-12']
	},
	{
		id: 'bp-runtut-raut',
		kind: 'babasan',
		su: 'runtut raut',
		meaning: 'rukun dan akur, terutama suami istri',
		literal: 'runtut (dengan pengulangan bunyi raut)',
		level: 'sd',
		note: 'Rancagé V memakainya sebagai arti *bérés roés* dan *ka cai jadi saleuwi*.',
		sources: ['bp-src-rancage-5', 'bp-src-suherman-2017', 'bp-src-sb-babasan-b']
	},
	{
		id: 'bp-galehgeh-gado',
		kind: 'babasan',
		su: 'galéhgéh gado',
		meaning: 'ramah, mudah akrab dengan orang',
		literal: 'galéhgéh + dagu',
		note: 'Arti kata *galéhgéh* tidak dijelaskan sumber.',
		sources: ['bp-src-suwiki-daptar']
	},
	{
		id: 'bp-handap-asor',
		kind: 'babasan',
		su: 'handap asor',
		meaning: 'rendah hati, mau menghargai dan menghormati orang lain',
		literal: 'rendah (dan) rendah',
		example: {
			su: 'Sanajan pinter, manéhna tetep handap asor ka saréréa.',
			id: 'Meskipun pintar, dia tetap rendah hati kepada semua orang.',
			note: DISUSUN
		},
		note: 'Mamikos memuatnya dalam paribasa *luhur budi handap asor, soméah hadé ka sémah*.',
		sources: ['bp-src-suwiki-daptar', 'bp-src-mamikos']
	},
	{
		id: 'bp-lantip-budi',
		kind: 'babasan',
		su: 'lantip budi',
		meaning: 'cepat mengerti maksud orang meski tidak diucapkan terus terang',
		literal: 'tajam budi',
		sources: ['bp-src-suwiki-daptar']
	},
	{
		id: 'bp-macan-biungan',
		kind: 'babasan',
		su: 'macan biungan',
		meaning: 'orang yang tidak akur dengan orang sekampungnya',
		literal: 'macan (induk) beranak',
		note: 'Arti harfiah *biungan* (induk yang sedang beranak) dari pengetahuan umum, perlu dicek.',
		sources: ['bp-src-suwiki-daptar']
	},
	{
		id: 'bp-kawas-hayam-panyambungan',
		kind: 'babasan',
		su: 'kawas hayam panyambungan',
		meaning: 'canggung, celingukan di keramaian karena tidak ada yang dikenal',
		literal: 'seperti ayam (di tempat) penyabungan',
		note: '*Panyambungan* sebagai tempat sabung ayam dari pengetahuan umum, perlu dicek.',
		sources: ['bp-src-suwiki-daptar']
	},
	{
		id: 'bp-kawas-himi-himi',
		kind: 'babasan',
		su: 'kawas himi-himi',
		meaning: 'hampir selalu berdua, tidak mau berpisah',
		literal: 'seperti himi-himi',
		note: '*Himi-himi* adalah nama binatang; jenisnya tidak dijelaskan sumber.',
		sources: ['bp-src-suwiki-daptar']
	},
	{
		id: 'bp-kawas-tatah',
		kind: 'babasan',
		su: 'kawas tatah',
		meaning: 'tidak punya inisiatif, harus disuruh terus',
		literal: 'seperti pahat',
		example: {
			su: 'Budak téh kawas tatah, mun teu dititah moal digawé.',
			id: 'Anak itu harus disuruh terus, kalau tidak disuruh tidak akan bekerja.',
			note: DISUSUN
		},
		note: 'Pahat baru bekerja kalau dipukul (pengetahuan umum).',
		sources: ['bp-src-suwiki-daptar']
	},
	{
		id: 'bp-nepi-ka-pakotrek-iteuk',
		kind: 'babasan',
		su: 'nepi ka pakotrek iteuk',
		meaning: 'sampai tua bersama',
		literal: 'sampai tongkat saling beradu',
		example: {
			su: 'Mugia langgeng nepi ka pakotrek iteuk.',
			id: 'Semoga langgeng sampai tua bersama.',
			note: DISUSUN
		},
		sources: ['bp-src-suwiki-daptar']
	},
	{
		id: 'bp-kawas-anjing-tutung-buntut',
		kind: 'babasan',
		su: 'kawas anjing tutung buntut',
		meaning: 'tidak mau diam, gelisah ke sana ke mari',
		literal: 'seperti anjing yang ekornya terbakar',
		sources: ['bp-src-suwiki-babasan']
	},

	// Paribasa
	{
		id: 'bp-adat-kakurung-ku-iga',
		kind: 'paribasa',
		su: 'Adat kakurung ku iga',
		meaning: 'tabiat atau kebiasaan (buruk) sulit diubah',
		literal: 'tabiat terkurung oleh tulang rusuk',
		example: {
			su: 'Geus sababaraha kali dibéjaan, tetep waé telat. Adat kakurung ku iga.',
			id: 'Sudah beberapa kali diberi tahu, tetap saja terlambat. Tabiat memang sulit diubah.',
			note: DISUSUN
		},
		sources: ['bp-src-suwiki-paribasa', 'bp-src-jatisunda', 'bp-src-mamikos']
	},
	{
		id: 'bp-adean-ku-kuda-beureum',
		kind: 'paribasa',
		su: 'Adéan ku kuda beureum',
		meaning: 'bangga atau bergaya dengan barang pinjaman',
		literal: 'berlagak dengan kuda merah',
		note: 'Gambaran kuda tunggangan berasal dari kehidupan lama; maknanya tetap dipahami.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-jatisunda', 'bp-src-mamikos']
	},
	{
		id: 'bp-agul-ku-payung-butut',
		kind: 'paribasa',
		su: 'Agul ku payung butut',
		meaning: 'membanggakan keturunan atau leluhur sendiri',
		literal: 'bangga dengan payung usang',
		example: {
			su: 'Ulah agul ku payung butut, nu penting mah usaha sorangan.',
			id: 'Jangan membanggakan leluhur, yang penting usaha sendiri.',
			note: DISUSUN
		},
		note: 'Natawisastra memakai bentuk *ngagulkeun payung butut*: memuji leluhur sendiri.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-natawisastra']
	},
	{
		id: 'bp-asa-mobok-manggih-gorowong',
		kind: 'paribasa',
		su: 'Asa mobok manggih gorowong',
		meaning:
			'keinginan terpenuhi dengan cara tak disangka; dapat pertolongan ketika sedang berusaha',
		literal: 'serasa melubangi, menemukan rongga',
		example: {
			su: 'Keur butuh duit keur sakola, aya nu nawaran pagawéan. Asa mobok manggih gorowong.',
			id: 'Sedang butuh uang untuk sekolah, ada yang menawari pekerjaan. Seperti mendapat jalan tak terduga.',
			note: DISUSUN
		},
		sources: ['bp-src-suwiki-paribasa', 'bp-src-masduki-2015', 'bp-src-natawisastra']
	},
	{
		id: 'bp-aya-cukang-komo-meuntas',
		kind: 'paribasa',
		su: 'Aya cukang komo meuntas',
		meaning: 'ada jalan atau kesempatan untuk mewujudkan keinginan',
		literal: 'ada jembatan, apalagi menyeberang',
		note: 'Natawisastra: *aya jalan komo meuntas*.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-natawisastra']
	},
	{
		id: 'bp-banda-tatalang-raga',
		kind: 'paribasa',
		su: 'Banda tatalang raga',
		meaning: 'harta gunanya untuk menolong diri (badan)',
		literal: 'harta penolong badan',
		sources: ['bp-src-suwiki-paribasa']
	},
	{
		id: 'bp-batok-bulu-eusi-madu',
		kind: 'paribasa',
		su: 'Batok bulu eusi madu',
		meaning: 'luarnya tampak jelek atau sederhana, padahal dalamnya (hati, ilmu, harta) baik',
		literal: 'tempurung berbulu berisi madu',
		level: 'smp',
		example: {
			su: 'Katénjona mah bangor, padahal bageur pisan. Batok bulu eusi madu.',
			id: 'Kelihatannya nakal, padahal baik sekali. Luarnya jelek, dalamnya baik.',
			note: DISUSUN
		},
		sources: [
			'bp-src-suwiki-paribasa',
			'bp-src-masduki-2015',
			'bp-src-soal-mts-um',
			'bp-src-soal-1k5'
		]
	},
	{
		id: 'bp-bengkung-bekas-nyalahan',
		kind: 'paribasa',
		su: 'Bengkung bekas nyalahan',
		meaning: 'waktu kecil baik, setelah besar berubah buruk; menyimpang dari yang benar',
		literal: 'bengkok bekas salah (tumbuh)',
		note: 'Masduki memakai bentuk larangan: *ulah bengkung bekas nyalahan*.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-masduki-2015']
	},
	{
		id: 'bp-bentik-curuk-balas-nunjuk',
		kind: 'paribasa',
		su: 'Bentik curuk balas nunjuk',
		meaning: 'suka menyuruh orang lain, dirinya sendiri tidak mau bekerja',
		literal: 'jentik telunjuk, hanya menunjuk',
		note: 'Sukabumi Update memuat bentuk pendek *bentik curuk* sebagai babasan.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-sb-babasan-b']
	},
	{
		id: 'bp-buruk-buruk-papan-jati',
		kind: 'paribasa',
		su: 'Buruk-buruk papan jati',
		meaning: 'seburuk apa pun kesalahan kerabat, tetap ingin menolong dan memaafkan',
		literal: 'biar lapuk tetap papan jati',
		level: 'sd',
		example: {
			su: 'Najan adina sok nyusahkeun, buruk-buruk papan jati, tetep ditulungan.',
			id: 'Meski adiknya sering menyusahkan, namanya saudara, tetap ditolong.',
			note: DISUSUN
		},
		note: 'Muncul sebagai pilihan jawaban di soal SD kelas 6 dan SMP kelas IX.',
		sources: [
			'bp-src-suwiki-paribasa',
			'bp-src-suwiki-daptar',
			'bp-src-soal-sd6-sumatif',
			'bp-src-soal-smp9-uas'
		]
	},
	{
		id: 'bp-caina-herang-laukna-beunang',
		kind: 'paribasa',
		su: 'Caina hérang, laukna beunang',
		meaning: 'tujuan tercapai tanpa menimbulkan masalah atau sakit hati',
		literal: 'airnya jernih, ikannya tertangkap',
		example: {
			su: 'Pasualanana réngsé, caina hérang laukna beunang, teu aya nu nyeri haté.',
			id: 'Masalahnya selesai dengan baik, tidak ada yang sakit hati.',
			note: DISUSUN
		},
		note: 'Mamikos menulis *hérang caina*, *beunang laukna*.',
		sources: [
			'bp-src-suwiki-paribasa',
			'bp-src-sb-paribasa-c',
			'bp-src-mamikos',
			'bp-src-natawisastra'
		]
	},
	{
		id: 'bp-cikaracak-ninggang-batu',
		kind: 'paribasa',
		su: 'Cikaracak ninggang batu, laun-laun jadi legok',
		meaning: 'yang sulit bisa dicapai kalau dikerjakan dengan tekun sedikit demi sedikit',
		literal: 'tetesan air menimpa batu, lama-lama jadi cekung',
		level: 'sd',
		example: {
			su: 'Diajar basa Sunda unggal poé saeutik-saeutik, cikaracak ninggang batu laun-laun jadi legok.',
			id: 'Belajar bahasa Sunda tiap hari sedikit-sedikit, lama-lama pasti bisa.',
			note: DISUSUN
		},
		note: 'Soal ujian sekolah SD kelas VI menanyakan artinya. Masduki menulis *cikarakak*.',
		sources: [
			'bp-src-suwiki-paribasa',
			'bp-src-jatisunda',
			'bp-src-sb-paribasa-c',
			'bp-src-mamikos',
			'bp-src-masduki-2015',
			'bp-src-soal-sd6-us'
		]
	},
	{
		id: 'bp-clik-putih-clak-herang',
		kind: 'paribasa',
		su: 'Clik putih, clak hérang',
		meaning: 'tulus ikhlas dari hati yang bersih',
		literal: 'tetes putih, tetes jernih',
		note: 'Wikipédia menggabungkannya dengan *caang bulan opat belas*.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-sb-paribasa-c']
	},
	{
		id: 'bp-cul-dogdog-tinggal-igel',
		kind: 'paribasa',
		su: 'Cul dogdog tinggal igel',
		meaning: 'meninggalkan pekerjaan pokok demi pekerjaan lain yang tidak menghasilkan',
		literal: 'gendang dilepas, tinggal tariannya',
		level: 'smp',
		example: {
			su: 'Ulah cul dogdog tinggal igel, sakola heula sing bener.',
			id: 'Jangan tinggalkan kewajiban utama, sekolah dulu yang benar.',
			note: DISUSUN
		},
		sources: [
			'bp-src-suwiki-paribasa',
			'bp-src-sb-paribasa-c',
			'bp-src-soal-mts-um',
			'bp-src-soal-mts9-usbn'
		]
	},
	{
		id: 'bp-gindi-pikir-belang-bayah',
		kind: 'paribasa',
		su: 'Gindi pikir belang bayah',
		meaning: 'berprasangka buruk, berhati jahat kepada orang lain',
		literal: 'kotor pikiran, belang paru-paru',
		note: 'Masduki memakai bentuk larangan: *ulah gindi pikir belang bayah*.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-masduki-2015']
	},
	{
		id: 'bp-goong-nabeuh-maneh',
		kind: 'paribasa',
		su: 'Goong nabeuh manéh',
		meaning: 'memuji atau membanggakan diri sendiri',
		literal: 'gong memukul dirinya sendiri',
		example: {
			su: 'Unggal nyarita ngan ukur muji diri, goong nabeuh manéh.',
			id: 'Setiap bicara hanya memuji diri, membanggakan diri sendiri.',
			note: DISUSUN
		},
		sources: ['bp-src-suwiki-paribasa']
	},
	{
		id: 'bp-hade-gogog-hade-tagog',
		kind: 'paribasa',
		su: 'Hadé gogog hadé tagog',
		meaning: 'baik tutur kata dan baik sikap',
		literal: 'baik gonggongan, baik sikap tubuh',
		example: {
			su: 'Ana nyarita hadé pokna, lemes basana, kapan nya nu kitu sok disebut hadé gogog hadé tagog téh.',
			id: 'Kalau bicara baik ucapannya, halus bahasanya; yang seperti itu yang disebut baik tutur dan sikap.',
			note: 'Dikutip dari cerita contoh Natawisastra, ejaan dinormalkan.'
		},
		note: 'Pamekar XII memakainya bersama *hadé budi hadé basa* dalam bab berbicara di depan umum.',
		sources: [
			'bp-src-suwiki-paribasa',
			'bp-src-suwiki-daptar',
			'bp-src-mamikos',
			'bp-src-masduki-2015',
			'bp-src-natawisastra',
			'bp-src-pamekar-12'
		]
	},
	{
		id: 'bp-hade-ku-omong-goreng-ku-omong',
		kind: 'paribasa',
		su: 'Hadé ku omong, goréng ku omong',
		meaning:
			'baik buruknya urusan bergantung pada cara membicarakannya; masalah bisa diselesaikan dengan musyawarah',
		literal: 'baik oleh omongan, buruk oleh omongan',
		level: 'smp',
		example: {
			su: 'Urang badamikeun waé, hadé ku omong goréng ku omong.',
			id: 'Kita musyawarahkan saja, semua bisa diselesaikan dengan bicara baik-baik.',
			note: DISUSUN
		},
		note: 'Kisi-kisi USBN MTs memakai bentuk *hadé goréng ku basa*.',
		sources: ['bp-src-suwiki-daptar', 'bp-src-suherman-2017', 'bp-src-soal-mts9-usbn']
	},
	{
		id: 'bp-halodo-sataun-lantis-ku-hujan-sapoe',
		kind: 'paribasa',
		su: 'Halodo sataun lantis ku hujan sapoé',
		meaning: 'kebaikan yang banyak hilang oleh keburukan yang sedikit',
		literal: 'kemarau setahun hilang oleh hujan sehari',
		level: 'smp',
		example: {
			su: 'Sataun hadé, sakali bohong leungit kapercayaan. Halodo sataun lantis ku hujan sapoé.',
			id: 'Setahun berbuat baik, sekali bohong hilang kepercayaan. Kebaikan banyak hilang oleh satu keburukan.',
			note: DISUSUN
		},
		sources: ['bp-src-suwiki-paribasa', 'bp-src-soal-mts-um']
	},
	{
		id: 'bp-indung-tunggul-rahayu',
		kind: 'paribasa',
		su: 'Indung tunggul rahayu, bapa tangkal darajat',
		meaning: 'keselamatan dan kebahagiaan anak bergantung pada restu dan doa ibu bapaknya',
		literal: 'ibu pangkal keselamatan, bapak batang derajat',
		level: 'sd',
		example: {
			su: 'Kudu hormat ka kolot, apan indung tunggul rahayu, bapa tangkal darajat.',
			id: 'Harus hormat kepada orang tua, bukankah restu ibu bapak sumber keselamatan dan derajat kita.',
			note: DISUSUN
		},
		note: 'Muncul di soal SD kelas 6 dan sebagai jawaban soal SMP kelas IX.',
		sources: [
			'bp-src-suwiki-paribasa',
			'bp-src-suwiki-daptar',
			'bp-src-soal-sd6-sumatif',
			'bp-src-soal-smp9-uas'
		]
	},
	{
		id: 'bp-jati-kasilih-ku-junti',
		kind: 'paribasa',
		su: 'Jati kasilih ku junti',
		meaning: 'yang baik tergeser oleh yang buruk',
		literal: 'jati tergantikan oleh junti',
		note: 'Arti kata *junti* tidak dijelaskan sumber.',
		sources: ['bp-src-suwiki-paribasa']
	},
	{
		id: 'bp-ka-cai-jadi-saleuwi',
		kind: 'paribasa',
		su: 'Ka cai jadi saleuwi, ka darat jadi salebak',
		meaning: 'selalu kompak dan bersatu, sepakat dalam satu tujuan',
		literal: 'ke air jadi satu lubuk, ke darat jadi satu lembah',
		level: 'sd',
		example: {
			su: 'Urang sakelas mah kudu ka cai jadi saleuwi, ka darat jadi salebak.',
			id: 'Kita satu kelas harus selalu kompak.',
			note: DISUSUN
		},
		note: 'Varian: *ka cai kudu saleuwi* (Masduki); *salogak* di akhir (Natawisastra). Muncul di Rancagé V, soal SD kelas 6 dan kisi-kisi SMP kelas IX.',
		sources: [
			'bp-src-suwiki-paribasa',
			'bp-src-mamikos',
			'bp-src-rancage-5',
			'bp-src-masduki-2015',
			'bp-src-natawisastra',
			'bp-src-soal-sd6-sumatif',
			'bp-src-soal-smp9-pas'
		]
	},
	{
		id: 'bp-kaciwit-kulit-kabawa-daging',
		kind: 'paribasa',
		su: 'Kaciwit kulit kabawa daging',
		meaning: 'ikut tercemar atau terbawa-bawa oleh kesalahan saudara dekat',
		literal: 'tercubit kulit, terbawa daging',
		example: {
			su: 'Lanceukna nu salah, adina milu dicarékan. Kaciwit kulit kabawa daging.',
			id: 'Kakaknya yang salah, adiknya ikut dimarahi. Ikut kena karena saudara.',
			note: DISUSUN
		},
		sources: ['bp-src-suwiki-paribasa', 'bp-src-jatisunda']
	},
	{
		id: 'bp-kalapa-bijil-ti-cungap',
		kind: 'paribasa',
		su: 'Kalapa bijil ti cungap',
		meaning: 'rahasia terbongkar oleh pelakunya sendiri',
		literal: 'kelapa keluar dari lubangnya',
		example: {
			su: 'Rusiahna kanyahoan ti manéhna sorangan, kalapa bijil ti cungap.',
			id: 'Rahasianya ketahuan dari mulutnya sendiri.',
			note: DISUSUN
		},
		note: 'Arti *cungap* (lubang pada kelapa) dari pengetahuan umum, perlu dicek.',
		sources: ['bp-src-suwiki-paribasa']
	},
	{
		id: 'bp-kudu-bisa-ngeureut-neundeun',
		kind: 'paribasa',
		su: 'Kudu bisa ngeureut neundeun',
		meaning: 'harus pandai mengatur rezeki, sedikit tapi cukup',
		literal: 'harus bisa memotong (dan) menyimpan',
		level: 'smp',
		example: {
			su: 'Gajih saeutik gé mahi, asal bisa ngeureut neundeun.',
			id: 'Gaji kecil pun cukup, asal pandai mengatur.',
			note: DISUSUN
		},
		sources: ['bp-src-suwiki-paribasa', 'bp-src-soal-mts-um']
	},
	{
		id: 'bp-lamun-keyeng-tangtu-pareng',
		kind: 'paribasa',
		su: 'Lamun keyeng tangtu pareng',
		meaning: 'kalau dikerjakan sungguh-sungguh pasti berhasil',
		literal: 'kalau tekun, pasti tercapai',
		example: {
			su: 'Diajar sing getol, lamun keyeng tangtu pareng.',
			id: 'Belajarlah dengan rajin, kalau sungguh-sungguh pasti berhasil.',
			note: DISUSUN
		},
		sources: ['bp-src-suwiki-paribasa']
	},
	{
		id: 'bp-landung-kandungan-laer-aisan',
		kind: 'paribasa',
		su: 'Landung kandungan, laér aisan',
		meaning: 'bijaksana dan lapang pikiran dalam menghadapi masalah; mengayomi orang lain',
		literal: 'panjang kandungan, panjang gendongan',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-masduki-2015', 'bp-src-suherman-2017']
	},
	{
		id: 'bp-lauk-buruk-milu-mijah',
		kind: 'paribasa',
		su: 'Lauk buruk milu mijah',
		meaning: 'ikut campur atau ikut bicara dalam urusan yang bukan tempatnya',
		literal: 'ikan busuk ikut bertelur',
		note: 'Natawisastra: lengkapnya *lauk buruk milu mijah*, *piritan milu endogan*.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-natawisastra']
	},
	{
		id: 'bp-leuleus-jeujeur-liat-tali',
		kind: 'paribasa',
		su: 'Leuleus jeujeur, liat tali',
		meaning: 'bijaksana dan luwes dalam memutuskan perkara',
		literal: 'lentur joran, liat tali (pancing)',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-suherman-2017']
	},
	{
		id: 'bp-lodong-kosong-sok-ngalentrung',
		kind: 'paribasa',
		su: 'Lodong kosong sok ngalentrung',
		meaning: 'orang yang banyak bicara biasanya sedikit ilmunya',
		literal: 'tabung bambu kosong nyaring bunyinya',
		example: {
			su: 'Loba omong tapi teu bisa nanaon, lodong kosong sok ngalentrung.',
			id: 'Banyak bicara tapi tidak bisa apa-apa, tong kosong nyaring bunyinya.',
			note: DISUSUN
		},
		note: 'Mirip "tong kosong nyaring bunyinya". Mamikos menulis *ngelentrung*.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-mamikos']
	},
	{
		id: 'bp-marebutkeun-paisan-kosong',
		kind: 'paribasa',
		su: 'Marebutkeun paisan kosong',
		meaning: 'memperebutkan hal yang tidak ada gunanya',
		literal: 'memperebutkan pepes kosong',
		sources: ['bp-src-suwiki-paribasa']
	},
	{
		id: 'bp-mindingan-beungeut-ku-saweuy',
		kind: 'paribasa',
		su: 'Mindingan beungeut ku saweuy',
		meaning: 'menutupi hati yang buruk dengan sikap manis; benci tetapi pura-pura suka',
		literal: 'menutupi muka dengan saweuy',
		note: 'Wikipédia: benci tapi pura-pura suka. Natawisastra: *api-api suka* (sama dengan *abang-abang lambé*). Arti kata *saweuy* tidak dijelaskan.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-natawisastra']
	},
	{
		id: 'bp-mipit-kudu-amit',
		kind: 'paribasa',
		su: 'Mipit kudu amit, ngala kudu ménta',
		meaning: 'kalau mau mengambil sesuatu harus minta izin dulu kepada pemiliknya',
		literal: 'memetik harus pamit, mengambil harus minta',
		level: 'smp',
		example: {
			su: 'Mun rék nginjeum buku, bébéja heula. Mipit kudu amit, ngala kudu ménta.',
			id: 'Kalau mau meminjam buku, bilang dulu. Mengambil harus izin.',
			note: DISUSUN
		},
		note: 'Soal SMP kelas IX: *mipit kudu amit ngala kudu bébéja*. Daptar Wikipédia memuat bentuk negatif *mipit teu amit ngala teu ménta*.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-suwiki-daptar', 'bp-src-soal-smp9-uas']
	},
	{
		id: 'bp-moro-julang-ngaleupaskeun-peusing',
		kind: 'paribasa',
		su: 'Moro julang ngaleupaskeun peusing',
		meaning: 'mengejar sesuatu yang belum pasti dan melepaskan yang sudah di tangan',
		literal: 'memburu burung julang, melepaskan trenggiling',
		level: 'smp',
		example: {
			su: 'Ulah moro julang ngaleupaskeun peusing, pagawéan nu geus aya ulah ditinggalkeun.',
			id: 'Jangan mengejar yang belum pasti, pekerjaan yang sudah ada jangan ditinggalkan.',
			note: DISUSUN
		},
		note: 'Juga contoh paribasa dalam definisi LBSS (lewat Wikipédia).',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-soal-mts-um', 'bp-src-soal-mts9-usbn']
	},
	{
		id: 'bp-mun-teu-ngakal-moal-ngakeul',
		kind: 'paribasa',
		su: 'Mun teu ngakal moal ngakeul',
		meaning: 'kalau tidak berusaha (bekerja) tidak akan makan',
		literal: 'kalau tidak berakal, tidak akan mengakeul (mengaduk nasi)',
		note: '*Ngakeul* (mengipas dan mengaduk nasi di dulang) dari pengetahuan umum.',
		sources: ['bp-src-suwiki-paribasa']
	},
	{
		id: 'bp-nete-taraje-nincak-hambalan',
		kind: 'paribasa',
		su: 'Nété taraje nincak hambalan',
		meaning: 'melakukan sesuatu bertahap, tidak tergesa-gesa',
		literal: 'meniti tangga, menginjak anak tangga',
		example: {
			su: 'Diajar téh kudu nété taraje nincak hambalan, ti nu gampang heula.',
			id: 'Belajar itu harus bertahap, dari yang mudah dulu.',
			note: DISUSUN
		},
		sources: ['bp-src-suwiki-paribasa', 'bp-src-jatisunda']
	},
	{
		id: 'bp-neukteuk-curuk-dina-pingping',
		kind: 'paribasa',
		su: 'Neukteuk curuk dina pingping',
		meaning: 'mencelakakan atau membuka aib keluarga sendiri',
		literal: 'memotong telunjuk di atas paha',
		example: {
			su: 'Nyaritakeun aib kulawarga ka batur mah sarua jeung neukteuk curuk dina pingping.',
			id: 'Menceritakan aib keluarga kepada orang lain sama saja dengan mencelakakan keluarga sendiri.',
			note: DISUSUN
		},
		sources: ['bp-src-suwiki-paribasa', 'bp-src-kompas']
	},
	{
		id: 'bp-ngadek-sacekna-nilas-saplasna',
		kind: 'paribasa',
		su: 'Ngadék sacékna, nilas saplasna',
		meaning: 'berkata atau bertindak apa adanya, tidak bohong dan tidak melebih-lebihkan',
		literal: 'membacok sekena-kenanya, memotong selebar yang terkena',
		level: 'smp',
		example: {
			su: 'Mun nyaritakeun kajadian, ngadék sacékna nilas saplasna, ulah ditambahan.',
			id: 'Kalau menceritakan kejadian, apa adanya saja, jangan ditambah-tambahi.',
			note: DISUSUN
		},
		sources: ['bp-src-suwiki-paribasa', 'bp-src-soal-smp7-kisi']
	},
	{
		id: 'bp-ngaliarkeun-taleus-ateul',
		kind: 'paribasa',
		su: 'Ngaliarkeun taleus ateul',
		meaning: 'menyebarkan kejelekan orang atau fitnah',
		literal: 'menyebarkan talas gatal',
		example: {
			su: 'Ulah ngaliarkeun taleus ateul, can tangtu béja téh bener.',
			id: 'Jangan menyebarkan keburukan orang, belum tentu kabar itu benar.',
			note: DISUSUN
		},
		note: 'Sukabumi Update memakai bentuk larangan: *ulah ngaliarkeun taleus ateul*.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-sb-paribasa-u']
	},
	{
		id: 'bp-ngawur-kasintu-nyieuhkeun-hayam',
		kind: 'paribasa',
		su: 'Ngawur kasintu nyieuhkeun hayam',
		meaning: 'menyayangi orang lain tetapi mengabaikan saudara sendiri',
		literal: 'menaburi (makanan) burung kasintu, mengusir ayam (sendiri)',
		sources: ['bp-src-suwiki-paribasa']
	},
	{
		id: 'bp-ngindung-ka-waktu',
		kind: 'paribasa',
		su: 'Ngindung ka waktu, ngabapa ka jaman',
		meaning: 'menyesuaikan diri dengan keadaan zaman',
		literal: 'beribu kepada waktu, berbapak kepada zaman',
		example: {
			su: 'Kolot ayeuna ogé diajar maké HP, ngindung ka waktu ngabapa ka jaman.',
			id: 'Orang tua sekarang juga belajar memakai HP, menyesuaikan diri dengan zaman.',
			note: DISUSUN
		},
		sources: ['bp-src-suwiki-paribasa']
	},
	{
		id: 'bp-ngukur-ka-kujur',
		kind: 'paribasa',
		su: 'Ngukur ka kujur, nimbang ka awak',
		meaning: 'mengukur kemampuan dan keadaan diri sendiri, tidak berlebihan',
		literal: 'mengukur pada badan, menimbang pada tubuh',
		example: {
			su: 'Mun rék meuli motor, kudu ngukur ka kujur nimbang ka awak.',
			id: 'Kalau mau membeli motor, harus disesuaikan dengan kemampuan sendiri.',
			note: DISUSUN
		},
		note: 'Wikipédia: *ngukur ka kujur nimbang ka badan*; Mamikos: *kudu ngukur ka kujur, nimbang ka awak*.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-mamikos']
	},
	{
		id: 'bp-pacikrak-ngalawan-merak',
		kind: 'paribasa',
		su: 'Pacikrak ngalawan merak',
		meaning: 'yang kecil atau miskin melawan yang besar atau kaya',
		literal: 'burung pacikrak melawan merak',
		sources: ['bp-src-suwiki-paribasa']
	},
	{
		id: 'bp-ulah-pagiri-giri-calik',
		kind: 'paribasa',
		su: 'Ulah pagiri-giri calik, pagirang-girang tampian',
		meaning: 'jangan berebut kedudukan atau kekuasaan, jangan saling ingin paling tinggi',
		literal: 'jangan berlomba ke depan tempat duduk, berlomba ke hulu tempat mandi',
		level: 'sd',
		example: {
			su: 'Dina milih pupuhu kelas, ulah pagiri-giri calik, pagirang-girang tampian.',
			id: 'Dalam memilih ketua kelas, jangan saling berebut kedudukan.',
			note: DISUSUN
		},
		note: 'Pamekar V meminta murid melanjutkan "*ulah pagiri-giri calik*, ...". Wikipédia menulis *pagiri-giri cai*. Juga di kisi-kisi USBN MTs.',
		sources: [
			'bp-src-suwiki-paribasa',
			'bp-src-pamekar-5',
			'bp-src-sb-paribasa-u',
			'bp-src-masduki-2015',
			'bp-src-soal-mts9-usbn'
		]
	},
	{
		id: 'bp-piit-ngeundeuk-ngeundeuk-pasir',
		kind: 'paribasa',
		su: 'Piit ngeundeuk-ngeundeuk pasir',
		meaning: 'menginginkan hal yang mustahil dicapai sendiri',
		literal: 'burung pipit mengangkat-angkat bukit',
		level: 'smp',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-soal-mts-um']
	},
	{
		id: 'bp-pupulur-memeh-mantun',
		kind: 'paribasa',
		su: 'Pupulur méméh mantun',
		meaning: 'meminta upah sebelum bekerja',
		literal: 'menyantap bekal sebelum membawakan pantun',
		example: {
			su: 'Ménta buruh heula méméh digawé mah pupulur méméh mantun.',
			id: 'Minta upah dulu sebelum bekerja itu namanya pupulur méméh mantun.',
			note: DISUSUN
		},
		note: 'Masduki memakai bentuk larangan: *ulah pupulur méméh mantun*. Gambaran juru pantun (pertunjukan lama) dari pengetahuan umum; kesannya kuno.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-masduki-2015']
	},
	{
		id: 'bp-silih-jenggut-jeung-nu-dugul',
		kind: 'paribasa',
		su: 'Silih jenggut jeung nu dugul',
		meaning: 'minta tolong kepada orang yang sama-sama sedang susah',
		literal: 'saling menjambak dengan yang botak',
		sources: ['bp-src-suwiki-paribasa']
	},
	{
		id: 'bp-anak-merak-kukuncungan',
		kind: 'paribasa',
		su: 'Teng manuk teng, anak merak kukuncungan',
		meaning: 'sifat orang tua, terutama yang baik, menurun ke anaknya',
		literal: 'anak merak berjambul (seperti induknya)',
		level: 'sd',
		example: {
			su: 'Bapana pinter ngaji, anakna ogé. Anak merak kukuncungan.',
			id: 'Ayahnya pandai mengaji, anaknya juga. Sifat orang tua menurun ke anak.',
			note: DISUSUN
		},
		note: 'Pamekar VI memuat bentuk pendek *anak merak kukuncungan*; Wikipédia bentuk panjang. Arti *teng manuk teng* tidak dijelaskan.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-pamekar-6']
	},
	{
		id: 'bp-tiis-ceuli-herang-mata',
		kind: 'paribasa',
		su: 'Tiis ceuli hérang mata',
		meaning: 'hidup tenteram, tidak mendengar dan melihat hal yang menyusahkan',
		literal: 'dingin telinga, jernih mata',
		level: 'sd',
		example: {
			su: 'Ayeuna mah cicing di lembur, tiis ceuli hérang mata.',
			id: 'Sekarang tinggal di kampung, hidup tenteram.',
			note: DISUSUN
		},
		note: 'Soal SD kelas 6 memuat bentuk pendek *tiis ceuli* sebagai babasan: merasa tenteram karena tidak banyak mendengar hal buruk.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-soal-sd6-sumatif']
	},
	{
		id: 'bp-tunggul-dirurud-catang-dirumpak',
		kind: 'paribasa',
		su: 'Tunggul dirurud, catang dirumpak',
		meaning: 'menghalalkan segala cara demi tujuan, meski menyusahkan orang lain',
		literal: 'tunggul dibabat, batang kayu dilangkahi',
		sources: ['bp-src-suwiki-paribasa']
	},
	{
		id: 'bp-tungkul-ka-jukut',
		kind: 'paribasa',
		su: 'Tungkul ka jukut, tanggah ka sadapan',
		meaning: 'tahu diri, mengukur keadaan dan kemampuan sendiri',
		literal: 'menunduk ke rumput, menengadah ke pohon sadapan (aren)',
		level: 'smp',
		note: 'Kisi-kisi USBN MTs: *kudu tungkul ka ..., tanggah ka sadapan*.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-soal-mts9-usbn']
	},
	{
		id: 'bp-uyah-tara-tees-ka-luhur',
		kind: 'paribasa',
		su: 'Uyah mah tara téés ka luhur',
		meaning: 'sifat baik atau buruk orang tua menurun ke anaknya',
		literal: 'garam tidak pernah menetes ke atas',
		level: 'smp',
		example: {
			su: 'Bapana pinter ngadongéng, anakna ogé kitu. Uyah mah tara téés ka luhur.',
			id: 'Ayahnya pandai mendongeng, anaknya juga begitu. Buah jatuh tak jauh dari pohonnya.',
			note: DISUSUN
		},
		note: 'Jawaban soal SMP kelas VIII (ditulis *uyahmah tara téés ka luhur*).',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-sb-paribasa-u', 'bp-src-soal-smp8-pat']
	},
	{
		id: 'bp-wiwirang-di-kolong-catang',
		kind: 'paribasa',
		su: 'Wiwirang di kolong catang',
		meaning: 'mendapat malu besar karena aib diketahui orang',
		literal: 'aib di kolong batang kayu',
		note: 'Sukabumi Update: lengkapnya *wiwirang di kolong catang, nya gedé nya panjang*.',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-sb-paribasa-u']
	},
	{
		id: 'bp-ulah-kumeok-memeh-dipacok',
		kind: 'paribasa',
		su: 'Ulah kuméok méméh dipacok',
		meaning: 'jangan menyerah atau merasa kalah sebelum mencoba',
		literal: 'jangan kalah sebelum dipatuk',
		level: 'smp',
		example: {
			su: 'Cobaan heula ngadaptar, ulah kuméok méméh dipacok.',
			id: 'Coba daftar dulu, jangan menyerah sebelum mencoba.',
			note: DISUSUN
		},
		note: 'Varian: *ulah keok méméh dipacok* (Sukabumi Update); Natawisastra: *mopo méméh nanggung* (*ngéok méméh dipacok*).',
		sources: [
			'bp-src-sb-paribasa-u',
			'bp-src-masduki-2015',
			'bp-src-natawisastra',
			'bp-src-soal-mts-um',
			'bp-src-soal-smp8-pat'
		]
	},
	{
		id: 'bp-ulah-tiis-tiis-jahe',
		kind: 'paribasa',
		su: 'Ulah tiis-tiis jahé',
		meaning: 'jangan lengah atau terlena, harus waspada',
		literal: 'jangan dingin-dingin jahe',
		example: {
			su: 'Ulah tiis-tiis jahé, ujian téh kari saminggu deui.',
			id: 'Jangan terlena, ujian tinggal seminggu lagi.',
			note: DISUSUN
		},
		sources: ['bp-src-sb-paribasa-u', 'bp-src-natawisastra']
	},
	{
		id: 'bp-uncal-tara-ridu-ku-tanduk',
		kind: 'paribasa',
		su: 'Uncal tara ridu ku tanduk',
		meaning: 'ilmu dan keterampilan tidak pernah memberatkan pemiliknya',
		literal: 'rusa tidak pernah repot oleh tanduknya',
		level: 'smp',
		example: {
			su: 'Diajar loba élmu mah moal ngabeuratan, uncal tara ridu ku tanduk.',
			id: 'Belajar banyak ilmu tidak akan memberatkan, ilmu tak pernah jadi beban.',
			note: DISUSUN
		},
		note: 'Muncul sebagai pilihan jawaban di soal SMP kelas VIII (*uncal tara ridueun ku tanduk*).',
		sources: ['bp-src-sb-paribasa-u', 'bp-src-soal-smp8-pat']
	},
	{
		id: 'bp-ulah-unggut-kalinduan',
		kind: 'paribasa',
		su: 'Ulah unggut kalinduan, ulah gedag kaanginan',
		meaning: 'teguh pendirian, tidak goyah oleh godaan',
		literal: 'jangan goyang oleh gempa, jangan bergoyang oleh angin',
		level: 'sd',
		example: {
			su: 'Sadayana ogé yakin yén Pak Engkus mah moal unggut kalinduan moal gedag kaanginan, sanajan loba gogodana.',
			id: 'Semua yakin Pak Engkus tidak akan goyah pendiriannya meski banyak godaan.',
			note: 'Dikutip dari soal sumatif SD kelas 6 (bentuk *moal* ..., *moal* ...).'
		},
		sources: ['bp-src-sb-paribasa-u', 'bp-src-jatisunda', 'bp-src-soal-sd6-sumatif']
	},
	{
		id: 'bp-ulah-ngukur-baju-sasereg-awak',
		kind: 'paribasa',
		su: 'Ulah ngukur baju sasereg awak',
		meaning: 'jangan menilai atau menyimpulkan sesuatu hanya menurut diri sendiri',
		literal: 'jangan mengukur baju sepas badan (sendiri)',
		example: {
			su: 'Ulah ngukur baju sasereg awak, kaperluan batur mah bisa waé béda.',
			id: 'Jangan menilai menurut diri sendiri, kebutuhan orang lain bisa saja berbeda.',
			note: DISUSUN
		},
		sources: ['bp-src-sb-paribasa-u', 'bp-src-masduki-2015']
	},
	{
		id: 'bp-caang-bulan-dadamaran',
		kind: 'paribasa',
		su: 'Caang bulan dadamaran',
		meaning: 'mengerjakan sesuatu yang sudah tidak perlu',
		literal: 'terang bulan (masih) memakai pelita',
		example: {
			su: 'Ngajelaskeun deui ka nu geus ngarti mah caang bulan dadamaran.',
			id: 'Menjelaskan lagi kepada yang sudah mengerti itu pekerjaan yang tidak perlu.',
			note: DISUSUN
		},
		sources: ['bp-src-sb-paribasa-c', 'bp-src-mamikos']
	},
	{
		id: 'bp-cai-di-hilir',
		kind: 'paribasa',
		su: 'Cai di hilir mah kumaha ti girangna',
		meaning: 'rakyat atau bawahan meniru kelakuan pemimpinnya',
		literal: 'air di hilir tergantung dari hulunya',
		example: {
			su: 'Mun pamingpinna jujur, rahayatna ogé milu jujur. Cai di hilir mah kumaha ti girangna.',
			id: 'Kalau pemimpinnya jujur, rakyatnya ikut jujur. Bawahan meniru atasan.',
			note: DISUSUN
		},
		sources: ['bp-src-sb-paribasa-c', 'bp-src-suherman-2017']
	},
	{
		id: 'bp-cara-gaang-katincak',
		kind: 'paribasa',
		su: 'Cara gaang katincak',
		meaning: 'tadinya ramai, sekarang sunyi senyap',
		literal: 'seperti gaang terinjak',
		level: 'sd',
		example: {
			su: 'Barang guru asup, kelas jempling, cara gaang katincak.',
			id: 'Begitu guru masuk, kelas langsung sunyi senyap.',
			note: DISUSUN
		},
		note: 'Wikipédia memuat *kawas gaang katincak* sebagai babasan: diam, tidak bicara. *Gaang* adalah serangga tanah yang berbunyi (pengetahuan umum).',
		sources: ['bp-src-pamekar-6', 'bp-src-sb-paribasa-c', 'bp-src-suwiki-babasan']
	},
	{
		id: 'bp-cecendet-mande-kiara',
		kind: 'paribasa',
		su: 'Cécéndét mandé kiara, cileuncang mandé sagara',
		meaning: 'orang kecil atau miskin ingin menyamai orang besar atau kaya',
		literal: 'ciplukan menyamai beringin, genangan air menyamai laut',
		note: '*Cécéndét* sebagai ciplukan dari pengetahuan umum.',
		sources: ['bp-src-sb-paribasa-c', 'bp-src-suwiki-babasan-paribasa']
	},
	{
		id: 'bp-ciri-sabumi-cara-sadesa',
		kind: 'paribasa',
		su: 'Ciri sabumi, cara sadésa',
		meaning: 'lain tempat lain adat dan kebiasaan',
		literal: 'ciri satu bumi, cara satu desa',
		example: {
			su: 'Di unggal daérah béda adatna, ciri sabumi cara sadésa.',
			id: 'Tiap daerah berbeda adatnya, lain lubuk lain ikannya.',
			note: DISUSUN
		},
		sources: ['bp-src-sb-paribasa-c', 'bp-src-masduki-2015', 'bp-src-suherman-2017']
	},
	{
		id: 'bp-cueut-ka-nu-hideung',
		kind: 'paribasa',
		su: 'Cueut ka nu hideung, ponténg ka nu konéng',
		meaning: 'pilih kasih, tidak adil',
		literal: 'condong ke yang hitam, berat ke yang kuning',
		example: {
			su: 'Guru téh kudu adil, ulah cueut ka nu hideung ponténg ka nu konéng.',
			id: 'Guru harus adil, jangan pilih kasih.',
			note: DISUSUN
		},
		sources: ['bp-src-sb-paribasa-c', 'bp-src-mamikos', 'bp-src-suherman-2017']
	},
	{
		id: 'bp-cukang-tara-neangan-nu-ngising',
		kind: 'paribasa',
		su: 'Cukang tara néangan nu ngising',
		meaning: 'yang membutuhkan yang harus datang menghampiri',
		literal: 'jembatan tidak pernah mencari orang yang buang air',
		example: {
			su: 'Nu butuh mah urang, nya urang nu kudu datang. Cukang tara néangan nu ngising.',
			id: 'Yang butuh itu kita, jadi kita yang harus datang.',
			note: DISUSUN
		},
		sources: ['bp-src-sb-paribasa-c']
	},
	{
		id: 'bp-dagang-oncom-rancatan-emas',
		kind: 'paribasa',
		su: 'Dagang oncom rancatan emas',
		meaning: 'modal sangat besar, untungnya tidak seberapa',
		literal: 'berdagang oncom dengan pikulan emas',
		level: 'sd',
		example: {
			su: 'Modalna gedé pisan ari untungna saeutik, dagang oncom rancatan emas.',
			id: 'Modalnya besar sekali tapi untungnya sedikit.',
			note: DISUSUN
		},
		note: 'Rancagé V memakainya dalam bacaan tentang oncom.',
		sources: ['bp-src-sb-paribasa-d', 'bp-src-rancage-5']
	},
	{
		id: 'bp-datang-katingali-tarang',
		kind: 'paribasa',
		su: 'Datang katingali tarang, undur katingali punduk',
		meaning: 'datang dan pergi dengan permisi, terbuka, tidak sembunyi-sembunyi',
		literal: 'datang terlihat dahi, pergi terlihat tengkuk',
		example: {
			su: 'Mun rék indit, pamit heula. Datang katingali tarang, undur katingali punduk.',
			id: 'Kalau mau pergi, pamit dulu. Datang dan pergi harus permisi.',
			note: DISUSUN
		},
		note: 'Sukabumi Update menulis *katénjo*.',
		sources: ['bp-src-sb-paribasa-d', 'bp-src-suwiki-daptar']
	},
	{
		id: 'bp-dibere-sabuku-menta-sajeungkal',
		kind: 'paribasa',
		su: 'Dibéré sabuku ménta sajeungkal, dibéré sajeungkal ménta sadeupa',
		meaning: 'diberi sedikit malah minta lebih banyak; tidak tahu diri',
		literal: 'diberi seruas minta sejengkal, diberi sejengkal minta sedepa',
		example: {
			su: 'Dibéré injeuman saeutik, ayeuna ménta leuwih loba. Dibéré sabuku ménta sajeungkal.',
			id: 'Dipinjami sedikit, sekarang minta lebih banyak. Diberi hati minta jantung.',
			note: DISUSUN
		},
		sources: ['bp-src-sb-paribasa-d']
	},
	{
		id: 'bp-dihin-pinasti-anyar-pinanggih',
		kind: 'paribasa',
		su: 'Dihin pinasti, anyar pinanggih',
		meaning: 'segala yang terjadi sudah ditentukan Tuhan sejak dulu, baru sekarang dialami',
		literal: 'dahulu dipastikan, baru (sekarang) ditemui',
		level: 'sma',
		example: {
			su: 'Kajadian ieu mah dihin pinasti anyar pinanggih, urang kudu narima.',
			id: 'Kejadian ini sudah takdir, kita harus menerima.',
			note: DISUSUN
		},
		note: 'Pamekar XII memakainya sebagai judul artikel dan contoh paribasa dalam tulisan. Masduki: bukan berarti diam tanpa usaha.',
		sources: [
			'bp-src-sb-paribasa-d',
			'bp-src-masduki-2015',
			'bp-src-suherman-2017',
			'bp-src-pamekar-12'
		]
	},
	{
		id: 'bp-ditiung-memeh-hujan',
		kind: 'paribasa',
		su: 'Ditiung méméh hujan',
		meaning: 'bersiap sebelum terjadi hal buruk',
		literal: 'berkerudung sebelum hujan',
		example: {
			su: 'Nyimpen duit keur kaperluan ngadadak téh ditiung méméh hujan.',
			id: 'Menyimpan uang untuk keperluan mendadak itu sedia payung sebelum hujan.',
			note: DISUSUN
		},
		note: 'Sama dengan sedia payung sebelum hujan. Lawannya *ditiung sanggeus hujan*.',
		sources: ['bp-src-sb-paribasa-d']
	},
	{
		id: 'bp-mapatahan-ngojay-ka-meri',
		kind: 'paribasa',
		su: 'Mapatahan ngojay ka meri',
		meaning: 'mengajari orang yang sudah lebih pandai',
		literal: 'mengajari berenang kepada itik',
		level: 'smp',
		example: {
			su: 'Ngajarkeun masak ka juru masak mah sarua jeung mapatahan ngojay ka meri.',
			id: 'Mengajari memasak kepada juru masak sama saja dengan mengajari itik berenang.',
			note: DISUSUN
		},
		note: 'Juga contoh paribasa dalam definisi LBSS (lewat Wikipédia).',
		sources: ['bp-src-suwiki-paribasa', 'bp-src-soal-mts9-usbn', 'bp-src-kompas']
	},
	{
		id: 'bp-nyiuk-cai-ku-ayakan',
		kind: 'paribasa',
		su: 'Nyiuk cai ku ayakan',
		meaning: 'mengerjakan sesuatu yang tidak akan ada hasilnya',
		literal: 'menciduk air dengan ayakan',
		level: 'sd',
		example: {
			su: 'Diajar bari ulin HP mah kawas nyiuk cai ku ayakan.',
			id: 'Belajar sambil main HP itu sia-sia.',
			note: DISUSUN
		},
		sources: ['bp-src-pamekar-6']
	},
	{
		id: 'bp-ayakan-tara-meunang-kancra',
		kind: 'paribasa',
		su: 'Ayakan tara meunang kancra',
		meaning: 'orang bodoh dan orang pintar tidak akan sama derajat dan penghasilannya',
		literal: 'ayakan tidak pernah mendapat ikan kancra',
		level: 'sd',
		note: 'Hanya Pamekar VI. *Kancra* sebagai ikan besar dari pengetahuan umum; hubungan gambaran dan artinya perlu dicek penutur asli.',
		sources: ['bp-src-pamekar-6']
	},
	{
		id: 'bp-paanteur-anteur-julang',
		kind: 'paribasa',
		su: 'Paanteur-anteur julang',
		meaning: 'saling mengantar berulang-ulang (A mengantar B, lalu B mengantar A lagi)',
		literal: 'saling antar (seperti burung) julang',
		level: 'sd',
		sources: ['bp-src-pamekar-6', 'bp-src-natawisastra']
	},
	{
		id: 'bp-sentak-badakeun',
		kind: 'paribasa',
		su: 'Sentak badakeun',
		meaning: 'awalnya sangat rajin, lama-lama malas, akhirnya pekerjaan ditinggalkan',
		literal: 'sentakan (seperti) badak',
		level: 'sd',
		note: 'Hanya Pamekar VI; bacaan harfiah belum pasti.',
		sources: ['bp-src-pamekar-6']
	},
	{
		id: 'bp-banteng-ngamuk-gajah-meta',
		kind: 'paribasa',
		su: 'Banténg ngamuk, gajah meta',
		meaning: 'apa atau siapa saja yang kita takuti',
		literal: 'banteng mengamuk, gajah mengamuk',
		level: 'sd',
		note: 'Hanya Pamekar VI; arti *meta* sebagai mengamuk dari pengetahuan umum.',
		sources: ['bp-src-pamekar-6']
	},
	{
		id: 'bp-kawas-lauk-asup-kana-bubu',
		kind: 'paribasa',
		su: 'Kawas lauk asup kana bubu',
		meaning: 'mudah masuk ke suatu pekerjaan atau organisasi, tetapi susah keluar',
		literal: 'seperti ikan masuk ke bubu',
		level: 'sd',
		example: {
			su: 'Gampang asupna, hésé kaluarna, kawas lauk asup kana bubu.',
			id: 'Gampang masuknya, susah keluarnya, seperti ikan masuk bubu.',
			note: DISUSUN
		},
		sources: ['bp-src-pamekar-6', 'bp-src-suwiki-daptar']
	},
	{
		id: 'bp-buluan-belut-jangjangan-oray',
		kind: 'paribasa',
		su: 'Buluan belut, jangjangan oray',
		meaning: 'mustahil terjadi',
		literal: 'belut berbulu, ular bersayap',
		level: 'sd',
		example: {
			su: 'Si Kabayan getol digawé? Buluan belut, jangjangan oray!',
			id: 'Si Kabayan rajin bekerja? Mustahil!',
			note: DISUSUN
		},
		sources: ['bp-src-pamekar-6']
	},
	{
		id: 'bp-jaman-cacing-dua-saduit',
		kind: 'paribasa',
		su: 'Jaman cacing dua saduit',
		meaning: 'zaman dahulu sekali',
		literal: 'zaman cacing dua sesen',
		level: 'sd',
		example: {
			su: 'Éta mah carita jaman cacing dua saduit.',
			id: 'Itu cerita zaman dahulu sekali.',
			note: DISUSUN
		},
		note: '*Duit* sebagai mata uang lama bernilai kecil dari pengetahuan umum; kesannya kuno, tetapi masih ada di Pamekar VI.',
		sources: ['bp-src-pamekar-6', 'bp-src-natawisastra']
	},
	{
		id: 'bp-bibilintik-ti-leuleutik',
		kind: 'paribasa',
		su: 'Bibilintik ti leuleutik, babanda ti bubudak',
		meaning: 'membiasakan menabung dan berusaha sejak kecil supaya setelah dewasa tidak susah',
		literal: 'bibilintik sejak kecil, berharta sejak kanak-kanak',
		level: 'sd',
		example: {
			su: 'Nabung ti ayeuna, bibilintik ti leuleutik babanda ti bubudak.',
			id: 'Menabung dari sekarang, sejak kecil membiasakan diri.',
			note: DISUSUN
		},
		note: 'Blog Jatisunda: lanjutannya *geus gedé ngan kari maké*. Soal SD kelas 6: *daék nabung ti bubudak*. Arti kata *bibilintik* tidak dijelaskan.',
		sources: ['bp-src-jatisunda', 'bp-src-soal-sd6-sumatif']
	},
	{
		id: 'bp-bengkung-ngariung-bongkok-ngaronyok',
		kind: 'paribasa',
		su: 'Bengkung ngariung, bongkok ngaronyok',
		meaning: 'biar hidup susah, asal tetap berkumpul bersama keluarga',
		literal: 'bengkok berkumpul, bungkuk berkerumun',
		level: 'sd',
		example: {
			su: 'Najan hirup basajan, nu penting bengkung ngariung bongkok ngaronyok.',
			id: 'Meski hidup sederhana, yang penting tetap berkumpul bersama keluarga.',
			note: DISUSUN
		},
		sources: ['bp-src-mamikos', 'bp-src-suherman-2017', 'bp-src-soal-sd6-sumatif']
	},
	{
		id: 'bp-pindah-cai-pindah-tampian',
		kind: 'paribasa',
		su: 'Pindah cai, pindah tampian',
		meaning: 'pindah tempat, harus menyesuaikan diri dengan adat tempat baru',
		literal: 'pindah air, pindah tempat mandi',
		level: 'sd',
		example: {
			su: 'Ayeuna cicing di Jakarta, pindah cai pindah tampian, kudu nyaluyukeun manéh.',
			id: 'Sekarang tinggal di Jakarta, pindah tempat harus menyesuaikan diri.',
			note: DISUSUN
		},
		note: 'Daptar Wikipédia juga memuat *pindah cai dibawa tampianana*: tetap memegang adat sendiri di perantauan. Muncul sebagai pilihan jawaban di soal SD kelas 6.',
		sources: ['bp-src-suwiki-daptar', 'bp-src-natawisastra', 'bp-src-soal-sd6-sumatif']
	},
	{
		id: 'bp-paheuyeuk-heuyeuk-leungeun',
		kind: 'paribasa',
		su: 'Paheuyeuk-heuyeuk leungeun',
		meaning: 'saling bergandeng tangan, bekerja sama dan tolong-menolong',
		literal: 'saling berpegangan tangan',
		level: 'sd',
		example: {
			su: 'Hayu urang paheuyeuk-heuyeuk leungeun ngawangun nagara urang.',
			id: 'Mari kita bergandeng tangan membangun negara kita.',
			note: 'Dikutip dari Rancagé V (contoh Latihan 3).'
		},
		note: 'Masduki memakai bentuk *kudu paheuyeuk-heuyeuk leungeun*.',
		sources: ['bp-src-rancage-5', 'bp-src-masduki-2015']
	},
	{
		id: 'bp-kawas-gula-jeung-peueut',
		kind: 'paribasa',
		su: 'Kawas gula jeung peueut',
		meaning: 'sangat rukun, tidak pernah bertengkar',
		literal: 'seperti gula dan peueut (gula aren yang masih cair)',
		level: 'sd',
		example: {
			su: 'Duaan téh kawas gula jeung peueut, tara paséa.',
			id: 'Mereka berdua sangat rukun, tidak pernah bertengkar.',
			note: DISUSUN
		},
		note: 'Masduki menjelaskan *peueut* sebagai gula aren muda sebelum dicetak.',
		sources: ['bp-src-rancage-5', 'bp-src-suwiki-daptar', 'bp-src-masduki-2015']
	},
	{
		id: 'bp-sareundeuk-saigel',
		kind: 'paribasa',
		su: 'Sareundeuk saigel, sabobot sapihanéan, sabata sarimbagan',
		meaning: 'seia sekata, bersatu tanpa perselisihan',
		literal: 'seayun setarian, sebata secetakan (sabobot sapihanéan belum jelas)',
		level: 'sd',
		note: 'Bacaan harfiah disusun dari pengetahuan umum dan belum pasti.',
		sources: ['bp-src-rancage-5', 'bp-src-masduki-2015', 'bp-src-suherman-2017']
	},
	{
		id: 'bp-sapapait-samamanis',
		kind: 'paribasa',
		su: 'Sapapait samamanis',
		meaning: 'susah dan senang ditanggung bersama',
		literal: 'sepahit semanis',
		level: 'sd',
		example: {
			su: 'Salaki pamajikan kudu sapapait samamanis.',
			id: 'Suami istri harus bersama dalam susah dan senang.',
			note: DISUSUN
		},
		note: 'Bentuknya pendek seperti babasan, tetapi Rancagé V memasukkannya ke paribasa. Suherman menyebut juga *sakanyeri sakapeurih*.',
		sources: ['bp-src-rancage-5', 'bp-src-suherman-2017']
	},
	{
		id: 'bp-rempug-jukung-sauyunan',
		kind: 'paribasa',
		su: 'Rempug jukung sauyunan',
		meaning: 'bersatu padu, kompak dan saling menolong',
		literal: 'sepakat (seperti satu) perahu, seia',
		level: 'sd',
		example: {
			su: 'Hayu urang rempug jukung, ngawangun Bandung urang.',
			id: 'Mari kita bersatu padu membangun Bandung kita.',
			note: 'Dikutip dari kawih dalam Pamekar V (bentuk pendek *rempug jukung*).'
		},
		note: 'Sumber yang memberi arti (rukun saling tolong-menolong, bentuk pendek *rempug jukung*) hanya blog. Pamekar V menanyakan artinya tanpa kunci.',
		sources: ['bp-src-pamekar-5', 'bp-src-esensihati']
	},
	{
		id: 'bp-kudu-boga-pikir-rangkepan',
		kind: 'paribasa',
		su: 'Kudu boga pikir rangkepan',
		meaning: 'harus waspada, tidak mudah percaya, punya pertimbangan cadangan',
		literal: 'harus punya pikiran rangkap',
		level: 'sma',
		example: {
			su: 'Mun aya nu nawaran untung gedé, kudu boga pikir rangkepan.',
			id: 'Kalau ada yang menawarkan untung besar, harus waspada.',
			note: DISUSUN
		},
		note: 'Varian: *kudu boga saku dua* atau *saku rangkepan* (Natawisastra, Pamekar XII), *kudu boga pikir kadua leutik* (Jatisunda).',
		sources: [
			'bp-src-jatisunda',
			'bp-src-masduki-2015',
			'bp-src-suherman-2017',
			'bp-src-natawisastra',
			'bp-src-pamekar-12'
		]
	},
	{
		id: 'bp-banda-sasampiran-nyawa-gagaduhan',
		kind: 'paribasa',
		su: 'Banda sasampiran, nyawa gagaduhan',
		meaning: 'harta dan nyawa hanya titipan Tuhan, sewaktu-waktu bisa diambil kembali',
		literal: 'harta (hanya) sampiran, nyawa (hanya) titipan',
		level: 'sma',
		note: 'Dipakai di teks Pamekar XII. Varian: *umur gagaduhan*, *banda sasampiran* (soal SMP kelas VIII); *umur gagaduhan*, *banda sasampeuran* (Suherman).',
		sources: ['bp-src-pamekar-12', 'bp-src-suherman-2017', 'bp-src-soal-smp8-pat']
	},
	{
		id: 'bp-ngeupeul-ngahuapan-maneh',
		kind: 'paribasa',
		su: 'Ngeupeul ngahuapan manéh',
		meaning:
			'menasihati orang lain demi keuntungan diri sendiri; juga mengurus sendiri hal yang semestinya dibawakan orang lain',
		literal: 'mengepal (nasi) lalu menyuapi diri sendiri',
		level: 'smp',
		note: 'Natawisastra (sama dengan *bubu ngawaregan cocok*): *mapatahan nu kalawan pangarah*, menasihati dengan pamrih. Pamekar XII memakainya untuk orang yang punya maksud lalu langsung berpidato sendiri tanpa dipersilakan pembawa acara; arti kedua disimpulkan dari konteks itu. Juga di kisi-kisi USBN MTs.',
		sources: ['bp-src-pamekar-12', 'bp-src-natawisastra', 'bp-src-soal-mts9-usbn']
	},
	{
		id: 'bp-kawas-kuda-leupas-ti-gedogan',
		kind: 'paribasa',
		su: 'Kawas kuda leupas ti gedogan',
		meaning: 'bebas tak terkendali setelah lama dikekang',
		literal: 'seperti kuda lepas dari kandang',
		level: 'smp',
		example: {
			su: 'Barang libur, barudak kawas kuda leupas ti gedogan.',
			id: 'Begitu libur, anak-anak bebas tak terkendali.',
			note: DISUSUN
		},
		note: 'Natawisastra: *cara kuda leupas ti gedogan* (*nu ngabencah sakama-kama*).',
		sources: ['bp-src-natawisastra', 'bp-src-soal-mts9-usbn']
	},
	{
		id: 'bp-ngajul-bentang-ku-asiwung',
		kind: 'paribasa',
		su: 'Ngajul béntang ku asiwung',
		meaning: 'menginginkan sesuatu yang mustahil',
		literal: 'menjolok bintang dengan asiwung (kapas)',
		level: 'smp',
		note: '*Asiwung* sebagai kapas dari pengetahuan umum, belum dicek.',
		sources: ['bp-src-soal-smp7-kisi', 'bp-src-soal-mts-um']
	},
	{
		id: 'bp-ngudag-ngudag-kalangkang-heulang',
		kind: 'paribasa',
		su: 'Ngudag-ngudag kalangkang heulang',
		meaning: 'mengejar hal yang mustahil didapat',
		literal: 'mengejar-ngejar bayangan elang',
		level: 'smp',
		sources: ['bp-src-soal-mts-um']
	},
	{
		id: 'bp-bonteng-ngalawan-kadu',
		kind: 'paribasa',
		su: 'Bonténg ngalawan kadu',
		meaning: 'yang lemah melawan yang kuat, pasti kalah',
		literal: 'mentimun melawan durian',
		level: 'smp',
		example: {
			su: 'Ngalawan juara mah bonténg ngalawan kadu.',
			id: 'Melawan sang juara itu seperti mentimun melawan durian.',
			note: DISUSUN
		},
		note: 'Soal MTs memakainya sebagai pengecualian dari paribasa bermakna mustahil. Natawisastra: *nunangtukeun moal meunang*.',
		sources: ['bp-src-natawisastra', 'bp-src-soal-mts-um']
	},
	{
		id: 'bp-monyet-ngagugulung-kalapa',
		kind: 'paribasa',
		su: 'Monyét ngagugulung kalapa',
		meaning: 'punya barang berharga (buku, pusaka) tetapi tidak tahu isi atau gunanya',
		literal: 'monyet menggulung-gulung kelapa',
		level: 'smp',
		example: {
			su: 'Boga kamus kandel tapi teu dibaca, monyét ngagugulung kalapa.',
			id: 'Punya kamus tebal tapi tidak dibaca, punya tapi tidak tahu gunanya.',
			note: DISUSUN
		},
		sources: ['bp-src-natawisastra', 'bp-src-soal-smp7-kisi']
	},
	{
		id: 'bp-anjing-ngagogoan-kalong',
		kind: 'paribasa',
		su: 'Anjing ngagogoan kalong',
		meaning: 'menginginkan sesuatu yang tidak mungkin tercapai',
		literal: 'anjing menggonggongi kalong',
		note: 'Natawisastra: *mikahayang ka nu lain layak*.',
		sources: ['bp-src-mamikos', 'bp-src-natawisastra']
	},
	{
		id: 'bp-kawas-nanggeuy-endog-beubeureumna',
		kind: 'paribasa',
		su: 'Kawas nanggeuy endog beubeureumna',
		meaning: 'sangat menyayangi dan menjaga dengan hati-hati',
		literal: 'seperti menatang kuning telur',
		example: {
			su: 'Indungna ngajaga orok téh kawas nanggeuy endog beubeureumna.',
			id: 'Ibunya menjaga bayinya dengan sangat hati-hati.',
			note: DISUSUN
		},
		sources: ['bp-src-kompas']
	},
	{
		id: 'bp-nyeungeut-damar-di-suhunan',
		kind: 'paribasa',
		su: 'Nyeungeut damar di suhunan',
		meaning: 'pamer kedermawanan kepada orang luar tetapi pelit kepada keluarga sendiri',
		literal: 'menyalakan pelita di bubungan atap',
		sources: ['bp-src-suherman-2017', 'bp-src-kompas']
	},
	{
		id: 'bp-silih-asih-silih-asah-silih-asuh',
		kind: 'paribasa',
		su: 'Silih asih, silih asah, silih asuh',
		meaning: 'saling menyayangi, saling mengasah (berbagi ilmu), saling mengasuh dan menjaga',
		literal: 'saling kasih, saling asah, saling asuh',
		example: {
			su: 'Hirup di lembur kudu silih asih, silih asah, silih asuh.',
			id: 'Hidup di kampung harus saling menyayangi, saling mengajari, saling menjaga.',
			note: DISUSUN
		},
		note: 'Masduki: sudah menjadi ungkapan nasional yang sering dikutip pejabat.',
		sources: ['bp-src-mamikos', 'bp-src-masduki-2015']
	},
	{
		id: 'bp-mending-kendor-ngagembol',
		kind: 'paribasa',
		su: 'Mending kendor ngagembol, tibatan gancang pincang',
		meaning:
			'lebih baik lambat tetapi hasilnya banyak atau bagus daripada cepat tetapi hasilnya jelek',
		literal: 'lebih baik kendur tapi membawa banyak, daripada cepat tapi pincang',
		example: {
			su: 'Teu kudu rusuh, mending kendor ngagembol tibatan gancang pincang.',
			id: 'Tidak usah tergesa-gesa, lebih baik lambat asal hasilnya bagus.',
			note: DISUSUN
		},
		note: 'Masduki: *tinimbang gancang pincang*. Natawisastra memuat *rusuh luput* (*gancang pincang*).',
		sources: ['bp-src-mamikos', 'bp-src-masduki-2015']
	},
	{
		id: 'bp-sato-busana-daging',
		kind: 'paribasa',
		su: 'Sato busana daging, jalma busana élmu',
		meaning: 'nilai binatang ada pada dagingnya, nilai manusia ada pada ilmunya',
		literal: 'binatang berpakaian daging, manusia berpakaian ilmu',
		sources: ['bp-src-kompas']
	},
	{
		id: 'bp-manuk-hiber-ku-jangjangna',
		kind: 'paribasa',
		su: 'Manuk hiber ku jangjangna, jalma hirup ku akalna',
		meaning: 'setiap makhluk punya cara untuk hidup; manusia hidup dengan akalnya',
		literal: 'burung terbang dengan sayapnya, manusia hidup dengan akalnya',
		note: 'Mamikos memuat bagian kedua saja: *manusa hirup ku akalna*.',
		sources: ['bp-src-masduki-2015', 'bp-src-mamikos']
	},
	{
		id: 'bp-nyaur-kudu-diukur',
		kind: 'paribasa',
		su: 'Nyaur kudu diukur, nyabda kudu diungang',
		meaning: 'setiap perkataan harus dipertimbangkan sebelum diucapkan',
		literal: 'berkata harus diukur, bersabda harus ditimbang',
		example: {
			su: 'Mun nyarita ka kolot, nyaur kudu diukur, nyabda kudu diungang.',
			id: 'Kalau berbicara kepada orang tua, setiap kata harus dipertimbangkan.',
			note: DISUSUN
		},
		note: 'Satu sumber (Masduki, dari Kampung Kuta).',
		sources: ['bp-src-masduki-2015']
	},
	{
		id: 'bp-ulah-puraga-tamba-kadenda',
		kind: 'paribasa',
		su: 'Ulah puraga tamba kadenda',
		meaning: 'jangan bekerja asal-asalan sekadar menggugurkan kewajiban, kerjakan sungguh-sungguh',
		literal: 'jangan bekerja asal penawar (supaya tidak) didenda',
		note: 'Satu sumber (Masduki); bacaan harfiah belum pasti.',
		sources: ['bp-src-masduki-2015']
	},
	{
		id: 'bp-carincing-pageuh-kancing',
		kind: 'paribasa',
		su: 'Carincing pageuh kancing, saringset pageuh iket',
		meaning: 'selalu siaga menjaga keamanan, berjaga-jaga sebelum ada bahaya',
		literal: 'carincing (?) erat kancingnya, saringset (?) erat ikatnya',
		note: 'Arti kata *carincing* dan *saringset* tidak dijelaskan sumber.',
		sources: ['bp-src-sb-paribasa-c', 'bp-src-mamikos', 'bp-src-suwiki-babasan-paribasa']
	},
	{
		id: 'bp-ari-diarah-supana',
		kind: 'paribasa',
		su: 'Ari diarah supana, kudu dijaga catangna',
		meaning: 'apa yang memberi hasil kepada kita harus dirawat baik-baik',
		literal: 'kalau diharapkan jamurnya, harus dijaga batang kayunya',
		sources: ['bp-src-suwiki-babasan-paribasa']
	},
	{
		id: 'bp-pangeran-tara-nanggeuy-ti-bongkokna',
		kind: 'paribasa',
		su: 'Pangéran mah tara nanggeuy ti bongkokna',
		meaning: 'Tuhan tidak berpihak pada orang yang berdosa atau tidak taat',
		literal: 'Tuhan tidak pernah menatang dari bagian bungkuknya',
		note: 'Sumber berbeda: Wikipédia (bentuk Allah mah ...) memberi arti Allah tidak memihak orang yang berdosa; Mamikos memberi arti Tuhan tidak mengangkat derajat orang yang tidak taat beribadah. Bacaan harfiah belum pasti.',
		sources: ['bp-src-suwiki-babasan-paribasa', 'bp-src-mamikos']
	}
];
