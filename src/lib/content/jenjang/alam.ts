import type { Source, VocabTheme } from '../types.js';

/**
 * General lexicon of the natural world (alam): animals, their young, sounds and pens, birds
 * and insects, fish and water animals, plants, fruit, vegetables and spices, weather and
 * seasons, landforms, colours, taste and smell, and the traditional times of day (wanci).
 *
 * Main sources: the Jawa Barat SD textbooks "Pamekar Diajar Basa Sunda" Kelas I to IV
 * (themes taught there are marked level 'sd'), Coolsma's Sundanese-Dutch dictionary (1913)
 * and Rigg (1862) to check meanings, Wiktionary via kaikki.org, su.wikipedia, and school,
 * news and blog word lists. Most web lists write without diacritics; spelling here is
 * normalised to é and eu. Examples marked "contoh disusun" were composed for this site; the
 * others are quoted (sometimes shortened or adapted from an exercise) from the source named in
 * the note. Colour and taste intensifiers (hideung lestreng, amis kareueut) live in
 * anteuran.ts. Words already in vocab.ts (cau, lauk, hayam, amis, lada, haseum, sawah,
 * isuk-isuk, beurang, soré, peuting) are not repeated unless the meaning differs.
 *
 * Verified on 2026-12-08 against the text of the cited sources; not yet checked by a native
 * speaker. Method and results: docs/research/jenjang/alam.md.
 */
export const alamSources: Source[] = [
	{
		id: 'alam-pamekar-1',
		title: 'Pamekar Diajar Basa Sunda pikeun Murid SD/MI Kelas I (Kurikulum 2013)',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-i-9786021300008-9786021300015.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Pangajaran 6 sampai 8: istilah tempat, musim hujan, menyayangi hewan dan pohon (pupuh), peristiwa alam (katumbiri, hujan poyan, lini, samagaha) dan warna pelangi.'
	},
	{
		id: 'alam-pamekar-2',
		title: 'Pamekar Diajar Basa Sunda pikeun Murid SD/MI Kelas II (Kurikulum 2013)',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-ii-9786021300008-9786021300022.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Bunga di kebun (malati, kembang srangéngé), angin ngahiliwir, warna bulu kucing, latihan menyebut nama buah dan pohon.'
	},
	{
		id: 'alam-pamekar-3',
		title: 'Pamekar Diajar Basa Sunda pikeun Murid SD/MI Kelas III (Kurikulum 2013)',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-iii-9786021300008-9786021300039.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Pelajaran usum-usuman (usum ngijih, usum katiga, hujan és), taman bunga, burung di sekitar mata air, pohon buah, haneut moyan dan tutugan gunung.'
	},
	{
		id: 'alam-pamekar-4',
		title: 'Pamekar Diajar Basa Sunda pikeun Murid SD/MI Kelas IV (Kurikulum 2013)',
		url: 'https://ebin.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-iv-9786021300008-9786021300046.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Daftar serangga dan burung (yang dipelihara, di sawah, pemangsa, langka), cara hewan membela diri, sareupna dan kaburitan.'
	},
	{
		id: 'alam-coolsma-1913',
		title: 'Soendaneesch-Hollandsch woordenboek, cetakan kedua (1913), teks OCR di archive.org',
		url: 'https://archive.org/details/soendaneesch-hollandsch-woordenboek',
		author: 'S. Coolsma',
		note: 'Kamus Sunda-Belanda untuk memeriksa arti nama hewan, tumbuhan, cuaca, warna, rasa dan bau; label Z.-B. berarti kata dicatat di Banten Selatan.'
	},
	{
		id: 'alam-rigg-1862',
		title: 'A dictionary of the Sunda language of Java (1862), teks OCR di archive.org',
		url: 'https://archive.org/details/sundanesedictgoog2',
		author: 'Jonathan Rigg',
		note: 'Pemeriksaan tambahan untuk belo, kongkorongok, gogog dan bilatung.'
	},
	{
		id: 'alam-wikt-kaikki',
		title: 'Wiktionary (bahasa Inggris), entri bahasa Sunda, ekstrak kaikki.org',
		url: 'https://kaikki.org/dictionary/Sundanese/index.html',
		author: 'Kontributor Wiktionary, diolah kaikki.org',
		note: 'Arti dalam bahasa Inggris untuk nama hewan, tumbuhan, bentang alam, warna dan wanci (kategori Animals, Plants, Colors, Times of day).'
	},
	{
		id: 'alam-suwiki-wanci',
		title: 'Wanci (Wikipédia basa Sunda)',
		url: 'https://su.wikipedia.org/wiki/Wanci',
		author: 'Wikipédia Sunda',
		note: 'Daftar istilah wanci dari tumorék sampai tengah peuting dengan perkiraan jam.'
	},
	{
		id: 'alam-gnfi-wanci',
		title: 'Tak pakai angka, ini cara orang Sunda menyebut waktu sehari semalam (GNFI, 2020)',
		url: 'https://www.goodnewsfromindonesia.id/2020/06/12/tak-pakai-angka-ini-cara-orang-sunda-menyebut-waktu-sehari-semalam',
		author: 'Dini Nurhadi Yasyi',
		note: 'Daftar wanci 24 jam dengan penjelasan; sumbernya media sosial, jamnya sering berbeda dari Wikipédia Sunda.'
	},
	{
		id: 'alam-adjar-wanci',
		title: 'Daftar sebutan waktu dalam bahasa Sunda yang biasa digunakan dalam 24 jam (Adjar)',
		url: 'https://adjar.grid.id/read/544113734/daftar-sebutan-waktu-dalam-bahasa-sunda-yang-biasa-digunakan-dalam-24-jam',
		author: 'Grid Content Team',
		note: 'Versi ketiga daftar wanci, dipakai untuk membandingkan jam.'
	},
	{
		id: 'alam-adjar-cuaca',
		title: 'Istilah-istilah cuaca dan musim dalam bahasa Sunda beserta artinya (Adjar)',
		url: 'https://adjar.grid.id/read/543318429/istilah-istilah-cuaca-dan-musim-dalam-bahasa-sunda-beserta-artinya',
		author: 'Grid',
		note: 'Angkeub, reueuk, tiris, miripis, usum ngijih, usum katiga, usum mamaréng, usum dangdangrat.'
	},
	{
		id: 'alam-adjar-rasa',
		title: 'Macam-macam rasa makanan dalam bahasa Sunda dan artinya (Adjar)',
		url: 'https://adjar.grid.id/read/543320100/macam-macam-rasa-makanan-dalam-bahasa-sunda-dan-artinya',
		author: 'Grid Content Team',
		note: 'Daftar rasa: giung, pait, pahang, hambar, pangsét, raos, teu karasa uyah, barinyan, sebel.'
	},
	{
		id: 'alam-adjar-sayur',
		title: 'Nama-nama sayuran dalam bahasa Sunda lengkap dengan artinya (Adjar)',
		url: 'https://adjar.grid.id/read/543373398/nama-sayuran-dalam-bahasa-sunda-dan-artinya',
		author: 'Grid',
		note: 'Daftar sayuran: bonténg, leunca, jaat, émés, géndot, surawung, iwung, supa, pedes.'
	},
	{
		id: 'alam-adjar-bumbu',
		title: 'Nama-nama bumbu dapur atau ngaran samara dalam bahasa Sunda (Adjar)',
		url: 'https://adjar.grid.id/read/543394048/nama-nama-bumbu-dapur-atau-ngaran-samara-dalam-bahasa-sunda',
		author: 'Aldita Prafitasari, Rahwiku Mahanani',
		note: 'Daftar bumbu: konéng, katuncar, pedes, laja, céngék, séréh, surawung.'
	},
	{
		id: 'alam-adjar-warna',
		title: 'Daftar 25 nama-nama warna (ngaran warna) dalam bahasa Sunda (Adjar)',
		url: 'https://adjar.grid.id/read/544104976/daftar-25-nama-nama-warna-ngaran-warna-dalam-bahasa-sunda',
		author: 'Grid Content Team',
		note: 'Warna dasar, pulas sebagai kata untuk warna, konéng gedang, héjo ngora, pérak, orén.'
	},
	{
		id: 'alam-adjar-sato',
		title: 'Ngaran sasatoan, daftar nama hewan dalam bahasa Sunda dan artinya (Adjar)',
		url: 'https://adjar.grid.id/read/543329019/nama-hewan-atau-ngaran-sasatoan-dalam-bahasa-sunda-dan-terjemahannya',
		author: 'Grid',
		note: 'Nama hewan ternak, liar, burung, serangga dan hewan air; ingon-ingon untuk hewan peliharaan.'
	},
	{
		id: 'alam-adjar-tempat',
		title: 'Nama tempat di sekitar perkampungan dalam bahasa Sunda dan artinya (Adjar)',
		url: 'https://adjar.grid.id/read/543353080/nama-tempat-di-sekitar-perkampungan-dalam-bahasa-sunda-dan-artinya',
		author: 'Aldita Prafitasari, Rahwiku Mahanani',
		note: 'Lebak, tonggoh, landeuh dan paranjé.'
	},
	{
		id: 'alam-sbu-bumbu',
		title: '34 nama-nama bumbu dapur dalam bahasa Sunda (Sukabumiupdate, 2026)',
		url: 'https://www.sukabumiupdate.com/life/175684/34-nama-nama-bumbu-dapur-dalam-bahasa-sunda-jangan-salah-lagi-ya',
		author: 'Dede Imran',
		note: 'Bumbu tambahan: muncang, honjé, tarasi, asem, gula kawung, pedes bodas.'
	},
	{
		id: 'alam-kisunda',
		title: 'Kajembaran basa (kisundamakalangan)',
		url: 'https://kisundamakalangan.wordpress.com/2011/05/26/kajembaran-basa/',
		author: 'kisundamakalangan',
		note: 'Daftar sekolah dengan diakritik: ngaran anak sasatoan, sora sasatoan, pakarang sasatoan, nama bunga tiap tanaman, kandang.'
	},
	{
		id: 'alam-bsjr-sato',
		title: 'Ngaran sasatoan (Basa Sunda, bahasasundajr)',
		url: 'https://bahasasundajr.blogspot.com/p/ngaran-sasatoan.html',
		author: 'Judhi Rachmat',
		note: 'Nama hewan Indonesia-Sunda, daftar anak hewan (35 entri) dan sora sasatoan; tabel kandangnya tercampur salah salin.'
	},
	{
		id: 'alam-bsjr-warna',
		title: 'Rupa-rupa warna (Basa Sunda, bahasasundajr)',
		url: 'https://bahasasundajr.blogspot.com/p/rupa-rupa-warna.html',
		author: 'Judhi Rachmat',
		note: 'Warna dasar dan turunannya beserta asal-usul nama (bulao dari blauw, bungur, gandaria, tarum, bulu hiris).'
	},
	{
		id: 'alam-sdnks',
		title: 'Nama nama anak hewan dalam bahasa Sunda (SDN Kampungsawah V Karawang, 2011)',
		url: 'https://sdn-kampungsawah05.blogspot.com/2011/02/nama-nama-anak-hewan-bahasa-sunda.html',
		author: 'Eka Ikhsanudin',
		note: 'Daftar anak hewan, sora sasatoan, pakarang sasatoan dan ngaran kandang dari situs SD.'
	},
	{
		id: 'alam-detik-anak',
		title: '33 nama hewan dalam bahasa Sunda, lengkap dengan sebutan anaknya (detikJabar, 2023)',
		url: 'https://www.detik.com/jabar/budaya/d-6638760/33-nama-hewan-dalam-bahasa-sunda-lengkap-dengan-sebutan-anaknya',
		author: 'Aura Doa Apriliansyah',
		note: 'Pembanding untuk nama anak hewan (begul/benyit, juag/aom, badal, rarong).'
	},
	{
		id: 'alam-detik-warna',
		title: 'Daftar lengkap istilah warna dalam bahasa Sunda, namanya unik! (detikJabar, 2022)',
		url: 'https://www.detik.com/jabar/budaya/d-6305903/daftar-lengkap-istilah-warna-dalam-bahasa-sunda-namanya-unik',
		author: 'Tya Eka Yulianti',
		note: 'Pulas, warna dasar, paul, kopi, hawuk, belang, carambang, dan pengubah ngora, kolot, pias.'
	},
	{
		id: 'alam-jabarnews-lauk',
		title: 'Ngaran rupa-rupa lauk cai dina basa Sunda (Jabar News, rubrik Palataran, 2020)',
		url: 'https://www.jabarnews.com/ragam/ngaran-rupa-rupa-lauk-cai-dina-basa-sunda/',
		author: 'Budi Rahayu Tamsyah',
		note: 'Daftar nama ikan sungai, rawa dan kolam dengan penjelasan dalam basa Sunda.'
	},
	{
		id: 'alam-wisatabdg-buah',
		title: 'Mengenal nama buah-buahan dan sayuran dalam bahasa Sunda (wisatabdg.com, 2012)',
		url: 'https://www.wisatabdg.com/2012/10/nama-buah-buahansayuran-dalam-bahasa.html',
		author: 'wisatabdg.com',
		note: 'Daftar buah dan sayur: buah (mangga), kadu, manggu, tundun, nangka walanda, dawegan, cécéndét, kumeli.'
	},
	{
		id: 'alam-wisatabdg-rasa',
		title: 'Sebutan rasa dan bau-bauan dalam bahasa Sunda (wisatabdg.com, 2012)',
		url: 'https://www.wisatabdg.com/2012/10/sebutan-rasa-dan-bau-bauan-dalam-bahasa.html',
		author: 'wisatabdg.com',
		note: 'Empat belas sebutan rasa (kesed, keutar, peuheur, pahang) dan sepuluh sebutan bau (hangit, hangru, hapeuk, penghar, segak).'
	},
	{
		id: 'alam-kb-buah',
		title: 'Nama buah-buahan dan umbi-umbian dalam bahasa Sunda (blog putrasunda, 2013)',
		url: 'http://blogkabehbaraya.blogspot.com/2013/12/nama-buah-buahan-dan-umbi-umbian-dalam.html',
		author: 'Atin Kuswandi',
		note: 'Daftar buah dan umbi: calingcing untuk belimbing asam, sampeu, taleus, hui, cangkudu.'
	},
	{
		id: 'alam-kb-tangkal',
		title: 'Istilah dina tatangkalan bahasa Sunda (blog putrasunda, 2013)',
		url: 'http://blogkabehbaraya.blogspot.com/2013/12/istilah-dina-tatangkalan-bahasa-sunda.html',
		author: 'Atin Kuswandi',
		note: 'Istilah bagian pohon: kalakay, kararas, tunggul, pangpung, catang, iwung, sirung, pentil, sebutan buah muda.'
	},
	{
		id: 'alam-kb-tempat',
		title: 'Istilah tempat dina bahasa Sunda (blog putrasunda, 2013)',
		url: 'http://blogkabehbaraya.blogspot.com/2013/12/istilah-tempat-dina-bahasa-sunda.html',
		author: 'Atin Kuswandi',
		note: 'Istilah bentang alam dengan definisi Sunda: pasir, lamping, leuwi, situ, muara, tutugan gunung, basisir, wahangan.'
	}
];

