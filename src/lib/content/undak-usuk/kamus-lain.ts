import type { LevelEntry, Source } from '../types.js';

/**
 * Undak-usuk basa untuk kata selain kata kerja: kata benda (anggota tubuh, keluarga,
 * pakaian, rumah, waktu), kata ganti dan sapaan, kata sifat, kata keterangan, kata sambung,
 * dan kata tanya. lemesSorangan = untuk diri sendiri (merendah), lemesBatur = untuk orang
 * yang dihormati. Sumber utama: tabel Tatakrama basa Sunda di Wikipédia basa Sunda;
 * ejaan é dan eu mengikuti Wikipédia. Catatan riset: docs/research/undak-usuk/kamus-lain.md.
 */
export const uuOtherSources: Source[] = [
	{
		id: 'uu-os-suwiki-tatakrama',
		title: 'Tatakrama basa Sunda (Wikipédia basa Sunda), tabel kecap per kelompok',
		url: 'https://su.wikipedia.org/wiki/Tatakrama_basa_Sunda',
		author: 'Wikipédia basa Sunda',
		note: 'Tabel loma / hormat keur sorangan / hormat keur batur per tema: gaganti ngaran, pancakaki, babagian awak, pakéan, imah, kaséhatan, rasa haté, tempat, waktu, ukuran, kaayaan, panyambung, pancén. Sumber utama file ini.'
	},
	{
		id: 'uu-os-suwiki-kecap-sulur',
		title: 'Kecap sulur (Wikipédia basa Sunda)',
		url: 'https://su.wikipedia.org/wiki/Kecap_sulur',
		author: 'Wikipédia basa Sunda',
		note: 'Kata ganti orang pertama, kedua, ketiga (tunggal dan jamak) dan kecap sesebutan (bapa, ema, emang, aki, bibi, alo); mengutip buku Galuring Basa Sunda.'
	},
	{
		id: 'uu-os-sastrajingga-2012',
		title: 'Undak usuk basa Sunda (blog Sastra Jingga, 2012)',
		url: 'https://sastrajingga-lnp.blogspot.com/2012/03/undak-usuk-basa-sunda.html',
		author: 'Sastra Jingga',
		note: 'Tabel abjad basa loma / lemes keur sorangan / lemes keur batur tanpa diakritik; isinya hampir sama dengan tabel Wikipédia dan Arifin 2016, jadi bukan sumber yang berdiri sendiri.'
	},
	{
		id: 'uu-os-arifin-2016',
		title: 'Bahasa Sunda dialek Priangan (Jurnal Pujangga 2(1), 2016), tabel undak-usuk basa',
		url: 'https://journal.unas.ac.id/pujangga/article/view/379/278',
		author: 'E. Zaenal Arifin',
		note: 'Tabel loma / lemes keur sorangan / lemes keur batur dengan arti Indonesia; tabelnya mengutip blog, jadi sejalur dengan tabel blog dan Wikipédia. Sama dengan arifin-2016-undak-usuk di sources.ts.'
	},
	{
		id: 'uu-os-mamikos-tubuh',
		title: '30+ nama anggota tubuh dalam bahasa Sunda dan kegunaannya',
		url: 'https://mamikos.com/info/nama-anggota-tubuh-dalam-bahasa-sunda-pljr/',
		author: 'Bella Carla (Mamikos Info)',
		note: 'Pasangan loma / lemes untuk 28 anggota tubuh, kata tanya, dan kalimat sehari-hari (Badé ka mana?, Nuju ngantosan saha?).'
	},
	{
		id: 'uu-os-mamikos-170',
		title: '170+ kosakata bahasa Sunda sehari-hari dan artinya dari halus hingga kasar',
		url: 'https://mamikos.com/info/kosakata-bahasa-sunda-sehari-hari-dan-artinya-gnr/',
		author: 'Lintang Filia (Mamikos Info)',
		note: 'Daftar lemes, loma, dan kasar. Banyak salah tempat (mis. bumi di daftar loma), jadi hanya dipakai sebagai pendukung.'
	},
	{
		id: 'uu-os-pamekar-2',
		title:
			'Pamekar Diajar Basa Sunda pikeun murid SD/MI kelas II (Dinas Pendidikan Jawa Barat, 2014)',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-ii-9786021300008-9786021300022.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Latihan "Ngalemeskeun kecap" anggota awak: kata loma untuk anak (Wawan tarangna), kata lemes untuk orang yang lebih tua (Kang Ujang taarna).'
	},
	{
		id: 'uu-os-pamekar-guru-2',
		title: 'Pamekar Diajar Basa Sunda: buku tuturus guru SD/MI kelas II',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-buku-tuturus-guru-sd-mi-kelas-ii-9786021300152-9786021300176.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Bahan pangjembar: kecap lemes keur diri sorangan (neda), keur ka batur (tuang), kecap sedeng (dahar), kecap kasar (nyatu); daftar kecap pananya.'
	},
	{
		id: 'uu-os-pamekar-4',
		title:
			'Pamekar Diajar Basa Sunda pikeun murid SD/MI kelas IV (Dinas Pendidikan Jawa Barat, 2014)',
		url: 'https://ebin.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-iv-9786021300008-9786021300046.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Latihan "Ngalarapkeun undak-usuk basa": anak menyebut Bapa, Mamah, Wa dengan kata lemes keur batur dan dirinya dengan kata keur sorangan; contoh "teu damang wales", "siram di jamban".'
	},
	{
		id: 'uu-os-pamekar-6',
		title: 'Pamekar Diajar Basa Sunda pikeun murid SD/MI kelas VI',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-vi-9786021300008-9786021300060.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Glosarium: "sayaga = sayogi (lemesna), sadia"; latihan "kecap kuring ... kecap lemesna abdi".'
	},
	{
		id: 'uu-os-detik-pancakaki',
		title: 'Pancakaki, silsilah keluarga dalam bahasa Sunda: nama keturunan dan saudara',
		url: 'https://www.detik.com/jabar/budaya/d-6691776/pancakaki-silsilah-keluarga-dalam-bahasa-sunda-nama-keturunan-dan-saudara',
		author: 'Tya Eka Yulianti (detikJabar)',
		note: 'Istilah keluarga loma (ua, emang, alo, mitoha, minantu, cikal, bungsu, téré, popotongan, deungeun-deungeun); tidak memberi bentuk lemes.'
	},
	{
		id: 'uu-os-cnn-aing-maneh',
		title: 'Aing-maneh dalam undak-usuk basa Sunda',
		url: 'https://www.cnnindonesia.com/edukasi/20171023150234-445-250340/aing-maneh-dalam-undak-usuk-basa-sunda',
		author: 'CNN Indonesia',
		note: 'aing dan sia kasar; manéh dan urang loma, jangan ke orang tua; abdi dan anjeun lemes; hidep sebagai pengganti manéh.'
	},
	{
		id: 'uu-os-husnul-2012',
		title: 'Undak usuk basa Sunda (tatakrama basa)',
		url: 'https://husnuliistri.blogspot.com/2012/02/undak-usuk-basa-sunda-tatakrama-basa.html',
		author: 'husnuliistri.blogspot.com',
		note: 'Contoh tiga tingkat pakean / anggoan / raksukan dan percakapan dua guru (rorompok, gaduh, kagungan).'
	},
	{
		id: 'uu-os-mojok-kasar',
		title: '10 kosakata bahasa Sunda yang sebenarnya kasar, tapi nggak disadari banyak orang',
		url: 'https://mojok.co/terminal/kosakata-bahasa-sunda-kasar-tapi-nggak-disadari-banyak-orang/',
		author: 'Erfransdo (Mojok)',
		note: 'aing dan sia kasar; dahar dan saré tidak sopan bila dipakai ke orang tua; beungeut bisa menjadi umpatan; "kirang terang" sebagai ganti "teu nyaho".'
	},
	{
		id: 'uu-os-bahasasundajr',
		title: 'Undak usuk basa Sunda (blog Basa Sunda)',
		url: 'https://bahasasundajr.blogspot.com/p/undak-usuk-basa-sunda.html',
		author: 'bahasasundajr.blogspot.com',
		note: 'Contoh satu kalimat perkenalan dalam tiga tingkat (kasar, loma, lemes) dan tabel loma / lemes yang sama dengan blog lain.'
	},
	{
		id: 'uu-os-kats-1982',
		title: 'Tata Bahasa dan Ungkapan Bahasa Sunda (terjemahan 1982 dari edisi 1927)',
		url: 'https://archive.org/details/tata-bahasa-dan-ungkapan-bahasa-sunda',
		author: 'J. Kats dan M. Soeriadiradja (terj. Ayatrohaedi)',
		note: 'Bab 1.1 Tingkat Bahasa: daftar kata kasar (umum) dan lemes yang dibentuk dengan perubahan bunyi (payung/pajeng, kira/kinten, kari/kantun), kata kasar pisan (bacot), dan bagan kata ganti. Sumber tua (pemakaian Bandung sekitar 1920-an), dibaca dari teks OCR; berdiri sendiri, bukan turunan tabel blog.'
	},
	{
		id: 'uu-os-wikikamus-kinten',
		title: 'kinten (Wikikamus basa Sunda)',
		url: 'https://su.wiktionary.org/wiki/kinten',
		author: 'Wikikamus basa Sunda',
		note: 'kinten = kira, basa hormat, dengan dua contoh kalimat; merujuk kamus Danadibrata.'
	},
	{
		id: 'uu-os-wikikamus-ajrih',
		title: 'ajrih (Wikikamus basa Sunda)',
		url: 'https://su.wiktionary.org/wiki/ajrih',
		author: 'Wikikamus basa Sunda',
		note: 'ajrih = "lemesna tina éra"; merujuk kamus Coolsma.'
	},
	{
		id: 'uu-os-wikikamus-hidep',
		title: 'hidep (Wikikamus basa Sunda)',
		url: 'https://su.wiktionary.org/wiki/hidep',
		note: 'Sapaan kepada anak atau yang dianggap anak, lebih halus dari manéh.'
	}
];

