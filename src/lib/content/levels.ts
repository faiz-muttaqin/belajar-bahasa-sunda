import type { LevelEntry } from './types.js';

/**
 * Undak-usuk basa. Main source: the loma / lemes keur sorangan / lemes keur batur
 * table in Arifin 2016 (written without diacritics; respelled here with é and eu).
 * lemesSorangan = for yourself (merendah), lemesBatur = for the person you respect.
 * When both lemes columns are the same word, both are filled.
 */
export const levels: LevelEntry[] = [
	{
		id: 'saya',
		meaning: 'saya',
		loma: 'kuring, urang',
		lemesSorangan: 'abdi, sim kuring',
		kasar: 'aing',
		note:
			'Diperiksa 9 Desember 2026 (kamus-27). *kuring*: Coolsma 1913 memberi arti pelayan, juga kata ganti orang pertama; Wikikamus menandainya panengah dan kaikki "(lemes)". Wikipédia Sunda dan Arifin menaruhnya di loma, jadi tabel tetap loma. *sim kuring*: Wikipédia Sunda dan Suherman 2022 memakainya untuk diri sendiri ("*Sim kuring bade mios*"); hibersunda menaruhnya di kolom loma, kemungkinan salah ketik. ' +
			'*urang* juga berarti "kita" (inklusif). Wikipedia: *abdi* (informal sopan), *simkuring* (formal).',
		sources: ['wikipedia-sundanese', 'arifin-2016-undak-usuk']
	},
	{
		id: 'kamu',
		meaning: 'kamu, Anda',
		loma: 'manéh',
		lemesBatur: 'anjeun, salira',
		kasar: 'sia',
		note: 'Dalam praktik, ke orang tua lebih sopan memakai sapaan (*Bapa, Ibu, Akang, Tétéh*) daripada *anjeun* (pengetahuan umum, perlu cek).',
		sources: ['wikipedia-sundanese', 'detik-lemes-30']
	},
	{
		id: 'dia',
		meaning: 'dia',
		loma: 'manéhna',
		lemesBatur: 'anjeunna',
		kasar: 'si éta',
		sources: ['wikipedia-sundanese']
	},
	{
		id: 'mereka',
		meaning: 'mereka',
		loma: 'maranéhna',
		lemesBatur: 'aranjeunna',
		sources: ['wikipedia-sundanese']
	},
	{
		id: 'makan',
		meaning: 'makan',
		loma: 'dahar',
		lemesSorangan: 'neda',
		lemesBatur: 'tuang',
		note: 'Contoh paling terkenal: "*Bapa badé tuang*?" tetapi "*Abdi parantos neda*".',
		sources: ['arifin-2016-undak-usuk', 'wikipedia-sundanese', 'detik-lemes-30']
	},
	{
		id: 'minum',
		meaning: 'minum',
		loma: 'nginum',
		lemesSorangan: 'ngaleueut',
		lemesBatur: 'ngaleueut',
		sources: ['arifin-2016-undak-usuk', 'wikipedia-sundanese']
	},
	{
		id: 'tidur',
		meaning: 'tidur',
		loma: 'saré',
		lemesSorangan: 'mondok',
		lemesBatur: 'kulem',
		sources: ['arifin-2016-undak-usuk', 'haibunda-110']
	},
	{
		id: 'bangun',
		meaning: 'bangun tidur',
		loma: 'hudang',
		lemesSorangan: 'hudang',
		lemesBatur: 'gugah',
		sources: ['arifin-2016-undak-usuk']
	},
	{
		id: 'pergi',
		meaning: 'pergi, berangkat',
		loma: 'indit, miang',
		lemesSorangan: 'mios',
		lemesBatur: 'angkat, jengkar',
		note: '"*Badé angkat ka mana*?" untuk bertanya ke orang lain; jangan pakai *angkat* untuk diri sendiri.',
		sources: ['arifin-2016-undak-usuk', 'mamikos-kalimat']
	},
	{
		id: 'datang',
		meaning: 'datang',
		loma: 'datang, cunduk',
		lemesSorangan: 'dongkap',
		lemesBatur: 'sumping, rawuh',
		sources: ['arifin-2016-undak-usuk', 'mamikos-kalimat']
	},
	{
		id: 'pulang',
		meaning: 'pulang',
		loma: 'balik, mulang',
		lemesSorangan: 'wangsul',
		lemesBatur: 'mulih',
		sources: ['arifin-2016-undak-usuk', 'mamikos-kalimat']
	},
	{
		id: 'rumah',
		meaning: 'rumah',
		loma: 'imah',
		lemesSorangan: 'rorompok',
		lemesBatur: 'bumi',
		sources: ['arifin-2016-undak-usuk', 'wikipedia-sundanese']
	},
	{
		id: 'nama',
		meaning: 'nama',
		loma: 'ngaran',
		lemesSorangan: 'wasta, nami',
		lemesBatur: 'jenengan, kakasih',
		note: '"*nami*" untuk diri sendiri berasal dari pengetahuan umum (contoh "*namina saha*?" di HaiBunda); Arifin hanya memberi *wasta*.',
		sources: ['arifin-2016-undak-usuk', 'haibunda-110']
	},
	{
		id: 'ingin',
		meaning: 'ingin, mau',
		loma: 'hayang',
		lemesSorangan: 'hoyong',
		lemesBatur: 'palay',
		sources: ['arifin-2016-undak-usuk', 'haibunda-110']
	},
	{
		id: 'akan',
		meaning: 'mau, akan',
		loma: 'rék, arék',
		lemesSorangan: 'badé, seja',
		lemesBatur: 'badé, seja',
		sources: ['arifin-2016-undak-usuk', 'wikipedia-sundanese', 'detik-lemes-30']
	},
	{
		id: 'tidak-mau',
		meaning: 'tidak mau',
		loma: 'embung, teu hayang',
		lemesSorangan: 'alim',
		lemesBatur: 'teu kersa',
		sources: ['arifin-2016-undak-usuk', 'wikipedia-sundanese']
	},
	{
		id: 'tidak',
		meaning: 'tidak',
		loma: 'teu, henteu',
		lemesSorangan: 'teu, henteu',
		lemesBatur: 'teu, henteu',
		note: 'Negasi kata kerja dan sifat tidak berubah per tingkat; yang berubah kata kerjanya.',
		sources: ['wikipedia-sundanese']
	},
	{
		id: 'bukan',
		meaning: 'bukan',
		loma: 'lain',
		lemesSorangan: 'sanés',
		lemesBatur: 'sanés',
		sources: ['arifin-2016-undak-usuk', 'wikipedia-sundanese']
	},
	{
		id: 'ya',
		meaning: 'ya, iya',
		loma: 'enya',
		kasar: 'heueuh',
		lemesSorangan: 'muhun, sumuhun',
		lemesBatur: 'muhun, sumuhun',
		note:
			'Diperiksa 9 Desember 2026 (kamus-27). Coolsma 1913 dan tata bahasa 1985: *enya* k., *heueuh* k.p. (kasar pisan), *muhun* l. Wikikamus dan kaikki juga menandai *heueuh* cohag. Karena itu *heueuh* dipindah dari loma ke kasar; *enya* tetap loma. ' +
			'*heueuh* sangat akrab. *sumuhun* dicontohkan detikJabar ("*Sumuhun ibu, sawangsulna*"); *muhun* dan *heueuh* dari pengetahuan umum.',
		sources: ['detik-lemes-30']
	},
	{
		id: 'benar',
		meaning: 'benar',
		loma: 'bener',
		lemesSorangan: 'leres',
		lemesBatur: 'leres',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'ada',
		meaning: 'ada',
		loma: 'aya',
		lemesSorangan: 'aya',
		lemesBatur: 'aya',
		note: '*aya* sama di semua tingkat menurut sumber yang dibaca.',
		sources: ['arifin-2016-undak-usuk']
	},
	{
		id: 'tidak-ada',
		meaning: 'tidak ada',
		loma: 'euweuh',
		lemesSorangan: 'teu aya',
		lemesBatur: 'teu aya',
		sources: ['arifin-2016-undak-usuk']
	},
	{
		id: 'tahu',
		meaning: 'tahu',
		loma: 'nyaho',
		lemesSorangan: 'terang',
		lemesBatur: 'uninga',
		note: 'Diperiksa 9 Desember 2026 (kamus-27). Wikikamus dan kaikki menandai *nyaho* cohag atau informal (Wikikamus memakai *apal* sebagai loma). Coolsma 1913 memberi *nyaho* k., *uninga* l.; k. di Coolsma berarti tingkat biasa, bukan kasar pisan. Arifin dan Wikipédia Sunda menaruhnya di loma. Tabel mengikuti Arifin dan Coolsma; hindari kepada orang tua.',
		sources: ['arifin-2016-undak-usuk', 'haibunda-110']
	},
	{
		id: 'bicara',
		meaning: 'bilang, bicara',
		loma: 'ngomong, nyarita',
		lemesSorangan: 'nyanggem',
		lemesBatur: 'nyarios',
		note: 'Dalam praktik *nyarios* juga umum dipakai untuk diri sendiri (perlu cek).',
		sources: ['arifin-2016-undak-usuk', 'mamikos-kalimat']
	},
	{
		id: 'katanya',
		meaning: 'katanya',
		loma: 'cenah',
		lemesSorangan: 'cenah',
		lemesBatur: 'saurna',
		sources: ['arifin-2016-undak-usuk']
	},
	{
		id: 'beri',
		meaning: 'kasih, beri',
		loma: 'méré, mikeun',
		lemesSorangan: 'masihan, maparin',
		lemesBatur: 'ngahaturanan',
		note: 'Untuk memberi, kolom menunjuk siapa yang menerima: *maparin* atau *masihan* saat yang dihormati memberi kepada kita ("*Bapa maparin artos ka abdi*"), *ngahaturanan* atau *nyanggakeun* saat kita memberi kepada yang dihormati. Pembacaan ini disimpulkan dari tabel Wikipédia Sunda dan Arifin; contoh disusun, perlu cek penutur asli.',
		sources: ['arifin-2016-undak-usuk', 'suwiki-tatakrama-mere']
	},
	{
		id: 'lihat',
		meaning: 'lihat',
		loma: 'nénjo, nempo',
		lemesSorangan: 'ningal',
		lemesBatur: 'ningali',
		note: '*ningali* juga sering dipakai dalam loma sehari-hari ("*Tingali éta*").',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'dengar',
		meaning: 'dengar',
		loma: 'ngadéngé',
		lemesSorangan: 'nguping',
		lemesBatur: 'ngadangu',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'mandi',
		meaning: 'mandi',
		loma: 'mandi, ibak',
		lemesSorangan: 'mandi',
		lemesBatur: 'siram',
		note: 'Tidak ada di tabel Arifin. *ibak* dari HaiBunda; *siram* dari pengetahuan umum, perlu cek.',
		sources: ['haibunda-110']
	},
	{
		id: 'sakit',
		meaning: 'sakit',
		loma: 'gering',
		lemesSorangan: 'udur',
		lemesBatur: 'teu damang',
		note: '*nyeri* = sakit (rasa nyeri), mis. "*nyeri sirah*".',
		sources: ['arifin-2016-undak-usuk']
	},
	{
		id: 'sehat',
		meaning: 'sehat',
		loma: 'cageur',
		lemesSorangan: 'pangéstu',
		lemesBatur: 'damang',
		note:
			'Diperiksa 9 Desember 2026 (kamus-27). Coolsma 1913 dan tata bahasa 1985: *cageur* k., *damang* l., jadi *cageur* loma. Label lemes di halaman Wikikamus *cageur* ada pada glos *damang*, bukan pada *cageur* (suword: l=*cageur*, h=*damang*). ' +
			'"*Kumaha damang*?" dijawab "*Pangéstu*".',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'duduk',
		meaning: 'duduk',
		loma: 'diuk',
		lemesSorangan: 'calik',
		lemesBatur: 'linggih',
		note: 'Wikipedia: *calik* untuk diri sendiri, *linggih* untuk orang lain. Arifin memberi "*calik*, *linggih*" untuk orang lain. Dalam praktik "*Mangga calik*" dipakai ke tamu (Mamikos).',
		sources: ['wikipedia-sundanese', 'arifin-2016-undak-usuk', 'mamikos-kalimat']
	},
	{
		id: 'bawa',
		meaning: 'bawa',
		loma: 'mawa',
		lemesSorangan: 'mawa, ngabantun',
		lemesBatur: 'nyandak',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'beli',
		meaning: 'beli',
		loma: 'meuli',
		lemesSorangan: 'mésér',
		lemesBatur: 'ngagaleuh',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'jual',
		meaning: 'jual',
		loma: 'ngajual',
		lemesSorangan: 'ngical',
		lemesBatur: 'ngical',
		note: '*ical* juga berarti "hilang" (lemes).',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'lupa',
		meaning: 'lupa',
		loma: 'poho',
		lemesSorangan: 'hilap',
		lemesBatur: 'lali',
		note: 'Diperiksa 9 Desember 2026 (kamus-27). Wikikamus memuat *poho* (loma) dan *hilap* (glos berlabel lemes) di satu halaman; label lemes milik *hilap*. Tabel benar (Arifin, Wikipédia Sunda).',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'ingat',
		meaning: 'ingat',
		loma: 'inget, éling',
		lemesSorangan: 'émut',
		lemesBatur: 'émut',
		sources: ['arifin-2016-undak-usuk']
	},
	{
		id: 'tunggu',
		meaning: 'tunggu',
		loma: 'ngadagoan, nungguan',
		lemesSorangan: 'ngantosan',
		lemesBatur: 'ngantosan',
		sources: ['arifin-2016-undak-usuk', 'haibunda-110']
	},
	{
		id: 'kerja',
		meaning: 'kerja',
		loma: 'gawé, digawé',
		lemesSorangan: 'damel',
		lemesBatur: 'damel',
		note: 'Arifin menulis *gawé* di kolom sorangan; detikJabar memberi *damel* sebagai lemes umum.',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'bisa',
		meaning: 'bisa',
		loma: 'bisa',
		lemesSorangan: 'tiasa',
		lemesBatur: 'tiasa',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'harus',
		meaning: 'harus',
		loma: 'kudu',
		lemesSorangan: 'kedah',
		lemesBatur: 'kedah',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'sudah',
		meaning: 'sudah',
		loma: 'geus, enggeus',
		lemesSorangan: 'parantos, atos',
		lemesBatur: 'parantos, atos',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'belum',
		meaning: 'belum',
		loma: 'can, tacan, acan',
		lemesSorangan: 'teu acan',
		lemesBatur: 'teu acan',
		sources: ['arifin-2016-undak-usuk', 'wikipedia-sundanese']
	},
	{
		id: 'sedang',
		meaning: 'sedang (melakukan)',
		loma: 'keur',
		lemesSorangan: 'nuju',
		lemesBatur: 'nuju',
		sources: ['arifin-2016-undak-usuk', 'haibunda-110']
	},
	{
		id: 'ikut',
		meaning: 'ikut',
		loma: 'milu',
		lemesSorangan: 'ngiring',
		lemesBatur: 'ngiring',
		sources: ['arifin-2016-undak-usuk', 'mamikos-kalimat']
	},
	{
		id: 'punya',
		meaning: 'punya',
		loma: 'boga',
		lemesSorangan: 'gaduh',
		lemesBatur: 'kagungan',
		note: 'Mamikos: "*Ieu téh kagungan saha motorna*?"',
		sources: ['arifin-2016-undak-usuk', 'mamikos-kalimat']
	},
	{
		id: 'tanya',
		meaning: 'bertanya',
		loma: 'nanya',
		lemesSorangan: 'naros',
		lemesBatur: 'mariksa',
		note: '"*Punten, badé naros*" (Mamikos) = permisi, mau tanya.',
		sources: ['arifin-2016-undak-usuk', 'mamikos-kalimat']
	},
	{
		id: 'baca',
		meaning: 'membaca',
		loma: 'maca',
		lemesSorangan: 'maos',
		lemesBatur: 'maos',
		sources: ['arifin-2016-undak-usuk', 'wikipedia-sundanese']
	},
	{
		id: 'tulis',
		meaning: 'menulis',
		loma: 'nulis',
		lemesSorangan: 'nulis',
		lemesBatur: 'nyerat',
		note: 'Wikipedia memberi *serat* sebagai lemes tulis tanpa membedakan sorangan/batur.',
		sources: ['arifin-2016-undak-usuk', 'wikipedia-sundanese']
	},
	{
		id: 'masuk',
		meaning: 'masuk',
		loma: 'asup',
		lemesSorangan: 'lebet',
		lemesBatur: 'lebet',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'meninggal',
		meaning: 'meninggal',
		loma: 'maot',
		lemesSorangan: 'maot',
		lemesBatur: 'pupus, tilar dunya',
		kasar: 'paéh, kojor, modar',
		note:
			'Diperiksa 9 Desember 2026 (kamus-27). Wikikamus, Wikipedia Indonesia dan Coolsma 1913 (paeh k.) menaruh *paéh* di tingkat biasa; Wikikamus menambahkan "untuk selain manusia", dan cohag-nya *kojor*, *modar*, *jeger*. Untuk manusia *paéh* terdengar kasar, jadi tetap di kolom kasar dengan *kojor* dan *modar*. ' +
			'*paéh* dari pengetahuan umum (kasar).',
		sources: ['arifin-2016-undak-usuk']
	},
	{
		id: 'minta',
		meaning: 'minta',
		loma: 'ménta',
		lemesSorangan: 'nyuhunkeun, neda',
		lemesBatur: 'mundut',
		sources: ['arifin-2016-undak-usuk']
	},
	{
		id: 'anak',
		meaning: 'anak',
		loma: 'budak, anak',
		lemesSorangan: 'budak',
		lemesBatur: 'murangkalih, putra',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'ibu',
		meaning: 'ibu (orang tua)',
		loma: 'indung',
		lemesSorangan: 'pun biang',
		lemesBatur: 'tuang ibu',
		note: '*pun* = "milik saya" (merendah), *tuang* = "milik Anda" (menghormati). Pola ini juga untuk bapa: *pun bapa / tuang rama*.',
		sources: ['arifin-2016-undak-usuk']
	},
	{
		id: 'istri',
		meaning: 'istri',
		loma: 'pamajikan',
		lemesSorangan: 'pun bojo',
		lemesBatur: 'tuang rayi',
		sources: ['arifin-2016-undak-usuk', 'mamikos-kalimat']
	},
	{
		id: 'umur',
		meaning: 'umur',
		loma: 'umur',
		lemesSorangan: 'umur',
		lemesBatur: 'yuswa',
		sources: ['arifin-2016-undak-usuk']
	},
	{
		id: 'tangan',
		meaning: 'tangan',
		loma: 'leungeun',
		lemesSorangan: 'leungeun',
		lemesBatur: 'panangan',
		sources: ['arifin-2016-undak-usuk']
	},
	{
		id: 'kepala',
		meaning: 'kepala',
		loma: 'sirah',
		lemesSorangan: 'sirah',
		lemesBatur: 'mastaka',
		note: 'Diperiksa 9 Desember 2026 (kamus-27). hibersunda menaruh *mastaka* di kolom loma pada baris bantal, *kajang*, *mastaka*. Wikipédia Sunda (*sirah* | *sirah* | *mastaka*) dan Wikikamus (*mastaka* hormat) menaruhnya untuk orang lain, jadi tabel benar.',
		sources: ['arifin-2016-undak-usuk']
	},
	{
		id: 'banyak',
		meaning: 'banyak',
		loma: 'loba, réa',
		lemesSorangan: 'seueur',
		lemesBatur: 'seueur',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'kecil',
		meaning: 'kecil',
		loma: 'leutik',
		lemesSorangan: 'alit',
		lemesBatur: 'alit',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'besar',
		meaning: 'besar',
		loma: 'gedé',
		lemesSorangan: 'gedé',
		lemesBatur: 'ageung',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'mahal',
		meaning: 'mahal',
		loma: 'mahal',
		lemesSorangan: 'awis',
		lemesBatur: 'awis',
		sources: ['arifin-2016-undak-usuk', 'haibunda-110']
	},
	{
		id: 'murah',
		meaning: 'murah',
		loma: 'murah',
		lemesSorangan: 'mirah',
		lemesBatur: 'mirah',
		sources: ['arifin-2016-undak-usuk', 'haibunda-110']
	},
	{
		id: 'susah',
		meaning: 'susah',
		loma: 'hésé',
		lemesSorangan: 'sesah',
		lemesBatur: 'sesah',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'sebentar',
		meaning: 'sebentar',
		loma: 'sakeudeung',
		lemesSorangan: 'sakedap',
		lemesBatur: 'sakedap',
		sources: ['arifin-2016-undak-usuk', 'haibunda-110']
	},
	{
		id: 'dengan',
		meaning: 'dengan, dan',
		loma: 'jeung, bareng',
		lemesSorangan: 'sareng',
		lemesBatur: 'sareng',
		sources: ['arifin-2016-undak-usuk']
	},
	{
		id: 'silakan',
		meaning: 'silakan',
		loma: 'geura, pék, heug',
		lemesSorangan: 'mangga',
		lemesBatur: 'mangga',
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'maaf',
		meaning: 'minta maaf',
		loma: 'hampura',
		lemesSorangan: 'hapunten',
		lemesBatur: 'hapunten',
		sources: ['arifin-2016-undak-usuk', 'wikivoyage-sunda']
	}
];
