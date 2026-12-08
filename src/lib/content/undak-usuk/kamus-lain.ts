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
		note: 'aing dan sia kasar; beungeut, dahar, saré terdengar tidak sopan bila dipakai ke orang tua; "kirang terang" sebagai ganti "teu nyaho".'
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
	}
];

export const uuOtherLevels: LevelEntry[] = [
	{
		id: 'uu-o-kami',
		meaning: '[kata ganti] kami, kita (jamak)',
		loma: 'urang, kuring saréréa',
		lemesSorangan: 'abdi sadayana',
		note: 'urang bisa berarti "kita" termasuk lawan bicara. Kecap sulur mencatat kami sebagai kata ganti orang pertama tunggal, bukan "kami" seperti bahasa Indonesia.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-suwiki-kecap-sulur']
	},
	{
		id: 'uu-o-kalian',
		meaning: '[kata ganti] kalian',
		loma: 'maranéh, hidep saréréa',
		lemesBatur: 'aranjeun',
		note: 'Contoh di Kecap sulur: "Geus waktuna hidep saréréa diajar hirup mandiri."',
		sources: ['uu-os-suwiki-kecap-sulur']
	},
	{
		id: 'uu-o-sendiri',
		meaning: '[kata ganti] sendiri (diri sendiri)',
		loma: 'sorangan',
		lemesSorangan: 'sorangan',
		lemesBatur: 'nyalira',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kamu-ke-anak',
		meaning: '[kata ganti] kamu (dari orang tua atau guru ke anak)',
		loma: 'hidep',
		note: 'Sumber memakai hidep dari orang dewasa ke anak (Kecap sulur; buku Pamekar menyapa murid dengan hidep). CNN menyebutnya pengganti manéh. Kats (bagan kata ganti) mencatat "awak, hidep" dipakai orang tua kepada yang lebih muda, dan silaing hanya antara sesama laki-laki atau kepada istri sendiri. Jadi hidep hanya untuk ke bawah; ke orang tua sendiri pakai sapaan seperti Bapa atau Mamah (Pamekar IV).',
		sources: [
			'uu-os-suwiki-kecap-sulur',
			'uu-os-cnn-aing-maneh',
			'uu-os-pamekar-4',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-akang',
		meaning: '[sapaan] kakak laki-laki, Akang',
		loma: 'akang, aa',
		lemesSorangan: 'akang',
		lemesBatur: 'engkang',
		note: 'Aa (kakak laki-laki) dan Tétéh (kakak perempuan) adalah sapaan sehari-hari menurut Mamikos. Engkang hanya ada di tabel Wikipédia dan blog.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-mamikos-tubuh']
	},
	{
		id: 'uu-o-kakak',
		meaning: '[benda] kakak (saudara yang lebih tua)',
		loma: 'lanceuk',
		lemesSorangan: 'pun lanceuk',
		lemesBatur: 'tuang raka',
		note: 'pun = "milik saya" (merendah), tuang = "milik Anda" (hormat). Menyapa langsung tetap Akang, Aa, atau Tétéh.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-detik-pancakaki'
		]
	},
	{
		id: 'uu-o-adik',
		meaning: '[benda] adik',
		loma: 'adi',
		lemesSorangan: 'pun adi',
		lemesBatur: 'tuang rai',
		note: 'Wikipédia: pun adi / tuang rai. Arifin dan blog: kolom keur sorangan "adi", keur batur "rai, rayi".',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-detik-pancakaki'
		]
	},
	{
		id: 'uu-o-bapak',
		meaning: '[benda] bapak, ayah',
		loma: 'bapa',
		lemesSorangan: 'pun bapa',
		lemesBatur: 'tuang rama',
		note: 'Menyapa ayah sendiri cukup "Bapa" dengan kata kerja lemes keur batur: buku Pamekar memakai "Bapa angkat ka sakola" dan "Bapa sareng mamah mah parantos kulem".',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-pamekar-4'
		]
	},
	{
		id: 'uu-o-kakek',
		meaning: '[benda] kakek',
		loma: 'aki',
		lemesSorangan: 'pun aki',
		lemesBatur: 'tuang éyang',
		note: 'Aki juga dipakai sebagai sapaan (kecap sesebutan).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-suwiki-kecap-sulur'
		]
	},
	{
		id: 'uu-o-nenek',
		meaning: '[benda] nenek',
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
		meaning: '[benda] cucu',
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
		meaning: '[benda] keponakan',
		loma: 'alo',
		lemesSorangan: 'pun alo',
		lemesBatur: 'kapiputra',
		note: 'detikJabar: alo atau suan = anak kakak atau anak adik.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-detik-pancakaki'
		]
	},
	{
		id: 'uu-o-paman',
		meaning: '[benda] paman (adik ayah atau ibu)',
		loma: 'paman, emang',
		lemesSorangan: 'pun paman',
		lemesBatur: 'tuang rama',
		note: 'Wikipédia memberi tuang rama, sama dengan untuk ayah. emang (sapaan Emang, Mang) dari detikJabar dan Kecap sulur. Kakak ayah atau ibu disebut ua (detikJabar); bentuk lemesnya tidak ada di sumber.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-detik-pancakaki', 'uu-os-suwiki-kecap-sulur']
	},
	{
		id: 'uu-o-bibi',
		meaning: '[benda] bibi (adik perempuan ayah atau ibu)',
		loma: 'bibi',
		lemesSorangan: 'pun bibi',
		lemesBatur: 'tuang ibu, tuang bibi',
		note: 'Wikipédia: tuang ibu. Arifin dan blog: tuang bibi.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-suami',
		meaning: '[benda] suami',
		loma: 'salaki',
		lemesSorangan: 'pun lanceuk',
		lemesBatur: 'carogé, tuang raka',
		note: 'Untuk suami sendiri tabel memberi pun lanceuk (harfiah "kakak saya"). Mamikos 170 memberi caroge dan pameget sebagai lemes untuk suami.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-sulung',
		meaning: '[benda] anak sulung',
		loma: 'cikal',
		lemesSorangan: 'anak cikal',
		lemesBatur: 'putra pangageungna',
		note: 'Arifin dan blog: kolom keur sorangan "cikal".',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-detik-pancakaki'
		]
	},
	{
		id: 'uu-o-saudara',
		meaning: '[benda] saudara, kerabat',
		loma: 'baraya, dulur',
		lemesSorangan: 'wargi, réréhan',
		lemesBatur: 'wargi',
		note: 'Arifin dan blog: warga, dulur menjadi wargi.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-bukan-saudara',
		meaning: '[benda] orang lain (bukan kerabat)',
		loma: 'deungeun-deungeun',
		lemesSorangan: 'nu sanés, sanés wargi',
		lemesBatur: 'nu sanés, sanés wargi',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-detik-pancakaki']
	},
	{
		id: 'uu-o-menantu',
		meaning: '[benda] menantu',
		loma: 'minantu',
		lemesSorangan: 'minantu',
		lemesBatur: 'mantu',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-detik-pancakaki']
	},
	{
		id: 'uu-o-mertua',
		meaning: '[benda] mertua',
		loma: 'mitoha',
		lemesSorangan: 'mertua',
		lemesBatur: 'mertua',
		note: 'detikJabar: mitoha = ibu bapak suami atau ibu bapak istri.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-detik-pancakaki']
	},
	{
		id: 'uu-o-tiri',
		meaning: '[sifat] tiri (indung téré, bapa téré)',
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
		meaning: '[sifat] tua; orang tua',
		loma: 'kolot',
		lemesSorangan: 'kolot',
		lemesBatur: 'sepuh',
		note: 'Untuk usia sendiri tetap kolot; untuk orang yang dihormati sepuh.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-muda',
		meaning: '[sifat] muda',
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
		meaning: '[sifat] sebaya',
		loma: 'pantar, sapantar',
		lemesSorangan: 'sapantar',
		lemesBatur: 'sayuswa',
		note: 'sayuswa dari yuswa (umur, lemes).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-teman',
		meaning: '[benda] teman',
		loma: 'batur, babaturan',
		lemesSorangan: 'babaturan',
		lemesBatur: 'rérencangan',
		note: 'batur juga berarti "orang lain". Mamikos 170: réncang, rérencangan = teman.',
		sources: ['uu-os-sastrajingga-2012', 'uu-os-arifin-2016', 'uu-os-mamikos-170']
	},
	{
		id: 'uu-o-tamu',
		meaning: '[benda] tamu',
		loma: 'sémah',
		lemesSorangan: 'tamu',
		lemesBatur: 'tamu',
		sources: ['uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-perempuan',
		meaning: '[benda] perempuan',
		loma: 'awéwé',
		lemesSorangan: 'awéwé',
		lemesBatur: 'istri',
		note: 'Dalam lemes istri berarti "perempuan", bukan hanya "istri".',
		sources: ['uu-os-sastrajingga-2012', 'uu-os-arifin-2016', 'uu-os-mamikos-170']
	},
	{
		id: 'uu-o-laki-laki',
		meaning: '[benda] laki-laki',
		loma: 'lalaki',
		lemesSorangan: 'lalaki',
		lemesBatur: 'pameget',
		sources: ['uu-os-sastrajingga-2012', 'uu-os-arifin-2016', 'uu-os-mamikos-170']
	},
	{
		id: 'uu-o-orang',
		meaning: '[benda] orang, manusia',
		loma: 'jalma, jelema',
		lemesSorangan: 'jalmi',
		lemesBatur: 'jalmi',
		sources: ['uu-os-sastrajingga-2012', 'uu-os-arifin-2016', 'uu-os-mamikos-170']
	},
	{
		id: 'uu-o-almarhum',
		meaning: '[sifat] almarhum',
		loma: 'marhum',
		lemesSorangan: 'marhum, jenatna',
		lemesBatur: 'marhum, suargi',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-hamil',
		meaning: '[sifat] hamil',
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
		meaning: '[benda] badan, tubuh, diri',
		loma: 'awak, badan, diri',
		lemesSorangan: 'awak, badan, diri',
		lemesBatur: 'salira, sarira',
		note: 'salira juga dipakai sebagai "Anda" (lihat entri kamu di levels).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-leher',
		meaning: '[benda] leher',
		loma: 'beuheung',
		lemesSorangan: 'beuheung',
		lemesBatur: 'tenggek',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-mamikos-tubuh']
	},
	{
		id: 'uu-o-muka',
		meaning: '[benda] muka, wajah',
		loma: 'beungeut',
		lemesSorangan: 'beungeut',
		lemesBatur: 'pameunteu, raray',
		note: 'Mojok dan Mamikos 170 menyebut beungeut terdengar kasar bila dipakai untuk orang tua.',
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
		meaning: '[benda] perut',
		loma: 'beuteung',
		lemesSorangan: 'beuteung, padaharan',
		lemesBatur: 'patuangan, lambut',
		note: 'patuangan dari tuang (makan, lemes). Pamekar kelas II melatih beuteung = patuangan.',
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
		meaning: '[benda] pantat',
		loma: 'birit, bujur',
		lemesSorangan: 'birit, bujur',
		lemesBatur: 'imbit',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-betis',
		meaning: '[benda] betis',
		loma: 'bitis',
		lemesSorangan: 'bitis',
		lemesBatur: 'wentis',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-mamikos-tubuh']
	},
	{
		id: 'uu-o-bibir',
		meaning: '[benda] bibir',
		loma: 'biwir',
		lemesSorangan: 'biwir',
		lemesBatur: 'lambey',
		note: 'Mamikos 170 menulis lambé.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh',
			'uu-os-pamekar-2'
		]
	},
	{
		id: 'uu-o-pusar',
		meaning: '[benda] pusar',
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
		meaning: '[benda] rambut',
		loma: 'buuk',
		lemesSorangan: 'buuk',
		lemesBatur: 'rambut',
		note: 'Dalam bahasa Sunda rambut adalah kata lemes; kata sehari-harinya buuk.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-mamikos-tubuh', 'uu-os-pamekar-2']
	},
	{
		id: 'uu-o-telinga',
		meaning: '[benda] telinga',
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
		meaning: '[benda] dagu',
		loma: 'gado',
		lemesSorangan: 'gado',
		lemesBatur: 'angkeut',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-mamikos-tubuh', 'uu-os-pamekar-2']
	},
	{
		id: 'uu-o-alis',
		meaning: '[benda] alis',
		loma: 'halis',
		lemesSorangan: 'halis',
		lemesBatur: 'kening',
		note: 'kening di sini berarti alis, bukan dahi seperti bahasa Indonesia.',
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
		meaning: '[benda] hati, perasaan',
		loma: 'haté',
		lemesSorangan: 'haté',
		lemesBatur: 'manah',
		note: 'manah juga lemes untuk pikir (pikiran).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-gigi',
		meaning: '[benda] gigi',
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
		meaning: '[benda] hidung',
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
		meaning: '[benda] kuku',
		loma: 'kuku',
		lemesSorangan: 'kuku',
		lemesBatur: 'tanggay',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-mamikos-tubuh']
	},
	{
		id: 'uu-o-lidah',
		meaning: '[benda] lidah',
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
		meaning: '[benda] mata',
		loma: 'panon',
		lemesSorangan: 'panon',
		lemesBatur: 'soca',
		note: 'Mamikos menulis loma "mata"; Wikipédia, Arifin, dan Pamekar memakai panon. Latihan Pamekar: "Gunana panon paranti nempo" menjadi "Gunana ____ paranti ningal" (diisi soca).',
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
		meaning: '[benda] paha',
		loma: 'pingping',
		lemesSorangan: 'pingping',
		lemesBatur: 'paha',
		note: 'Dalam bahasa Sunda paha adalah kata lemes; kata sehari-harinya pingping.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-pipi',
		meaning: '[benda] pipi',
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
		meaning: '[benda] jari',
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
		meaning: '[benda] suara',
		loma: 'sora',
		lemesSorangan: 'sora',
		lemesBatur: 'soanten',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kaki',
		meaning: '[benda] kaki',
		loma: 'suku',
		lemesSorangan: 'suku',
		lemesBatur: 'sampéan',
		note: 'Latihan Pamekar: "Nana, sukuna titajong kana batu" lalu "Téh Wiwin ____ titajong kana batu" diisi kata lemes. Untuk tubuh sendiri tetap kata loma; kata lemes hanya untuk tubuh orang yang dihormati.',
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
		meaning: '[benda] mulut',
		loma: 'sungut',
		lemesSorangan: 'sungut',
		lemesBatur: 'baham',
		kasar: 'bacot',
		note: 'Wikipédia memberi "sungut, cangkem" di kolom keur sorangan; Arifin dan blog hanya "cangkem". Mamikos 170 menaruh sungut dan ngabangus di daftar kasar. Kats memberi sungut sebagai kata umum dan bacot sebagai "kasar pisan" (makian, asalnya untuk binatang); jangan dipakai. Aman: sungut untuk diri sendiri, baham untuk orang lain; cangkem dan bangus perlu cek.',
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
		meaning: '[benda] bahu',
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
		meaning: '[benda] dahi',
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
		meaning: '[benda] punggung',
		loma: 'tonggong',
		lemesSorangan: 'tonggong',
		lemesBatur: 'pungkur',
		note: 'pungkur juga berarti "belakang" (lemes).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-lutut',
		meaning: '[benda] lutut',
		loma: 'tuur',
		lemesSorangan: 'tuur',
		lemesBatur: 'deku, tengku',
		note: 'Wikipédia: deku. Mamikos: tengku. Sumber berbeda, perlu cek.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-mamikos-tubuh']
	},
	{
		id: 'uu-o-penyakit',
		meaning: '[benda] penyakit',
		loma: 'kasakit, kanyeri',
		lemesSorangan: 'kasakit, kanyeri',
		lemesBatur: 'kasawat',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-air-mata',
		meaning: '[benda] air mata',
		loma: 'cipanon',
		lemesSorangan: 'cipanon',
		lemesBatur: 'cisoca, ciséér',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-keringat',
		meaning: '[benda] keringat',
		loma: 'késang',
		lemesSorangan: 'késang, karinget',
		lemesBatur: 'karinget',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-ludah',
		meaning: '[benda] ludah',
		loma: 'ciduh',
		lemesSorangan: 'ciduh',
		lemesBatur: 'ludah',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-muntah',
		meaning: '[benda] muntahan',
		loma: 'utah',
		lemesSorangan: 'utah',
		lemesBatur: 'luga',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-air-seni',
		meaning: '[benda] air seni',
		loma: 'cikiih',
		lemesSorangan: 'cikahampangan',
		lemesBatur: 'cikahampangan',
		note: 'Kata kerjanya: kiih menjadi kahampangan.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-ingus',
		meaning: '[benda] ingus',
		loma: 'lého',
		lemesSorangan: 'lého',
		lemesBatur: 'umbel',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-tinja',
		meaning: '[benda] tinja, kotoran',
		loma: 'tai',
		lemesSorangan: 'kokotor',
		lemesBatur: 'kokotor',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-pakaian',
		meaning: '[benda] pakaian, baju',
		loma: 'baju, pakéan',
		lemesSorangan: 'baju, anggoan',
		lemesBatur: 'raksukan, anggoan',
		note: 'Contoh blog: "Bapa sasauran palay dipanggaleuhkeun raksukan" / "Abdi nyarios hoyong dipangmeserkeun anggoan" / "Kuring nyarita hayang dipangmeulikeun pakéan".',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-husnul-2012'
		]
	},
	{
		id: 'uu-o-celana',
		meaning: '[benda] celana',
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
		meaning: '[benda] gelang',
		loma: 'geulang',
		lemesSorangan: 'geulang',
		lemesBatur: 'pinggel',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kalung',
		meaning: '[benda] kalung',
		loma: 'kongkorong',
		lemesSorangan: 'kongkorong, kangkalung',
		lemesBatur: 'kangkalung',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-payung',
		meaning: '[benda] payung',
		loma: 'payung',
		lemesSorangan: 'payung',
		lemesBatur: 'pajeng',
		note: 'pajeng juga lemes untuk "laku, laris".',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-kain',
		meaning: '[benda] kain panjang, sarung batik (samping)',
		loma: 'samping',
		lemesSorangan: 'samping, sinjang',
		lemesBatur: 'sinjang',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sisir',
		meaning: '[benda] sisir',
		loma: 'sisir',
		lemesSorangan: 'sisir, pamérés',
		lemesBatur: 'pamérés',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-topi',
		meaning: '[benda] topi',
		loma: 'topi, dudukuy',
		lemesSorangan: 'topi',
		lemesBatur: 'tudung, langgukan',
		note: 'Wikipédia hanya memberi topi / topi / tudung; langgukan dan dudukuy dari Arifin dan blog.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-bantal',
		meaning: '[benda] bantal',
		loma: 'anggel',
		lemesSorangan: 'anggel, bantal',
		lemesBatur: 'bantal',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kakus',
		meaning: '[benda] kakus, WC',
		loma: 'ciling, pacilingan',
		lemesSorangan: 'kakus',
		lemesBatur: 'jamban',
		note: 'jamban dalam lemes juga dipakai untuk kamar mandi.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kamar-mandi',
		meaning: '[benda] kamar mandi',
		loma: 'pancuran, kamar mandi',
		lemesSorangan: 'jamban',
		lemesBatur: 'jamban',
		note: 'Pamekar IV: "Wa Jéjén nuju siram di jamban".',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-arifin-2016', 'uu-os-pamekar-4']
	},
	{
		id: 'uu-o-dapur',
		meaning: '[benda] dapur',
		loma: 'dapur',
		lemesSorangan: 'dapur',
		lemesBatur: 'pawon',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kamar-tidur',
		meaning: '[benda] kamar tidur',
		loma: 'enggon, kamar',
		lemesSorangan: 'pamondokan',
		lemesBatur: 'pangkuleman',
		note: 'Dari mondok (tidur, diri sendiri) dan kulem (tidur, orang lain).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-nasi',
		meaning: '[benda] nasi',
		loma: 'sangu, kéjo',
		lemesSorangan: 'sangu',
		lemesBatur: 'sangu',
		note: 'kéjo hanya loma.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-selimut',
		meaning: '[benda] selimut',
		loma: 'simbut',
		lemesSorangan: 'simbut',
		lemesBatur: 'kampuh',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-batuk',
		meaning: '[benda] batuk',
		loma: 'batuk',
		lemesSorangan: 'batuk',
		lemesBatur: 'gohgoy',
		note: 'Arifin menulis bantuk dan bohgoy, kemungkinan salah ketik.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-pegal',
		meaning: '[sifat] pegal',
		loma: 'cangkeul',
		lemesSorangan: 'cangkeul',
		lemesBatur: 'pegel',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-lapar',
		meaning: '[sifat] lapar',
		loma: 'lapar',
		lemesSorangan: 'lapar, hoyong neda',
		lemesBatur: 'palay tuang',
		note: 'Tidak ada kata tunggal; untuk orang lain dipakai "ingin makan".',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-obat',
		meaning: '[benda] obat',
		loma: 'obat, ubar',
		lemesSorangan: 'obat, ubar',
		lemesBatur: 'landong',
		note: 'Arifin dan blog menulis landog, kemungkinan salah ketik.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-parah',
		meaning: '[sifat] parah (sakit)',
		loma: 'parna',
		lemesSorangan: 'répot',
		lemesBatur: 'wales',
		note: 'Pamekar IV: "Bu Guru teu damang wales di rumah sakit".',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-pamekar-4'
		]
	},
	{
		id: 'uu-o-pusing',
		meaning: '[sifat] pusing',
		loma: 'rieut',
		lemesSorangan: 'rieut',
		lemesBatur: 'puyeng',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-pilek',
		meaning: '[benda] pilek',
		loma: 'salésma',
		lemesSorangan: 'salésma',
		lemesBatur: 'pileg',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kenyang',
		meaning: '[sifat] kenyang',
		loma: 'seubeuh',
		lemesSorangan: 'sesek, wareg',
		lemesBatur: 'wareg',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-mengantuk',
		meaning: '[sifat] mengantuk',
		loma: 'tunduh',
		lemesSorangan: 'tunduh',
		lemesBatur: 'palay kulem',
		note: 'Untuk orang lain dipakai "ingin tidur".',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-demam',
		meaning: '[sifat] demam',
		loma: 'muriang',
		lemesSorangan: 'muriang',
		lemesBatur: 'nyenyepan',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-sembuh',
		meaning: '[sifat] sembuh, pulih',
		loma: 'waras',
		lemesSorangan: 'cageur',
		lemesBatur: 'damang',
		note: 'Hanya di tabel Arifin dan blog. Lihat juga entri sehat di levels.',
		sources: ['uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-marah',
		meaning: '[sifat] marah',
		loma: 'ambek',
		lemesSorangan: 'ambek',
		lemesBatur: 'bendu, wera',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-gembira',
		meaning: '[sifat] gembira, senang',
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
		meaning: '[sifat] baik hati',
		loma: 'bageur',
		lemesSorangan: 'bageur',
		lemesBatur: 'saé manah',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-suka',
		meaning: '[sifat] suka, gemar',
		loma: 'beuki',
		lemesSorangan: 'beuki, seneng',
		lemesBatur: 'sedep',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-bingung',
		meaning: '[sifat] bingung',
		loma: 'bingung',
		lemesSorangan: 'bingung',
		lemesBatur: 'éwed',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-bersedia',
		meaning: '[modal] mau, bersedia (daék)',
		loma: 'daék, purun',
		lemesSorangan: 'daék, purun',
		lemesBatur: 'kersa',
		note: 'Beda dengan hayang (ingin). Lawannya embung / alim / teu kersa (lihat levels).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-malu',
		meaning: '[sifat] malu',
		loma: 'éra',
		lemesSorangan: 'isin',
		lemesBatur: 'lingsem',
		note: 'Kats memberi pola yang sama: éra (umum), isin (sedeng, untuk diri sendiri), lingsem (lemes, untuk orang lain). Wikikamus (dari kamus Coolsma) mencatat ajrih sebagai "lemesna tina éra", juga dalam arti segan atau enggan; ajrih bukan lemes untuk sieun (takut) seperti yang kadang diduga.',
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
		meaning: '[sifat] enak, nyaman',
		loma: 'ngeunah, genah',
		lemesSorangan: 'raos',
		lemesBatur: 'raos',
		note: 'Tabel memberi genah menjadi raos / raos, tetapi ngeunah tetap ngeunah untuk diri sendiri dan raos untuk orang lain.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kasihan',
		meaning: '[sifat] kasihan, iba',
		loma: 'karunya, watir, hawatir',
		lemesSorangan: 'watir',
		lemesBatur: 'hawatos',
		note: 'Wikipédia mengelompokkan hawatir dengan karunya dan watir (kasihan). Kats memberi hawatir menjadi hawatos dengan arti "khawatir", jadi hawatos bisa berarti kasihan atau khawatir sesuai konteks.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-heran',
		meaning: '[sifat] heran',
		loma: 'hélok',
		lemesSorangan: 'héran',
		lemesBatur: 'hémeng',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-waswas',
		meaning: '[sifat] takut, waswas',
		loma: 'inggis, risi',
		lemesSorangan: 'inggis, risi',
		lemesBatur: 'rémpan',
		note: 'Kata umum untuk takut (sieun) dan bentuk lemesnya tidak ada di tabel yang dibaca.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-rasa',
		meaning: '[benda] rasa, perasaan',
		loma: 'rasa, rumasa',
		lemesSorangan: 'raos, rumaos',
		lemesBatur: 'raos, rumaos',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-repot',
		meaning: '[sifat] repot',
		loma: 'ripuh',
		lemesSorangan: 'ripuh, répot',
		lemesBatur: 'répot',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-siap',
		meaning: '[sifat] siap, sedia',
		loma: 'sadia, sayaga',
		lemesSorangan: 'sayagi, sayogi',
		lemesBatur: 'sayagi, sayogi',
		note: 'Wikipédia, Arifin, blog: sayagi. Pamekar VI: "sayaga = sayogi (lemesna)"; Kecap sulur: "Abdi sadayana parantos sayogi". Ejaan berbeda.',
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
		meaning: '[sifat] khawatir',
		loma: 'salempang, hariwang',
		lemesSorangan: 'salempang',
		lemesBatur: 'salempang, rejag manah',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sedih',
		meaning: '[sifat] sedih',
		loma: 'sedih',
		lemesSorangan: 'sedih',
		lemesBatur: 'sedih, sungkawa',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-tenang-hati',
		meaning: '[sifat] senang, tenang hati',
		loma: 'senang',
		lemesSorangan: 'senang',
		lemesBatur: 'raos manah',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-rindu',
		meaning: '[sifat] rindu',
		loma: 'sono',
		lemesSorangan: 'sono',
		lemesBatur: 'honeng',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-berani',
		meaning: '[sifat] berani',
		loma: 'wani',
		lemesSorangan: 'wantun',
		lemesBatur: 'wantun',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sebelah',
		meaning: '[keterangan] sebelah, belah (pihak)',
		loma: 'beulah',
		lemesSorangan: 'palih',
		lemesBatur: 'palih',
		note: 'Arifin memberi arti "patah", kemungkinan salah; di Wikipédia kata ini ada di kelompok tempat.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-dekat',
		meaning: '[sifat] dekat',
		loma: 'deukeut',
		lemesSorangan: 'caket',
		lemesBatur: 'caket',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-di-samping',
		meaning: '[keterangan] di samping',
		loma: 'gigireun',
		lemesSorangan: 'gigireun',
		lemesBatur: 'gédéngeun',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-depan',
		meaning: '[keterangan] depan',
		loma: 'hareup',
		lemesSorangan: 'payun',
		lemesBatur: 'payun',
		note: '"Tipayun nya!" = duluan ya (Mamikos).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-jauh',
		meaning: '[sifat] jauh',
		loma: 'jauh',
		lemesSorangan: 'tebih',
		lemesBatur: 'tebih',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-dalam',
		meaning: '[keterangan] dalam, di dalam',
		loma: 'jero',
		lemesSorangan: 'lebet',
		lemesBatur: 'lebet',
		note: 'lebet juga lemes untuk "masuk".',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kanan',
		meaning: '[keterangan] kanan',
		loma: 'katuhu',
		lemesSorangan: 'katuhu',
		lemesBatur: 'tengen',
		note: 'Pamekar II: "Bapa tuang ku panangan tengen".',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-pamekar-2']
	},
	{
		id: 'uu-o-kiri',
		meaning: '[keterangan] kiri',
		loma: 'kénca, kédé',
		lemesSorangan: 'kénca',
		lemesBatur: 'kiwa',
		note: 'Tabel memberi kédé untuk loma, tetapi Pamekar II juga memakai kénca dalam kalimat biasa.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-pamekar-2'
		]
	},
	{
		id: 'uu-o-belakang',
		meaning: '[keterangan] belakang',
		loma: 'tukang',
		lemesSorangan: 'pengker, pungkur',
		lemesBatur: 'pengker, pungkur',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-dahulu',
		meaning: '[keterangan] dahulu, dulu',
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
		meaning: '[benda] siang',
		loma: 'beurang',
		lemesSorangan: 'siang',
		lemesBatur: 'siang',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-bulan',
		meaning: '[benda] bulan (hitungan waktu)',
		loma: 'bulan',
		lemesSorangan: 'sasih',
		lemesBatur: 'sasih',
		note: 'Mamikos 170: sasih = bulan dalam hitungan waktu. Kats memberi sasih sebagai kata panengah dan lemes sekaligus.',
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
		meaning: '[benda] sore',
		loma: 'soré, burit',
		lemesSorangan: 'sonten',
		lemesBatur: 'sonten',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-cepat',
		meaning: '[sifat] cepat, segera',
		loma: 'gancang, téréh, geuwat',
		lemesSorangan: 'énggal',
		lemesBatur: 'énggal',
		note: 'Wikipédia: geuwat tetap geuwat untuk diri sendiri.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-lama',
		meaning: '[sifat] lama',
		loma: 'lila, heubeul, lawas',
		lemesSorangan: 'lami',
		lemesBatur: 'lami',
		note: 'Wikipédia: heubeul tetap heubeul untuk diri sendiri.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-besok',
		meaning: '[keterangan] besok; pagi',
		loma: 'isuk, isukan',
		lemesSorangan: 'énjing',
		lemesBatur: 'énjing',
		note: 'isuk-isuk (pagi-pagi) menjadi énjing-énjing. "Wilujeng énjing" = selamat pagi (Mamikos).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-baru-saja',
		meaning: '[keterangan] baru saja',
		loma: 'kakara, karék',
		lemesSorangan: 'nembé',
		lemesBatur: 'nembé',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-kadang',
		meaning: '[keterangan] kadang-kadang',
		loma: 'kalan-kalan, sakapeung',
		lemesSorangan: 'sawaktos-waktos',
		lemesBatur: 'sawaktos-waktos',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-malam',
		meaning: '[benda] malam',
		loma: 'peuting, malem',
		lemesSorangan: 'wengi',
		lemesBatur: 'wengi',
		note: '"Wilujeng wengi" = selamat malam (Mamikos).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-hari',
		meaning: '[benda] hari',
		loma: 'poé',
		lemesSorangan: 'dinten',
		lemesBatur: 'dinten',
		note: 'Mamikos 170: "dinten ieu" (halus) vs "ieu poé".',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-tahun',
		meaning: '[benda] tahun',
		loma: 'taun',
		lemesSorangan: 'taun, warsih',
		lemesBatur: 'warsih',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-waktu',
		meaning: '[benda] waktu',
		loma: 'waktu',
		lemesSorangan: 'waktos',
		lemesBatur: 'waktos',
		sources: ['uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-ketika',
		meaning: '[sambung] ketika, saat',
		loma: 'sabot, basa',
		lemesSorangan: 'waktu, nalika, waktos',
		lemesBatur: 'nalika, waktos',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-sesudah',
		meaning: '[sambung] sesudah',
		loma: 'sanggeus, sabada',
		lemesSorangan: 'saparantos',
		lemesBatur: 'saparantos',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sebelum',
		meaning: '[sambung] sebelum',
		loma: 'méméh, saméméh',
		lemesSorangan: 'sateuacan',
		lemesBatur: 'sateuacan',
		note: 'Arifin dan blog: sateuacanna (sebelumnya).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-habis',
		meaning: '[sifat] habis',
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
		meaning: '[sifat] berat',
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
		meaning: '[sifat] cukup',
		loma: 'cukup, mahi',
		lemesSorangan: 'cekap',
		lemesBatur: 'cekap',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sedikit',
		meaning: '[bilangan] sedikit',
		loma: 'saeutik, saemét',
		lemesSorangan: 'saeutik, sakedik',
		lemesBatur: 'saeutik, sakedik',
		note: 'Wikipédia membolehkan saeutik di kalimat lemes juga.',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-semua',
		meaning: '[bilangan] semua, semua orang',
		loma: 'kabéh, kabéhanana, saréréa',
		lemesSorangan: 'sadayana',
		lemesBatur: 'sadayana',
		note: 'saréréa = semua orang.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-segala',
		meaning: '[bilangan] segala, segala sesuatu',
		loma: 'sagala, saniskara',
		lemesSorangan: 'sagala, saniskanten',
		lemesBatur: 'saniskanten',
		note: 'Wikipédia: sagala menjadi sagala atau saniskanten (diri sendiri) dan saniskanten (orang lain). Kats: saniskara menjadi saniskanten ("segalanya"). Dua sumber yang berdiri sendiri.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-kats-1982']
	},
	{
		id: 'uu-o-kurang',
		meaning: '[sifat] kurang',
		loma: 'kurang',
		lemesSorangan: 'kirang',
		lemesBatur: 'kirang',
		note: 'Mojok: "kirang terang" dipakai sebagai ganti halus untuk "teu nyaho".',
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
		meaning: '[keterangan] lebih',
		loma: 'leuwih',
		lemesSorangan: 'langkung',
		lemesBatur: 'langkung',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-hanya',
		meaning: '[keterangan] hanya',
		loma: 'ngan',
		lemesSorangan: 'mung',
		lemesBatur: 'mung',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-separuh',
		meaning: '[bilangan] separuh, sebagian',
		loma: 'paro, saparo, sawaréh',
		lemesSorangan: 'sapalih',
		lemesBatur: 'sapalih',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sama',
		meaning: '[sifat] sama',
		loma: 'sarua',
		lemesSorangan: 'sami, sarupi',
		lemesBatur: 'sami, sarupi',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-salah-satu',
		meaning: '[bilangan] salah satu, salah seorang',
		loma: 'salah saurang',
		lemesSorangan: 'salah sawios',
		lemesBatur: 'salah sawios',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-pirang-pirang',
		meaning: '[bilangan] banyak sekali, berapa-berapa',
		loma: 'pirang-pirang',
		lemesSorangan: 'pinten-pinten',
		lemesBatur: 'pinten-pinten',
		note: 'Apakah pinten juga dipakai untuk "berapa" (sabaraha) tidak dijelaskan sumber; perlu cek.',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-bagus',
		meaning: '[sifat] bagus, baik',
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
		meaning: '[sifat] baru',
		loma: 'anyar',
		lemesSorangan: 'weuteuh',
		lemesBatur: 'weuteuh',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-hati-hati',
		meaning: '[keterangan] hati-hati',
		loma: 'ati-ati, kadé',
		lemesSorangan: 'ati-ati',
		lemesBatur: 'atos-atos',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-mudah',
		meaning: '[sifat] mudah',
		loma: 'babari, gampang',
		lemesSorangan: 'gampil',
		lemesBatur: 'gampil',
		note: '"Gampil pisan" = mudah sekali (Mamikos).',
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
		meaning: '[sifat] beda',
		loma: 'béda',
		lemesSorangan: 'bénten',
		lemesBatur: 'bénten',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kalah',
		meaning: '[sifat] kalah',
		loma: 'éléh',
		lemesSorangan: 'éléh',
		lemesBatur: 'kawon',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-rajin',
		meaning: '[sifat] rajin',
		loma: 'getol',
		lemesSorangan: 'getol',
		lemesBatur: 'kersaan',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-jelek',
		meaning: '[sifat] jelek, buruk',
		loma: 'goréng, joré',
		lemesSorangan: 'goréng',
		lemesBatur: 'awon',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-hidup',
		meaning: '[sifat] hidup',
		loma: 'hirup',
		lemesSorangan: 'hirup',
		lemesBatur: 'jumeneng',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sangat',
		meaning: '[keterangan] sangat',
		loma: 'kacida',
		lemesSorangan: 'kalintang',
		lemesBatur: 'kalintang',
		note: 'pisan tetap dipakai dalam kalimat lemes ("Gampil pisan", "Hapunten pisan").',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-kuat',
		meaning: '[sifat] kuat, mampu',
		loma: 'kuat, duga',
		lemesSorangan: 'kiat, kaduga',
		lemesBatur: 'kiat',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-hilang',
		meaning: '[sifat] hilang',
		loma: 'leungit',
		lemesSorangan: 'leungit',
		lemesBatur: 'ical',
		note: 'ical juga lemes untuk "jual".',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-tidak-begitu',
		meaning: '[keterangan] tidak begitu, tidak terlalu',
		loma: 'teu pati',
		lemesSorangan: 'teu patos',
		lemesBatur: 'teu patos',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-perlu',
		meaning: '[modal] perlu, butuh',
		loma: 'perlu, butuh',
		lemesSorangan: 'perlu',
		lemesBatur: 'peryogi',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-salah',
		meaning: '[sifat] salah',
		loma: 'salah',
		lemesSorangan: 'lepat',
		lemesBatur: 'lepat',
		note: 'Kats memberi luput menjadi lepat ("luput, salah"), jadi lepat juga lemes untuk luput.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-selamat',
		meaning: '[sifat] selamat',
		loma: 'salamet',
		lemesSorangan: 'salamet',
		lemesBatur: 'wilujeng',
		note: '"Wilujeng énjing" = selamat pagi (Mamikos). Kats memberi waluya ("sehat") menjadi wilujeng.',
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
		meaning: '[benda] sisa',
		loma: 'sésa, kari',
		lemesSorangan: 'kantun',
		lemesBatur: 'kantun',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-miskin',
		meaning: '[sifat] miskin',
		loma: 'malarat, miskin',
		lemesSorangan: 'jalmi teu gaduh',
		lemesBatur: 'teu kagungan nanaon',
		note: 'Tidak ada kata tunggal; lemes memakai "orang yang tidak punya".',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-uang',
		meaning: '[benda] uang',
		loma: 'duit',
		lemesSorangan: 'artos',
		lemesBatur: 'artos',
		note: 'Kats memberi arta ("uang") menjadi artos; dalam percakapan loma yang umum adalah duit.',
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
		meaning: '[benda] harga',
		loma: 'harga',
		lemesSorangan: 'harga',
		lemesBatur: 'pangaos',
		note: 'Mamikos memakai "Sabaraha hargana?" (loma).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-utang',
		meaning: '[benda] utang',
		loma: 'hutang',
		lemesSorangan: 'hutang',
		lemesBatur: 'sambetan',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kabar',
		meaning: '[benda] kabar, berita',
		loma: 'béja, warta, iber',
		lemesSorangan: 'wartos',
		lemesBatur: 'wartos',
		note: 'Wikipédia memberi juga wawartos (sorangan) dan pupulih (batur) untuk béja.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-170'
		]
	},
	{
		id: 'uu-o-arti',
		meaning: '[benda] arti',
		loma: 'harti',
		lemesSorangan: 'harti, hartos',
		lemesBatur: 'hartos',
		note: 'Wikipédia: harti tetap harti untuk diri sendiri; Arifin dan blog: hartos.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-nasihat',
		meaning: '[benda] nasihat',
		loma: 'naséhat, papatah',
		lemesSorangan: 'naséhat, papatah',
		lemesBatur: 'piwuruk, piwejang',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-mimpi',
		meaning: '[benda] mimpi',
		loma: 'impi',
		lemesSorangan: 'impén',
		lemesBatur: 'impén',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-surat',
		meaning: '[benda] surat',
		loma: 'surat',
		lemesSorangan: 'serat',
		lemesBatur: 'serat, tetesan',
		sources: ['uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-maksud',
		meaning: '[benda] maksud',
		loma: 'maksud',
		lemesSorangan: 'maksad',
		lemesBatur: 'maksad',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-pikiran',
		meaning: '[benda] pikiran',
		loma: 'pikir',
		lemesSorangan: 'pikir',
		lemesBatur: 'manah',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-makam',
		meaning: '[benda] makam',
		loma: 'astana',
		lemesSorangan: 'pasaréan',
		lemesBatur: 'pajaratan, makam',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-hal',
		meaning: '[benda] hal, perkara',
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
		meaning: '[benda] izin',
		loma: 'idin',
		lemesSorangan: 'widi',
		lemesBatur: 'widi',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-salat',
		meaning: '[benda] salat',
		loma: 'salat, solat',
		lemesSorangan: 'sambéang',
		lemesBatur: 'netepan',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-puasa',
		meaning: '[benda] puasa',
		loma: 'puasa',
		lemesSorangan: 'puasa',
		lemesBatur: 'saum',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-lebaran',
		meaning: '[benda] Lebaran',
		loma: 'lebaran',
		lemesSorangan: 'boboran siam',
		lemesBatur: 'boboran siam',
		note: 'Bulan puasa: bulan puasa menjadi sasih siam.',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-jarang',
		meaning: '[keterangan] jarang',
		loma: 'arang, langka, carang',
		lemesSorangan: 'awis, awis-awis',
		lemesBatur: 'awis, awis-awis',
		note: 'awis juga berarti mahal.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-boleh',
		meaning: '[modal] boleh, dapat',
		loma: 'beunang',
		lemesSorangan: 'kénging',
		lemesBatur: 'kénging',
		note: 'Bentuk kénging juga dipakai untuk "jangan" (teu kénging).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-mungkin',
		meaning: '[modal] mungkin, bisa jadi',
		loma: 'boa, palangsiang, bisa jadi',
		lemesSorangan: 'tiasa jadi',
		lemesBatur: 'tiasa jadi',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-pernah',
		meaning: '[modal] pernah',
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
		meaning: '[modal] semoga',
		loma: 'muga, mangka, sing',
		lemesSorangan: 'mugi',
		lemesBatur: 'mugi',
		note: 'Arifin menulis mugia untuk kolom keur batur.',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-barangkali',
		meaning: '[modal] barangkali, mungkin',
		loma: 'meureun',
		lemesSorangan: 'panginten',
		lemesBatur: 'panginten',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-kira',
		meaning: '[keterangan] kira, kira-kira',
		loma: 'kira, kira-kira',
		lemesSorangan: 'kinten, kinten-kinten',
		lemesBatur: 'kinten, kinten-kinten',
		note: 'Kats: kira menjadi kinten ("kira, duga"). Wikikamus: kinten = kira, basa hormat, dengan contoh "Kinten-kinten naon waé anu badé dicandak ku anjeun?" dan "Abdi kinten anjeunna teu cios dongkap" (saya kira beliau tidak jadi datang). Bentuk ulang kira-kira di kolom loma adalah kesimpulan dari pola itu (asumsi). Kats juga memberi watara menjadi watawis.',
		sources: ['uu-os-kats-1982', 'uu-os-wikikamus-kinten']
	},
	{
		id: 'uu-o-sering',
		meaning: '[keterangan] sering',
		loma: 'mindeng, remen',
		lemesSorangan: 'sering',
		lemesBatur: 'sering',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-tentu',
		meaning: '[modal] tentu, pasti',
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
		meaning: '[modal] sanggup',
		loma: 'sanggup',
		lemesSorangan: 'sanggem',
		lemesBatur: 'sanggem',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-jangan',
		meaning: '[modal] jangan',
		loma: 'ulah, entong, tong',
		lemesSorangan: 'teu kénging',
		lemesBatur: 'teu kénging',
		note: 'tong dipakai sehari-hari ("Tong hilap nya" di Mamikos).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-supaya',
		meaning: '[sambung] supaya',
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
		meaning: '[sambung] atau',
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
		meaning: '[sambung] kalau-kalau, takut nanti',
		loma: 'bisi',
		lemesSorangan: 'bilih',
		lemesBatur: 'bilih',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sebab',
		meaning: '[sambung] sebab, karena',
		loma: 'lantaran, sabab, alatan, pédah',
		lemesSorangan: 'jalaran, sabab, ku margi',
		lemesBatur: 'margi, ku margi, réhing',
		note: 'Arifin dan blog menulis "mari", kemungkinan salah ketik untuk margi. Kats juga memberi karana menjadi karanten ("karena"), bentuk yang lebih tua.',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-kecuali',
		meaning: '[sambung] kecuali',
		loma: 'iwal, kajaba, jaba',
		lemesSorangan: 'anging, kajaba',
		lemesBatur: 'anging, kajabi',
		note: 'Wikipédia (kecap panyambung): iwal menjadi anging; jaba, kajaba menjadi jabi, kajabi untuk orang lain. Kats juga memberi jaba menjadi jabi ("luar, kecuali").',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-biarlah',
		meaning: '[sambung] biarlah, tidak apa-apa',
		loma: 'kajeun, keun baé',
		lemesSorangan: 'sawios',
		lemesBatur: 'sawios',
		note: '"Teu sawios" = tidak apa-apa (Arifin, blog).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-seperti',
		meaning: '[sambung] seperti',
		loma: 'kawas, saperti, jiga, sabangun',
		lemesSorangan: 'jiga, sapertos',
		lemesBatur: 'sapertos, sakarupi',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-kats-1982'
		]
	},
	{
		id: 'uu-o-kalau',
		meaning: '[sambung] kalau, jika',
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
		meaning: '[sambung] lebih baik',
		loma: 'mending, leuwih hadé',
		lemesSorangan: 'langkung saé',
		lemesBatur: 'langkung saé',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-walaupun',
		meaning: '[sambung] walaupun',
		loma: 'najan, sanajan, parandéné',
		lemesSorangan: 'sanaos',
		lemesBatur: 'sanaos',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-sampai',
		meaning: '[sambung] sampai',
		loma: 'nepi ka, semet',
		lemesSorangan: 'dugi ka',
		lemesBatur: 'dugi ka',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-siapa-tahu',
		meaning: '[sambung] siapa tahu, kiranya',
		loma: 'sugan, manawa',
		lemesSorangan: 'manawi',
		lemesBatur: 'manawi',
		note: '"Sugan téh saha" = kirain siapa (Mamikos).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-mamikos-tubuh'
		]
	},
	{
		id: 'uu-o-tetapi',
		meaning: '[sambung] tetapi',
		loma: 'tapi',
		lemesSorangan: 'nanging',
		lemesBatur: 'nanging',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-lalu',
		meaning: '[sambung] lalu, terus',
		loma: 'terus, tuluy, laju',
		lemesSorangan: 'teras, lajeng',
		lemesBatur: 'teras, lajeng',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-bahwa',
		meaning: '[sambung] bahwa',
		loma: 'yén',
		lemesSorangan: 'wiréh, réh',
		lemesBatur: 'wiréh, réh',
		sources: ['uu-os-suwiki-tatakrama']
	},
	{
		id: 'uu-o-untuk',
		meaning: '[depan] untuk',
		loma: 'keur, pikeun, ajang',
		lemesSorangan: 'kanggo',
		lemesBatur: 'kanggo, haturan',
		note: 'Wikipédia: keur batur "haturan, kahatur"; Arifin dan blog: "kanggo, haturan". keur juga berarti "sedang" (lihat levels).',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-adapun',
		meaning: '[sambung] adapun, kalau (pembuka topik atau pertanyaan)',
		loma: 'ari',
		lemesSorangan: 'dupi',
		lemesBatur: 'dupi',
		note: 'Contoh blog: "Ari sia saha?" (kasar), "Ari manéh saha?" (loma), "Dupi salira téh, saha?" (lemes).',
		sources: [
			'uu-os-suwiki-tatakrama',
			'uu-os-sastrajingga-2012',
			'uu-os-arifin-2016',
			'uu-os-bahasasundajr'
		]
	},
	{
		id: 'uu-o-tambah',
		meaning: '[keterangan] tambah, lagi',
		loma: 'tambah, émboh',
		lemesSorangan: 'tambih',
		lemesBatur: 'tambih, wuwuh',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-lain',
		meaning: '[sifat] lain, yang lain',
		loma: 'séjén',
		lemesSorangan: 'séjén, sanés',
		lemesBatur: 'sanés',
		note: 'sanés juga lemes untuk "bukan".',
		sources: ['uu-os-suwiki-tatakrama', 'uu-os-sastrajingga-2012', 'uu-os-arifin-2016']
	},
	{
		id: 'uu-o-apa',
		meaning: '[tanya] apa',
		loma: 'naon',
		lemesSorangan: 'naon',
		lemesBatur: 'naon',
		note: '"Nuju milarian naon?" (Mamikos). Kata tanya tidak ada di tabel undak-usuk; yang berubah adalah kata kerja dan kata benda di sekitarnya.',
		sources: ['uu-os-mamikos-tubuh', 'uu-os-pamekar-guru-2']
	},
	{
		id: 'uu-o-siapa',
		meaning: '[tanya] siapa',
		loma: 'saha',
		lemesSorangan: 'saha',
		lemesBatur: 'saha',
		note: '"Nuju ngantosan saha?", "Namina saha?" (Mamikos); "Dupi salira téh, saha?" (blog).',
		sources: ['uu-os-mamikos-tubuh', 'uu-os-pamekar-guru-2', 'uu-os-bahasasundajr']
	},
	{
		id: 'uu-o-bagaimana',
		meaning: '[tanya] bagaimana',
		loma: 'kumaha',
		lemesSorangan: 'kumaha',
		lemesBatur: 'kumaha',
		note: '"Kumaha, damang?" (Mamikos). Kata tanya tidak ada di tabel undak-usuk; yang berubah adalah kata kerja dan kata benda di sekitarnya.',
		sources: ['uu-os-mamikos-tubuh', 'uu-os-mamikos-170']
	},
	{
		id: 'uu-o-ke-mana',
		meaning: '[tanya] ke mana, di mana, dari mana',
		loma: 'ka mana, di mana, ti mana',
		lemesSorangan: 'ka mana, di mana, ti mana',
		lemesBatur: 'ka mana, di mana, ti mana',
		note: '"Badé ka mana?" (Mamikos). Buku guru Pamekar: (di, ti, ka) mana untuk menanyakan tempat.',
		sources: ['uu-os-mamikos-tubuh', 'uu-os-pamekar-guru-2']
	},
	{
		id: 'uu-o-kapan',
		meaning: '[tanya] kapan',
		loma: 'iraha',
		lemesSorangan: 'iraha',
		lemesBatur: 'iraha',
		note: 'Tidak ada sumber yang memberi bentuk lemes; diasumsikan sama di semua tingkat (perlu cek).',
		sources: ['uu-os-mamikos-tubuh', 'uu-os-pamekar-guru-2']
	},
	{
		id: 'uu-o-berapa',
		meaning: '[tanya] berapa',
		loma: 'sabaraha',
		lemesSorangan: 'sabaraha',
		lemesBatur: 'sabaraha',
		note: 'Tidak ada sumber yang memberi bentuk lemes; diasumsikan sama (perlu cek). Untuk harga, ganti kata bendanya: pangaos, bukan harga.',
		sources: ['uu-os-mamikos-tubuh', 'uu-os-suwiki-tatakrama']
	}
];