export const uuOtherLevels: LevelEntry[] = [
	{
		id: 'uu-o-kami',
		meaning: 'kami, kita (jamak)',
		loma: 'urang, kuring saréréa',
		lemesSorangan: 'abdi sadayana',
		note: '*urang* bisa berarti "kita" termasuk lawan bicara. Kecap sulur mencatat *kami* sebagai kata ganti orang pertama tunggal, bukan "*kami*" seperti bahasa Indonesia.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-suwiki-kecap-sulur']
	},
	{
		id: 'uu-o-kalian',
		meaning: 'kalian',
		loma: 'maranéh, hidep saréréa',
		lemesBatur: 'aranjeun',
		note:
			'Diperiksa 9 Desember 2026 (kamus-27). Wikikamus menandai *hidep saréréa* lemes dengan keterangan "untuk yang lebih muda"; Kats 1982 menaruh *hidep* di bagan kata ganti sebagai bentuk orang tua terhadap yang lebih muda, bukan bentuk hormat. Tabel tetap loma karena arahnya ke bawah. ' +
			'*hidep saréréa* hanya dipakai orang tua atau guru kepada anak-anak (lihat entri kamu ke anak); ke sebaya pakai *maranéh*, ke yang dihormati *aranjeun*. Contoh di Kecap sulur: "*Geus waktuna hidep saréréa diajar hirup mandiri*." (Sudah waktunya kalian belajar hidup mandiri.)',
		sources: ['uu-os-suwiki-kecap-sulur']
	},
	{
		id: 'uu-o-sendiri',
		meaning: 'sendiri (diri sendiri)',
		loma: 'sorangan',
		lemesSorangan: 'sorangan',
		lemesBatur: 'nyalira',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kamu-ke-anak',
		meaning: 'kamu (dari orang tua atau guru ke anak)',
		loma: 'hidep',
		note: 'Tingkatnya diperdebatkan: tabel Wikipédia menaruh *hidep* di loma, CNN menyebutnya lemes, Wikikamus menyebutnya lebih halus dari *manéh*. Yang jelas, *hidep* adalah sapaan dari orang dewasa ke anak (Kecap sulur; buku Pamekar menyapa murid dengan *hidep*; Kats), jadi hanya untuk ke bawah. Kepada orang tua sendiri pakai sapaan seperti *Bapa* atau *Mamah* (Pamekar IV).',
		sources: [
			'uu-os-suwiki-kecap-sulur',
			'uu-os-cnn-aing-maneh',
			'uu-os-pamekar-4',
			'uu-os-kats-1982',
			'uu-os-suwiki-tatakrama',
			'uu-os-wikikamus-hidep'
		]
	},
	{
		id: 'uu-o-akang',
		meaning: 'kakak laki-laki, Akang',
		loma: 'akang, aa',
		lemesSorangan: 'akang',
		lemesBatur: 'engkang',
		note: '*Aa* (kakak laki-laki) dan *Tétéh* (kakak perempuan) adalah sapaan sehari-hari menurut Mamikos. *Engkang* hanya ada di tabel Wikipédia dan blog.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-mamikos-tubuh']
	},
	{
		id: 'uu-o-kakak',
		meaning: 'kakak (saudara yang lebih tua)',
		loma: 'lanceuk',
		lemesSorangan: 'pun lanceuk',
		lemesBatur: 'tuang raka',
		note: '*pun* = "milik saya" (merendah), *tuang* = "milik Anda" (hormat). Menyapa langsung tetap *Akang*, *Aa*, atau *Tétéh*.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-detik-pancakaki',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-adik',
		meaning: 'adik',
		loma: 'adi',
		lemesSorangan: 'pun adi',
		lemesBatur: 'tuang rai',
		note: 'Wikipédia: *pun adi* / *tuang rai*. Arifin dan blog: untuk diri sendiri "*adi*", untuk orang lain "*rai*, *rayi*". Entri istri menulis *rayi*; Wikipédia menulis *rai* untuk adik dan istri.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-detik-pancakaki'
		]
	},
	{
		id: 'uu-o-bapak',
		meaning: 'bapak, ayah',
		loma: 'bapa',
		lemesSorangan: 'pun bapa',
		lemesBatur: 'tuang rama',
		note: 'Menyapa ayah sendiri cukup "*Bapa*" dengan kata kerja lemes keur batur: buku Pamekar memakai "*Bapa angkat ka sakola*" dan "*Bapa sareng mamah mah parantos kulem*".',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-pamekar-4'
		]
	},
	{
		id: 'uu-o-kakek',
		meaning: 'kakek',
		loma: 'aki',
		lemesSorangan: 'pun aki',
		lemesBatur: 'tuang éyang',
		note: '*Aki* juga dipakai sebagai sapaan (kecap sesebutan).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-suwiki-kecap-sulur'
		]
	},
	{
		id: 'uu-o-nenek',
		meaning: 'nenek',
		loma: 'nini',
		lemesSorangan: 'pun nini',
		lemesBatur: 'tuang éyang',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-detik-pancakaki'
		]
	},
	{
		id: 'uu-o-cucu',
		meaning: 'cucu',
		loma: 'incu',
		lemesSorangan: 'pun incu',
		lemesBatur: 'tuang putu',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-detik-pancakaki'
		]
	},
	{
		id: 'uu-o-keponakan',
		meaning: 'keponakan',
		loma: 'alo',
		lemesSorangan: 'pun alo',
		lemesBatur: 'kapiputra',
		note: 'detikJabar: *alo* atau *suan* = anak kakak atau anak adik.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-detik-pancakaki'
		]
	},
	{
		id: 'uu-o-paman',
		meaning: 'paman (adik ayah atau ibu)',
		loma: 'paman, emang',
		lemesSorangan: 'pun paman',
		lemesBatur: 'tuang rama',
		note: 'Wikipédia memberi *tuang rama*, sama dengan untuk ayah. *emang* (sapaan *Emang*, *Mang*) dari detikJabar dan Kecap sulur. Kakak ayah atau ibu disebut *ua* (detikJabar); bentuk lemesnya tidak ada di sumber.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-detik-pancakaki', 'uu-os-suwiki-kecap-sulur']
	},
	{
		id: 'uu-o-bibi',
		meaning: 'bibi (adik perempuan ayah atau ibu)',
		loma: 'bibi',
		lemesSorangan: 'pun bibi',
		lemesBatur: 'tuang ibu, tuang bibi',
		note: 'Wikipédia: *tuang ibu*. Arifin dan blog: *tuang bibi*.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-suami',
		meaning: 'suami',
		loma: 'salaki',
		lemesSorangan: 'pun lanceuk',
		lemesBatur: 'carogé, tuang raka',
		note: 'Untuk suami sendiri tabel memberi *pun lanceuk* (harfiah "kakak saya"). Mamikos 170 memberi *carogé* (ditulis *caroge*) dan *pameget* sebagai lemes untuk suami.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-sulung',
		meaning: 'anak sulung',
		loma: 'cikal',
		lemesSorangan: 'anak cikal',
		lemesBatur: 'putra pangageungna',
		note: 'Arifin dan blog: kolom keur sorangan "*cikal*".',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-detik-pancakaki'
		]
	},
	{
		id: 'uu-o-saudara',
		meaning: 'saudara, kerabat',
		loma: 'baraya, dulur',
		lemesSorangan: 'wargi, réréhan',
		lemesBatur: 'wargi',
		note: 'Arifin dan blog: *warga*, *dulur* menjadi *wargi*.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-bukan-saudara',
		meaning: 'orang lain (bukan kerabat)',
		loma: 'deungeun-deungeun',
		lemesSorangan: 'nu sanés, sanés wargi',
		lemesBatur: 'nu sanés, sanés wargi',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-detik-pancakaki']
	},
	{
		id: 'uu-o-menantu',
		meaning: 'menantu',
		loma: 'minantu',
		lemesSorangan: 'minantu',
		lemesBatur: 'mantu',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-detik-pancakaki']
	},
	{
		id: 'uu-o-mertua',
		meaning: 'mertua',
		loma: 'mitoha',
		lemesSorangan: 'mertua',
		lemesBatur: 'mertua',
		note: 'detikJabar: *mitoha* = ibu bapak suami atau ibu bapak istri.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-detik-pancakaki']
	},
	{
		id: 'uu-o-tiri',
		meaning: 'tiri (indung téré, bapa téré)',
		loma: 'téré',
		lemesSorangan: 'téré',
		lemesBatur: 'kawalon',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-detik-pancakaki'
		]
	},
	{
		id: 'uu-o-tua',
		meaning: 'tua; orang tua',
		loma: 'kolot',
		lemesSorangan: 'kolot',
		lemesBatur: 'sepuh',
		note: 'Untuk usia sendiri tetap *kolot*; untuk orang yang dihormati *sepuh*.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-muda',
		meaning: 'muda',
		loma: 'ngora',
		lemesSorangan: 'ngora',
		lemesBatur: 'anom',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-sebaya',
		meaning: 'sebaya',
		loma: 'pantar, sapantar',
		lemesSorangan: 'sapantar',
		lemesBatur: 'sayuswa',
		note: '*sayuswa* dari *yuswa* (umur, lemes).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-teman',
		meaning: 'teman',
		loma: 'batur, babaturan',
		lemesSorangan: 'babaturan',
		lemesBatur: 'rérencangan',
		note: '*batur* juga berarti "orang lain". Mamikos 170: *réncang*, *rérencangan* = teman.',
		sources: ['uu-os-sastrajingga-2012', 'uu-os-arifin-2016', 'uu-os-mamikos-170']
	},
	{
		id: 'uu-o-tamu',
		meaning: 'tamu',
		loma: 'sémah',
		lemesSorangan: 'tamu',
		lemesBatur: 'tamu',
		sources: ['uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-perempuan',
		meaning: 'perempuan',
		loma: 'awéwé',
		lemesSorangan: 'awéwé',
		lemesBatur: 'istri',
		note: 'Dalam lemes *istri* berarti "perempuan", bukan hanya "istri".',
		sources: ['uu-os-sastrajingga-2012', 'uu-os-arifin-2016', 'uu-os-mamikos-170']
	},
	{
		id: 'uu-o-laki-laki',
		meaning: 'laki-laki',
		loma: 'lalaki',
		lemesSorangan: 'lalaki',
		lemesBatur: 'pameget',
		sources: ['uu-os-sastrajingga-2012', 'uu-os-arifin-2016', 'uu-os-mamikos-170']
	},
	{
		id: 'uu-o-orang',
		meaning: 'orang, manusia',
		loma: 'jalma, jelema',
		lemesSorangan: 'jalmi',
		lemesBatur: 'jalmi',
		note: 'Diperiksa 9 Desember 2026 (kamus-27). Coolsma 1913: *jalma* k., *jalmi* l. Wikikamus memberi label lemes pada glos manusia dan orang; hibersunda: *jalma*, *jelema* loma, *jalmi* lemes. Tabel benar.',
		sources: ['uu-os-sastrajingga-2012', 'uu-os-arifin-2016', 'uu-os-mamikos-170']
	},
	{
		id: 'uu-o-almarhum',
		meaning: 'almarhum',
		loma: 'marhum',
		lemesSorangan: 'marhum, jenatna',
		lemesBatur: 'marhum, suargi',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-hamil',
		meaning: 'hamil',
		loma: 'reuneuh',
		lemesSorangan: 'kakandungan',
		lemesBatur: 'bobot, ngandeg',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-badan',
		meaning: 'badan, tubuh, diri',
		loma: 'awak, badan, diri',
		lemesSorangan: 'awak, badan, diri',
		lemesBatur: 'salira, sarira',
		note: '*salira* juga dipakai sebagai "Anda" (lihat entri kamu di levels).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-leher',
		meaning: 'leher',
		loma: 'beuheung',
		lemesSorangan: 'beuheung',
		lemesBatur: 'tenggek',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-mamikos-tubuh']
	},
	{
		id: 'uu-o-muka',
		meaning: 'muka, wajah',
		loma: 'beungeut',
		lemesSorangan: 'beungeut',
		lemesBatur: 'pameunteu, raray',
		note: 'Mojok: *beungeut* bisa dipakai sebagai umpatan ("*Beungeut sia*!"). Mamikos 170 menaruhnya di daftar kasar. Untuk wajah orang yang dihormati pakai *pameunteu* atau *raray*.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mojok-kasar',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-perut',
		meaning: 'perut',
		loma: 'beuteung',
		lemesSorangan: 'beuteung, padaharan',
		lemesBatur: 'patuangan, lambut',
		note: '*patuangan* dari *tuang* (makan, lemes). Pamekar kelas II melatih *beuteung* = *patuangan*.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh',
			'uu-os-pamekar-2'
		]
	},
	{
		id: 'uu-o-pantat',
		meaning: 'pantat',
		loma: 'birit, bujur',
		lemesSorangan: 'birit, bujur',
		lemesBatur: 'imbit',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-betis',
		meaning: 'betis',
		loma: 'bitis',
		lemesSorangan: 'bitis',
		lemesBatur: 'wentis',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-mamikos-tubuh']
	},
	{
		id: 'uu-o-bibir',
		meaning: 'bibir',
		loma: 'biwir',
		lemesSorangan: 'biwir',
		lemesBatur: 'lambey',
		note: 'Mamikos 170 menulis *lambé*.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh',
			'uu-os-pamekar-2',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-pusar',
		meaning: 'pusar',
		loma: 'bujal',
		lemesSorangan: 'bujal, puseur',
		lemesBatur: 'udel',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-rambut',
		meaning: 'rambut',
		loma: 'buuk',
		lemesSorangan: 'buuk',
		lemesBatur: 'rambut',
		note: 'Dalam bahasa Sunda rambut adalah kata lemes; kata sehari-harinya *buuk*.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-mamikos-tubuh', 'uu-os-pamekar-2']
	},
	{
		id: 'uu-o-telinga',
		meaning: 'telinga',
		loma: 'ceuli',
		lemesSorangan: 'ceuli',
		lemesBatur: 'cepil',
		note: 'Untuk tubuh sendiri tetap kata loma; kata lemes hanya untuk tubuh orang yang dihormati.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh',
			'uu-os-pamekar-2'
		]
	},
	{
		id: 'uu-o-dagu',
		meaning: 'dagu',
		loma: 'gado',
		lemesSorangan: 'gado',
		lemesBatur: 'angkeut',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-mamikos-tubuh', 'uu-os-pamekar-2']
	},
	{
		id: 'uu-o-alis',
		meaning: 'alis',
		loma: 'halis',
		lemesSorangan: 'halis',
		lemesBatur: 'kening',
		note: '*kening* di sini berarti alis, bukan dahi seperti bahasa Indonesia.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh',
			'uu-os-pamekar-2'
		]
	},
	{
		id: 'uu-o-hati',
		meaning: 'hati, perasaan',
		loma: 'haté',
		lemesSorangan: 'haté',
		lemesBatur: 'manah',
		note: '*manah* juga lemes untuk *pikir* (pikiran).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-gigi',
		meaning: 'gigi',
		loma: 'huntu',
		lemesSorangan: 'huntu',
		lemesBatur: 'waos',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh',
			'uu-os-pamekar-2'
		]
	},
	{
		id: 'uu-o-hidung',
		meaning: 'hidung',
		loma: 'irung',
		lemesSorangan: 'irung',
		lemesBatur: 'pangambung',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh',
			'uu-os-pamekar-2'
		]
	},
	{
		id: 'uu-o-kuku',
		meaning: 'kuku',
		loma: 'kuku',
		lemesSorangan: 'kuku',
		lemesBatur: 'tanggay',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-mamikos-tubuh']
	},
	{
		id: 'uu-o-lidah',
		meaning: 'lidah',
		loma: 'létah',
		lemesSorangan: 'létah',
		lemesBatur: 'ilat',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-mata',
		meaning: 'mata',
		loma: 'panon',
		lemesSorangan: 'panon',
		lemesBatur: 'soca',
		note: 'Mamikos menulis loma "mata"; Wikipédia, Arifin, dan Pamekar memakai *panon*. Latihan Pamekar: "*Gunana panon paranti nempo*" menjadi "*Gunana ____ paranti ningal*" (diisi *soca*).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh',
			'uu-os-pamekar-2'
		]
	},
	{
		id: 'uu-o-paha',
		meaning: 'paha',
		loma: 'pingping',
		lemesSorangan: 'pingping',
		lemesBatur: 'paha',
		note: 'Dalam bahasa Sunda paha adalah kata lemes; kata sehari-harinya *pingping*.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-pipi',
		meaning: 'pipi',
		loma: 'pipi',
		lemesSorangan: 'pipi',
		lemesBatur: 'damis',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh',
			'uu-os-pamekar-2'
		]
	},
	{
		id: 'uu-o-jari',
		meaning: 'jari',
		loma: 'ramo',
		lemesSorangan: 'ramo',
		lemesBatur: 'réma',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh',
			'uu-os-pamekar-2'
		]
	},
	{
		id: 'uu-o-suara',
		meaning: 'suara',
		loma: 'sora',
		lemesSorangan: 'sora',
		lemesBatur: 'soanten',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kaki',
		meaning: 'kaki',
		loma: 'suku',
		lemesSorangan: 'suku',
		lemesBatur: 'sampéan',
		note: 'Latihan Pamekar: "*Nana, sukuna titajong kana batu*" lalu "*Téh Wiwin ____ titajong kana batu*" diisi kata lemes. Untuk tubuh sendiri tetap kata loma; kata lemes hanya untuk tubuh orang yang dihormati.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh',
			'uu-os-pamekar-2'
		]
	},
	{
		id: 'uu-o-mulut',
		meaning: 'mulut',
		loma: 'sungut',
		lemesSorangan: 'sungut, cangkem',
		lemesBatur: 'baham',
		kasar: 'bacot',
		note: 'Ketiga tabel memberi *cangkem* untuk diri sendiri (Wikipédia juga *sungut*). Mamikos 170 menaruh *sungut* dan *ngabangus* di daftar kasar. Kats: *sungut* kata umum, *bacot* "kasar pisan" (makian, asalnya untuk binatang) sehingga jangan dipakai. Bentuk yang paling sopan untuk mulut sendiri perlu dicek penutur asli.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh',
			'uu-os-mamikos-170',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-bahu',
		meaning: 'bahu',
		loma: 'taktak',
		lemesSorangan: 'taktak',
		lemesBatur: 'taraju',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-dahi',
		meaning: 'dahi',
		loma: 'tarang',
		lemesSorangan: 'tarang',
		lemesBatur: 'taar',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh',
			'uu-os-pamekar-2'
		]
	},
	{
		id: 'uu-o-punggung',
		meaning: 'punggung',
		loma: 'tonggong',
		lemesSorangan: 'tonggong',
		lemesBatur: 'pungkur',
		note: '*pungkur* juga berarti "belakang" (lemes).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-lutut',
		meaning: 'lutut',
		loma: 'tuur',
		lemesSorangan: 'tuur',
		lemesBatur: 'deku',
		note: 'Mamikos memberi *tengku*; tidak ditemukan di sumber lain, perlu cek.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-mamikos-tubuh']
	},
	{
		id: 'uu-o-penyakit',
		meaning: 'penyakit',
		loma: 'kasakit, kanyeri',
		lemesSorangan: 'kasakit, kanyeri',
		lemesBatur: 'kasawat',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-air-mata',
		meaning: 'air mata',
		loma: 'cipanon',
		lemesSorangan: 'cipanon',
		lemesBatur: 'cisoca, ciséér',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-keringat',
		meaning: 'keringat',
		loma: 'késang',
		lemesSorangan: 'késang, karinget',
		lemesBatur: 'karinget',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-ludah',
		meaning: 'ludah',
		loma: 'ciduh',
		lemesSorangan: 'ciduh',
		lemesBatur: 'ludah',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-muntah',
		meaning: 'muntahan',
		loma: 'utah',
		lemesSorangan: 'utah',
		lemesBatur: 'luga',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-air-seni',
		meaning: 'air seni',
		loma: 'cikiih',
		lemesSorangan: 'cikahampangan',
		lemesBatur: 'cikahampangan',
		note: 'Kata kerjanya: *kiih* menjadi *kahampangan*.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-ingus',
		meaning: 'ingus',
		loma: 'lého',
		lemesSorangan: 'lého',
		lemesBatur: 'umbel',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-tinja',
		meaning: 'tinja, kotoran',
		loma: 'tai',
		lemesSorangan: 'kokotor',
		lemesBatur: 'kokotor',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-pakaian',
		meaning: 'pakaian, baju',
		loma: 'baju, pakéan',
		lemesSorangan: 'baju, anggoan',
		lemesBatur: 'raksukan, anggoan',
		note: 'Contoh blog: "*Bapa sasauran palay dipanggaleuhkeun raksukan*" / "*Abdi nyarios hoyong dipangmésérkeun anggoan*" / "*Kuring nyarita hayang dipangmeulikeun pakéan*". *anggoan*: Arifin dan blog menaruhnya untuk orang lain, husnuliistri memakainya untuk diri sendiri, Wikipédia tidak memuatnya. Aman: *raksukan* untuk orang lain, *baju* atau *anggoan* untuk diri sendiri.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-husnul-2012'
		]
	},
	{
		id: 'uu-o-celana',
		meaning: 'celana',
		loma: 'calana',
		lemesSorangan: 'calana',
		lemesBatur: 'lancingan',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-gelang',
		meaning: 'gelang',
		loma: 'geulang',
		lemesSorangan: 'geulang',
		lemesBatur: 'pinggel',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kalung',
		meaning: 'kalung',
		loma: 'kongkorong',
		lemesSorangan: 'kongkorong, kangkalung',
		lemesBatur: 'kangkalung',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-payung',
		meaning: 'payung',
		loma: 'payung',
		lemesSorangan: 'payung',
		lemesBatur: 'pajeng',
		note: '*pajeng* juga lemes untuk "laku, laris".',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-kain',
		meaning: 'kain panjang, sarung batik (samping)',
		loma: 'samping',
		lemesSorangan: 'samping, sinjang',
		lemesBatur: 'sinjang',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sisir',
		meaning: 'sisir',
		loma: 'sisir',
		lemesSorangan: 'sisir, pamérés',
		lemesBatur: 'pamérés',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-topi',
		meaning: 'topi',
		loma: 'topi, dudukuy',
		lemesSorangan: 'topi, dudukuy',
		lemesBatur: 'tudung, langgukan',
		note: 'Wikipédia hanya memberi *topi* / *topi* / *tudung*; *langgukan* dan *dudukuy* dari Arifin dan blog. *dudukuy* = caping atau *topi* anyaman (pengetahuan umum).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-bantal',
		meaning: 'bantal',
		loma: 'anggel',
		lemesSorangan: 'anggel, bantal',
		lemesBatur: 'bantal',
		note: 'Diperiksa 9 Desember 2026 (kamus-27). hibersunda menaruh *bantal* di kolom loma pada baris *bantal*, *kajang*, *mastaka* (baris yang kolomnya tampak bergeser). Coolsma 1913: *bantal* l. van *anggel*; Wikipédia Sunda dan Wikikamus: *anggel* loma, *bantal* lemes. Tabel benar.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kakus',
		meaning: 'kakus, WC',
		loma: 'ciling, pacilingan',
		lemesSorangan: 'kakus',
		lemesBatur: 'jamban',
		note: '*jamban* dalam lemes juga dipakai untuk kamar mandi.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kamar-mandi',
		meaning: 'kamar mandi',
		loma: 'pancuran, kamar mandi',
		lemesSorangan: 'jamban, kamar mandi',
		lemesBatur: 'jamban',
		note: 'Pamekar IV: "*Wa Jéjén nuju siram di jamban*" (orang lain), tetapi "*Abdi badé ... di kamer mandi*" (diri sendiri).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-arifin-2016', 'uu-os-pamekar-4']
	},
	{
		id: 'uu-o-dapur',
		meaning: 'dapur',
		loma: 'dapur',
		lemesSorangan: 'dapur',
		lemesBatur: 'pawon',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kamar-tidur',
		meaning: 'kamar tidur',
		loma: 'enggon, kamar',
		lemesSorangan: 'pamondokan',
		lemesBatur: 'pangkuleman',
		note: 'Dari *mondok* (tidur, diri sendiri) dan *kulem* (tidur, orang lain).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-nasi',
		meaning: 'nasi',
		loma: 'sangu, kéjo',
		lemesSorangan: 'sangu',
		lemesBatur: 'sangu',
		note: '*kéjo* hanya loma.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-selimut',
		meaning: 'selimut',
		loma: 'simbut',
		lemesSorangan: 'simbut',
		lemesBatur: 'kampuh',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-batuk',
		meaning: 'batuk',
		loma: 'batuk',
		lemesSorangan: 'batuk',
		lemesBatur: 'gohgoy',
		note: 'Arifin menulis *bantuk* dan *bohgoy*, kemungkinan salah ketik.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-pegal',
		meaning: 'pegal',
		loma: 'cangkeul',
		lemesSorangan: 'cangkeul',
		lemesBatur: 'pegel',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-lapar',
		meaning: 'lapar',
		loma: 'lapar',
		lemesSorangan: 'lapar, hoyong neda',
		lemesBatur: 'palay tuang',
		note: 'Tidak ada kata tunggal; untuk orang lain dipakai "ingin makan".',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-obat',
		meaning: 'obat',
		loma: 'obat, ubar',
		lemesSorangan: 'obat, ubar',
		lemesBatur: 'landong',
		note: 'Arifin dan blog menulis *landog*, kemungkinan salah ketik.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-parah',
		meaning: 'parah (sakit)',
		loma: 'parna',
		lemesSorangan: 'répot',
		lemesBatur: 'wales',
		note: '*répot* di sini berarti parah (untuk sakit sendiri), bukan hanya repot; lihat entri repot. Pamekar IV: "*Bu Guru teu damang wales di rumah sakit*".',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-pamekar-4'
		]
	},
	{
		id: 'uu-o-pusing',
		meaning: 'pusing',
		loma: 'rieut',
		lemesSorangan: 'rieut',
		lemesBatur: 'puyeng',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-pilek',
		meaning: 'pilek',
		loma: 'salésma',
		lemesSorangan: 'salésma',
		lemesBatur: 'pileg',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kenyang',
		meaning: 'kenyang',
		loma: 'seubeuh',
		lemesSorangan: 'sesek, wareg',
		lemesBatur: 'wareg',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-mengantuk',
		meaning: 'mengantuk',
		loma: 'tunduh',
		lemesSorangan: 'tunduh',
		lemesBatur: 'palay kulem',
		note: 'Untuk orang lain dipakai "ingin tidur".',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-demam',
		meaning: 'demam',
		loma: 'muriang',
		lemesSorangan: 'muriang',
		lemesBatur: 'nyenyepan',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-sembuh',
		meaning: 'sembuh, pulih',
		loma: 'waras, cageur',
		lemesSorangan: 'pangéstu',
		lemesBatur: 'damang',
		note: 'Sumber berbeda: Arifin dan blog (baris waras) menaruh *cageur* di kolom diri sendiri; Wikipédia, Wikikamus, Mamikos 170 dan entri sehat menaruh *cageur* di loma, dengan *pangéstu* untuk diri sendiri.',
		sources: [
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-suwiki-tatakrama',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-marah',
		meaning: 'marah',
		loma: 'ambek',
		lemesSorangan: 'ambek',
		lemesBatur: 'bendu, wera',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-gembira',
		meaning: 'gembira, senang',
		loma: 'atoh, bungah, gumbira',
		lemesSorangan: 'bingah',
		lemesBatur: 'bingah',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-baik-hati',
		meaning: 'baik hati',
		loma: 'bageur',
		lemesSorangan: 'bageur',
		lemesBatur: 'saé manah',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-suka',
		meaning: 'suka, gemar',
		loma: 'beuki',
		lemesSorangan: 'beuki, seneng',
		lemesBatur: 'sedep',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-bingung',
		meaning: 'bingung',
		loma: 'bingung',
		lemesSorangan: 'bingung',
		lemesBatur: 'éwed',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-bersedia',
		meaning: 'mau, bersedia (daék)',
		loma: 'daék',
		lemesSorangan: 'daék, purun',
		lemesBatur: 'kersa',
		note:
			'Diperiksa 9 Desember 2026 (kamus-27). Coolsma 1913: *purun* s. (sedeng, diri sendiri) untuk *wani*, *sanggup* dan *daék*. Wikikamus juga menandainya sedeng, dan hibersunda memasukkannya ke kolom loma karena ada baris *purun* | *purun* | *kersa*. Tabel tetap di kolom diri sendiri. ' +
			'Beda dengan *hayang* (ingin). Lawannya *embung* / *alim* / *teu kersa* (lihat levels). Tabel modalitas Wikipédia juga memuat baris *purun* / *purun* / *kersa*; tabel rasa haté dan blog menaruh *purun* hanya untuk diri sendiri.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-malu',
		meaning: 'malu',
		loma: 'éra',
		lemesSorangan: 'isin',
		lemesBatur: 'lingsem',
		note: 'Kats memberi pola yang sama: *éra* (umum), *isin* (sedeng, untuk diri sendiri), *lingsem* (lemes, untuk orang lain). Wikikamus (dari Coolsma) mencatat *ajrih* sebagai "*lemesna tina éra*", dengan contoh *ajrihing gawé* = *sieun ku gawé*, *kedul*. Apakah *ajrih* juga dipakai sebagai lemes untuk *sieun* (takut) belum jelas dari sumber; perlu cek penutur asli.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982',
			'uu-os-wikikamus-ajrih'
		]
	},
	{
		id: 'uu-o-enak',
		meaning: 'enak, nyaman',
		loma: 'ngeunah, genah',
		lemesSorangan: 'raos, ngeunah',
		lemesBatur: 'raos',
		note: 'Wikipédia: *genah* menjadi *raos* / *raos*; *ngeunah* tetap *ngeunah* untuk diri sendiri dan *raos* untuk orang lain.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kasihan',
		meaning: 'kasihan, iba',
		loma: 'karunya, watir, hawatir',
		lemesSorangan: 'watir',
		lemesBatur: 'hawatos',
		note: 'Wikipédia mengelompokkan *hawatir* dengan *karunya* dan *watir* (kasihan). Kats memberi *hawatir* menjadi *hawatos* dengan arti "khawatir", jadi *hawatos* bisa berarti kasihan atau khawatir sesuai konteks.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-heran',
		meaning: 'heran',
		loma: 'hélok',
		lemesSorangan: 'héran',
		lemesBatur: 'hémeng',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-waswas',
		meaning: 'takut, waswas',
		loma: 'inggis, risi',
		lemesSorangan: 'inggis, risi',
		lemesBatur: 'rémpan',
		note: 'Kata umum untuk takut (*sieun*) dan bentuk lemesnya tidak ada di tabel yang dibaca.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-rasa',
		meaning: 'rasa, perasaan',
		loma: 'rasa, rumasa',
		lemesSorangan: 'raos, rumaos',
		lemesBatur: 'raos, rumaos',
		note: 'Bentuknya sama dengan kata kerja merasa.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-repot',
		meaning: 'repot',
		loma: 'ripuh',
		lemesSorangan: 'ripuh, répot',
		lemesBatur: 'répot',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-siap',
		meaning: 'siap, sedia',
		loma: 'sadia, sayaga',
		lemesSorangan: 'sayagi, sayogi',
		lemesBatur: 'sayagi, sayogi',
		note: 'Wikipédia, Arifin, blog: *sayagi*. Pamekar VI: "*sayaga* = *sayogi* (lemesna)"; Kecap sulur: "*Abdi sadayana parantos sayogi*". Ejaan berbeda.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-pamekar-6',
			'uu-os-suwiki-kecap-sulur'
		]
	},
	{
		id: 'uu-o-khawatir',
		meaning: 'khawatir',
		loma: 'salempang, hariwang',
		lemesSorangan: 'salempang',
		lemesBatur: 'salempang, rejag manah',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sedih',
		meaning: 'sedih',
		loma: 'sedih',
		lemesSorangan: 'sedih',
		lemesBatur: 'sedih, sungkawa',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-tenang-hati',
		meaning: 'senang, tenang hati',
		loma: 'senang',
		lemesSorangan: 'senang',
		lemesBatur: 'raos manah',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-rindu',
		meaning: 'rindu',
		loma: 'sono',
		lemesSorangan: 'sono',
		lemesBatur: 'honeng',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-berani',
		meaning: 'berani',
		loma: 'wani',
		lemesSorangan: 'wantun',
		lemesBatur: 'wantun',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sebelah',
		meaning: 'sebelah, belah (pihak)',
		loma: 'beulah',
		lemesSorangan: 'palih',
		lemesBatur: 'palih',
		note: 'Arifin memberi arti "patah", kemungkinan salah; di Wikipédia kata ini ada di kelompok tempat.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-dekat',
		meaning: 'dekat',
		loma: 'deukeut',
		lemesSorangan: 'caket, deukeut',
		lemesBatur: 'caket',
		note: 'Sumber berbeda: Wikipédia memakai *deukeut* untuk diri sendiri dan *caket* hanya untuk orang lain; Arifin dan blog memakai *caket* untuk keduanya.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-di-samping',
		meaning: 'di samping',
		loma: 'gigireun',
		lemesSorangan: 'gigireun',
		lemesBatur: 'gédéngeun',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-depan',
		meaning: 'depan',
		loma: 'hareup',
		lemesSorangan: 'payun',
		lemesBatur: 'payun',
		note: '"*Tipayun nya*!" = duluan ya (Mamikos).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-jauh',
		meaning: 'jauh',
		loma: 'jauh',
		lemesSorangan: 'tebih',
		lemesBatur: 'tebih',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-dalam',
		meaning: 'dalam, di dalam',
		loma: 'jero',
		lemesSorangan: 'lebet',
		lemesBatur: 'lebet',
		note: '*lebet* juga lemes untuk "masuk".',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kanan',
		meaning: 'kanan',
		loma: 'katuhu',
		lemesSorangan: 'katuhu',
		lemesBatur: 'tengen',
		note: 'Pamekar II: "*Bapa tuang ku panangan tengen*".',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-pamekar-2']
	},
	{
		id: 'uu-o-kiri',
		meaning: 'kiri',
		loma: 'kénca, kédé',
		lemesSorangan: 'kénca',
		lemesBatur: 'kiwa',
		note: 'Tabel memberi *kédé* untuk loma, tetapi Pamekar II juga memakai *kénca* dalam kalimat biasa.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-pamekar-2'
		]
	},
	{
		id: 'uu-o-belakang',
		meaning: 'belakang',
		loma: 'tukang',
		lemesSorangan: 'pengker, pungkur',
		lemesBatur: 'pengker, pungkur',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-dahulu',
		meaning: 'dahulu, dulu',
		loma: 'baheula, baréto',
		lemesSorangan: 'kapungkur, kapengker',
		lemesBatur: 'kapungkur',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-siang',
		meaning: 'siang',
		loma: 'beurang',
		lemesSorangan: 'siang',
		lemesBatur: 'siang',
		note: 'Diperiksa 9 Desember 2026 (kamus-27). Wikikamus menandai halaman *siang* loma, tetapi templat suword di halaman itu menaruh *siang* sebagai bentuk hormat untuk *beurang*. Wikipédia Sunda dan Arifin menaruhnya di kolom lemes. Tabel benar.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-bulan',
		meaning: 'bulan (hitungan waktu)',
		loma: 'bulan',
		lemesSorangan: 'sasih',
		lemesBatur: 'sasih',
		note: 'Mamikos 170: *sasih* = bulan dalam hitungan waktu. Kats memberi *sasih* sebagai kata panengah dan lemes sekaligus.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-sore',
		meaning: 'sore',
		loma: 'soré, burit',
		lemesSorangan: 'sonten',
		lemesBatur: 'sonten',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-cepat',
		meaning: 'cepat, segera',
		loma: 'gancang, téréh, geuwat',
		lemesSorangan: 'énggal, geuwat',
		lemesBatur: 'énggal',
		note: 'Wikipédia: *geuwat* tetap *geuwat* untuk diri sendiri.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-lama',
		meaning: 'lama',
		loma: 'lila, heubeul, lawas',
		lemesSorangan: 'lami, heubeul',
		lemesBatur: 'lami',
		note: 'Wikipédia: *heubeul* tetap *heubeul* untuk diri sendiri.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-besok',
		meaning: 'besok; pagi',
		loma: 'isuk, isukan',
		lemesSorangan: 'énjing',
		lemesBatur: 'énjing',
		note: '*isuk-isuk* (pagi-pagi) menjadi *énjing-énjing*. "*Wilujeng énjing*" = selamat pagi (Mamikos).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-baru-saja',
		meaning: 'baru saja',
		loma: 'kakara, karék',
		lemesSorangan: 'nembé',
		lemesBatur: 'nembé',
		note: 'Diperiksa 9 Desember 2026 (kamus-27). Coolsma 1913 dan tata bahasa 1985: *kakara* k., *kakarek* dan *nembé* l. (*karék* ditulis sebagai singkatan *kakarek*, l.). Wikipédia Sunda dan Arifin menaruh *kakara* dan *karék* di loma; hibersunda menaruh *kakara* dan *karék* di kolom orang lain dan *nembé* di semua kolom. Karék diperlakukan sebagai loma menurut Wikipédia Sunda; Coolsma memberi kemungkinan lemes. Perlu cek penutur asli.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-kadang',
		meaning: 'kadang-kadang',
		loma: 'kalan-kalan, sakapeung',
		lemesSorangan: 'sawaktos-waktos',
		lemesBatur: 'sawaktos-waktos',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-malam',
		meaning: 'malam',
		loma: 'peuting, malem',
		lemesSorangan: 'wengi',
		lemesBatur: 'wengi',
		note: '"*Wilujeng wengi*" = selamat malam (Mamikos).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-hari',
		meaning: 'hari',
		loma: 'poé',
		lemesSorangan: 'dinten',
		lemesBatur: 'dinten',
		note: '"*dinten ieu*" (halus) dan "*poé ieu*" (loma). Mamikos 170 menulis "*ieu poé*", urutan yang tidak lazim.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-tahun',
		meaning: 'tahun',
		loma: 'taun',
		lemesSorangan: 'taun, warsih',
		lemesBatur: 'warsih',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-waktu',
		meaning: 'waktu',
		loma: 'waktu',
		lemesSorangan: 'waktos',
		lemesBatur: 'waktos',
		sources: ['uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-ketika',
		meaning: 'ketika, saat',
		loma: 'sabot, basa',
		lemesSorangan: 'waktu, nalika, waktos',
		lemesBatur: 'nalika, waktos',
		note: 'Wikipédia menaruh waktu di kolom diri sendiri, padahal di entri waktu kata waktu adalah loma dan lemesnya *waktos*. Yang aman untuk lemes: *nalika* atau *waktos*.',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-sesudah',
		meaning: 'sesudah',
		loma: 'sanggeus, sabada',
		lemesSorangan: 'saparantos',
		lemesBatur: 'saparantos',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sebelum',
		meaning: 'sebelum',
		loma: 'méméh, saméméh',
		lemesSorangan: 'sateuacan',
		lemesBatur: 'sateuacan',
		note: 'Arifin dan blog: *sateuacanna* (sebelumnya).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-habis',
		meaning: 'habis',
		loma: 'béak',
		lemesSorangan: 'séép',
		lemesBatur: 'séép',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-berat',
		meaning: 'berat',
		loma: 'beurat',
		lemesSorangan: 'abot',
		lemesBatur: 'abot',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-cukup',
		meaning: 'cukup',
		loma: 'cukup, mahi',
		lemesSorangan: 'cekap',
		lemesBatur: 'cekap',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sedikit',
		meaning: 'sedikit',
		loma: 'saeutik, saemét',
		lemesSorangan: 'saeutik, sakedik',
		lemesBatur: 'saeutik, sakedik',
		note: 'Wikipédia membolehkan *saeutik* di kalimat lemes juga.',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-semua',
		meaning: 'semua, semua orang',
		loma: 'kabéh, kabéhanana, saréréa',
		lemesSorangan: 'sadayana',
		lemesBatur: 'sadayana',
		note: '*saréréa* = semua orang.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-segala',
		meaning: 'segala, segala sesuatu',
		loma: 'sagala, saniskara',
		lemesSorangan: 'sagala, saniskanten',
		lemesBatur: 'saniskanten',
		note: 'Wikipédia: *sagala* menjadi *sagala* atau *saniskanten* (diri sendiri) dan *saniskanten* (orang lain). Kats: *saniskara* menjadi *saniskanten* ("segalanya"). Dua sumber yang berdiri sendiri.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-kats-1982']
	},
	{
		id: 'uu-o-kurang',
		meaning: 'kurang',
		loma: 'kurang',
		lemesSorangan: 'kirang',
		lemesBatur: 'kirang',
		note: 'Mojok: "*kirang terang*" dipakai sebagai ganti halus untuk "*teu nyaho*".',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mojok-kasar',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-lebih',
		meaning: 'lebih',
		loma: 'leuwih',
		lemesSorangan: 'langkung',
		lemesBatur: 'langkung',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-hanya',
		meaning: 'hanya',
		loma: 'ngan',
		lemesSorangan: 'mung',
		lemesBatur: 'mung',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-separuh',
		meaning: 'separuh, sebagian',
		loma: 'paro, saparo, sawaréh',
		lemesSorangan: 'sapalih',
		lemesBatur: 'sapalih',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sama',
		meaning: 'sama',
		loma: 'sarua',
		lemesSorangan: 'sami, sarupi',
		lemesBatur: 'sami, sarupi',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-salah-satu',
		meaning: 'salah satu, salah seorang',
		loma: 'salah saurang',
		lemesSorangan: 'salah sawios',
		lemesBatur: 'salah sawios',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-pirang-pirang',
		meaning: 'banyak sekali, berpuluh-puluh',
		loma: 'pirang-pirang',
		lemesSorangan: 'pinten-pinten',
		lemesBatur: 'pinten-pinten',
		note: 'Apakah *pinten* juga dipakai untuk "berapa" (*sabaraha*) tidak dijelaskan sumber; perlu cek.',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-bagus',
		meaning: 'bagus, baik',
		loma: 'alus, hadé',
		lemesSorangan: 'saé',
		lemesBatur: 'saé',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-baru',
		meaning: 'baru',
		loma: 'anyar',
		lemesSorangan: 'weuteuh',
		lemesBatur: 'weuteuh',
		note: 'Wikipédia memberi *weuteuh*. Dalam ungkapan seperti *Taun Énggal* dipakai *énggal* (pengetahuan umum, perlu cek).',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-hati-hati',
		meaning: 'hati-hati',
		loma: 'ati-ati, kadé',
		lemesSorangan: 'ati-ati',
		lemesBatur: 'atos-atos',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-mudah',
		meaning: 'mudah',
		loma: 'babari, gampang',
		lemesSorangan: 'gampil',
		lemesBatur: 'gampil',
		note: '"*Gampil pisan*" = mudah sekali (Mamikos).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-beda',
		meaning: 'beda',
		loma: 'béda',
		lemesSorangan: 'bénten',
		lemesBatur: 'bénten',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kalah',
		meaning: 'kalah',
		loma: 'éléh',
		lemesSorangan: 'éléh',
		lemesBatur: 'kawon',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-rajin',
		meaning: 'rajin',
		loma: 'getol',
		lemesSorangan: 'getol',
		lemesBatur: 'kersaan',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-jelek',
		meaning: 'jelek, buruk',
		loma: 'goréng, joré',
		lemesSorangan: 'goréng',
		lemesBatur: 'awon',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-hidup',
		meaning: 'hidup',
		loma: 'hirup',
		lemesSorangan: 'hirup',
		lemesBatur: 'jumeneng',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sangat',
		meaning: 'sangat',
		loma: 'kacida',
		lemesSorangan: 'kalintang',
		lemesBatur: 'kalintang',
		note: '*pisan* tetap dipakai dalam kalimat lemes ("Gampil *pisan*", "*Hapunten pisan*").',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-kuat',
		meaning: 'kuat, mampu',
		loma: 'kuat, duga, kaduga',
		lemesSorangan: 'kiat, kaduga',
		lemesBatur: 'kiat',
		note: 'Diperiksa 9 Desember 2026 (kamus-27). Wikipédia Sunda dan hibersunda menaruh *duga* dan *kaduga* di kolom loma dan *kaduga* juga di kolom diri sendiri (*duga* / *kaduga* | *kaduga* | *kiat*). *kaduga* ditambahkan ke loma.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-hilang',
		meaning: 'hilang',
		loma: 'leungit',
		lemesSorangan: 'leungit',
		lemesBatur: 'ical',
		note:
			'Diperiksa 9 Desember 2026 (kamus-27). Arifin dan Wikipédia Sunda menaruh *ical* di kolom orang lain untuk hilang (Arifin menulis *leunit* di kolom diri sendiri, salah ketik *leungit*). hibersunda menaruh *ical* di kolom loma pada baris itu, kemungkinan kolomnya tertukar. Tabel mengikuti Wikipédia Sunda dan Arifin. ' +
			'*ical* juga lemes untuk "jual".',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-tidak-begitu',
		meaning: 'tidak begitu, tidak terlalu',
		loma: 'teu pati',
		lemesSorangan: 'teu patos',
		lemesBatur: 'teu patos',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-perlu',
		meaning: 'perlu, butuh',
		loma: 'perlu, butuh',
		lemesSorangan: 'perlu',
		lemesBatur: 'peryogi',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-salah',
		meaning: 'salah',
		loma: 'salah',
		lemesSorangan: 'lepat',
		lemesBatur: 'lepat',
		note: 'Kats memberi *luput* menjadi *lepat* ("*luput*, salah"), jadi *lepat* juga lemes untuk *luput*.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-selamat',
		meaning: 'selamat',
		loma: 'salamet',
		lemesSorangan: 'salamet',
		lemesBatur: 'wilujeng',
		note: '"*Wilujeng énjing*" = selamat pagi (Mamikos). Kats memberi *waluya* ("sehat") menjadi *wilujeng*.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-sisa',
		meaning: 'sisa',
		loma: 'sésa, kari',
		lemesSorangan: 'kantun',
		lemesBatur: 'kantun',
		note: 'Bentuk lemesnya sama dengan entri tertinggal (*kari* / *kantun*).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-miskin',
		meaning: 'miskin',
		loma: 'malarat, miskin',
		lemesSorangan: 'jalmi teu gaduh',
		lemesBatur: 'teu kagungan nanaon',
		note: 'Tidak ada kata tunggal; lemes memakai "orang yang tidak punya".',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-uang',
		meaning: 'uang',
		loma: 'duit',
		lemesSorangan: 'artos',
		lemesBatur: 'artos',
		note: 'Kats memberi *arta* ("uang") menjadi *artos*; dalam percakapan loma yang umum adalah *duit*.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-harga',
		meaning: 'harga',
		loma: 'harga',
		lemesSorangan: 'harga',
		lemesBatur: 'pangaos',
		note: 'Mamikos memakai "*Sabaraha hargana*?" (loma).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-utang',
		meaning: 'utang',
		loma: 'hutang',
		lemesSorangan: 'hutang',
		lemesBatur: 'sambetan',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kabar',
		meaning: 'kabar, berita',
		loma: 'béja, warta, iber',
		lemesSorangan: 'wartos',
		lemesBatur: 'wartos',
		note: 'Wikipédia memberi juga *wawartos* (sorangan) dan *pupulih* (batur) untuk *béja*.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-arti',
		meaning: 'arti',
		loma: 'harti',
		lemesSorangan: 'harti, hartos',
		lemesBatur: 'hartos',
		note: 'Wikipédia: *harti* tetap *harti* untuk diri sendiri; Arifin dan blog: *hartos*.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-nasihat',
		meaning: 'nasihat',
		loma: 'naséhat, papatah',
		lemesSorangan: 'naséhat, papatah',
		lemesBatur: 'piwuruk, piwejang',
		note: 'Diperiksa 9 Desember 2026 (kamus-27). Wikikamus menaruh *piwuruk* di loma (dengan *piwulang* dan *piwejang* sebagai bentuk hormat). Wikipédia Sunda menaruhnya di kolom orang lain, dan Coolsma 1913 memberi *woeroek* (*wuruk*) lemes untuk ajar. Tabel mengikuti Wikipédia Sunda dan Coolsma.',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-mimpi',
		meaning: 'mimpi',
		loma: 'impi',
		lemesSorangan: 'impén',
		lemesBatur: 'impén',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-surat',
		meaning: 'surat',
		loma: 'surat',
		lemesSorangan: 'serat',
		lemesBatur: 'serat, tetesan',
		sources: ['uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-maksud',
		meaning: 'maksud',
		loma: 'maksud',
		lemesSorangan: 'maksad',
		lemesBatur: 'maksad',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-pikiran',
		meaning: 'pikiran',
		loma: 'pikir',
		lemesSorangan: 'pikir',
		lemesBatur: 'manah',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-makam',
		meaning: 'makam',
		loma: 'astana',
		lemesSorangan: 'pasaréan',
		lemesBatur: 'pajaratan, makam',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-hal',
		meaning: 'hal, perkara',
		loma: 'hal, perkara',
		lemesSorangan: 'perkawis',
		lemesBatur: 'perkawis',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-izin',
		meaning: 'izin',
		loma: 'idin',
		lemesSorangan: 'widi',
		lemesBatur: 'widi',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-lebaran',
		meaning: 'Lebaran',
		loma: 'lebaran',
		lemesSorangan: 'boboran siam',
		lemesBatur: 'boboran siam',
		note: 'Bulan puasa dalam lemes: *sasih siam* (Wikipédia).',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-jarang',
		meaning: 'jarang',
		loma: 'arang, langka, carang',
		lemesSorangan: 'awis, awis-awis',
		lemesBatur: 'awis, awis-awis',
		note: '*awis* juga berarti mahal.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-boleh',
		meaning: 'boleh, dapat',
		loma: 'beunang',
		lemesSorangan: 'kénging',
		lemesBatur: 'kénging',
		note: 'Bentuk *kénging* juga dipakai untuk "jangan" (*teu kénging*).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-mungkin',
		meaning: 'mungkin, bisa jadi (ada kemungkinan)',
		loma: 'boa, palangsiang, bisa jadi',
		lemesSorangan: 'tiasa jadi',
		lemesBatur: 'tiasa jadi',
		note: 'Untuk dugaan ("barangkali") lihat entri *meureun* / *panginten*.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-pernah',
		meaning: 'pernah',
		loma: 'kungsi',
		lemesSorangan: 'kantos',
		lemesBatur: 'kantos',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-semoga',
		meaning: 'semoga',
		loma: 'muga, mangka, sing',
		lemesSorangan: 'mugi',
		lemesBatur: 'mugi',
		note: 'Arifin menulis *mugia* untuk kolom keur batur.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-barangkali',
		meaning: 'barangkali, kiranya (dugaan)',
		loma: 'meureun',
		lemesSorangan: 'panginten',
		lemesBatur: 'panginten',
		note: 'Untuk "bisa jadi" lihat entri *boa* / *tiasa jadi*.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kira',
		meaning: 'kira, kira-kira',
		loma: 'kira, kira-kira',
		lemesSorangan: 'kinten, kinten-kinten',
		lemesBatur: 'kinten, kinten-kinten',
		note: 'Mamikos 170: *kinten-kinten* = *kira*-*kira* (lemes). Wikipédia: *kira*, *ngira* menjadi *nginten* (kata kerja "mengira") untuk diri sendiri dan orang lain. Kats: *kira* menjadi *kinten*. Contoh Wikikamus: "*Kinten-kinten naon waé anu badé dicandak ku anjeun*?" dan "*Abdi kinten anjeunna teu cios dongkap*" (saya *kira* beliau tidak jadi datang; menurut tabel kata, untuk *anjeunna* lebih tepat *sumping*). Kats juga memberi *watara* menjadi *watawis*.',
		sources: [
			'uu-os-kats-1982',
			'uu-os-wikikamus-kinten',
			'uu-os-mamikos-170',
			'uu-os-suwiki-tatakrama'
		]
	},
	{
		id: 'uu-o-sering',
		meaning: 'sering',
		loma: 'mindeng, remen',
		lemesSorangan: 'sering',
		lemesBatur: 'sering',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-tentu',
		meaning: 'tentu, pasti',
		loma: 'pasti, tangtu, puguh',
		lemesSorangan: 'tangtos',
		lemesBatur: 'tangtos, kantenan',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-sanggup',
		meaning: 'sanggup',
		loma: 'sanggup',
		lemesSorangan: 'sanggem',
		lemesBatur: 'sanggem',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-jangan',
		meaning: 'jangan',
		loma: 'ulah, entong, tong',
		lemesSorangan: 'teu kénging',
		lemesBatur: 'teu kénging',
		note: '*tong* dipakai sehari-hari ("*Tong hilap nya*" di Mamikos; campuran: *tong* loma, *hilap* lemes).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-supaya',
		meaning: 'supaya',
		loma: 'ambéh, supaya, sangkan',
		lemesSorangan: 'supados',
		lemesBatur: 'supados',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-atau',
		meaning: 'atau',
		loma: 'atawa',
		lemesSorangan: 'atanapi',
		lemesBatur: 'atanapi',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-kalau-kalau',
		meaning: 'kalau-kalau, takut nanti',
		loma: 'bisi',
		lemesSorangan: 'bilih',
		lemesBatur: 'bilih',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sebab',
		meaning: 'sebab, karena',
		loma: 'lantaran, sabab, alatan, pédah',
		lemesSorangan: 'jalaran, sabab, ku margi',
		lemesBatur: 'margi, ku margi, réhing',
		note: 'Arifin dan blog menulis "*mari*", kemungkinan salah ketik untuk *margi*. Kats juga memberi *karana* menjadi *karanten* ("karena"), bentuk yang lebih tua.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-kecuali',
		meaning: 'kecuali',
		loma: 'iwal, kajaba, jaba',
		lemesSorangan: 'anging, kajaba',
		lemesBatur: 'anging, kajabi',
		note: 'Wikipédia (kecap panyambung): *iwal* menjadi *anging*; *jaba*, *kajaba* menjadi *jabi*, *kajabi* untuk orang lain. Kats juga memberi *jaba* menjadi *jabi* ("luar, kecuali").',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-biarlah',
		meaning: 'biarlah, tidak apa-apa',
		loma: 'kajeun, keun baé',
		lemesSorangan: 'sawios',
		lemesBatur: 'sawios',
		note: '"*Teu sawios*" = tidak apa-apa (Arifin, blog).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-seperti',
		meaning: 'seperti',
		loma: 'kawas, saperti, jiga, sabangun',
		lemesSorangan: 'jiga, sapertos',
		lemesBatur: 'sapertos, sakarupi',
		note: 'Diperiksa 9 Desember 2026 (kamus-27). Wikikamus menandai *sapertos* loma, tetapi contohnya sendiri berkalimat lemes ("*Hoyong bubur ayam sapertos kamari*"). Coolsma 1913: *saperti* k., *sapertos* l.; Wikipédia Sunda dan hibersunda menaruhnya di kolom lemes. Label Wikikamus kemungkinan salah; tabel benar.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-kalau',
		meaning: 'kalau, jika',
		loma: 'lamun, upama',
		lemesSorangan: 'upami',
		lemesBatur: 'upami',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-lebih-baik',
		meaning: 'lebih baik',
		loma: 'mending, leuwih hadé',
		lemesSorangan: 'langkung saé',
		lemesBatur: 'langkung saé',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-walaupun',
		meaning: 'walaupun',
		loma: 'najan, sanajan, parandéné',
		lemesSorangan: 'sanaos',
		lemesBatur: 'sanaos',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sampai',
		meaning: 'sampai',
		loma: 'nepi ka, semet',
		lemesSorangan: 'dugi ka',
		lemesBatur: 'dugi ka',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-siapa-tahu',
		meaning: 'siapa tahu, kiranya',
		loma: 'sugan, manawa',
		lemesSorangan: 'manawi',
		lemesBatur: 'manawi',
		note: '"*Sugan téh saha*" = kirain siapa (Mamikos).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-tetapi',
		meaning: 'tetapi',
		loma: 'tapi',
		lemesSorangan: 'nanging',
		lemesBatur: 'nanging',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-lalu',
		meaning: 'lalu, terus',
		loma: 'terus, tuluy, laju',
		lemesSorangan: 'teras, lajeng',
		lemesBatur: 'teras, lajeng',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-bahwa',
		meaning: 'bahwa',
		loma: 'yén',
		lemesSorangan: 'wiréh, réh',
		lemesBatur: 'wiréh, réh',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-untuk',
		meaning: 'untuk',
		loma: 'keur, pikeun, ajang',
		lemesSorangan: 'kanggo',
		lemesBatur: 'kanggo, haturan',
		note: 'Wikipédia: *keur* batur "*haturan*, *kahatur*"; Arifin dan blog: "*kanggo*, *haturan*". *keur* juga berarti "sedang" (lihat levels).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-adapun',
		meaning: 'adapun, kalau (pembuka topik atau pertanyaan)',
		loma: 'ari',
		lemesSorangan: 'dupi',
		lemesBatur: 'dupi',
		note: 'Contoh blog: "*Ari sia saha*?" (kasar), "*Ari manéh saha*?" (loma), "*Dupi salira téh, saha*?" (lemes).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-bahasasundajr'
		]
	},
	{
		id: 'uu-o-tambah',
		meaning: 'tambah, lagi',
		loma: 'tambah, émboh',
		lemesSorangan: 'tambih',
		lemesBatur: 'tambih, wuwuh',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-lain',
		meaning: 'lain, yang lain',
		loma: 'séjén',
		lemesSorangan: 'séjén, sanés',
		lemesBatur: 'sanés',
		note: '*sanés* juga lemes untuk "bukan".',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-apa',
		meaning: 'apa',
		loma: 'naon',
		lemesSorangan: 'naon',
		lemesBatur: 'naon',
		note: '"*Nuju milarian naon*?" (Mamikos). Kata tanya tidak ada di tabel undak-usuk; yang berubah adalah kata kerja dan kata benda di sekitarnya.',
		sources: ['uu-os-mamikos-tubuh', 'uu-os-pamekar-guru-2']
	},
	{
		id: 'uu-o-siapa',
		meaning: 'siapa',
		loma: 'saha',
		lemesSorangan: 'saha',
		lemesBatur: 'saha',
		note: '"*Nuju ngantosan saha*?", "*Namina saha*?" (Mamikos); "*Dupi salira téh, saha*?" (blog).',
		sources: ['uu-os-mamikos-tubuh', 'uu-os-pamekar-guru-2', 'uu-os-bahasasundajr']
	},
	{
		id: 'uu-o-bagaimana',
		meaning: 'bagaimana',
		loma: 'kumaha',
		lemesSorangan: 'kumaha',
		lemesBatur: 'kumaha',
		note: '"*Kumaha, damang*?" (Mamikos). Kata tanya tidak ada di tabel undak-usuk; yang berubah adalah kata kerja dan kata benda di sekitarnya.',
		sources: ['uu-os-mamikos-tubuh', 'uu-os-mamikos-170']
	},
	{
		id: 'uu-o-ke-mana',
		meaning: 'ke mana, di mana, dari mana',
		loma: 'ka mana, di mana, ti mana',
		lemesSorangan: 'ka mana, di mana, ti mana',
		lemesBatur: 'ka mana, di mana, ti mana',
		note: '"*Badé ka mana*?" (Mamikos). Buku guru Pamekar: (di, ti, ka) mana untuk menanyakan tempat.',
		sources: ['uu-os-mamikos-tubuh', 'uu-os-pamekar-guru-2']
	},
	{
		id: 'uu-o-kapan',
		meaning: 'kapan',
		loma: 'iraha',
		lemesSorangan: 'iraha',
		lemesBatur: 'iraha',
		note: 'Tidak ada sumber yang memberi bentuk lemes; diasumsikan sama di semua tingkat (perlu cek).',
		sources: ['uu-os-mamikos-tubuh', 'uu-os-pamekar-guru-2']
	},
	{
		id: 'uu-o-berapa',
		meaning: 'berapa',
		loma: 'sabaraha',
		lemesSorangan: 'sabaraha',
		lemesBatur: 'sabaraha',
		note: 'Tidak ada sumber yang memberi bentuk lemes; diasumsikan sama (perlu cek). Untuk harga, ganti kata bendanya: *pangaos*, bukan harga.',
		sources: ['uu-os-mamikos-tubuh', 'uu-os-suwiki-tatakrama']
	}
];
