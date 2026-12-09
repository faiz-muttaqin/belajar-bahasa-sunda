import type { GrammarPoint } from './types.js';

export const grammar: GrammarPoint[] = [
	{
		id: 'pola-dasar',
		title: 'Pola dasar kalimat: S-P-O-K',
		explanation:
			'Urutan kata bahasa Sunda pada dasarnya sama dengan bahasa Indonesia: subjek, predikat, objek, keterangan. Wikipedia menggolongkannya sebagai bahasa subjek-verba-objek. Kalimat nominal tidak memakai kata "adalah"; cukup taruh dua frasa berdampingan, sering dengan *téh* di antaranya. Jadi kalau kamu bisa menyusun kalimat Indonesia, ganti kata per kata dan tambahkan partikel.',
		pattern: 'S + P (+ O) (+ K)',
		examples: [
			{
				su: 'Kuring rék indit ka Bandung isukan.',
				id: 'Saya mau pergi ke Bandung besok.',
				literal: 'saya (S) mau pergi (P) ke Bandung (K) besok (K)',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Si Ujang keur saré di kamar.',
				id: 'Si Ujang sedang tidur di kamar.',
				literal: 'si Ujang (S) sedang tidur (P) di kamar (K)',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Kamari kuring ka Bandung meuli buku.',
				id: 'Kemarin saya ke Bandung beli buku.',
				literal: 'kemarin (K) saya (S) ke Bandung beli buku (P+O)',
				note: 'Dari Furihata 2019.'
			}
		],
		sources: ['wikipedia-sundanese', 'mamikos-kalimat', 'furihata-2019']
	},
	{
		id: 'topik-komentar',
		title: 'Topik + téh/mah + komentar',
		explanation:
			'Ciri khas percakapan Sunda: bagian awal kalimat (subjek atau keterangan) ditandai *téh* (topik yang sudah diketahui) atau *mah* (kontras). Partikel menempel di kanan frasa. Dalam bahasa Indonesia lisan ini mirip "Ini tuh ..." atau "Kalau saya sih ...". Kalimat tetap benar tanpa partikel, tetapi terdengar kaku. Lihat juga daftar partikel.',
		pattern: 'Topik + téh/mah + Komentar',
		examples: [
			{
				su: 'Ieu téh perkara kadua.',
				id: 'Ini tuh perkara kedua.',
				literal: 'ini TÉH perkara kedua',
				note: 'Dari Furihata 2019 (mengutip Iskandarwassid 1989).'
			},
			{
				su: 'Perkara kadua ieu téh.',
				id: 'Perkara kedua ini tuh.',
				literal: 'perkara kedua ini TÉH',
				note: 'Furihata 2019: urutan predikat-subjek juga mungkin, topik + *téh* pindah ke akhir.'
			},
			{
				su: 'Harita téh hujan.',
				id: 'Waktu itu tuh hujan.',
				literal: 'waktu itu TÉH hujan',
				note: 'Furihata 2019 memakai "*harita téh/mah*" sebagai keterangan waktu bertopik; komentar "hujan" disusun.'
			}
		],
		sources: ['furihata-2019', 'kurniawan-2013']
	},
	{
		id: 'kalimat-tanya',
		title: 'Kata tanya',
		explanation:
			'Kata tanya bisa di awal atau di akhir seperti bahasa Indonesia lisan. *naon* = apa, *saha* = siapa, *iraha* = kapan, di mana = di mana, *ka mana* = ke mana, *ti mana* = dari mana, *kumaha* = bagaimana, *sabaraha* = berapa, *naha* / *kunaon* = kenapa, mana = yang mana. Pertanyaan ya/tidak bisa dibuka dengan *dupi* (lemes) atau *ari*, atau cukup dengan intonasi. Hati-hati: "*kapan*" Sunda berarti "kan", bukan "kapan?".',
		pattern: 'Kata tanya + P ... ? / P + kata tanya ?',
		examples: [
			{
				su: 'Badé ka mana?',
				id: 'Mau ke mana?',
				literal: 'mau (lemes) ke mana',
				note: 'Dari HaiBunda.'
			},
			{
				su: 'Saha anu badé ngiring ka pasar?',
				id: 'Siapa yang mau ikut ke pasar?',
				literal: 'siapa yang mau ikut ke pasar',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Sabaraha hargana?',
				id: 'Berapa harganya?',
				literal: 'berapa harganya',
				note: 'Dari HaiBunda.'
			},
			{
				su: 'Naha bet telat pisan datang téh?',
				id: 'Kenapa kok terlambat sekali datangnya?',
				literal: 'kenapa kok telat sekali datang TÉH',
				note: 'Dari Mamikos. *bet* = "kok".'
			}
		],
		sources: ['haibunda-110', 'mamikos-kalimat', 'wikipedia-sundanese']
	},
	{
		id: 'negasi',
		title: 'Negasi: teu, henteu, lain, ulah/tong, can, moal, embung',
		explanation:
			'*teu* / *henteu* = tidak (kata kerja dan sifat). *lain* (lemes: *sanés*) = bukan (kata benda). *ulah* atau *tong* = jangan. *can* / *tacan* (lemes: *teu acan*) = belum. *moal* = tidak akan. *embung* (lemes: *alim*) = tidak mau. Jangan memakai *lain* untuk kata kerja: "*teu dahar*" (tidak makan), bukan "*lain dahar*", kecuali untuk mengoreksi ("*lain dahar*, *tapi nginum*").',
		pattern: 'teu/henteu + P ; lain + nomina ; ulah/tong + P',
		examples: [
			{
				su: 'Abdi teu tiasa dongkap.',
				id: 'Saya tidak bisa datang.',
				literal: 'saya tidak bisa datang (lemes)',
				note: 'Diadaptasi dari Mamikos ("*pun bojo teu tiasa dongkap*").'
			},
			{
				su: 'Asep mah kuliah di UGM, lain di UNY.',
				id: 'Asep kuliah di UGM, bukan di UNY.',
				literal: 'Asep MAH kuliah di UGM, bukan di UNY',
				note: 'Dari Mojok.'
			},
			{
				su: 'Ulah poho mawa payung, bisi hujan.',
				id: 'Jangan lupa bawa payung, takut hujan.',
				literal: 'jangan lupa bawa payung, kalau-kalau hujan',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Naha Ibu téh teu acan tuang?',
				id: 'Kenapa Ibu belum makan?',
				literal: 'kenapa Ibu TÉH belum makan (lemes)',
				note: 'Dari Mamikos.'
			}
		],
		sources: ['wikipedia-sundanese', 'mamikos-kalimat', 'mojok-partikel', 'haibunda-110']
	},
	{
		id: 'aspek',
		title: 'Penanda waktu dan aspek',
		explanation:
			'Kata kerja Sunda tidak berubah bentuk menurut waktu; seperti bahasa Indonesia, dipakai kata bantu di depan kata kerja. *keur* (lemes: *nuju*) = sedang; *geus* (lemes: *parantos*/*atos*) = sudah; *rék* / *arék* (lemes: *badé*) = mau, akan; *can* / *tacan* = belum; *kakara* (lemes: *nembé*) = baru saja; *kungsi* (lemes: *kantos*) = pernah; *bakal* = akan.',
		pattern: 'S + (keur/geus/rék/can) + P',
		examples: [
			{
				su: 'Nuju naon?',
				id: 'Sedang apa?',
				literal: 'sedang (lemes) apa',
				note: 'Dari HaiBunda; versi loma "*keur naon*?".'
			},
			{
				su: 'Manéh geus manggihan konci motor?',
				id: 'Kamu sudah menemukan kunci motor?',
				literal: 'kamu sudah menemukan kunci motor',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Abdi badé wangsul tabuh opat sonten.',
				id: 'Saya mau pulang jam empat sore.',
				literal: 'saya mau pulang jam empat sore (lemes)',
				note: 'Dari Mamikos.'
			}
		],
		sources: ['arifin-2016-undak-usuk', 'mamikos-kalimat', 'haibunda-110']
	},
	{
		id: 'prefiks-nasal',
		title: 'Prefiks nasal N- (kata kerja aktif)',
		explanation:
			'Mirip me- dalam bahasa Indonesia. Huruf awal kata dasar berubah: t menjadi n (*tutup*, *nutup*), c dan s menjadi ny (*cokot*, *nyokot*; *sisi*, *nyisi*), p dan b menjadi m (*pacul*, *macul*; *bawa*, *mawa*), k menjadi ng (*karang*, *ngarang*). Kata dasar berawalan vokal mendapat ng- (*inum*, *nginum*). Kata berawalan d, g, h, j, l dan w biasanya mendapat nga- (*degung*, *ngadegung*; *wuluku*, *ngawuluku*). Sumber berbeda soal huruf lain: Wikipédia Sunda "Rarangkén N-" memasukkan b, m, n dan y ke nga- dan menyebut b lebih sering menjadi ngab- (*balik*, *ngabalik*) daripada m- (*baca*, *maca*); w kadang ng- (*wétan*, *ngétan*) tetapi lebih sering ngaw-. Wikipedia Inggris memasukkan r. Pahami huruf b dan w lewat contoh. Beberapa kata kerja umum tidak memakai prefiks (*dahar*, *diuk*).',
		pattern: 'N- + kata dasar',
		examples: [
			{ su: 'cokot, nyokot', id: 'ambil, mengambil', note: 'Dari Denafri dkk. 2019.' },
			{ su: 'bawa, mawa', id: 'bawa, membawa', note: 'Dari Denafri dkk. 2019.' },
			{ su: 'inum, nginum', id: 'minum, meminum', note: 'Dari Wikipedia.' },
			{
				su: 'Déngékeun, aya sora anjing ngagogog!',
				id: 'Dengarkan, ada suara anjing menggonggong!',
				literal: 'dengarkan, ada suara anjing NGA-gogog',
				note: 'Dari Mamikos.'
			}
		],
		sources: ['wikipedia-sundanese', 'denafri-2019-afiks', 'mamikos-kalimat', 'kuliah-wiki-rk-n']
	},
	{
		id: 'di-ka',
		title: 'Pasif di- ... ku, dan ka- (tidak sengaja)',
		explanation:
			'di- membentuk pasif seperti bahasa Indonesia; pelaku ditandai *ku* (= oleh). ka- membentuk pasif tidak sengaja, mirip ter- (*katincak* = terinjak). Dalam percakapan, kalimat pasif dengan di- sangat sering dipakai untuk perintah halus: "*Mangga dileueut*" = silakan diminum.',
		pattern: 'S + di-P + ku + pelaku ; S + ka-P',
		examples: [
			{
				su: 'dibantun ku abdi',
				id: 'dibawa oleh saya',
				literal: 'DI-bawa KU saya',
				note: 'Dari Wikipedia.'
			},
			{ su: 'tincak, katincak', id: 'injak, terinjak', note: 'Dari Denafri dkk. 2019.' },
			{
				su: 'Mangga dileueut heula cikopina.',
				id: 'Silakan diminum dulu kopinya.',
				literal: 'silakan DI-minum dulu kopinya',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Ulah ngomong tarik teuing, bisi kadéngéun.',
				id: 'Jangan bicara terlalu keras, takut kedengaran.',
				literal: 'jangan bicara keras terlalu, kalau-kalau KA-dengar-EUN',
				note: 'Dari Mamikos.'
			}
		],
		sources: ['wikipedia-sundanese', 'denafri-2019-afiks', 'mamikos-kalimat']
	},
	{
		id: 'keun-an-pang',
		title: 'Akhiran -keun, -an, dan pang-...-keun',
		explanation:
			'-keun mirip -kan Indonesia (*sumputkeun* = sembunyikan, *candakkeun* = ambilkan). -an mirip -i atau menandai tindakan berulang/benda (*caian* = airi). pang- + -keun berarti "tolong lakukan untuk saya" (*pangmeserkeun* = tolong belikan). Catatan: Denafri dkk. 2019 menyebut -an membentuk kata kerja aktif dan -keun membentuk perintah; glos ini sebagian berbeda dari sumber lain, jadi pahami lewat contoh.',
		pattern: 'kata dasar + -keun/-an ; pang- + kata kerja + -keun',
		examples: [
			{ su: 'candak, candakkeun', id: 'ambil, ambilkan', note: 'Dari Denafri dkk. 2019.' },
			{
				su: 'Pang meserkeun uyah sakedik di warung.',
				id: 'Tolong belikan garam sedikit di warung.',
				literal: 'PANG-beli-KEUN garam sedikit di warung',
				note: 'Dari Mamikos (ditulis terpisah, biasanya disambung: *pangmeserkeun*).'
			},
			{
				su: 'Cing atuh candakkeun baskom anu di dapur.',
				id: 'Coba tolong ambilkan baskom yang di dapur.',
				literal: 'coba ATUH ambil-KEUN baskom yang di dapur',
				note: 'Dari Mamikos.'
			}
		],
		sources: ['denafri-2019-afiks', 'mamikos-kalimat']
	},
	{
		id: 'ka-an',
		title: 'Konfiks ka-...-an (kena, kelewat)',
		explanation:
			'ka-...-an sering berarti "terkena" atau "kelewat", mirip ke-...-an Indonesia: *kahujanan* = kehujanan, *kabeurangan* = kesiangan, *katiisan* = kedinginan. Wikipédia Sunda "Rarangkén ka--an" memuat tiga makna utama: kata benda abstrak (*kaéndahan*, *kageulisan*), tempat atau wilayah (*kacamatan*, *kabupatén*) dan kata kerja atau sifat "tidak sengaja" (*kakotoran*, *kacopétan*, *kapeutingan*, *kabeurangan*, *katiisan*). Padanan Indonesia (kesiangan, kedinginan) adalah terjemahan kami, bukan kutipan.',
		pattern: 'ka- + kata dasar + -an',
		examples: [
			{
				su: 'Kuring kahujanan di jalan.',
				id: 'Saya kehujanan di jalan.',
				literal: 'saya KA-hujan-AN di jalan',
				note: 'Contoh disusun; perlu cek.'
			},
			{
				su: 'Hapunten, abdi kabeurangan.',
				id: 'Maaf, saya kesiangan.',
				literal: 'maaf, saya KA-beurang-AN (beurang = siang)',
				note: 'Kalimat disusun; *kabeurangan* ada di daftar Wikipédia Sunda "Rarangkén ka--an" (*kasiangan* tidak ada di sumber).'
			}
		],
		sources: ['denafri-2019-afiks', 'kuliah-wiki-rk-ka-an']
	},
	{
		id: 'sa-pang-banding',
		title: 'sa-, pang- (paling) dan perbandingan',
		explanation:
			'sa- = satu atau se- (*sarawu* = segenggam, *saimah* = serumah, *sapoé* = sehari). Superlatif memakai pang- + kata sifat + -na: *panggedéna* = paling besar. Perbandingan: *leuwih* ... *ti* ... (lemes: *langkung* ... *ti* ...) = lebih ... dari ...; *sarua* = sama.',
		pattern: 'leuwih + sifat + ti + pembanding ; pang- + sifat + -na',
		examples: [
			{
				su: 'Di mana toko buku anu panggedéna?',
				id: 'Di mana toko buku yang paling besar?',
				literal: 'di mana toko buku yang PANG-besar-NA',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Aing téa atuh, urusan mawa motor mah pangjagona.',
				id: 'Aku dong, urusan bawa motor paling jago.',
				literal: '... PANG-jago-NA',
				note: 'Dari wisatajabar.'
			},
			{
				su: 'Bandung leuwih tiis ti batan Jakarta.',
				id: 'Bandung lebih sejuk daripada Jakarta.',
				literal: 'Bandung LEUWIH sejuk TI BATAN Jakarta',
				note: 'Contoh disusun; *leuwih*/*langkung* dari Arifin 2016.'
			},
			{ su: 'sa- + rawu = sarawu', id: 'segenggam', note: 'Dari Denafri dkk. 2019.' }
		],
		sources: [
			'mamikos-kalimat',
			'wisatajabar-mah-teh-tea',
			'arifin-2016-undak-usuk',
			'denafri-2019-afiks'
		]
	},
	{
		id: 'jamak-ar',
		title: 'Jamak dengan sisipan -ar- / -al-',
		explanation:
			'Bahasa Sunda menandai jamak (pelaku atau sifat yang banyak) dengan sisipan -ar- setelah konsonan pertama, bukan dengan pengulangan seperti bahasa Indonesia. *budak* = anak, *barudak* = anak-anak. Sisipan menjadi -al- jika kata dasar berawalan l (*lieur*, *lalieur*), berakhir r (*bageur*, *balageur*; *dahar*, *dalahar*) atau memuat gugus konsonan dengan r seperti br, tr, kr, pr (*gombrang*, *galombrang*). Bila r berada di awal suku kata berikutnya, tetap -ar- (*curiga*, *caruriga*, bukan *caluriga*; *kuru*, *karuru*). Pada kata berawalan vokal, ar- menjadi awalan (*alus*, *aralus*; *asup*, *arasup*).',
		pattern: 'K + ar + sisa kata',
		examples: [
			{
				su: 'budak, barudak',
				id: 'anak, anak-anak',
				note: 'Dari Wikipedia dan Denafri dkk. 2019.'
			},
			{
				su: 'Jalma-jalma di dieu karuru kabéh.',
				id: 'Orang-orang di sini kurus-kurus semua.',
				literal: 'orang-orang di sini k-AR-uru semua',
				note: 'Dari Wahya dkk. 2021 (*kuru*, *karuru*).'
			},
			{ su: 'dahar, dalahar', id: 'makan (banyak orang)', note: 'Dari Denafri dkk. 2019.' },
			{
				su: 'Hayu barudak, urang dahar!',
				id: 'Ayo anak-anak, kita makan!',
				note: 'Contoh disusun; perlu cek.'
			}
		],
		sources: ['wikipedia-sundanese', 'denafri-2019-afiks', 'wahya-2021-fatis', 'kuliah-wiki-rk-ar']
	},
	{
		id: 'na-nu',
		title: 'Akhiran -na (milik, "nya") dan nu / anu (yang)',
		explanation:
			'-na sama dengan -nya Indonesia: *imahna* = rumahnya, *ngaranna* = namanya, *hargana* = harganya. Juga untuk "si X-nya": *Asepna aya*? = Asepnya ada? *nu* atau *anu* = yang. Jangan menulis -nya dalam bahasa Sunda; "*nya*" adalah partikel "ya".',
		pattern: 'nomina + -na ; nomina + nu/anu + keterangan',
		examples: [
			{
				su: 'Sabaraha hargana?',
				id: 'Berapa harganya?',
				literal: 'berapa harga-NA',
				note: 'Dari HaiBunda.'
			},
			{
				su: 'Pék candak buku nu éta di méja!',
				id: 'Silakan ambil buku yang itu di meja!',
				literal: 'silakan ambil buku NU itu di meja',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Namina saha?',
				id: 'Namanya siapa?',
				literal: 'nama-NA siapa',
				note: 'Dari HaiBunda (*nami* + -na, bunyi peralihan menjadi *namina*).'
			}
		],
		sources: ['haibunda-110', 'mamikos-kalimat', 'denafri-2019-afiks']
	},
	{
		id: 'penghubung',
		title: 'Kata penghubung dalam kalimat majemuk',
		explanation:
			'*jeung* (lemes: *sareng*) = dan, dengan; *tapi* (lemes: *nanging*) = tetapi; *sabab* / *lantaran* (lemes: *margi*) = sebab; *lamun* / *mun* (lemes: *upami*) = kalau; *sanggeus* (lemes: *saparantos*) = sesudah; *saméméh* (lemes: *sateuacan*) = sebelum; *nalika* / *basa* = ketika; *sangkan* / *supaya* (lemes: *supados*) = supaya; *bisi* (lemes: *bilih*) = kalau-kalau, takut; *atawa* (lemes: *atanapi*) = atau. Klausa syarat sering ditutup *mah*: "*Lamun hujan mah*, ...".',
		pattern: 'Klausa 1 + penghubung + Klausa 2',
		examples: [
			{
				su: 'Gentos heula acukna, bilih tiris.',
				id: 'Ganti dulu bajunya, takut kedinginan.',
				literal: 'ganti dulu bajunya, BILIH kedinginan',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Upami anjeun hoyong pinter, kedah tiasa diajar.',
				id: 'Kalau Anda ingin pintar, harus bisa belajar.',
				literal: 'UPAMI Anda ingin pintar, harus bisa belajar',
				note: 'Diadaptasi dari detikJabar.'
			},
			{
				su: 'Kudu bareng euy, ngetepelna.',
				id: 'Harus bersama-sama, dong, mengetapelnya.',
				note: 'Dari Wahya 2019: *bareng* = bersama.'
			},
			{
				su: 'Saé nu mana? Nu héjo atanapi nu beureum?',
				id: 'Bagus yang mana? Yang hijau atau yang merah?',
				literal: '... yang hijau ATANAPI yang merah',
				note: 'Dari detikJabar.'
			}
		],
		sources: [
			'arifin-2016-undak-usuk',
			'wikipedia-sundanese',
			'mamikos-kalimat',
			'detik-lemes-30',
			'wahya-2019-euy'
		]
	},
	{
		id: 'perintah-ajakan',
		title: 'Perintah, ajakan, dan permintaan sopan',
		explanation:
			'Perintah dibuat lebih lembut dengan kata pembuka dan penutup: *geura* (cepat, segera), *cing*/*cik* (coba), *hayu* (ayo), *mangga* (silakan, lemes), *heula* (dulu), *atuh* (dong). Bentuk pasif di- juga terasa lebih sopan daripada perintah langsung. Untuk meminta tolong ke orang yang dihormati: "*Punten*, ..." di depan.',
		pattern: '(geura/cing/hayu/mangga) + P + (heula/atuh)',
		examples: [
			{
				su: 'Geura tutup panto, loba nyamuk!',
				id: 'Cepat tutup pintu, banyak nyamuk!',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Punten, tolong pang ngadamelkeun téh manis.',
				id: 'Maaf, tolong buatkan teh manis.',
				literal: 'permisi, tolong PANG-buat-KEUN teh manis',
				note: 'Dari Mamikos. Di sini *téh* = minuman teh, bukan partikel.'
			},
			{
				su: 'Mangga calik heula di dieu.',
				id: 'Silakan duduk dulu di sini.',
				note: 'Dari Mamikos.'
			}
		],
		sources: ['mamikos-kalimat', 'detik-lemes-30']
	}
];
