import type { Source } from './types.js';

/**
 * Every URL here was actually fetched and read during research (2026-12-08).
 * Sources that failed to load (Omniglot 403, Balai Bahasa Jawa Barat DNS error,
 * Wikibooks 404, pure.mpg.de, ANU) are listed in docs/research, not here.
 */
export const sources: Source[] = [
	{
		id: 'kurniawan-2013',
		title: 'The acquisition of téh and mah by the L2 learners of Sundanese (Litera 12(2), 2013)',
		url: 'https://journal.uny.ac.id/index.php/litera/article/download/1597/1330',
		author: 'Eri Kurniawan',
		note: 'Fungsi téh (topik, info lama) dan mah (fokus, kontras), contoh Ujang téh / Ujang mah, merangkum Müller-Gotama 1996.'
	},
	{
		id: 'furihata-2019',
		title:
			'An analysis of pitch movement of sentences with topic markers in Sundanese (Southeast Asian Studies TUFS 24, 2019)',
		url: 'https://tufs.repo.nii.ac.jp/record/3671/files/sastufs_2019_04_079-099_furihata.pdf',
		author: 'Masashi Furihata',
		note: 'téh sebagai penanda topik resumtif, mah sebagai topik kontrastif; contoh "Ieu téh perkara kadua".'
	},
	{
		id: 'gunawan-fauziyah-2021',
		title: 'The particle ma in Old Sundanese (Wacana 22(1), 2021)',
		url: 'https://scholarhub.ui.ac.id/wacana/vol22/iss1/10',
		author: 'Aditia Gunawan, Evi Fuji Fauziyah',
		note: 'Hanya abstrak terbaca: ma Sunda Kuna mirip mah modern dalam klausa lamun; mah modern tidak dipakai setelah kata kerja perintah.'
	},
	{
		id: 'wahya-2019-euy',
		title:
			'Dimensi sintaksis dan semantik partikel euy dalam novel Budak Teuneung karya Samsoedi (Metahumaniora 9(1), 2019)',
		url: 'https://jurnal.fib.unpad.ac.id/index.php/metahumaniora/article/download/22875/pdf/66212',
		author: 'Wahya',
		note: 'Partikel euy: posisi awal, tengah, akhir; contoh kalimat asli dengan terjemahan Indonesia.'
	},
	{
		id: 'wahya-2021-fatis',
		title:
			'Tipe keberderetan fatis bahasa Sunda dalam Carita Budak Minggat karya Samsoedi (Metahumaniora 11(1), 2021)',
		url: 'https://jurnal.fib.unpad.ac.id/index.php/metahumaniora/article/download/32301/15356/113541',
		author: 'Wahya, Hera Meganova Lyra, R. Yudi Permadi',
		note: 'Fatis penegas (atuh, nya, enya, nuhun) dan fatis emosi (ah, ih, beu, is, euh) di awal kalimat, dengan contoh.'
	},
	{
		id: 'wisatajabar-mah-teh-tea',
		title: 'Partikel penegas mah, téh, dan téa dalam bahasa Sunda',
		url: 'https://www.wisatajabar.com/2019/06/partikel-penegas-mah-teh-dan-tea-dalam.html',
		author: 'wisatajabar.com',
		note: 'Penjelasan populer mah, téh, téa dengan banyak contoh dan terjemahan Indonesia.'
	},
	{
		id: 'mojok-partikel',
		title: 'Memahami partikel penegas bahasa Ngapak dan Sunda, dari kata mah sampai tulih',
		url: 'https://mojok.co/komen/versus/partikel-penegas-ngapak-dan-sunda-dari-kata-mah-sampai-tulih/',
		author: 'Mojok',
		note: 'Contoh mah vs téh (Asep mah / Asep téh) dan menyebut da tanpa definisi.'
	},
	{
		id: 'mojok-mah-indonesia',
		title: 'Panduan penggunaan kata mah dalam percakapan bahasa Sunda',
		url: 'https://mojok.co/terminal/panduan-penggunaan-kata-mah-dalam-percakapan-bahasa-sunda/',
		author: 'Mojok',
		note: 'Mah dipakai untuk membandingkan, menegaskan, dan mengungkap kesal (contoh dalam bahasa Indonesia campur).'
	},
	{
		id: 'wiktionary-teh',
		title: 'téh (Wiktionary)',
		url: 'https://en.wiktionary.org/wiki/téh',
		author: 'Wiktionary',
		note: 'Tiga arti: partikel ("that, is"), kakak perempuan, dan teh minuman (pinjaman Melayu).'
	},
	{
		id: 'wiktionary-mah',
		title: 'mah (Wiktionary)',
		url: 'https://en.wiktionary.org/wiki/mah',
		author: 'Wiktionary',
		note: 'mah sebagai penanda fokus, contoh "Abdi mah asalna ti Ciamis".'
	},
	{
		id: 'wiktionary-atuh',
		title: 'atuh (Wiktionary)',
		url: 'https://en.wiktionary.org/wiki/atuh',
		author: 'Wiktionary',
		note: 'atuh: "well, then, hear!" seruan pendorong.'
	},
	{
		id: 'wiktionary-geuning',
		title: 'geuning (Wiktionary)',
		url: 'https://en.wiktionary.org/wiki/geuning',
		author: 'Wiktionary',
		note: 'geuning: seruan heran, "ternyata, rupanya".'
	},
	{
		id: 'wikipedia-sundanese',
		title: 'Sundanese language (Wikipedia)',
		url: 'https://en.wikipedia.org/wiki/Sundanese_language',
		author: 'Wikipedia',
		note: 'Kata ganti per tingkat, angka, prefiks nasal, infiks -ar-/-al-, pasif di- ... ku, negasi, kata depan, contoh loma/lemes.'
	},
	{
		id: 'wikipedia-id-bahasa-sunda',
		title: 'Bahasa Sunda (Wikipedia bahasa Indonesia)',
		url: 'https://id.wikipedia.org/wiki/Bahasa_Sunda',
		author: 'Wikipedia',
		note: 'Tujuh vokal, é = /ɛ/, eu = /ɤ/; pembagian tingkat basa hormat dan loma.'
	},
	{
		id: 'wikivoyage-sunda',
		title: 'Sundanese phrasebook (Wikivoyage)',
		url: 'https://en.wikivoyage.org/wiki/Sundanese_phrasebook',
		author: 'Wikivoyage',
		note: 'Frasa dasar (sampurasun, punten, hapunten, sabaraha, mahal teuing) dan konsep hormat ka batur / ka sorangan.'
	},
	{
		id: 'arifin-2016-undak-usuk',
		title: 'Bahasa Sunda dialek Priangan (Jurnal Pujangga 2(1), 2016), tabel undak-usuk basa',
		url: 'https://journal.unas.ac.id/pujangga/article/view/379/278',
		author: 'E. Zaenal Arifin',
		note: 'Tabel panjang loma / lemes keur sorangan / lemes keur batur (tanpa diakritik), sumber utama levels.ts.'
	},
	{
		id: 'detik-lemes-30',
		title: '30 kosakata bahasa Sunda lemes atau halus, disertai arti dan contohnya',
		url: 'https://www.detik.com/jabar/budaya/d-6374874/30-kosakata-bahasa-sunda-lemes-atau-halus-disertai-arti-dan-contohnya/amp',
		author: 'detikJabar',
		note: 'Kosakata lemes dengan contoh kalimat; neda (diri sendiri) vs tuang (orang lain), bantun vs candak.'
	},
	{
		id: 'mamikos-kalimat',
		title: '55 contoh kalimat bahasa Sunda sehari-hari dan artinya',
		url: 'https://mamikos.com/info/contoh-kalimat-bahasa-sunda-sehari-hari-dan-artinya-pljr/?halaman=all',
		author: 'Mamikos Info',
		note: 'Kalimat lemes dan loma sehari-hari, perintah, ajakan, kalimat tanya, dengan terjemahan.'
	},
	{
		id: 'haibunda-110',
		title: '110 kosakata bahasa Sunda sehari-hari dan artinya',
		url: 'https://www.haibunda.com/parenting/20231101201608-61-320175/110-kosakata-bahasa-sunda-sehari-hari-dan-artinya-mudah-diajarkan-ke-si-kecil/amp',
		author: 'HaiBunda',
		note: 'Kata tanya, ungkapan (tong, weh, atuh, euy), keluarga, warna, perasaan.'
	},
	{
		id: 'gnfi-100',
		title: '100 kosakata bahasa Sunda sehari-hari untuk pemula',
		url: 'https://ceritakawan.goodnewsfromindonesia.id/tren/100-kosakata-bahasa-sunda-sehari-hari-untuk-pemula',
		author: 'Good News From Indonesia',
		note: 'Hanya ringkasan terbaca: kelompok keluarga, sapaan, angka (aturan belasan), perkenalan, larangan tong/ulah.'
	},
	{
		id: 'denafri-2019-afiks',
		title: 'Affixation process in Sundanese (Jurnal Arbitrer 6(2), 2019)',
		url: 'https://arbitrer.fib.unand.ac.id/index.php/arbitrer/article/download/141/99',
		author: 'Bram Denafri, Mery Melati, Sabri Koebanu',
		note: 'Daftar prefiks, infiks, sufiks dengan contoh (nutup, nyokot, katincak, barudak, candakkeun); sebagian glos dipertanyakan.'
	},
	{
		id: 'muhsin-panganteb',
		title: 'Kasusastraan Sunda: kecap anteuran jeung kecap panganteb',
		url: 'https://muhsinpamungkas.wordpress.com/2011/05/11/kasusastraan-sunda-kecap-anteuran-jeung-kecap-panganteb-bagian-kasapuluh/',
		author: 'Muhsin Pamungkas',
		note: 'Daftar kecap anteuran (pok ngomong, gék diuk) dan kecap panganteb penguat sifat (hideung meles).'
	},
	{
		id: 'suwiki-tatakrama-mere',
		title: 'Citakan Tatakrama méré nyokot (Wikipédia basa Sunda)',
		url: 'https://su.wikipedia.org/wiki/Citakan:Tatakrama_m%C3%A9r%C3%A9_nyokot',
		note: 'Tabel tingkat untuk memberi, menyerahkan, mengganti dan menerima.'
	},
	{
		id: 'celah-wikikamus-id',
		title: 'Wikikamus bahasa Indonesia, lema bahasa Sunda',
		url: 'https://id.wiktionary.org/wiki/Kategori:su:Lema',
		author: 'Kontributor Wikikamus (CC BY-SA 4.0)',
		note: 'Arti Indonesia untuk kata tanya, penunjuk, kata depan, sambung dan nama hari; dibaca lewat salinan di static/data/kamus.json.'
	},
	{
		id: 'celah-hibersunda',
		title: 'hibersunda, undakUsukBasa.json (pasangan loma dan lemes)',
		url: 'https://github.com/hiberin/hibersunda',
		author: 'Rumah Inovasi Hiberin Digital (MIT)',
		note: 'Pasangan loma dan lemes: lamun dan upami, sabab dan margi, sanggeus dan saparantos, jeung dan sareng; dibaca lewat static/data/kamus.json.'
	},
	{
		id: 'kg-wiki-tatakrama-citakan',
		title: 'Citakan Tatakrama gaganti ngaran (Wikipédia Sunda)',
		url: 'https://su.wikipedia.org/wiki/Citakan:Tatakrama_gaganti_ngaran',
		author: 'Wikipédia Sunda',
		note: 'Tabel kata ganti orang menurut loma, hormat ke sorangan dan hormat ke batur, ditambah tabel Citakan Kecap gaganti (jalma kahiji, kadua, katilu, tunggal dan loba, dengan contoh kalimat).'
	}
];