export const alamVocab: VocabTheme[] = [
	{
		id: 'alam-sato',
		title: 'Sato (sasatoan)',
		level: 'sd',
		description:
			'Hewan piaraan dan liar. Pamekar Kelas I membahasnya lewat pupuh dan latihan membaca; nama dari daftar web dicek di kamus Coolsma.',
		items: [
			{
				su: 'sato',
				id: 'hewan, binatang',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Sasatoan gedé jasana pikeun manusa.',
					id: 'Hewan-hewan besar jasanya bagi manusia.',
					note: 'Pamekar Kelas I.'
				},
				note: 'Bentuk jamak: *sasatoan*. Kata binatang juga dipakai (Wiktionary).'
			},
			{
				su: 'ingon-ingon',
				id: 'hewan peliharaan, ternak',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Ingon-ingon Aki téh domba jeung hayam.',
					id: 'Hewan peliharaan Kakek adalah domba dan ayam.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'sato galak',
				id: 'binatang buas',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Sato galak ogé aya, di antarana maung jeung singa.',
					id: 'Binatang buas juga ada, di antaranya harimau dan singa.',
					note: 'Pamekar Kelas III, cerita piknik ke kebun binatang.'
				}
			},
			{
				su: 'lindeuk',
				id: 'jinak',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Komo deui sato lindeuk anu ilahar dipiara.',
					id: 'Apalagi hewan jinak yang biasa dipelihara.',
					note: 'Pamekar Kelas I.'
				},
				note: 'Lawannya *galak* (Coolsma).'
			},
			{
				su: 'jalu',
				id: 'jantan (hewan)',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Ucing anakna jaluna dua, bikangna ogé dua.',
					id: 'Anak kucingnya yang jantan dua, yang betina juga dua.',
					note: 'Pamekar Kelas II.'
				},
				note: 'Coolsma: terutama untuk hewan. Untuk manusia dipakai *lalaki*.'
			},
			{
				su: 'bikang',
				id: 'betina (hewan)',
				register: 'netral',
				class: 'sipat',
				note: 'Coolsma: dipakai untuk semua hewan betina. Untuk manusia dipakai *awéwé*.'
			},
			{
				su: 'maung',
				id: 'harimau',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Maung téh kabeukina daging.',
					id: 'Harimau makanan kesukaannya daging.',
					note: 'Pamekar Kelas I.'
				},
				note: 'Pamekar Kelas I: bulu belang *coréléng* disebut *maung lodya*, bulu totol-totol *maung tutul*, bulu hitam *maung kumbang*.'
			},
			{
				su: 'lutung',
				id: 'lutung (kera hitam berbulu panjang)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Lutung buluna lestreng, buntutna panjang.',
					id: 'Lutung bulunya hitam legam, ekornya panjang.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'monyét',
				id: 'monyet',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Monyét sok nyakar.',
					id: 'Monyet suka mencakar.',
					note: 'Pamekar Kelas IV, cara hewan membela diri.'
				}
			},
			{
				su: 'bajing',
				id: 'tupai',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Bajing luluncatan dina dahan katapang.',
					id: 'Tupai berloncatan di dahan pohon ketapang.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'beurit',
				id: 'tikus',
				register: 'netral',
				class: 'barang',
				example: { su: 'Aya beurit di dapur.', id: 'Ada tikus di dapur.', note: 'contoh disusun' }
			},
			{
				su: 'ucing',
				id: 'kucing',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Ucing sok ngoét.',
					id: 'Kucing suka mencakar (dengan kuku).',
					note: 'Pamekar Kelas IV.'
				}
			},
			{
				su: 'anjing',
				id: 'anjing',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Anjingna ngagogog waé ti tadi.',
					id: 'Anjingnya menggonggong terus dari tadi.',
					note: 'contoh disusun'
				},
				note: 'detikJabar menulis *gogog* sebagai sebutan lain. Kata anjing juga dipakai sebagai makian kasar (pengetahuan umum).'
			},
			{
				su: 'embé',
				id: 'kambing',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Embé téh kabeukina dangdaunan.',
					id: 'Kambing makanan kesukaannya dedaunan.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'domba',
				id: 'domba',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Domba jalu neunggar pager sahabekna.',
					id: 'Domba jantan menanduk pagar sekuat tenaga.',
					note: 'Pamekar Kelas I.'
				},
				note: 'Adjar dan bsjr juga menulis *doma*.'
			},
			{
				su: 'munding',
				id: 'kerbau',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Tandukna panjang melengkung, sato nu disebut munding.',
					id: 'Tanduknya panjang melengkung, hewan yang disebut kerbau.',
					note: 'Pamekar Kelas I, pupuh kinanti.'
				}
			},
			{
				su: 'sapi',
				id: 'sapi',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Sapi sok diarah susu jeung dagingna.',
					id: 'Sapi diambil susu dan dagingnya.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'kuda',
				id: 'kuda',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Kuda délman upamana, apan sok diarah tanagana.',
					id: 'Kuda delman misalnya, kan diambil tenaganya.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'banténg',
				id: 'banteng',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Tanduk banténg jalu melengkung méncos.',
					id: 'Tanduk banteng jantan melengkung mencuat.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'uncal',
				id: 'rusa',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Uncal lumpat ka jero leuweung.',
					id: 'Rusa berlari ke dalam hutan.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'mencek',
				id: 'kijang',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Mencek ngajlengan solokan.',
					id: 'Kijang melompati selokan.',
					note: 'Pamekar Kelas I, dipendekkan.'
				},
				note: 'Wiktionary: muntjac. Coolsma membandingkannya dengan *uncal*.'
			},
			{
				su: 'peucang',
				id: 'kancil, pelanduk',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Peucang téh awakna leutik.',
					id: 'Kancil badannya kecil.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'landak',
				id: 'landak',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Sato nu buluna rancung, nu kitu ngaranna landak.',
					id: 'Hewan yang bulunya runcing-runcing, itulah namanya landak.',
					note: 'Pamekar Kelas I, pupuh, dipendekkan.'
				}
			},
			{
				su: 'kelenci',
				id: 'kelinci',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Ari nu rarancung ceuli, kana jukut kabeukina, tah nu kitu mah kelenci.',
					id: 'Yang telinganya runcing, suka makan rumput, nah itulah kelinci.',
					note: 'Pamekar Kelas I, pupuh.'
				}
			},
			{
				su: 'bagong',
				id: 'babi hutan',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Bagong sok ngaruksak kebon sampeu.',
					id: 'Babi hutan suka merusak kebun singkong.',
					note: 'contoh disusun'
				},
				note: 'bsjr dan Adjar juga menulis *begu* untuk babi hutan, padahal daftar lain memakai *begu* untuk anak bagong.'
			},
			{
				su: 'careuh',
				id: 'musang',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Careuh sok ngarah hayam ti peuting.',
					id: 'Musang suka mengincar ayam pada malam hari.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'kalong',
				id: 'kalong (kelelawar besar)',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: kelelawar terbesar di Jawa. Kelelawar biasa disebut *lalay*.'
			},
			{
				su: 'lalay',
				id: 'kelelawar (kecil)',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma dan Wiktionary. bsjr menerjemahkan kelelawar dengan *kalong* saja.'
			},
			{
				su: 'oray',
				id: 'ular',
				register: 'netral',
				class: 'barang',
				example: { su: 'Oray sok macok.', id: 'Ular suka mematuk.', note: 'Pamekar Kelas IV.' }
			},
			{
				su: 'bayawak',
				id: 'biawak',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'londok',
				id: 'bunglon',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'cakcak',
				id: 'cicak',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Kumaha ari cakcak jeung toké disadana?',
					id: 'Bagaimana bunyi cicak dan tokek?',
					note: 'Pamekar Kelas I.'
				},
				note: 'Tokek: *toké* (Pamekar Kelas I, Coolsma).'
			},
			{
				su: 'buhaya',
				id: 'buaya',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Buhaya sok nyapluk.',
					id: 'Buaya suka menyambar dengan mulutnya.',
					note: 'Pamekar Kelas IV.'
				},
				note: 'bsjr dan Adjar menulis *buaya*; Pamekar dan Wiktionary menulis *buhaya*.'
			}
		],
		sources: [
			'alam-pamekar-1',
			'alam-pamekar-2',
			'alam-pamekar-3',
			'alam-pamekar-4',
			'alam-bsjr-sato',
			'alam-adjar-sato',
			'alam-detik-anak',
			'alam-coolsma-1913',
			'alam-wikt-kaikki'
		]
	},
	{
		id: 'alam-anak-sato',
		title: 'Ngaran anak sato',
		level: 'sd',
		description:
			'Sebutan khusus untuk anak hewan, materi kajembaran basa di sekolah. Daftar web saling menyalin; yang tidak ditemukan di Coolsma diberi catatan.',
		items: [
			{
				su: 'belo',
				id: 'anak kuda',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Belona lumpat nuturkeun indungna.',
					id: 'Anak kudanya berlari mengikuti induknya.',
					note: 'contoh disusun'
				},
				note: 'Dikonfirmasi Coolsma, Rigg dan Wiktionary.'
			},
			{
				su: 'kirik',
				id: 'anak anjing',
				register: 'netral',
				class: 'barang',
				note: 'Juga *kicik*. Coolsma: *kicik* lebih umum dipakai daripada *kirik*.'
			},
			{
				su: 'ciak',
				id: 'anak ayam',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Ciakna nuturkeun indungna.',
					id: 'Anak-anak ayamnya mengikuti induknya.',
					note: 'contoh disusun'
				},
				note: 'Daftar sekolah: *ciak* atau *pitik*. Coolsma hanya mencatat *pitik* (anak ayam kecil) dan *anak hayam*.'
			},
			{
				su: 'piyik',
				id: 'anak burung merpati',
				register: 'netral',
				class: 'barang',
				note: 'Hanya dari daftar web (*anak japati*); tidak ditemukan di Coolsma.'
			},
			{
				su: 'titit',
				id: 'anak itik, anak entok',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: anak itik atau angsa. Daftar sekolah: *anak meri* dan *anak éntog*.'
			},
			{
				su: 'cémé',
				id: 'anak kambing',
				register: 'netral',
				class: 'barang',
				note: 'Hanya dari daftar web (*anak embé*); tidak ditemukan di Coolsma.'
			},
			{
				su: 'pedét',
				id: 'anak sapi',
				register: 'netral',
				class: 'barang',
				note: 'Daftar web menulis *pedet* atau *pedét*. Coolsma hanya menulis anak sapi. Ejaan perlu dicek.'
			},
			{
				su: 'énéng',
				id: 'anak kerbau',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma dan Wiktionary.'
			},
			{
				su: 'bangkanang',
				id: 'anak banteng',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma mencatatnya dari Banten Selatan.'
			},
			{
				su: 'ménél',
				id: 'anak gajah',
				register: 'netral',
				class: 'barang',
				note: 'Hanya dari daftar web.'
			},
			{
				su: 'juag',
				id: 'anak harimau',
				register: 'netral',
				class: 'barang',
				note: 'SDN Kampungsawah dan detik: *juag* atau *aom*/*aum*; bsjr: *jug* atau *aum*. Hanya dari daftar web.'
			},
			{
				su: 'begog',
				id: 'anak monyet',
				register: 'netral',
				class: 'barang',
				note: 'Dari daftar web. Coolsma mencatat *konyel* (Banten Selatan) untuk anak monyet.'
			},
			{
				su: 'bilatung',
				id: 'anak kucing (sebutan pantangan)',
				register: 'netral',
				class: 'barang',
				note: 'Arti pertamanya belatung (Coolsma, Rigg). Coolsma: di Banten Selatan dipakai sebagai sebutan halus untuk *anak ucing* karena ada kepercayaan induknya akan membunuh anaknya kalau disebut *anak ucing*.'
			},
			{
				su: 'bocokok',
				id: 'anak buaya',
				register: 'netral',
				class: 'barang',
				note: 'Hanya dari daftar web.'
			},
			{
				su: 'buruy',
				id: 'berudu, anak katak',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: larva katak, juga katak muda. bsjr dan Adjar menulis *buyur*.'
			},
			{
				su: 'burayak',
				id: 'anak ikan, benih ikan',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: sebutan semua anak ikan yang belum jelas jenisnya. Daftar web juga menyebut *kebul*.'
			},
			{
				su: 'cingok',
				id: 'anak ikan bogo',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma dan daftar web.'
			},
			{
				su: 'badar',
				id: 'anak ikan kancra',
				register: 'netral',
				class: 'barang',
				note: 'Budi Rahayu Tamsyah (Jabar News): *badar*. detik dan bsjr: *badal*. kisunda menulis *badak*, kemungkinan salah ketik.'
			},
			{
				su: 'rarong',
				id: 'anak udang',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: *rarong*, dengan kata lain *anak hurang*. Juga di detik.'
			},
			{
				su: 'hileud',
				id: 'ulat (anak kupu-kupu)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Hama hileud dina daun.',
					id: 'Hama ulat di daun.',
					note: 'Pamekar Kelas I, pupuh.'
				},
				note: 'Coolsma: ulat pada tanaman atau buah. Daftar web: *anak kukupu*.'
			},
			{
				su: 'utek-utek',
				id: 'jentik nyamuk',
				register: 'netral',
				class: 'barang',
				note: 'Hanya dari daftar web (*anak reungit*).'
			}
		],
		sources: [
			'alam-kisunda',
			'alam-bsjr-sato',
			'alam-sdnks',
			'alam-detik-anak',
			'alam-jabarnews-lauk',
			'alam-adjar-sato',
			'alam-pamekar-1',
			'alam-coolsma-1913',
			'alam-rigg-1862',
			'alam-wikt-kaikki'
		]
	},
	{
		id: 'alam-sora-sato',
		title: 'Sora, kandang jeung pakarang sato',
		level: 'sd',
		description:
			'Kata untuk bunyi hewan, nama kandang, dan bagian tubuh yang dipakai hewan untuk membela diri. Pamekar Kelas I menanyakan bunyi hewan dan nama kandang; Pamekar Kelas IV membahas cara hewan membela diri.',
		items: [
			{
				su: 'disada',
				id: 'berbunyi, bersuara',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Kumaha ari jangkrik disadana?',
					id: 'Bagaimana bunyi jangkrik?',
					note: 'Pamekar Kelas I.'
				},
				note: 'Dipakai untuk hewan, alat dan benda. Jamaknya *disarada*.'
			},
			{
				su: 'kongkorongok',
				id: 'berkokok (ayam jantan)',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Isuk-isuk hayam jago kongkorongok.',
					id: 'Pagi-pagi ayam jantan berkokok.',
					note: 'contoh disusun'
				},
				note: 'Coolsma dan Rigg: kokok ayam jantan.'
			},
			{
				su: 'kokotak',
				id: 'berkotek (ayam betina)',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Hayam bikang kokotak sanggeus ngendog.',
					id: 'Ayam betina berkotek setelah bertelur.',
					note: 'contoh disusun'
				},
				note: 'Coolsma dan daftar sekolah.'
			},
			{
				su: 'ngagogog',
				id: 'menggonggong',
				register: 'netral',
				class: 'pagawéan',
				note: 'Coolsma dan Rigg (*gogog*).'
			},
			{
				su: 'babaung',
				id: 'melolong (anjing)',
				register: 'netral',
				class: 'pagawéan',
				note: 'Coolsma: terus melolong keras. Daftar sekolah juga menyebut *nyungungung*.'
			},
			{
				su: 'ngéong',
				id: 'mengeong',
				register: 'netral',
				class: 'pagawéan',
				note: 'Coolsma mencatat *éyong* (suara kucing mengeong); bentuk *ngéong* dari pengetahuan umum, perlu dicek.'
			},
			{
				su: 'ngabérélé',
				id: 'mengembik (kambing, domba)',
				register: 'netral',
				class: 'pagawéan',
				note: 'Coolsma: *bérélé*, *embikan*. Daftar sekolah: sora domba dan embé.'
			},
			{
				su: 'emoh',
				id: 'lenguh sapi (tiruan bunyi)',
				register: 'netral',
				note: 'Hanya dari Coolsma (lenguhan sapi); tidak ada di daftar sekolah.'
			},
			{
				su: 'ngahiem',
				id: 'meringkik (kuda)',
				register: 'netral',
				class: 'pagawéan',
				note: 'Daftar sekolah: *ngahiem*. Coolsma menulis *hiyem*/*hiem*.'
			},
			{
				su: 'ngagerem',
				id: 'menggeram',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Mun ngagerem témbong sihung.',
					id: 'Kalau menggeram, taringnya terlihat.',
					note: 'Pamekar Kelas I, pupuh tentang maung.'
				}
			},
			{
				su: 'ngagaur',
				id: 'mengaum',
				register: 'netral',
				class: 'pagawéan',
				note: 'Coolsma: mengaum seperti harimau atau singa. Daftar web menulis juga *gagaur*.'
			},
			{
				su: 'récét',
				id: 'cicit, kicau burung',
				register: 'netral',
				example: {
					su: 'Manuk langka kadéngé récét dina tatangkalan.',
					id: 'Burung jarang terdengar berkicau di pepohonan.',
					note: 'Pamekar Kelas I.'
				},
				note: 'Daftar sekolah: *ricit* atau *récét*.'
			},
			{
				su: 'ngawékwék',
				id: 'berbunyi kwek-kwek (itik, entok)',
				register: 'netral',
				class: 'pagawéan',
				note: 'Daftar sekolah.'
			},
			{
				su: 'ngahieng',
				id: 'mendenging (nyamuk)',
				register: 'netral',
				class: 'pagawéan',
				note: 'Hanya dari daftar sekolah.'
			},
			{
				su: 'pagupon',
				id: 'kandang merpati',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Anu disebut pagupon nyaéta kandang japati.',
					id: 'Yang disebut pagupon adalah kandang merpati.',
					note: 'Diadaptasi dari latihan Pamekar Kelas I.'
				}
			},
			{
				su: 'kurung',
				id: 'sangkar burung',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'karangkéng',
				id: 'kandang binatang buas',
				register: 'netral',
				class: 'barang',
				note: 'kisunda: *karangkéng* atau *garogol* untuk maung.'
			},
			{
				su: 'paranjé',
				id: 'kandang ayam (dan ternak kecil)',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: tempat ayam atau ternak kecil. kisunda: *hayam*, *domba*, *embé*; Adjar: ayam atau itik.'
			},
			{
				su: 'gedogan',
				id: 'kandang kuda, istal',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'karapyak',
				id: 'kandang kerbau (kandang berpagar)',
				register: 'netral',
				class: 'barang',
				note: 'kisunda: *kandang munding*. Coolsma lebih umum: tempat berpagar untuk itik, domba dan lain-lain.'
			},
			{
				su: 'tanduk',
				id: 'tanduk',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Domba sok neunggar ku tandukna.',
					id: 'Domba suka menanduk dengan tanduknya.',
					note: 'Diadaptasi dari Pamekar Kelas IV.'
				}
			},
			{
				su: 'sihung',
				id: 'taring',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: taring atau gading hewan. Contoh ada pada *ngagerem*.'
			},
			{
				su: 'panyeureud',
				id: 'sengat',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Éngang sok nyeureud.',
					id: 'Tawon suka menyengat.',
					note: 'Pamekar Kelas IV.'
				},
				note: 'kisunda: *panyeureud*. Pamekar Kelas IV menulis *seuseureud*.'
			},
			{
				su: 'pamatuk',
				id: 'paruh',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Soang sok ngalodok ku pamatukna.',
					id: 'Angsa suka mematuk dengan paruhnya.',
					note: 'Diadaptasi dari Pamekar Kelas IV.'
				}
			}
		],
		sources: [
			'alam-pamekar-1',
			'alam-pamekar-4',
			'alam-kisunda',
			'alam-bsjr-sato',
			'alam-sdnks',
			'alam-adjar-tempat',
			'alam-coolsma-1913',
			'alam-rigg-1862',
			'alam-wikt-kaikki'
		]
	},
	{
		id: 'alam-manuk-serangga',
		title: 'Manuk jeung serangga',
		level: 'sd',
		description:
			'Burung dan serangga. Daftar utama dari Pamekar Kelas IV (burung yang dipelihara, burung sawah, pemangsa, burung langka, insekta); arti dicek di Coolsma.',
		items: [
			{
				su: 'manuk',
				id: 'burung',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Manuk téh loba pisan jenisna.',
					id: 'Burung itu banyak sekali jenisnya.',
					note: 'Pamekar Kelas IV.'
				}
			},
			{
				su: 'hiber',
				id: 'terbang',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Sato naon waé anu sok hiber?',
					id: 'Hewan apa saja yang bisa terbang?',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'jangjang',
				id: 'sayap',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Hayam sok ngabintih ku jangjangna.',
					id: 'Ayam suka menyerang dengan sayapnya.',
					note: 'Diadaptasi dari Pamekar Kelas IV.'
				}
			},
			{
				su: 'sayang',
				id: 'sarang',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Manuk keur nyieun sayang dina dahan.',
					id: 'Burung sedang membuat sarang di dahan.',
					note: 'contoh disusun'
				},
				note: 'Coolsma: sarang, terutama sarang burung; juga kawanan.'
			},
			{
				su: 'japati',
				id: 'merpati',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Japati areunteup dina luhureun pagupon.',
					id: 'Merpati-merpati hinggap di atas kandangnya.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'tikukur',
				id: 'burung tekukur',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Tikukur téh kaasup kana golongan manuk, warna buluna abu-abu, awakna leuwih leutik ti japati.',
					id: 'Tekukur termasuk golongan burung, bulunya abu-abu, badannya lebih kecil dari merpati.',
					note: 'Pamekar Kelas IV.'
				},
				note: 'Pamekar Kelas IV: dipelihara karena suaranya. Daftar sekolah menyebut suaranya *ngantuk*.'
			},
			{
				su: 'jalak',
				id: 'burung jalak',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Malah sakapeung mah sok kadéngé sora jalak.',
					id: 'Bahkan kadang terdengar suara jalak.',
					note: 'Pamekar Kelas III.'
				},
				note: 'Coolsma: *kérak* sama dengan *jalak*. Pamekar menyebut *kérak* dan *jalak* berdampingan.'
			},
			{
				su: 'ékék',
				id: 'burung betet hijau',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: nuri hijau, lebih besar dari *sarendet*. Padanan Indonesia dari pengetahuan umum, perlu dicek.'
			},
			{
				su: 'cangkurileung',
				id: 'burung kutilang',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Cangkurileung dina dahan ramé disarada.',
					id: 'Burung kutilang di dahan ramai berkicau.',
					note: 'Pamekar Kelas I.'
				},
				note: 'Padanan kutilang dari pengetahuan umum.'
			},
			{
				su: 'bango',
				id: 'bangau',
				register: 'netral',
				class: 'barang',
				note: 'Pamekar Kelas IV: burung yang hidup di sawah atau rawa. Coolsma: burung kaki panjang, bangau.'
			},
			{
				su: 'waliwis',
				id: 'belibis',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: itik liar. Pamekar Kelas IV: burung sawah atau rawa.'
			},
			{
				su: 'heulang',
				id: 'elang',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Heulang sok ngaranggeum.',
					id: 'Elang suka mencengkeram.',
					note: 'Pamekar Kelas IV.'
				}
			},
			{
				su: 'bueuk',
				id: 'burung hantu',
				register: 'netral',
				class: 'barang',
				note: 'Pamekar Kelas IV dan Adjar. bsjr menulis *incuing* untuk burung hantu.'
			},
			{
				su: 'julang',
				id: 'burung rangkong (besar)',
				register: 'netral',
				class: 'barang',
				note: 'Pamekar Kelas IV: *rangkong* dan *julang* termasuk burung langka. Coolsma: *rangkong* tanpa cula, lebih besar dari *rangkong*.'
			},
			{
				su: 'walét',
				id: 'burung walet',
				register: 'netral',
				class: 'barang',
				note: 'Pamekar Kelas IV: *walét* dan *kapinis* diambil sarangnya untuk makanan.'
			},
			{
				su: 'puyuh',
				id: 'burung puyuh',
				register: 'netral',
				class: 'barang',
				note: 'Pamekar Kelas IV: diambil telurnya.'
			},
			{
				su: 'nyiruan',
				id: 'lebah',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Éngang basa Indonésiana tawon, ari nyiruan mah lebah.',
					id: 'Éngang dalam bahasa Indonesia tawon, sedangkan nyiruan itu lebah.',
					note: 'Pamekar Kelas IV.'
				},
				note: 'Penghasil madu lain: *odéng* dan *teuweul* (Pamekar Kelas IV, Coolsma).'
			},
			{
				su: 'éngang',
				id: 'tawon',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Éngang leuwih gedé batan nyiruan.',
					id: 'Tawon lebih besar daripada lebah.',
					note: 'Pamekar Kelas IV, dipendekkan.'
				}
			},
			{
				su: 'jangkrik',
				id: 'jangkrik',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Peuting-peuting kadéngé sora jangkrik.',
					id: 'Malam-malam terdengar suara jangkrik.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'gaang',
				id: 'orong-orong, anjing tanah',
				register: 'netral',
				class: 'barang',
				note: 'Wiktionary: mole cricket. Coolsma memberi arti yang sama untuk *kasir*; keduanya ada di daftar Pamekar Kelas IV.'
			},
			{
				su: 'simeut',
				id: 'belalang',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'kukupu',
				id: 'kupu-kupu',
				register: 'netral',
				class: 'barang',
				note: 'Anaknya *hileud* (ulat).'
			},
			{
				su: 'congcorang',
				id: 'belalang sembah',
				register: 'netral',
				class: 'barang',
				note: 'Wiktionary: praying mantis.'
			},
			{
				su: 'siraru',
				id: 'laron',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: semut terbang, rayap pada tahap akhir.'
			},
			{
				su: 'papatong',
				id: 'capung',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'kungkang',
				id: 'walang sangit',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: lalat busuk yang merusak padi. Padanan walang sangit dari pengetahuan umum.'
			},
			{
				su: 'tonggérét',
				id: 'tonggeret',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: jangkrik pohon hitam dengan bunyi sangat nyaring.'
			},
			{
				su: 'reungit',
				id: 'nyamuk',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Reungit sok nyoco.',
					id: 'Nyamuk suka menusuk (menggigit).',
					note: 'Pamekar Kelas IV.'
				}
			},
			{
				su: 'laleur',
				id: 'lalat',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Runtah jeung kokotor ngahunyud ditapuk laleur.',
					id: 'Sampah dan kotoran menumpuk dikerubuti lalat.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'sireum',
				id: 'semut',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Sireum sok ngégél.',
					id: 'Semut suka menggigit.',
					note: 'Pamekar Kelas IV.'
				}
			},
			{
				su: 'rinyuh',
				id: 'rayap',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Rinyuh téh sok ngaruksak kai.',
					id: 'Rayap suka merusak kayu.',
					note: 'Diadaptasi dari latihan Pamekar Kelas I.'
				}
			},
			{
				su: 'lancah',
				id: 'laba-laba',
				register: 'netral',
				class: 'barang',
				note: 'Bukan serangga, tetapi dikelompokkan di sini. Anaknya disebut *aom* menurut daftar web (perlu dicek).'
			}
		],
		sources: [
			'alam-pamekar-1',
			'alam-pamekar-3',
			'alam-pamekar-4',
			'alam-adjar-sato',
			'alam-bsjr-sato',
			'alam-kisunda',
			'alam-coolsma-1913',
			'alam-wikt-kaikki'
		]
	},
	{
		id: 'alam-lauk',
		title: 'Lauk jeung sato cai',
		level: 'dasar',
		description:
			'Ikan sungai, rawa dan kolam, serta hewan air lain. Daftar ikan terutama dari rubrik Palataran Budi Rahayu Tamsyah, dicek di Coolsma.',
		items: [
			{
				su: 'lauk emas',
				id: 'ikan mas',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Lolobana mah anu dipelakna téh lauk emas, lélé, atawa nila.',
					id: 'Kebanyakan yang dipelihara (di kolam) adalah ikan mas, lele, atau nila.',
					note: 'Jabar News (Budi Rahayu Tamsyah).'
				}
			},
			{
				su: 'kancra',
				id: 'ikan kancra (ikan dewa)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Lauk kancra tinggudibeg sisi balong.',
					id: 'Ikan kancra menggelepar-gelepar di tepi kolam.',
					note: 'Pamekar Kelas I.'
				},
				note: 'Jabar News: ikan sungai sejenis ikan mas, kuat dan enak sekali. Wiktionary: Labeobarbus.'
			},
			{
				su: 'nila',
				id: 'ikan nila',
				register: 'netral',
				class: 'barang',
				note: 'Jabar News: sejenis mujair tetapi lebih besar. Nila juga nama warna (lihat tema warna).'
			},
			{
				su: 'mujaér',
				id: 'ikan mujair',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Mujaér wé anu sok aya baé di balong téh.',
					id: 'Mujairlah yang selalu ada di kolam.',
					note: 'Jabar News.'
				},
				note: 'Juga *jaér* (Jabar News).'
			},
			{
				su: 'guramé',
				id: 'ikan gurami',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'lélé',
				id: 'ikan lele',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Lélé sok matil.',
					id: 'Lele suka menusuk dengan patilnya.',
					note: 'Pamekar Kelas IV.'
				}
			},
			{
				su: 'bogo',
				id: 'ikan bogo (sejenis gabus kecil)',
				register: 'netral',
				class: 'barang',
				note: 'Jabar News dan Coolsma. Anaknya *cingok*.'
			},
			{
				su: 'deleg',
				id: 'ikan gabus',
				register: 'netral',
				class: 'barang',
				note: 'Jabar News: gabus, disebut juga *deleg* atau *boncél*. Wiktionary: Channa striata.'
			},
			{
				su: 'beunteur',
				id: 'ikan beunteur (ikan kecil sungai dan sawah)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Lauk anu beunangna saperti paray jeung beunteur.',
					id: 'Ikan yang didapat seperti paray dan beunteur.',
					note: 'Jabar News, dipendekkan.'
				},
				note: 'Jabar News: kira-kira sebesar jari kelingking.'
			},
			{
				su: 'paray',
				id: 'ikan paray (wader)',
				register: 'netral',
				class: 'barang',
				note: 'Jabar News: sejenis *beunteur* tetapi agak pipih. Coolsma: sedikit lebih besar dari *beunteur*. Padanan wader dari pengetahuan umum.'
			},
			{
				su: 'tawés',
				id: 'ikan tawes',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'sepat',
				id: 'ikan sepat',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'belut',
				id: 'belut',
				register: 'netral',
				class: 'barang',
				note: 'Anaknya *kuntit* menurut daftar web.'
			},
			{
				su: 'lubang',
				id: 'sidat besar',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: belut yang sangat besar dan bertelinga, tinggal di lubang. Anaknya *leungli* menurut daftar web.'
			},
			{
				su: 'hurang',
				id: 'udang',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Hurangna digoréng garing.',
					id: 'Udangnya digoreng kering.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'keuyeup',
				id: 'kepiting sungai, yuyu',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Keuyeup ngaliang dina galeng sawah.',
					id: 'Kepiting membuat lubang di pematang sawah.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'tutut',
				id: 'keong sawah',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: siput yang bisa dimakan dengan cara diisap.'
			},
			{
				su: 'kijing',
				id: 'kerang air tawar',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'kuya',
				id: 'kura-kura',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: kura-kura air tawar; penyu laut disebut penyu.'
			},
			{
				su: 'bangkong',
				id: 'katak, kodok',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Peuting-peuting bangkong disarada di sawah.',
					id: 'Malam-malam katak berbunyi di sawah.',
					note: 'contoh disusun'
				},
				note: 'bsjr: katak hijau disebut *koak*.'
			},
			{
				su: 'hiu',
				id: 'hiu',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'umang',
				id: 'kelomang',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma dan Wiktionary: hermit crab.'
			},
			{
				su: 'sisit',
				id: 'sisik (ikan)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Sisitna kawas pérak.',
					id: 'Sisiknya seperti perak.',
					note: 'Jabar News, tentang ikan *tawés*.'
				}
			},
			{
				su: 'nguseup',
				id: 'memancing',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Bapa keur nguseup di walungan.',
					id: 'Ayah sedang memancing di sungai.',
					note: 'contoh disusun'
				},
				note: 'Coolsma: *useup* = kail. Jabar News memakai *diuseupan*.'
			}
		],
		sources: [
			'alam-jabarnews-lauk',
			'alam-pamekar-1',
			'alam-pamekar-4',
			'alam-bsjr-sato',
			'alam-adjar-sato',
			'alam-coolsma-1913',
			'alam-wikt-kaikki'
		]
	},
	{
		id: 'alam-tutuwuhan',
		title: 'Tutuwuhan jeung tatangkalan',
		level: 'sd',
		description:
			'Tumbuhan, bagian pohon dan bunga. Pamekar Kelas I sampai III membahas merawat pohon dan taman bunga; istilah bagian pohon dari blog putrasunda, dicek di Coolsma.',
		items: [
			{
				su: 'tutuwuhan',
				id: 'tumbuh-tumbuhan',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'tatangkalan',
				id: 'pepohonan',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Tatangkalan butuh cai.',
					id: 'Pepohonan butuh air.',
					note: 'Pamekar Kelas I, pupuh.'
				}
			},
			{
				su: 'tangkal',
				id: 'pohon, batang pohon',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Tangkal anu geus ropoh ulah diantep.',
					id: 'Pohon yang sudah lapuk jangan dibiarkan.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'pepelakan',
				id: 'tanaman',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Lahan jadi subur, pepelakan teu layu.',
					id: 'Lahan jadi subur, tanaman tidak layu.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'dahan',
				id: 'dahan, cabang',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Mun dahanna peunggas bisi ninggang imah.',
					id: 'Kalau dahannya patah, bisa menimpa rumah.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'daun',
				id: 'daun',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Mani seungit timbel sangu beureum nu dibungkus ku daun cau.',
					id: 'Harum sekali nasi merah timbel yang dibungkus daun pisang.',
					note: 'Diadaptasi dari latihan Pamekar Kelas III.'
				}
			},
			{
				su: 'dangdaunan',
				id: 'dedaunan',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Angin sok nebak dangdaunan nepi ka aroyag.',
					id: 'Angin menerpa dedaunan sampai bergoyang-goyang.',
					note: 'Pamekar Kelas II.'
				}
			},
			{
				su: 'akar',
				id: 'akar',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'kembang',
				id: 'bunga',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Ibu téh melak rupa-rupa kembang.',
					id: 'Ibu menanam bermacam-macam bunga.',
					note: 'Pamekar Kelas II.'
				},
				note: 'Bunga beberapa tanaman punya nama sendiri (kisunda): jantung = *kembang cau*, *mayang* = *kembang jambé*, *aléwoh* = *kembang waluh*.'
			},
			{
				su: 'siki',
				id: 'biji',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Gedang nu ngora kénéh dipesék jeung dipiceun sikina.',
					id: 'Pepaya yang masih muda dikupas dan dibuang bijinya.',
					note: 'Pamekar Kelas IV, resep manisan, dipendekkan.'
				}
			},
			{
				su: 'beuti',
				id: 'umbi',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Gadung téh ngaran tatangkalan anu ngarambat, beutina sok dikiripik.',
					id: 'Gadung adalah nama tumbuhan yang merambat, umbinya biasa dibuat keripik.',
					note: 'Pamekar Kelas III.'
				}
			},
			{
				su: 'kalakay',
				id: 'daun kering yang sudah jatuh',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Buruan pinuh ku kalakay.',
					id: 'Halaman penuh daun kering.',
					note: 'contoh disusun'
				},
				note: 'putrasunda. Daun yang sedang melayang jatuh disebut *koleang*.'
			},
			{
				su: 'kararas',
				id: 'daun pisang kering',
				register: 'netral',
				class: 'barang',
				note: 'putrasunda dan Coolsma.'
			},
			{
				su: 'tunggul',
				id: 'tunggul (sisa batang yang ditebang)',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'pangpung',
				id: 'ranting atau dahan kering',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'catang',
				id: 'batang pohon yang tumbang',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'iwung',
				id: 'rebung',
				register: 'netral',
				class: 'barang',
				note: 'putrasunda: anak bambu yang masih tunas, biasa dimakan. Juga di daftar sayur Adjar.'
			},
			{
				su: 'jukut',
				id: 'rumput',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Jukutna dipiceunan ku koréd.',
					id: 'Rumputnya dibuang dengan kored (alat penyiang).',
					note: 'Pamekar Kelas III.'
				}
			},
			{
				su: 'areuy',
				id: 'tumbuhan merambat, liana',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'lukut',
				id: 'lumut',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: tumbuhan hijau halus di air atau tempat lembap. bsjr: *héjo lukut* = hijau lumut.'
			},
			{
				su: 'paku',
				id: 'pakis, paku-pakuan',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'awi',
				id: 'bambu',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Sasak awi rungkad kabawa caah.',
					id: 'Jembatan bambu roboh terbawa banjir.',
					note: 'Diadaptasi dari latihan Pamekar Kelas III.'
				},
				note: 'Coolsma: nama umum bambu. *Haur* = bambu beruas pendek berdaun kecil.'
			},
			{
				su: 'kawung',
				id: 'pohon aren, enau',
				register: 'netral',
				class: 'barang',
				note: 'Gula aren disebut *gula kawung* (Sukabumiupdate). Buahnya *caruluk* (putrasunda).'
			},
			{
				su: 'caringin',
				id: 'pohon beringin',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'kembang malati',
				id: 'bunga melati',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Kembangna laleutik, barodas, tur seungit.',
					id: 'Bunganya kecil-kecil, putih-putih, dan harum.',
					note: 'Pamekar Kelas III.'
				}
			},
			{
				su: 'kembang srangéngé',
				id: 'bunga matahari',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Aya deui kembang srangéngé, warnana konéng.',
					id: 'Ada lagi bunga matahari, warnanya kuning.',
					note: 'Pamekar Kelas II.'
				}
			},
			{
				su: 'kembang eros',
				id: 'bunga mawar',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Kembang eros aya sababaraha rupa.',
					id: 'Bunga mawar ada beberapa macam.',
					note: 'Pamekar Kelas III.'
				},
				note: 'Pamekar Kelas IV menulis *kembang ros*.'
			},
			{
				su: 'sedep malem',
				id: 'bunga sedap malam',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Lantaran ngaranna ogé sedep malem, seungitna téh ari ti peuting wungkul.',
					id: 'Karena namanya juga sedap malam, harumnya hanya pada malam hari.',
					note: 'Pamekar Kelas III.'
				}
			},
			{
				su: 'angkrék',
				id: 'anggrek',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Aya dua rupa, nyaéta angkrék bulan jeung angkrék japati.',
					id: 'Ada dua jenis, yaitu anggrek bulan dan anggrek merpati.',
					note: 'Pamekar Kelas III.'
				},
				note: 'Wiktionary menulis *anggrék*.'
			}
		],
		sources: [
			'alam-pamekar-1',
			'alam-pamekar-2',
			'alam-pamekar-3',
			'alam-pamekar-4',
			'alam-kb-tangkal',
			'alam-kisunda',
			'alam-adjar-sayur',
			'alam-sbu-bumbu',
			'alam-bsjr-warna',
			'alam-coolsma-1913',
			'alam-wikt-kaikki'
		]
	},
	{
		id: 'alam-bungbuahan',
		title: 'Bungbuahan',
		level: 'sd',
		description:
			'Buah-buahan. Pamekar Kelas II punya latihan menyebut nama buah dan pohon; daftar dari wisatabdg dan blog putrasunda dicek di Coolsma.',
		items: [
			{
				su: 'bungbuahan',
				id: 'buah-buahan',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Kecap cau téh kaasup ngaran bubuahan.',
					id: 'Kata cau (pisang) termasuk nama buah-buahan.',
					note: 'Pamekar Kelas II.'
				},
				note: 'Pamekar Kelas II menulis *bubuahan*; sumber lain banyak menulis *bungbuahan*.'
			},
			{
				su: 'buah',
				id: 'mangga (buah)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Meuli buah sakilo di pasar.',
					id: 'Membeli mangga sekilo di pasar.',
					note: 'contoh disusun'
				},
				note: 'wisatabdg dan putrasunda: *mangga* = buah. Jangan tertukar dengan *mangga* (silakan). Buah juga berarti buah secara umum.'
			},
			{
				su: 'kadu',
				id: 'durian',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Kadu téh loba cucukan.',
					id: 'Durian itu banyak durinya.',
					note: 'contoh disusun, diilhami soal Pamekar Kelas II'
				},
				note: 'Wiktionary juga mencatat *durén*.'
			},
			{
				su: 'manggu',
				id: 'manggis',
				register: 'netral',
				class: 'barang',
				note: 'putrasunda menulis *mangu*.'
			},
			{
				su: 'gedang',
				id: 'pepaya',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Gedangna geus asak.',
					id: 'Pepayanya sudah matang.',
					note: 'contoh disusun'
				},
				note: 'Dalam bahasa Jawa *gedang* berarti pisang (pengetahuan umum), jadi hati-hati.'
			},
			{
				su: 'rambutan',
				id: 'rambutan',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Buah nu bareureum loba buluan disebut rambutan.',
					id: 'Buah yang merah-merah dan berbulu disebut rambutan.',
					note: 'Diadaptasi dari soal Pamekar Kelas II.'
				},
				note: 'wisatabdg: *tundun* atau rambutan. Coolsma: *tundun* = nama rambutan.'
			},
			{
				su: 'dukuh',
				id: 'duku',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'jambu batu',
				id: 'jambu biji',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Aya tangkal jambu batu jeung jambu aér.',
					id: 'Ada pohon jambu biji dan jambu air.',
					note: 'Pamekar Kelas III, dipendekkan.'
				}
			},
			{
				su: 'jambu aér',
				id: 'jambu air',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Jambu aér nu geus asak ragragan.',
					id: 'Jambu air yang sudah matang berjatuhan.',
					note: 'Pamekar Kelas I, dipendekkan.'
				}
			},
			{
				su: 'balingbing',
				id: 'belimbing',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Balingbing mani leubeut.',
					id: 'Belimbingnya lebat sekali buahnya.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'calingcing',
				id: 'belimbing wuluh',
				register: 'netral',
				class: 'barang',
				note: 'putrasunda: belimbing asam. Coolsma: pohon buah mirip balingbing. Wiktionary menulis starfruit, perlu dicek.'
			},
			{
				su: 'nangka',
				id: 'nangka',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'nangka walanda',
				id: 'sirsak',
				register: 'netral',
				class: 'barang',
				note: 'wisatabdg: *nangka walanda* atau sirsak. Pamekar Kelas III menyebut *tangkal manalika*; Wiktionary menulis *mandalika* (soursop).'
			},
			{
				su: 'salak',
				id: 'salak',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'jeruk',
				id: 'jeruk',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Buah nu semu amis jeung haseum disebut jeruk.',
					id: 'Buah yang agak manis dan asam disebut jeruk.',
					note: 'Diadaptasi dari soal Pamekar Kelas II.'
				}
			},
			{
				su: 'kalapa',
				id: 'kelapa',
				register: 'netral',
				class: 'barang',
				note: 'Bibit kelapa yang belum ditanam disebut *kitri* (putrasunda, Coolsma).'
			},
			{
				su: 'dawegan',
				id: 'kelapa muda',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Panas-panas kieu ngeunah nginum dawegan.',
					id: 'Panas-panas begini enak minum kelapa muda.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'ganas',
				id: 'nanas',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: *ganas* = *danas*, ananas.'
			},
			{
				su: 'alpuket',
				id: 'alpukat',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'sawo',
				id: 'sawo',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'kadongdong',
				id: 'kedondong',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'samangka',
				id: 'semangka',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'kawéni',
				id: 'kweni (sejenis mangga)',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'cécéndét',
				id: 'ciplukan',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'konyal',
				id: 'markisa (sejenis)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Konyal buah rasana amis haseum.',
					id: 'Konyal itu buah yang rasanya manis asam.',
					note: 'Pamekar Kelas I, latihan membaca.'
				},
				note: 'Padanan markisa dari pengetahuan umum, perlu dicek.'
			},
			{
				su: 'asak',
				id: 'matang (buah)',
				register: 'netral',
				class: 'sipat',
				note: 'Juga berarti masak (sudah dimasak). Contoh ada pada *gedang* dan *jambu aér*.'
			},
			{
				su: 'atah',
				id: 'mentah',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Buahna atah kénéh, karasa haseum.',
					id: 'Buahnya masih mentah, terasa asam.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'pentil',
				id: 'bakal buah yang masih sangat kecil',
				register: 'netral',
				class: 'barang',
				note: 'putrasunda: pentil buah (mangga) = *pakel*, pentil kalapa = *baruluk*, pentil nangka = *tongtolang*.'
			}
		],
		sources: [
			'alam-pamekar-1',
			'alam-pamekar-2',
			'alam-pamekar-3',
			'alam-wisatabdg-buah',
			'alam-kb-buah',
			'alam-kb-tangkal',
			'alam-coolsma-1913',
			'alam-wikt-kaikki'
		]
	},
	{
		id: 'alam-sayuran-bungbu',
		title: 'Sayuran jeung bungbu',
		level: 'dasar',
		description:
			'Sayur, umbi dan bumbu dapur untuk belanja dan memasak. Daftar dari Adjar, Sukabumiupdate dan wisatabdg, dicek di Coolsma.',
		items: [
			{
				su: 'sayuran',
				id: 'sayuran',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Si Asép ngala sayuran, kayaning bonténg, saladah, jeung réa-réa deui.',
					id: 'Si Asep memetik sayuran, seperti mentimun, selada, dan lain-lain.',
					note: 'Pamekar Kelas III.'
				}
			},
			{
				su: 'bonténg',
				id: 'mentimun',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Bonténg jeung surawung keur lalab.',
					id: 'Mentimun dan kemangi untuk lalap.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'térong',
				id: 'terung',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: rasa terung yang sepat-getir disebut *peuheur*.'
			},
			{
				su: 'leunca',
				id: 'leunca, ranti',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'engkol',
				id: 'kubis, kol',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Kebon engkol di Lembang mani lega.',
					id: 'Kebun kubis di Lembang luas sekali.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'kangkung',
				id: 'kangkung',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'bayem',
				id: 'bayam',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'waluh',
				id: 'labu',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'paria',
				id: 'pare',
				register: 'netral',
				class: 'barang',
				note: 'Jangan tertukar dengan *paré* (padi).'
			},
			{
				su: 'émés',
				id: 'gambas, oyong',
				register: 'netral',
				class: 'barang',
				note: 'Adjar. Coolsma: *émés* = *lopang*, tanaman rambat yang buahnya dimakan dengan nasi.'
			},
			{
				su: 'surawung',
				id: 'kemangi',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'suuk',
				id: 'kacang tanah',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'peuteuy',
				id: 'petai',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'jéngkol',
				id: 'jengkol',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'supa',
				id: 'jamur',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'sampeu',
				id: 'singkong',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Kiripik gadung teu béda ti kiripik taleus atawa kiripik sampeu.',
					id: 'Keripik gadung tidak berbeda dari keripik talas atau keripik singkong.',
					note: 'Pamekar Kelas III, sedikit dipendekkan.'
				}
			},
			{
				su: 'hui',
				id: 'ubi jalar',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: *hui kumeli* = kentang; wisatabdg: *kumeli* = kentang putih.'
			},
			{
				su: 'taleus',
				id: 'talas',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'céngék',
				id: 'cabai rawit',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Udin mawa béas sakilo jeung céngék.',
					id: 'Udin membawa beras sekilo dan cabai rawit.',
					note: 'Pamekar Kelas III.'
				}
			},
			{
				su: 'bawang beureum',
				id: 'bawang merah',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'bawang bodas',
				id: 'bawang putih',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'konéng',
				id: 'kunyit',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Sangu konéng diwarnaan ku konéng.',
					id: 'Nasi kuning diberi warna dengan kunyit.',
					note: 'contoh disusun'
				},
				note: '*Konéng* juga berarti kuning (lihat tema warna).'
			},
			{
				su: 'jahé',
				id: 'jahe',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'laja',
				id: 'lengkuas',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'cikur',
				id: 'kencur',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'pedes',
				id: 'merica, lada',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Sopna dibéré pedes saeutik.',
					id: 'Supnya diberi merica sedikit.',
					note: 'contoh disusun'
				},
				note: 'Jebakan: dalam basa Sunda *lada* berarti pedas, sedangkan merica atau lada disebut *pedes* (Adjar, wisatabdg). Sukabumiupdate menulis *pedes bodas*.'
			},
			{
				su: 'muncang',
				id: 'kemiri',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'honjé',
				id: 'kecombrang',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'bungbu',
				id: 'bumbu',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Aya elos daging, aya elos bungbu.',
					id: 'Ada los daging, ada los bumbu.',
					note: 'Pamekar Kelas IV, dipendekkan.'
				},
				note: 'Adjar: bumbu dapur juga disebut *samara*.'
			}
		],
		sources: [
			'alam-adjar-sayur',
			'alam-adjar-bumbu',
			'alam-sbu-bumbu',
			'alam-wisatabdg-buah',
			'alam-kb-buah',
			'alam-pamekar-1',
			'alam-pamekar-3',
			'alam-pamekar-4',
			'alam-coolsma-1913',
			'alam-wikt-kaikki'
		]
	},
	{
		id: 'alam-cuaca-usum',
		title: 'Cuaca, usum jeung kajadian alam',
		level: 'sd',
		description:
			'Hujan, angin, langit, musim dan bencana alam. Sebagian besar dari Pamekar Kelas I (kajadian alam) dan Kelas III (usum-usuman), dicek di Coolsma.',
		items: [
			{
				su: 'hawa',
				id: 'hawa, udara',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Segerna hawa karasa matak genah kana bayah.',
					id: 'Segarnya udara terasa enak di paru-paru.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'usum hujan / usum ngijih',
				id: 'musim hujan',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Usum hujan sok disebut usum ngijih, ari usum halodo sok disebut usum katiga.',
					id: 'Musim hujan disebut juga usum ngijih, sedangkan musim kemarau disebut usum katiga.',
					note: 'Pamekar Kelas III.'
				},
				note: 'Coolsma: *ngijih* = hujan terus-menerus.'
			},
			{
				su: 'usum halodo / usum katiga',
				id: 'musim kemarau',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Dina keur usum halodo, susukan jeung walungan sok orot caina.',
					id: 'Pada musim kemarau, kali dan sungai airnya surut.',
					note: 'Pamekar Kelas III, dipendekkan.'
				}
			},
			{
				su: 'usum mamaréng',
				id: 'musim pancaroba menjelang musim hujan',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: peralihan dari musim kering ke musim hujan. Adjar juga menyebut *usum dangdangrat* (antara musim hujan dan kemarau), yang tidak ditemukan di Coolsma.'
			},
			{
				su: 'hujan',
				id: 'hujan',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Turunna hujan téh matak atoh.',
					id: 'Turunnya hujan itu menggembirakan.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'girimis',
				id: 'gerimis',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Lamun hujanna henteu gedé disebut hujan miripis atawa girimis.',
					id: 'Kalau hujannya tidak besar disebut hujan miripis atau gerimis.',
					note: 'Pamekar Kelas I.'
				},
				note: 'Pamekar Kelas I: hujan *murupuy* lebih halus lagi daripada *girimis*.'
			},
			{
				su: 'hujan poyan',
				id: 'hujan panas (hujan saat matahari bersinar)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Hujan poyan téh nyaéta ongkoh hujan, tapi angger aya cahaya panonpoé.',
					id: 'Hujan poyan itu hujan, tetapi tetap ada sinar matahari.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'hujan angin',
				id: 'hujan disertai angin kencang',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Dina keur hujan angin sok aya tatangkalan anu rungkad.',
					id: 'Saat hujan angin ada pohon-pohon yang tumbang.',
					note: 'Pamekar Kelas III.'
				}
			},
			{
				su: 'hujan és',
				id: 'hujan es',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Kana kenténg kadéngé tingpeletok, horéng aya hujan és.',
					id: 'Di genting terdengar bunyi tak-tok, ternyata ada hujan es.',
					note: 'Pamekar Kelas III.'
				}
			},
			{
				su: 'gelap',
				id: 'petir, guntur',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Gelap ngajelegér tarik pisan, matak katorékan.',
					id: 'Petir menggelegar keras sekali, sampai memekakkan telinga.',
					note: 'Pamekar Kelas I.'
				},
				note: 'Jebakan: *gelap* bukan berarti gelap; gelap dalam bahasa Indonesia adalah *poék*.'
			},
			{
				su: 'kilat',
				id: 'kilat',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Kilat ngabaranyay nyaangan poékna langit.',
					id: 'Kilat menyambar menerangi gelapnya langit.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'guludug',
				id: 'gemuruh guntur',
				register: 'netral',
				class: 'barang',
				note: 'Coolsma: suara guntur yang bergulung.'
			},
			{
				su: 'angin',
				id: 'angin',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Di tengah pasawahan karasa angin ngagelebug.',
					id: 'Di tengah persawahan terasa angin bertiup kencang.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'angin puyuh',
				id: 'angin puting beliung',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Naon anu katempo mun keur aya angin puyuh?',
					id: 'Apa yang terlihat kalau sedang ada angin puting beliung?',
					note: 'Pamekar Kelas I, dipendekkan.'
				}
			},
			{
				su: 'ngahiliwir',
				id: 'berembus sepoi-sepoi',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Karasa anginna ngahiliwir.',
					id: 'Terasa anginnya berembus sepoi-sepoi.',
					note: 'Pamekar Kelas II, dipendekkan.'
				}
			},
			{
				su: 'méga',
				id: 'awan',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Bakal kumaha lamun panonpoé kahalangan méga?',
					id: 'Akan bagaimana kalau matahari terhalang awan?',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'ceudeum',
				id: 'mendung',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Langit teu béngras sabab ceudeum.',
					id: 'Langit tidak cerah karena mendung.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'angkeub',
				id: 'mendung gelap',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Langit mindeng angkeub.',
					id: 'Langit sering mendung.',
					note: 'Pamekar Kelas III.'
				},
				note: 'Coolsma: berawan, gelap, muram. Adjar juga menyebut *reueuk* (mendung, berkabut).'
			},
			{
				su: 'halimun',
				id: 'kabut',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Isuk-isuk di gunung mah loba halimun.',
					id: 'Pagi-pagi di gunung banyak kabut.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'bayeungyang',
				id: 'gerah, pengap (sebelum hujan)',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Hawa ngadadak jadi bayeungyang.',
					id: 'Udara mendadak jadi gerah.',
					note: 'Pamekar Kelas I.'
				},
				note: 'Coolsma: perasaan sesak, gelisah. Pamekar Kelas I memakainya untuk hawa panas yang pengap.'
			},
			{
				su: 'tiris',
				id: 'dingin',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Tapi lamun geus peuting sok robah jadi tiris.',
					id: 'Tapi kalau sudah malam berubah jadi dingin.',
					note: 'Pamekar Kelas III.'
				},
				note: 'Bandingkan *tiis* (sejuk) di kosakata dasar.'
			},
			{
				su: 'béngras',
				id: 'cerah (langit)',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Sanggeus hujan raat mah, langit téh katémbong béngras.',
					id: 'Setelah hujan reda, langit terlihat cerah.',
					note: 'Pamekar Kelas III.'
				}
			},
			{
				su: 'raat',
				id: 'reda (hujan)',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Najan geus raat ogé langit henteu katempo cangra.',
					id: 'Walaupun sudah reda, langit tidak terlihat terang.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'katumbiri',
				id: 'pelangi',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Katumbiri témbong di langit lamun aya hujan poyan.',
					id: 'Pelangi muncul di langit kalau ada hujan panas.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'caah',
				id: 'banjir',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Usum hujan téh bisa nyababkeun caah deuih.',
					id: 'Musim hujan juga bisa menyebabkan banjir.',
					note: 'Pamekar Kelas I.'
				},
				note: 'Pamekar Kelas I juga memakai *cileuncang* untuk genangan air hujan.'
			},
			{
				su: 'urug',
				id: 'tanah longsor',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Waktu lahan urug loba imah ngagebru.',
					id: 'Waktu tanah longsor banyak rumah ambruk.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'lini',
				id: 'gempa bumi',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Lamun taneuh karasa ngarieg éta téh aya lini.',
					id: 'Kalau tanah terasa bergoyang, itu ada gempa.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'gunung bitu',
				id: 'gunung meletus',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Datangna lini téh sakapeung lantaran aya gunung bitu.',
					id: 'Datangnya gempa kadang karena ada gunung meletus.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'samagaha',
				id: 'gerhana',
				register: 'netral',
				class: 'barang',
				note: 'Pamekar Kelas I: siang yang tiba-tiba gelap karena *samagaha*; bisa juga saat terang bulan. Coolsma: gerhana matahari atau bulan.'
			}
		],
		sources: [
			'alam-pamekar-1',
			'alam-pamekar-2',
			'alam-pamekar-3',
			'alam-adjar-cuaca',
			'alam-coolsma-1913',
			'alam-wikt-kaikki'
		]
	},
	{
		id: 'alam-bentang',
		title: 'Bentang alam',
		level: 'sd',
		description:
			'Langit, gunung, air dan tanah. Pamekar Kelas I mengajarkan istilah tempat (gunung, walungan, jurang, talaga); definisi lain dari daftar istilah tempat putrasunda, dicek di Coolsma.',
		items: [
			{
				su: 'langit',
				id: 'langit',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Langit di beulah wétan mimiti katempo hibar.',
					id: 'Langit di sebelah timur mulai tampak bercahaya.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'panonpoé',
				id: 'matahari',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Isuk-isuk panonpoé mucunghul ti beulah wétan, dunya jadi caang.',
					id: 'Pagi-pagi matahari muncul dari sebelah timur, dunia jadi terang.',
					note: 'Pamekar Kelas I.'
				},
				note: 'Sinonim: *srangéngé* (Wiktionary, Coolsma). Pamekar Kelas I: *panonpoé tilem di beulah kulon* (terbenam di barat).'
			},
			{
				su: 'béntang',
				id: 'bintang',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Matak waas nempo béntang tingkaretip.',
					id: 'Terharu melihat bintang berkelip-kelip.',
					note: 'Diadaptasi dari latihan Pamekar Kelas III.'
				}
			},
			{
				su: 'gunung',
				id: 'gunung',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Di Bandung kidul aya tilu gunung.',
					id: 'Di Bandung selatan ada tiga gunung.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'pasir',
				id: 'bukit',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Imahna di tukangeun pasir.',
					id: 'Rumahnya di balik bukit.',
					note: 'contoh disusun'
				},
				note: 'Jebakan: *pasir* bukan pasir pantai. putrasunda: *gunung leutik sarta handap*. Pasir pantai disebut *keusik*.'
			},
			{
				su: 'keusik',
				id: 'pasir',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Barudak ulin keusik di basisir.',
					id: 'Anak-anak bermain pasir di pantai.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'lamping',
				id: 'lereng',
				register: 'netral',
				class: 'barang',
				note: 'putrasunda: tempat di gunung antara puncak dan kaki gunung.'
			},
			{
				su: 'tutugan gunung',
				id: 'kaki gunung',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Lembur téh aya di tutugan gunung.',
					id: 'Kampung itu ada di kaki gunung.',
					note: 'contoh disusun'
				},
				note: 'Pamekar Kelas III: *tutugan gunung* = *suku gunung atawa bagian handapna gunung*.'
			},
			{
				su: 'lebak',
				id: 'lembah, daerah rendah',
				register: 'netral',
				class: 'barang',
				note: 'Lawannya *tonggoh*. Adjar juga menyebut *landeuh* untuk tempat yang lebih rendah.'
			},
			{
				su: 'tonggoh',
				id: 'daerah atas, tempat yang lebih tinggi',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Ukur kahalangan sawah jeung kebon di tonggohna.',
					id: 'Hanya terhalang sawah dan kebun di sebelah atasnya.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'jurang',
				id: 'jurang',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Leumpang dina sisi jurang matak paur.',
					id: 'Berjalan di tepi jurang itu menakutkan.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'leuweung',
				id: 'hutan',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Naha leuweung entong diruksak?',
					id: 'Mengapa hutan jangan dirusak?',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'walungan',
				id: 'sungai',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Entong miceun runtah ka walungan.',
					id: 'Jangan membuang sampah ke sungai.',
					note: 'Pamekar Kelas I.'
				},
				note: 'Sungai besar disebut juga *wahangan* (putrasunda, Wiktionary).'
			},
			{
				su: 'susukan',
				id: 'kali kecil, saluran air',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Mun dina susukan aya nu mendet kudu gancang dibebener.',
					id: 'Kalau di saluran air ada yang mampet harus segera diperbaiki.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'solokan',
				id: 'selokan, parit',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Solokan reujeung walungan limpas.',
					id: 'Selokan dan sungai meluap.',
					note: 'Pamekar Kelas I, dipendekkan.'
				}
			},
			{
				su: 'curug',
				id: 'air terjun',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Ti kajauhan geus kadéngé sora curug ngaguruh.',
					id: 'Dari kejauhan sudah terdengar suara air terjun bergemuruh.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'leuwi',
				id: 'lubuk (bagian sungai yang dalam)',
				register: 'netral',
				class: 'barang',
				note: 'putrasunda dan Coolsma.'
			},
			{
				su: 'hulu cai',
				id: 'mata air',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Tatangkalan di sabudeureun hulu cai teu meunang diganggu.',
					id: 'Pepohonan di sekitar mata air tidak boleh diganggu.',
					note: 'Pamekar Kelas III.'
				}
			},
			{
				su: 'girang',
				id: 'hulu sungai',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Cai walungan di girang masih hérang.',
					id: 'Air sungai di hulu masih jernih.',
					note: 'contoh disusun'
				},
				note: 'Lawannya *hilir* (Coolsma).'
			},
			{
				su: 'hilir',
				id: 'hilir',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Cai walungan palidna ka hilir.',
					id: 'Air sungai hanyut ke hilir.',
					note: 'Diadaptasi dari latihan Pamekar Kelas I.'
				},
				note: 'Ujung sungai di hilir disebut muara (putrasunda).'
			},
			{
				su: 'talaga',
				id: 'telaga, danau',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Di sisi talaga réa parahu paranti wisata.',
					id: 'Di tepi telaga banyak perahu untuk wisata.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'situ',
				id: 'danau (kecil), situ',
				register: 'netral',
				class: 'barang',
				note: 'putrasunda: seperti *balong* tetapi jauh lebih besar, sering dari sungai yang dibendung.'
			},
			{
				su: 'balong',
				id: 'kolam (ikan)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Bapa ngala lauk di balong.',
					id: 'Ayah mengambil ikan di kolam.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'ranca',
				id: 'rawa',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Manuk anu hirupna di sawah atawa di ranca.',
					id: 'Burung yang hidup di sawah atau di rawa.',
					note: 'Pamekar Kelas IV.'
				}
			},
			{
				su: 'laut',
				id: 'laut',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Pamayang ngala lauk di tengah laut.',
					id: 'Nelayan menangkap ikan di tengah laut.',
					note: 'Diadaptasi dari latihan Pamekar Kelas I.'
				}
			},
			{
				su: 'basisir',
				id: 'pantai',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Ombak ngajelegur terus muncrat ka sisi basisir.',
					id: 'Ombak bergemuruh lalu memercik ke tepi pantai.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'galeng',
				id: 'pematang sawah',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Diwatesanan ku galengan sawah.',
					id: 'Dibatasi oleh pematang sawah.',
					note: 'Pamekar Kelas IV.'
				},
				note: 'Coolsma: *galeng* atau *galengan*.'
			},
			{
				su: 'kebon',
				id: 'kebun',
				register: 'netral',
				class: 'barang',
				note: 'Contoh ada pada *engkol* (tema sayuran). Ladang kering untuk padi disebut *huma* (putrasunda).'
			},
			{
				su: 'taneuh',
				id: 'tanah',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Cai hujan kudu sina gancang nyerep kana taneuh.',
					id: 'Air hujan harus dibiarkan cepat meresap ke tanah.',
					note: 'Diadaptasi dari latihan Pamekar Kelas I.'
				}
			},
			{
				su: 'leutak',
				id: 'lumpur',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Enggeusna téh mani jareblog da loba leutak.',
					id: 'Setelahnya becek sekali karena banyak lumpur.',
					note: 'Pamekar Kelas I.'
				}
			}
		],
		sources: [
			'alam-pamekar-1',
			'alam-pamekar-3',
			'alam-pamekar-4',
			'alam-kb-tempat',
			'alam-adjar-tempat',
			'alam-coolsma-1913',
			'alam-wikt-kaikki'
		]
	},
	{
		id: 'alam-warna',
		title: 'Warna',
		level: 'sd',
		description:
			'Nama warna dasar dan warna dari alam. Pamekar Kelas I mengajarkan tujuh warna pelangi; nama lain dari bahasasundajr, detikJabar dan Adjar, dicek di Coolsma. Penguat warna (hideung lestreng, beureum euceuy) ada di tema kecap anteuran.',
		items: [
			{
				su: 'warna',
				id: 'warna',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Kumaha warnana kembang srangéngé téh?',
					id: 'Bagaimana warna bunga matahari itu?',
					note: 'Pamekar Kelas II.'
				}
			},
			{
				su: 'pulas',
				id: 'warna',
				register: 'netral',
				class: 'barang',
				note: 'detikJabar dan Adjar: warna dalam basa Sunda disebut *pulas*. Coolsma merujuk ke *ulas*.'
			},
			{
				su: 'kelir',
				id: 'warna',
				register: 'netral',
				class: 'barang',
				note: 'Dipakai di Pamekar Kelas III (lihat contoh pada *kayas*).'
			},
			{
				su: 'beureum',
				id: 'merah',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Aya kembang nu alus nyaéta kembang ros. Warnana bareureum.',
					id: 'Ada bunga yang bagus yaitu bunga mawar. Warnanya merah-merah.',
					note: 'Pamekar Kelas IV.'
				},
				note: '*Bareureum* adalah bentuk jamak (banyak benda).'
			},
			{
				su: 'bodas',
				id: 'putih',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Di dinya mah kawah téh warnana bodas.',
					id: 'Di sana kawahnya berwarna putih.',
					note: 'Pamekar Kelas III, dipendekkan.'
				}
			},
			{
				su: 'hideung',
				id: 'hitam',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Areng warnana tangtu hideung.',
					id: 'Arang warnanya tentu hitam.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'héjo',
				id: 'hijau',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Héjona tatangkalan, éndahna pamandangan.',
					id: 'Hijaunya pepohonan, indahnya pemandangan.',
					note: 'Pamekar Kelas I.'
				},
				note: 'Coolsma: *héjo* juga berarti segar (sayur).'
			},
			{
				su: 'konéng',
				id: 'kuning',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Gedang asak warnana konéng.',
					id: 'Pepaya matang warnanya kuning.',
					note: 'contoh disusun'
				},
				note: '*Konéng* juga berarti kunyit (lihat tema bumbu).'
			},
			{
				su: 'bulao',
				id: 'biru',
				register: 'netral',
				class: 'sipat',
				note: 'bsjr: dari bahasa Belanda blauw. Coolsma: pada zamannya *bilao* lebih umum.'
			},
			{
				su: 'biru',
				id: 'biru',
				register: 'netral',
				class: 'sipat',
				note: 'Dipakai di Pamekar Kelas I. bsjr menduga *biru* juga kata Sunda asli (nama tempat Cibiru).'
			},
			{
				su: 'paul',
				id: 'biru muda, biru langit',
				register: 'netral',
				class: 'sipat',
				note: 'Coolsma: biru muda. detikJabar: *biru paul* = biru langit.'
			},
			{
				su: 'kayas',
				id: 'merah muda',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Aya nu kelirna beureum, bodas, kayas, jeung biru.',
					id: 'Ada yang warnanya merah, putih, merah muda, dan biru.',
					note: 'Pamekar Kelas III, tentang bunga mawar.'
				},
				note: 'Coolsma: merah muda, merah mawar. detikJabar: kata ini mulai kalah oleh pink.'
			},
			{
				su: 'kulawu',
				id: 'abu-abu',
				register: 'netral',
				class: 'sipat',
				note: 'Arti abu-abu dari bsjr, detikJabar dan Adjar. Coolsma (1913) justru memberi arti cokelat, jadi perlu dicek ke penutur.'
			},
			{
				su: 'hawuk',
				id: 'abu-abu kusam',
				register: 'netral',
				class: 'sipat',
				note: 'Coolsma: kelabu seperti abu. detikJabar: *hawuk* = abu. detikJabar juga menulis *geuneuk* = abu tua, padahal Coolsma memberi arti memerah (wajah), jadi *geuneuk* tidak dimasukkan.'
			},
			{
				su: 'coklat',
				id: 'cokelat',
				register: 'netral',
				class: 'sipat',
				note: 'detikJabar juga menyebut *kopi* (cokelat) dan *kopi tutung* (cokelat tua).'
			},
			{
				su: 'wungu',
				id: 'ungu',
				register: 'netral',
				class: 'sipat',
				note: 'Salah satu warna pelangi di Pamekar Kelas I. Coolsma: ungu, merah tua keunguan.'
			},
			{
				su: 'bungur',
				id: 'ungu (seperti bunga bungur)',
				register: 'netral',
				class: 'sipat',
				note: 'bsjr: *bungur* sebenarnya nama pohon yang bunganya ungu. bsjr dan detikJabar juga menyebut *gandola*, Adjar *gandola* saja.'
			},
			{
				su: 'nila',
				id: 'nila, biru nila',
				register: 'netral',
				class: 'sipat',
				note: 'Warna pelangi di Pamekar Kelas I. bsjr: disebut juga *tarum*, nama tumbuhan nila (Indigofera).'
			},
			{
				su: 'oranyeu',
				id: 'oranye, jingga',
				register: 'netral',
				class: 'sipat',
				note: 'Ejaan Pamekar Kelas I. Adjar menulis *orén*; detikJabar dan Adjar juga *konéng gedang* (kuning pepaya) untuk oranye.'
			},
			{
				su: 'gading',
				id: 'warna gading',
				register: 'netral',
				class: 'sipat',
				note: 'bsjr: seperti gading gajah atau pepaya setengah matang (*gedang gumading*).'
			},
			{
				su: 'pérak',
				id: 'perak (warna)',
				register: 'netral',
				class: 'sipat'
			},
			{
				su: 'belang',
				id: 'belang',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Nu hiji warnana konéng belang bodas.',
					id: 'Yang satu warnanya kuning belang putih.',
					note: 'Pamekar Kelas II, tentang kucing.'
				},
				note: 'Coolsma: bercak putih di atas warna lain.'
			},
			{
				su: 'bulu hiris',
				id: 'belang loreng (warna bulu kucing)',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Ari ucing nu bikang warnana bulu hiris.',
					id: 'Kucing yang betina warnanya belang loreng.',
					note: 'Pamekar Kelas II.'
				},
				note: 'bsjr: warna bulu kucing yang bergaris seperti kulit *kacang hiris*. Bulu ayam hitam bertotol putih disebut *carambang* (Coolsma, bsjr).'
			},
			{
				su: 'héjo ngora',
				id: 'hijau muda',
				register: 'netral',
				class: 'sipat',
				note: '*Ngora* (muda) dan *kolot* (tua) dipakai untuk semua warna, misalnya *biru kolot* = biru tua (detikJabar).'
			},
			{
				su: 'pias',
				id: 'pucat (warna)',
				register: 'netral',
				class: 'sipat',
				note: 'detikJabar: *konéng pias* = kuning pucat, *bodas pias* = putih pudar.'
			},
			{
				su: 'warna-warni',
				id: 'warna-warni',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Di langit melengkung warna-warni.',
					id: 'Di langit melengkung warna-warni.',
					note: 'Pamekar Kelas I, tentang pelangi.'
				}
			}
		],
		sources: [
			'alam-pamekar-1',
			'alam-pamekar-2',
			'alam-pamekar-3',
			'alam-pamekar-4',
			'alam-bsjr-warna',
			'alam-detik-warna',
			'alam-adjar-warna',
			'alam-coolsma-1913'
		]
	},
	{
		id: 'alam-rasa-bau',
		title: 'Rasa jeung bau',
		level: 'dasar',
		description:
			'Rasa makanan dan jenis bau. Daftar dari Adjar dan wisatabdg; sumber kadang berbeda (pahang), dicek di Coolsma. Penguat seperti amis kareueut dan seungit melenghir ada di tema kecap anteuran.',
		items: [
			{
				su: 'rasa',
				id: 'rasa',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Kumaha rasana seureuh beureum téh?',
					id: 'Bagaimana rasanya sirih merah itu?',
					note: 'Pamekar Kelas II.'
				}
			},
			{
				su: 'raos',
				id: 'enak',
				register: 'lemes',
				alt: 'ngeunah (loma)',
				class: 'sipat',
				example: {
					su: 'Tuangeunana raos pisan.',
					id: 'Makanannya enak sekali.',
					note: 'contoh disusun'
				},
				note: 'Adjar: *raos* = enak (halus).'
			},
			{
				su: 'pait',
				id: 'pahit',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Seureuh beureum alus keur obat najan rasana pait.',
					id: 'Sirih merah bagus untuk obat walaupun rasanya pahit.',
					note: 'Pamekar Kelas II.'
				}
			},
			{
				su: 'asin',
				id: 'asin',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Cai laut rasana asin.',
					id: 'Air laut rasanya asin.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'pangsét',
				id: 'asin sekali, keasinan',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Sayurna pangsét, kaleuwihan uyah.',
					id: 'Sayurnya keasinan, kelebihan garam.',
					note: 'contoh disusun'
				},
				note: 'wisatabdg: makanan yang terlalu banyak garam. Adjar dan Coolsma hanya memberi arti asin.'
			},
			{
				su: 'kesed',
				id: 'sepat (seperti salak muda)',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Salak nu ngora mah rasana kesed.',
					id: 'Salak yang muda rasanya sepat.',
					note: 'contoh disusun'
				},
				note: 'Hanya dari wisatabdg untuk arti rasa.'
			},
			{
				su: 'hambar',
				id: 'tawar, hambar',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Angeunna hambar, teu karasa uyah.',
					id: 'Sayurnya hambar, kurang garam.',
					note: 'contoh disusun'
				},
				note: 'Coolsma: hambar juga untuk air yang suam.'
			},
			{
				su: 'teu karasa uyah',
				id: 'kurang asin, kurang garam',
				register: 'netral',
				class: 'ungkapan',
				note: 'Adjar. Contoh ada pada hambar.'
			},
			{
				su: 'giung',
				id: 'terlalu manis sampai eneg',
				register: 'netral',
				class: 'sipat',
				note: 'Adjar: manis berlebih seperti makan gula merah. Hanya satu sumber.'
			},
			{
				su: 'kecut',
				id: 'kecut, asam sekali',
				register: 'netral',
				class: 'sipat',
				note: 'wisatabdg: rasa cuka. Coolsma mencatatnya dari Bogor untuk yang sangat asam.'
			},
			{
				su: 'peuheur',
				id: 'getir dan sepat (seperti terung)',
				register: 'netral',
				class: 'sipat',
				note: 'wisatabdg dan Coolsma (*térong peuheur*).'
			},
			{
				su: 'pahang',
				id: 'getir, pahit tajam',
				register: 'netral',
				class: 'sipat',
				note: 'Sumber berbeda: Adjar pahit getir seperti buah mahoni, wisatabdg rasa jengkol, Coolsma justru bau tak sedap yang asam. Perlu dicek ke penutur.'
			},
			{
				su: 'gurih',
				id: 'gurih',
				register: 'netral',
				class: 'sipat',
				note: 'Coolsma: enak, manis dan lezat rasanya.'
			},
			{
				su: 'sebel',
				id: 'mual, eneg',
				register: 'netral',
				class: 'sipat',
				note: 'Adjar dan Coolsma (rasa memualkan, ingin muntah).'
			},
			{
				su: 'bau',
				id: 'bau (tidak sedap)',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Runtahna bau, geura piceun.',
					id: 'Sampahnya bau, cepat buang.',
					note: 'contoh disusun'
				},
				note: 'wisatabdg: bau bangkai. Coolsma: berbau, juga aroma secara umum.'
			},
			{
				su: 'seungit',
				id: 'wangi, harum',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Kembang malati téh seungit pisan.',
					id: 'Bunga melati itu harum sekali.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'hangit',
				id: 'bau gosong, bau benda terbakar',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Sanguna tutung, bauna hangit.',
					id: 'Nasinya gosong, baunya hangus.',
					note: 'contoh disusun'
				},
				note: 'Wiktionary: bau kain terbakar.'
			},
			{
				su: 'hangseur',
				id: 'pesing',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Pojok éta hangseur.',
					id: 'Pojok itu bau pesing.',
					note: 'contoh disusun'
				}
			},
			{
				su: 'hanyir',
				id: 'amis, anyir (bau ikan atau daging)',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Leungeun téh hanyir sanggeus meresihan lauk.',
					id: 'Tangan bau amis setelah membersihkan ikan.',
					note: 'contoh disusun'
				},
				note: 'Jebakan: *amis* dalam basa Sunda berarti manis; bau *amis* disebut *hanyir* (Adjar, Coolsma).'
			},
			{
				su: 'hangru',
				id: 'bau darah',
				register: 'netral',
				class: 'sipat',
				note: 'Hanya dari wisatabdg.'
			},
			{
				su: 'hapeuk',
				id: 'apek',
				register: 'netral',
				class: 'sipat',
				example: {
					su: 'Baju nu teu garing téh jadi hapeuk.',
					id: 'Baju yang tidak kering jadi apek.',
					note: 'contoh disusun'
				},
				note: 'wisatabdg: bau pakaian kotor. Coolsma: apek, pengap.'
			},
			{
				su: 'penghar',
				id: 'bau menyengat (jengkol, obat kimia)',
				register: 'netral',
				class: 'sipat',
				note: 'Hanya dari wisatabdg.'
			},
			{
				su: 'segak',
				id: 'menyengat (bau tembakau, air tapai)',
				register: 'netral',
				class: 'sipat',
				note: 'wisatabdg. Coolsma: rasa pedas membakar seperti merica, menusuk hidung.'
			},
			{
				su: 'haseum',
				id: 'bau asam (keringat)',
				register: 'netral',
				class: 'sipat',
				note: 'wisatabdg: bau kotoran kucing atau keringat. Arti rasa asam sudah ada di kosakata dasar.'
			},
			{
				su: 'ngambeu',
				id: 'mencium (bau)',
				register: 'loma',
				alt: 'ngangseu, ngambung (lemes, menurut Coolsma)',
				class: 'pagawéan',
				example: {
					su: 'Coba ambeu, seungit teu?',
					id: 'Coba cium, wangi tidak?',
					note: 'contoh disusun'
				},
				note: 'Coolsma menandai *ambeu* sebagai kasar (cakap biasa) dan *ambung*, *angseu* sebagai lemes. Perlu dicek pemakaian sekarang.'
			},
			{
				su: 'dilétak',
				id: 'dijilat, dicicipi dengan lidah',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Lamun dilétak kumaha ari rasana cai laut?',
					id: 'Kalau dijilat, bagaimana rasanya air laut?',
					note: 'Pamekar Kelas I.'
				},
				note: 'Coolsma: *ngalétak* = menjilat.'
			}
		],
		sources: [
			'alam-adjar-rasa',
			'alam-wisatabdg-rasa',
			'alam-pamekar-1',
			'alam-pamekar-2',
			'alam-coolsma-1913',
			'alam-wikt-kaikki'
		]
	},
	{
		id: 'alam-wanci',
		title: 'Wanci (waktu menurut alam)',
		level: 'sd',
		description:
			'Pembagian waktu tradisional sehari semalam. Jam di catatan hanya perkiraan dan berbeda antara Wikipédia Sunda, GNFI, Adjar dan Pamekar. Pamekar Kelas II sampai IV memakai janari, haneut moyan, pasosoré, sareupna dan kaburitan.',
		items: [
			{
				su: 'wanci',
				id: 'waktu, saat (bagian hari)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Dina wanci peuting urang sok reureuh.',
					id: 'Pada waktu malam kita beristirahat.',
					note: 'Pamekar Kelas I.'
				}
			},
			{
				su: 'tumorék',
				id: 'lewat tengah malam (saat semua tidur lelap)',
				register: 'netral',
				class: 'barang',
				note: 'Kira-kira 00.30 (Wikipédia Sunda, Adjar) atau 01.00 (GNFI, Wiktionary). GNFI: dari *torék* (tuli), karena sunyi.'
			},
			{
				su: 'janari leutik',
				id: 'dini hari awal',
				register: 'netral',
				class: 'barang',
				note: 'Kira-kira 01.30 (Wikipédia Sunda, Adjar) atau 02.00 (GNFI).'
			},
			{
				su: 'janari gedé',
				id: 'dini hari, saat orang mulai bangun sahur',
				register: 'netral',
				class: 'barang',
				note: 'Kira-kira 02.00 (Wikipédia Sunda, Adjar) atau 03.00 (GNFI).'
			},
			{
				su: 'kongkorongok hayam',
				id: 'saat ayam berkokok',
				register: 'netral',
				class: 'barang',
				note: 'GNFI: 04.00. Wikipédia Sunda membedakan kokok pertama (*disada rorongkéng*, 02.30) dan kokok kedua (03.30).'
			},
			{
				su: 'janari',
				id: 'dini hari, menjelang subuh',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Ema geus hudang ti janari.',
					id: 'Ibu sudah bangun sejak dini hari.',
					note: 'contoh disusun'
				},
				note: 'Pamekar Kelas II: *janari* = subuh-subuh. Wikipédia Sunda: kira-kira 04.00.'
			},
			{
				su: 'balébat',
				id: 'fajar, langit timur mulai merah',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Balébat geus katémbong di beulah wétan.',
					id: 'Fajar sudah terlihat di sebelah timur.',
					note: 'contoh disusun'
				},
				note: 'Kira-kira 05.00 menurut semua sumber.'
			},
			{
				su: 'carangcang tihang',
				id: 'saat mulai terang pagi',
				register: 'netral',
				class: 'barang',
				note: 'Kira-kira 05.30 (Wikipédia Sunda, Adjar menulis *carancang*) atau 06.00 (GNFI: sinar matahari menembus pepohonan).'
			},
			{
				su: 'murag ciibun',
				id: 'saat embun jatuh',
				register: 'netral',
				class: 'barang',
				note: 'Kira-kira 07.00 (Wikipédia Sunda, Adjar). GNFI dan Adjar menyebut juga *méléték panonpoé* (matahari sudah terbit penuh).'
			},
			{
				su: 'haneut moyan',
				id: 'waktu berjemur pagi',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Raména pisan mah lamun geus haneut moyan.',
					id: 'Paling ramai kalau sudah waktu berjemur pagi.',
					note: 'Pamekar Kelas III, tentang orang joging.'
				},
				note: 'Jam sangat berbeda: 07.00 (Pamekar Kelas III), 08.00 (Adjar), 09.00 (GNFI), 10.00 (Wikipédia Sunda).'
			},
			{
				su: 'pecat sawed',
				id: 'saat kerbau dilepas dari bajak',
				register: 'netral',
				class: 'barang',
				note: 'Kira-kira 09.00 (Wikipédia Sunda), 10.00 (Adjar) atau 11.00 (GNFI). GNFI: tali kuk dilepas dari leher kerbau supaya hewannya istirahat.'
			},
			{
				su: 'rumangsang',
				id: 'saat matahari mulai terik',
				register: 'netral',
				class: 'barang',
				note: 'Kira-kira 09.00 (Adjar), 10.00 (GNFI) atau 11.00 (Wikipédia Sunda).'
			},
			{
				su: 'tengah poé',
				id: 'tengah hari',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Ngan ari dina wanci tengah poé sok karasa panas pisan.',
					id: 'Hanya saja pada tengah hari terasa panas sekali.',
					note: 'Pamekar Kelas III.'
				},
				note: 'Kira-kira 12.00. Wikipédia Sunda menyamakan dengan lohor.'
			},
			{
				su: 'manceran',
				id: 'tengah hari, matahari tepat di atas kepala',
				register: 'netral',
				class: 'barang',
				note: 'GNFI dan Adjar: 12.00.'
			},
			{
				su: 'lingsir ngulon',
				id: 'matahari mulai condong ke barat',
				register: 'netral',
				class: 'barang',
				note: 'Kira-kira 13.00 (GNFI) atau 14.00 (Wikipédia Sunda, Adjar).'
			},
			{
				su: 'pasosoré',
				id: 'sore-sore',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Farida mah biasana giliran nyéborna téh pasosoré.',
					id: 'Farida biasanya kebagian menyiram pada sore hari.',
					note: 'Pamekar Kelas III.'
				},
				note: 'Wikipédia Sunda: kira-kira 16.00. Bandingkan soré di kosakata dasar.'
			},
			{
				su: 'ngampih laleur',
				id: 'saat lalat pulang (sore)',
				register: 'netral',
				class: 'barang',
				note: 'Hanya dari Wikipédia Sunda: kira-kira 17.00.'
			},
			{
				su: 'tunggang gunung',
				id: 'saat matahari di atas punggung gunung',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Panonpoé geus tunggang gunung, hayu urang balik.',
					id: 'Matahari sudah di atas punggung gunung, ayo kita pulang.',
					note: 'contoh disusun'
				},
				note: 'Kira-kira 16.00 (GNFI), 16.00 sampai 17.00 (Adjar) atau 17.30 (Wikipédia Sunda).'
			},
			{
				su: 'sariak layung',
				id: 'saat langit senja memerah',
				register: 'netral',
				class: 'barang',
				note: 'Kira-kira 17.00 (GNFI) atau 18.00 (Wikipédia Sunda). *Layung* = cahaya merah senja.'
			},
			{
				su: 'sareupna',
				id: 'senja, saat mulai gelap',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Bisi kaburu sareupna geura.',
					id: 'Nanti keburu senja, lho.',
					note: 'Pamekar Kelas IV.'
				},
				note: 'Kira-kira 18.00 sampai 18.15, sekitar magrib (Wikipédia Sunda, GNFI, Wiktionary).'
			},
			{
				su: 'sandékala',
				id: 'waktu senja (pantang bermain di luar)',
				register: 'netral',
				class: 'barang',
				note: 'GNFI: nama lain *sareupna*; anak-anak disuruh masuk rumah. Wiktionary: makhluk halus yang menculik anak yang bermain di luar saat senja.'
			},
			{
				su: 'harieum beungeut',
				id: 'saat wajah mulai sulit dikenali',
				register: 'netral',
				class: 'barang',
				note: 'Kira-kira 18.30 (Wikipédia Sunda) atau 19.00 (GNFI). Adjar menyamakannya dengan *sareupna*.'
			},
			{
				su: 'sareureuh budak',
				id: 'saat anak-anak tidur',
				register: 'netral',
				class: 'barang',
				note: 'Kira-kira 20.00 (GNFI) atau 21.00 (Wikipédia Sunda, Adjar).'
			},
			{
				su: 'sareureuh kolot',
				id: 'saat orang tua tidur',
				register: 'netral',
				class: 'barang',
				note: 'Kira-kira 21.30 (Wikipédia Sunda) atau 22.00 (GNFI, Adjar).'
			},
			{
				su: 'tengah peuting',
				id: 'tengah malam',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Saban tengah peuting adi kuring sok lilir.',
					id: 'Setiap tengah malam adik saya terbangun sebentar.',
					note: 'Pamekar Kelas III, dipendekkan.'
				}
			},
			{
				su: 'burit',
				id: 'senja, petang',
				register: 'netral',
				class: 'barang',
				note: 'Wiktionary: evening, dusk. Bentuk turunan *kaburitan* dipakai di Pamekar.'
			},
			{
				su: 'kaburitan',
				id: 'kemalaman, kesorean (di jalan)',
				register: 'netral',
				class: 'pagawéan',
				example: {
					su: 'Aki Dipa kaburitan di jalan.',
					id: 'Aki Dipa kemalaman di jalan.',
					note: 'Pamekar Kelas IV.'
				}
			},
			{
				su: 'pabeubeurang',
				id: 'siang hari bolong',
				register: 'netral',
				class: 'katerangan',
				note: 'Pamekar Kelas I memakainya saat menjelaskan *samagaha* (siang yang tiba-tiba gelap).'
			}
		],
		sources: [
			'alam-suwiki-wanci',
			'alam-gnfi-wanci',
			'alam-adjar-wanci',
			'alam-pamekar-1',
			'alam-pamekar-2',
			'alam-pamekar-3',
			'alam-pamekar-4',
			'alam-wikt-kaikki'
		]
	}
];
