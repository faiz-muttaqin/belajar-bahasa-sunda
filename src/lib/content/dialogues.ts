import type { Dialogue } from './types.js';

/**
 * Dialogues were composed for this site from the vocabulary, speech levels and
 * particle functions in the cited sources. They are not quoted from a corpus and
 * must be checked by a native speaker before being treated as natural speech.
 */
const COMPOSED = 'Disusun untuk latihan, bukan kutipan percakapan nyata.';

export const dialogues: Dialogue[] = [
	{
		id: 'tetangga',
		title: 'Menyapa tetangga di pagi hari',
		situation: `Rina (muda) bertemu Bu Euis, tetangga yang lebih tua, di depan rumah. Rina memakai lemes; Bu Euis membalas lebih santai. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Rina',
				su: 'Wilujeng énjing, Bu. Badé angkat ka mana?',
				id: 'Selamat pagi, Bu. Mau pergi ke mana?',
				note: '*angkat* (lemes *keur batur*) karena yang pergi Bu Euis.'
			},
			{
				speaker: 'Bu Euis',
				su: 'Ieu, badé ka pasar, Néng. Néng badé ka mana?',
				id: 'Ini, mau ke pasar, Neng. Neng mau ke mana?'
			},
			{
				speaker: 'Rina',
				su: 'Abdi mah badé ka kantor, Bu.',
				id: 'Kalau saya sih mau ke kantor, Bu.',
				note: '*mah*: membandingkan tujuan Rina dengan tujuan Bu Euis.'
			},
			{
				speaker: 'Bu Euis',
				su: 'Oh muhun. Kumaha damang? Geuning tos lami teu tepang.',
				id: 'Oh iya. Apa kabar? Ternyata sudah lama tidak ketemu.',
				note: '*geuning* = ternyata (baru sadar).'
			},
			{
				speaker: 'Rina',
				su: 'Pangéstu, Bu. Ibu kumaha, damang?',
				id: 'Baik, Bu. Ibu bagaimana, sehat?',
				note: '*Pangéstu* untuk diri sendiri, *damang* untuk orang lain.'
			},
			{
				speaker: 'Bu Euis',
				su: 'Alhamdulillah, damang. Nya atuh, sing lancar di kantor.',
				id: 'Alhamdulillah, sehat. Ya sudah, semoga lancar di kantor.',
				note: '*nya atuh* = ya sudah (menutup obrolan).'
			},
			{
				speaker: 'Rina',
				su: 'Hatur nuhun, Bu. Mangga, abdi tipayun.',
				id: 'Terima kasih, Bu. Mari, saya duluan.',
				note: '*mangga* juga dipakai untuk pamit.'
			}
		],
		sources: [
			'mamikos-kalimat',
			'detik-lemes-30',
			'arifin-2016-undak-usuk',
			'haibunda-110',
			'wiktionary-geuning'
		]
	},
	{
		id: 'kenalan',
		title: 'Kenalan dengan teman baru',
		situation: `Dua mahasiswa seumuran berkenalan di kampus di Bandung. Loma, akrab. ${COMPOSED}`,
		register: 'loma',
		lines: [
			{
				speaker: 'Dodi',
				su: 'Hai, anyar di dieu nya? Ngaran urang Dodi.',
				id: 'Hai, baru di sini ya? Nama saya Dodi.',
				note: '*urang* = saya (loma santai), bisa juga berarti kita.'
			},
			{
				speaker: 'Sinta',
				su: 'Enya, urang Sinta. Ti Jakarta.',
				id: 'Iya, saya Sinta. Dari Jakarta.'
			},
			{
				speaker: 'Dodi',
				su: 'Oh, ti Jakarta. Geus bisa basa Sunda?',
				id: 'Oh, dari Jakarta. Sudah bisa bahasa Sunda?'
			},
			{
				speaker: 'Sinta',
				su: 'Saeutik-saeutik mah bisa. Tapi sok bingung ku "téh" jeung "mah".',
				id: 'Sedikit-sedikit sih bisa. Tapi suka bingung sama "téh" dan "mah".',
				note: '*mah*: "kalau sedikit-sedikit sih (bisa), tapi..."; *sok* = suka/sering.'
			},
			{
				speaker: 'Dodi',
				su: 'Hahaha, gampang atuh. Engké ku urang diajarkeun.',
				id: 'Hahaha, gampang kok. Nanti saya ajarin.',
				note: 'Pasif di-...-keun dengan *ku*: "nanti oleh saya diajarkan".'
			},
			{
				speaker: 'Sinta',
				su: 'Nuhun pisan. Ari manéh asli Bandung?',
				id: 'Makasih banget. Kalau kamu asli Bandung?',
				note: '*ari* = kalau (membuka topik baru).'
			},
			{
				speaker: 'Dodi',
				su: 'Lain, urang mah ti Garut.',
				id: 'Bukan, kalau saya sih dari Garut.',
				note: '*lain* + *mah*: mengoreksi dugaan.'
			}
		],
		sources: ['wikipedia-sundanese', 'kurniawan-2013', 'haibunda-110', 'mamikos-kalimat']
	},
	{
		id: 'pasar',
		title: 'Tawar-menawar di pasar',
		situation: `Pembeli muda menawar jeruk ke pedagang ibu-ibu. Pembeli memakai lemes campur sedeng, umum di pasar. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Pembeli',
				su: 'Punten, Bu. Sabaraha ieu jerukna sakilo?',
				id: 'Permisi, Bu. Berapa jeruknya sekilo?',
				note: '*-na* = -nya.'
			},
			{
				speaker: 'Pedagang',
				su: 'Dua puluh rébu, Néng. Amis pisan ieu mah.',
				id: 'Dua puluh ribu, Neng. Yang ini sih manis banget.',
				note: '*ieu mah*: menonjolkan barang ini dibanding yang lain.'
			},
			{
				speaker: 'Pembeli',
				su: 'Awis teuing atuh, Bu. Lima welas rébu nya?',
				id: 'Kemahalan dong, Bu. Lima belas ribu ya?',
				note: '*teuing* = terlalu; *atuh* = dong.'
			},
			{
				speaker: 'Pedagang',
				su: 'Teu kénging, Néng. Dalapan welas wé.',
				id: 'Tidak boleh, Neng. Delapan belas saja.',
				note: '*wé* = saja.'
			},
			{
				speaker: 'Pembeli',
				su: 'Upami mésér dua kilo, tiasa tilu puluh lima?',
				id: 'Kalau beli dua kilo, bisa tiga puluh lima?',
				note: '*mésér* = beli (lemes untuk diri sendiri).'
			},
			{
				speaker: 'Pedagang',
				su: 'Nya enggeus, mangga. Dua kilo nya.',
				id: 'Ya sudah, silakan. Dua kilo ya.'
			},
			{ speaker: 'Pembeli', su: 'Hatur nuhun, Bu.', id: 'Terima kasih, Bu.' },
			{
				speaker: 'Pedagang',
				su: 'Sami-sami. Sing sering ka dieu nya!',
				id: 'Sama-sama. Sering-sering ke sini ya!'
			}
		],
		sources: ['wikivoyage-sunda', 'arifin-2016-undak-usuk', 'haibunda-110', 'detik-lemes-30']
	},
	{
		id: 'tanya-jalan',
		title: 'Bertanya jalan',
		situation: `Pendatang bertanya arah stasiun ke laki-laki yang tidak dikenal. Lemes karena orang asing. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Pendatang',
				su: 'Punten, Kang, badé naros. Upami ka setatsion ka palih mana?',
				id: 'Permisi, Mas, mau tanya. Kalau ke stasiun ke sebelah mana?',
				note: '*naros* = bertanya (lemes untuk diri sendiri).'
			},
			{
				speaker: 'Akang',
				su: 'Mangga. Ti dieu lempeng waé, teras méngkol ka kénca di parapatan.',
				id: 'Silakan. Dari sini lurus saja, terus belok ke kiri di perempatan.'
			},
			{
				speaker: 'Pendatang',
				su: 'Tebih kénéh, Kang?',
				id: 'Masih jauh, Mas?',
				note: '*kénéh* = masih.'
			},
			{
				speaker: 'Akang',
				su: 'Henteu, caket. Paling ogé lima menit leumpang.',
				id: 'Tidak, dekat. Paling juga lima menit jalan kaki.'
			},
			{
				speaker: 'Pendatang',
				su: 'Oh, caket geuning. Hatur nuhun, Kang.',
				id: 'Oh, ternyata dekat. Terima kasih, Mas.',
				note: '*geuning* = ternyata.'
			},
			{ speaker: 'Akang', su: 'Sami-sami. Ati-ati di jalan.', id: 'Sama-sama. Hati-hati di jalan.' }
		],
		sources: ['mamikos-kalimat', 'arifin-2016-undak-usuk', 'wiktionary-geuning']
	},
	{
		id: 'telepon',
		title: 'Menelepon ke rumah teman',
		situation: `Dani menelepon rumah temannya Asep; yang mengangkat ibunya Asep. Lemes. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Dani',
				su: 'Halo, assalamualaikum. Punten, leres ieu bumina Asep?',
				id: 'Halo, assalamualaikum. Permisi, benar ini rumahnya Asep?',
				note: '*bumi* = rumah (lemes untuk orang lain).'
			},
			{
				speaker: 'Ibu',
				su: 'Waalaikumsalam, muhun leres. Ti saha ieu?',
				id: 'Waalaikumsalam, iya benar. Dari siapa ini?'
			},
			{
				speaker: 'Dani',
				su: 'Abdi Dani, réréncangan Asep. Asepna aya, Bu?',
				id: 'Saya Dani, temannya Asep. Asepnya ada, Bu?'
			},
			{
				speaker: 'Ibu',
				su: 'Asepna nuju ka luar. Aya naon kitu?',
				id: 'Asepnya sedang keluar. Ada apa memangnya?',
				note: 'Ibu tidak memakai *angkat* (lemes *keur batur*) untuk anaknya sendiri; keluarga sendiri diperlakukan seperti diri sendiri.'
			},
			{
				speaker: 'Dani',
				su: 'Mung badé nitip wartos, énjing téh rapat tabuh dalapan.',
				id: 'Cuma mau titip pesan, besok tuh rapat jam delapan.',
				note: '*téh* menandai "besok" sebagai topik, bukan minuman.'
			},
			{
				speaker: 'Ibu',
				su: 'Oh muhun, engké ku Ibu diwartosan.',
				id: 'Oh iya, nanti Ibu kasih tahu.'
			},
			{
				speaker: 'Dani',
				su: 'Hatur nuhun, Bu. Wilujeng siang.',
				id: 'Terima kasih, Bu. Selamat siang.'
			}
		],
		sources: ['mamikos-kalimat', 'arifin-2016-undak-usuk', 'kurniawan-2013']
	},
	{
		id: 'bertamu',
		title: 'Bertamu ke rumah orang tua teman',
		situation: `Rina datang ke rumah Pak Haji, disambut istrinya. Sangat lemes. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{ speaker: 'Rina', su: 'Sampurasun!', id: 'Permisi! (salam bertamu)' },
			{
				speaker: 'Ibu',
				su: 'Rampés! Saha nya? Oh, Néng Rina. Mangga lebet.',
				id: 'Silakan! Siapa ya? Oh, Neng Rina. Silakan masuk.'
			},
			{
				speaker: 'Rina',
				su: 'Hatur nuhun, Bu. Pa Haji aya?',
				id: 'Terima kasih, Bu. Pak Haji ada?'
			},
			{
				speaker: 'Ibu',
				su: 'Aya, nuju di tukang. Mangga calik heula.',
				id: 'Ada, sedang di belakang. Silakan duduk dulu.'
			},
			{
				speaker: 'Ibu',
				su: 'Badé ngaleueut naon, Néng? Cikopi atanapi téh?',
				id: 'Mau minum apa, Neng? Kopi atau teh?',
				note: 'Di sini *téh* = minuman teh. Bandingkan partikel *téh*.'
			},
			{ speaker: 'Rina', su: 'Teu kedah répot-répot, Bu.', id: 'Tidak usah repot-repot, Bu.' },
			{ speaker: 'Ibu', su: 'Ah, teu nanaon. Sakedap nya.', id: 'Ah, tidak apa-apa. Sebentar ya.' },
			{
				speaker: 'Rina',
				su: 'Mangga, Bu. Hatur nuhun.',
				id: 'Baik, Bu. Terima kasih.',
				note: '*mangga* = baiklah (menyetujui).'
			}
		],
		sources: ['wikivoyage-sunda', 'arifin-2016-undak-usuk', 'mamikos-kalimat', 'wiktionary-teh']
	},
	{
		id: 'ojek',
		title: 'Naik ojek',
		situation: `Penumpang muda dan tukang ojek. Campuran sopan santai: Akang/Néng, loma ringan. ${COMPOSED}`,
		register: 'loma',
		lines: [
			{ speaker: 'Penumpang', su: 'Kang, ka alun-alun sabaraha?', id: 'Mas, ke alun-alun berapa?' },
			{ speaker: 'Ojek', su: 'Dua puluh rébu, Néng.', id: 'Dua puluh ribu, Neng.' },
			{
				speaker: 'Penumpang',
				su: 'Lima welas wé atuh, deukeut ieu mah.',
				id: 'Lima belas aja dong, ini sih dekat.',
				note: '*wé atuh* = aja dong; *ieu mah* = kalau ini sih.'
			},
			{ speaker: 'Ojek', su: 'Nya geus, hayu. Ieu hélmna.', id: 'Ya sudah, ayo. Ini helmnya.' },
			{
				speaker: 'Penumpang',
				su: 'Kang, ulah gancang teuing nya.',
				id: 'Mas, jangan terlalu kencang ya.'
			},
			{
				speaker: 'Ojek',
				su: 'Siap. Macét geuning di hareup.',
				id: 'Siap. Ternyata macet di depan.'
			},
			{
				speaker: 'Penumpang',
				su: 'Eureun di dieu wé, Kang. Ieu artosna.',
				id: 'Berhenti di sini aja, Mas. Ini uangnya.',
				note: '*artos* = uang (lemes), sopan ke orang yang melayani.'
			},
			{ speaker: 'Ojek', su: 'Nuhun, Néng.', id: 'Makasih, Neng.' }
		],
		sources: ['haibunda-110', 'arifin-2016-undak-usuk', 'wiktionary-geuning']
	},
	{
		id: 'makan-teman',
		title: 'Makan bareng teman',
		situation: `Dua sahabat sekantor mau makan siang. Loma penuh partikel. ${COMPOSED}`,
		register: 'loma',
		lines: [
			{
				speaker: 'Ujang',
				su: 'Euy, lapar yeuh. Dahar yu!',
				id: 'Woi, lapar nih. Makan yuk!',
				note: '*euy* di awal = panggilan akrab.'
			},
			{ speaker: 'Asep', su: 'Hayu atuh. Rék dahar di mana?', id: 'Ayo dong. Mau makan di mana?' },
			{
				speaker: 'Ujang',
				su: 'Ka warung Bu Iyah wé, sambelna lada pisan.',
				id: 'Ke warung Bu Iyah aja, sambalnya pedas banget.',
				note: '*lada* = pedas.'
			},
			{
				speaker: 'Asep',
				su: 'Ah, ulah nu lada teuing, beuteung kuring keur teu ngeunah.',
				id: 'Ah, jangan yang terlalu pedas, perut saya lagi nggak enak.'
			},
			{
				speaker: 'Ujang',
				su: 'Nya geus, manéh mah mesen nu teu lada wé.',
				id: 'Ya sudah, kamu sih pesan yang nggak pedas aja.',
				note: '*manéh mah*: kontras, "kalau kamu sih".'
			},
			{
				speaker: 'Asep',
				su: 'Ayeuna kuring nu mayar, da kamari mah manéh.',
				id: 'Sekarang saya yang bayar, soalnya kemarin kan kamu.',
				note: '*da* = soalnya; *kamari mah* = kalau kemarin (kontras dengan sekarang).'
			},
			{ speaker: 'Ujang', su: 'Heueuh, nuhun euy!', id: 'Iya, makasih ya!' }
		],
		sources: ['wahya-2019-euy', 'mamikos-kalimat', 'kurniawan-2013', 'mojok-partikel']
	},
	{
		id: 'izin-maaf',
		title: 'Minta maaf dan izin ke atasan',
		situation: `Karyawan muda datang terlambat lalu minta izin ke atasan yang lebih tua. Lemes. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Karyawan',
				su: 'Punten, Pa. Hapunten abdi telat.',
				id: 'Permisi, Pak. Maaf saya terlambat.'
			},
			{ speaker: 'Atasan', su: 'Kunaon kitu?', id: 'Kenapa memangnya?' },
			{
				speaker: 'Karyawan',
				su: 'Tadi di jalan macét pisan, Pa. Kahujanan deuih.',
				id: 'Tadi di jalan macet sekali, Pak. Kehujanan pula.',
				note: '*deuih* = juga, pula (perlu cek ejaan).'
			},
			{
				speaker: 'Atasan',
				su: 'Nya teu nanaon. Mangga calik.',
				id: 'Ya tidak apa-apa. Silakan duduk.'
			},
			{
				speaker: 'Karyawan',
				su: 'Pa, punten, énjing abdi badé widi. Aya kaperluan kulawarga.',
				id: 'Pak, maaf, besok saya mau izin. Ada keperluan keluarga.',
				note: '*widi* = izin (lemes, Arifin 2016).'
			},
			{
				speaker: 'Atasan',
				su: 'Oh muhun, mangga. Ulah hilap padamelanana diréngsékeun heula.',
				id: 'Oh iya, silakan. Jangan lupa pekerjaannya diselesaikan dulu.'
			},
			{
				speaker: 'Karyawan',
				su: 'Muhun, Pa. Hatur nuhun pisan.',
				id: 'Baik, Pak. Terima kasih banyak.'
			}
		],
		sources: ['arifin-2016-undak-usuk', 'wikivoyage-sunda', 'detik-lemes-30']
	},
	{
		id: 'whatsapp',
		title: 'Chat WhatsApp santai',
		situation: `Dua teman dekat merencanakan jalan-jalan ke Lembang lewat chat. Sangat loma. ${COMPOSED}`,
		register: 'loma',
		lines: [
			{
				speaker: 'Dodi',
				su: 'Bro, isukan jadi ka Lembang teu?',
				id: 'Bro, besok jadi ke Lembang nggak?'
			},
			{ speaker: 'Rian', su: 'Jadi atuh. Jam sabaraha?', id: 'Jadi dong. Jam berapa?' },
			{
				speaker: 'Dodi',
				su: 'Jam tujuh wé nya, ngarah teu macét.',
				id: 'Jam tujuh aja ya, biar nggak macet.',
				note: '*ngarah* = biar, supaya (loma).'
			},
			{
				speaker: 'Rian',
				su: 'Siap. Kuring nu ngajemput. Eh, ulah kétang, motor keur di bengkel.',
				id: 'Siap. Aku yang jemput. Eh, nggak jadi deh, motornya lagi di bengkel.',
				note: '*kétang* = menarik ucapan sendiri (perlu cek).'
			},
			{
				speaker: 'Dodi',
				su: 'Nya geus, ku kuring dijemput.',
				id: 'Ya udah, aku yang jemput.',
				note: 'Pasif: "oleh aku dijemput".'
			},
			{ speaker: 'Rian', su: 'Mantap euy. Ulah telat nya!', id: 'Mantap nih. Jangan telat ya!' },
			{
				speaker: 'Dodi',
				su: 'Moal. Kapan kuring mah sok datang mimiti.',
				id: 'Nggak bakal. Kan aku biasanya datang duluan.',
				note: '*kapan* = kan (bukan "kapan?"); *sok* = biasanya.'
			},
			{
				speaker: 'Rian',
				su: 'Hahaha, piraku!',
				id: 'Hahaha, masa sih!',
				note: '*piraku* = masa (Wahya 2019).'
			}
		],
		sources: ['wahya-2019-euy', 'haibunda-110', 'mamikos-kalimat']
	},
	{
		id: 'warung-nasi',
		title: 'Memesan makanan di warung nasi',
		situation: `Pembeli muda memesan di warung nasi milik seorang ibu. Pembeli memakai lemes untuk dirinya (abdi, badé, mésér, artos); ibu warung membalas loma yang ramah. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Pembeli',
				su: 'Punten, Bu. Abdi badé mésér sangu sareng lauk.',
				id: 'Permisi, Bu. Saya mau beli nasi dan lauk.',
				note: '*badé* dan *mésér* untuk diri sendiri. *punten* = permisi.'
			},
			{
				speaker: 'Ibu warung',
				su: 'Mangga, Néng. Aya hayam goréng, tahu, tempe jeung lauk mas.',
				id: 'Silakan, Neng. Ada ayam goreng, tahu, tempe dan ikan mas.',
				note: '*jeung* (loma) = dan. Ibu warung berbicara loma kepada pembeli yang lebih muda; ini wajar.'
			},
			{
				speaker: 'Pembeli',
				su: 'Abdi hayam goréng sareng tahu, Bu. Sambelna ulah seueur teuing.',
				id: 'Saya ayam goreng dan tahu, Bu. Sambalnya jangan terlalu banyak.',
				note: '*seueur* = banyak (lemes, sama untuk dua arah). *ulah* ... *teuing* = jangan terlalu.'
			},
			{
				speaker: 'Ibu warung',
				su: 'Muhun. Nginum naon, Néng?',
				id: 'Baik. Minum apa, Neng?',
				note: '*nginum* loma, karena Ibu bertanya kepada yang lebih muda.'
			},
			{
				speaker: 'Pembeli',
				su: 'Cikopi amis hiji, Bu.',
				id: 'Kopi manis satu, Bu.',
				note: '*cikopi* = kopi minuman. *amis* = manis.'
			},
			{
				speaker: 'Ibu warung',
				su: 'Kabéh genep welas rébu, nya.',
				id: 'Semuanya enam belas ribu ya.',
				note: '*kabéh* (loma) = semua. *genep welas rébu* = 16.000.'
			},
			{
				speaker: 'Pembeli',
				su: 'Ieu artosna, Bu. Sangu na tambihan saeutik, tiasa?',
				id: 'Ini uangnya, Bu. Nasinya ditambah sedikit, bisa?',
				note: '*artos* = uang (lemes), *tiasa* = bisa. *tambihan* = ditambah (perlu cek penutur asli; kata dasar *tambih* lemes untuk tambah).'
			},
			{
				speaker: 'Ibu warung',
				su: 'Tiasa. Tuh, geus ditambahan. Sing ngeunah, Néng.',
				id: 'Bisa. Nih, sudah ditambah. Selamat makan, Neng.',
				note: '*sing ngeunah* = semoga enak (*ngeunah* loma, karena Ibu berbicara kepada yang lebih muda).'
			}
		],
		sources: [
			'sapopoe-balai-kamus',
			'sapopoe-pamekar-1',
			'mamikos-kalimat',
			'arifin-2016-undak-usuk'
		]
	},
	{
		id: 'angkot',
		title: 'Naik angkot',
		situation: `Penumpang muda naik angkot dan bertanya kepada sopir. Penumpang memakai lemes sederhana dan memanggil sopir Kang; sopir menjawab sopan. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Penumpang',
				su: 'Punten, Kang. Angkot ieu ka setatsion?',
				id: 'Permisi, Mas. Angkot ini ke stasiun?',
				note: '*setatsion* = stasiun (ejaan Balai dan Pamekar).'
			},
			{
				speaker: 'Sopir',
				su: 'Muhun, Néng. Mangga lebet.',
				id: 'Iya, Neng. Silakan masuk.',
				note: '*lebet* = masuk (lemes), dipakai sopir untuk mempersilakan penumpang.'
			},
			{
				speaker: 'Penumpang',
				su: 'Ongkosna sabaraha, Kang?',
				id: 'Ongkosnya berapa, Mas?'
			},
			{
				speaker: 'Sopir',
				su: 'Lima rébu waé, Néng.',
				id: 'Lima ribu saja, Neng.'
			},
			{
				speaker: 'Penumpang',
				su: 'Macét nya, Kang?',
				id: 'Macet ya, Mas?',
				note: '*macét* = macet (ejaan Balai).'
			},
			{
				speaker: 'Sopir',
				su: 'Muhun, geuning loba mobil. Engké ogé lempeng deui.',
				id: 'Iya, ternyata banyak mobil. Nanti juga lancar lagi.',
				note: '*geuning* = ternyata. *lempeng* = lurus (di sini: lancar, perlu cek).'
			},
			{
				speaker: 'Penumpang',
				su: 'Kang, abdi eureun di parapatan payun, nya.',
				id: 'Mas, saya berhenti di perempatan depan ya.',
				note: '*eureun* loma-netral; *abdi* untuk diri sendiri.'
			},
			{
				speaker: 'Sopir',
				su: 'Heug. Ati-ati, Néng.',
				id: 'Siap. Hati-hati, Neng.',
				note: 'Ongkos dibayar saat turun: *Ieu artosna, Kang*.'
			}
		],
		sources: ['sapopoe-balai-kamus', 'sapopoe-pamekar-3', 'sapopoe-suwiki-angkot', 'haibunda-110']
	},
	{
		id: 'janji-panggih',
		title: 'Membuat janji bertemu',
		situation: `Ani (muda) mengajak Téh Ratna, kakak sepupunya, bertemu akhir pekan lewat telepon. Ani memakai lemes untuk dirinya; Téh Ratna membalas loma yang akrab. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Ani',
				su: 'Téh, dinten Saptu abdi badé tepang sareng Téteh. Tiasa?',
				id: 'Teh, hari Sabtu saya mau bertemu Teteh. Bisa?',
				note: '*tepang* = bertemu (lemes, untuk dua arah). *badé* untuk diri sendiri.'
			},
			{
				speaker: 'Téh Ratna',
				su: 'Saptu isuk mah Téteh can bisa, Ni. Soré wé, kumaha?',
				id: 'Kalau Sabtu pagi Teteh belum bisa, Ni. Sore saja, bagaimana?',
				note: '*Téh* Ratna menyebut dirinya *Téteh* (sebutan, bukan *abdi*) dan memakai loma kepada adik. *mah* = kalau (topik).'
			},
			{
				speaker: 'Ani',
				su: 'Muhun, soré mah abdi tiasa. Jam sabaraha, Téh?',
				id: 'Iya, kalau sore saya bisa. Jam berapa, Teh?'
			},
			{
				speaker: 'Téh Ratna',
				su: 'Jam opat. Di alun-alun wé, nya, deukeut.',
				id: 'Jam empat. Di alun-alun saja ya, dekat.',
				note: '*wé* = saja (loma).'
			},
			{
				speaker: 'Ani',
				su: 'Mangga, Téh. Abdi tos aya di dinya sateuacan jam opat.',
				id: 'Baik, Teh. Saya sudah ada di sana sebelum jam empat.',
				note: '*sateuacan* = sebelum (lemes). *tos* = sudah.'
			},
			{
				speaker: 'Téh Ratna',
				su: 'Heug. Mun aya nanaon, chat wé engké.',
				id: 'Oke. Kalau ada apa-apa, chat saja nanti.',
				note: '*Heug* = siap/baik (loma).'
			},
			{
				speaker: 'Ani',
				su: 'Muhun, Téh. Hatur nuhun.',
				id: 'Iya, Teh. Terima kasih.'
			}
		],
		sources: [
			'sapopoe-balai-kamus',
			'sapopoe-pamekar-6',
			'arifin-2016-undak-usuk',
			'mamikos-kalimat'
		]
	},
	{
		id: 'cuaca',
		title: 'Membicarakan cuaca dengan tetangga',
		situation: `Rina bertemu Bu Euis, tetangga yang lebih tua, saat langit mendung. Rina memakai lemes; Bu Euis loma yang ramah. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Rina',
				su: 'Bu, ceudeum pisan dinten ieu, nya?',
				id: 'Bu, mendung sekali hari ini ya?',
				note: '*ceudeum* = mendung. *dinten* = hari (lemes), *poé* untuk loma.'
			},
			{
				speaker: 'Bu Euis',
				su: 'Enya, Néng. Hawana bayeungyang, meureun rék hujan.',
				id: 'Iya, Neng. Udaranya gerah, mungkin mau hujan.',
				note: '*bayeungyang* = gerah sebelum hujan. *meureun* = mungkin.'
			},
			{
				speaker: 'Rina',
				su: 'Kamari ogé hujan angin, Bu. Abdi kahujanan di jalan.',
				id: 'Kemarin juga hujan angin, Bu. Saya kehujanan di jalan.',
				note: '*kahujanan* = kehujanan (kata Pamekar kelas II).'
			},
			{
				speaker: 'Bu Euis',
				su: 'Duh, tiris atuh. Ayeuna mah usum hujan, sok caah.',
				id: 'Aduh, kedinginan dong. Sekarang musim hujan, sering banjir.',
				note: '*usum hujan* = musim hujan, *caah* = banjir.'
			},
			{
				speaker: 'Rina',
				su: 'Muhun, Bu. Abdi mah kedah mawa payung unggal dinten.',
				id: 'Iya, Bu. Saya sih harus bawa payung setiap hari.',
				note: '*kedah* = harus (lemes). *mawa* = membawa, netral di sini (untuk diri sendiri lemes: *ngabantun*).'
			},
			{
				speaker: 'Bu Euis',
				su: 'Sing sagala bawa, Néng. Tuh, geus mimiti girimis.',
				id: 'Bawa saja semuanya, Neng. Tuh, sudah mulai gerimis.',
				note: '*girimis* = gerimis.'
			},
			{
				speaker: 'Rina',
				su: 'Mangga, Bu. Abdi tipayun.',
				id: 'Mari, Bu. Saya duluan.'
			}
		],
		sources: [
			'sapopoe-balai-kamus',
			'sapopoe-pamekar-2',
			'arifin-2016-undak-usuk',
			'mamikos-kalimat'
		]
	},
	{
		id: 'ka-dokter',
		title: 'Memeriksakan anak ke dokter',
		situation: `Ibu membawa anaknya, Randi, ke dokter. Dokter dan ibu saling hormat; dokter memakai tuang untuk anak sang ibu karena Randi anak pasien yang dihormati. Rangkaian ini mengikuti dialog di buku Pamekar kelas II (dipendekkan); kalimat selain yang dikutip disusun sendiri. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Dokter',
				su: 'Saha nu teu damang téh, Bu?',
				id: 'Siapa yang sakit, Bu?',
				note: 'Dikutip dari Pamekar kelas II. *teu damang* = sakit (lemes untuk orang lain).'
			},
			{
				speaker: 'Ibu',
				su: 'Ieu pun anak, Randi, rupina mah demam.',
				id: 'Ini anak saya, Randi, sepertinya sih demam.',
				note: 'Dikutip dari Pamekar. *pun anak* = anak saya (*pun* merendahkan).'
			},
			{
				speaker: 'Dokter',
				su: 'Sok Randina ngagolér dina kasur.',
				id: 'Silakan Randi berbaring di kasur.',
				note: 'Dikutip dari Pamekar. Dokter berbicara loma kepada anak kecil.'
			},
			{
				speaker: 'Randi',
				su: 'Muhun, Dokter.',
				id: 'Baik, Dokter.'
			},
			{
				speaker: 'Dokter',
				su: 'Leres, Bu. Tuang putra téh demam.',
				id: 'Benar, Bu. Putra Ibu demam.',
				note: 'Dikutip dari Pamekar. *tuang putra* = anak Ibu (hormat, kata untuk anak orang lain).'
			},
			{
				speaker: 'Ibu',
				su: 'Muhun, Dok. Kamari téh papanasan teras kahujanan.',
				id: 'Iya, Dok. Kemarin kepanasan lalu kehujanan.',
				note: 'Dikutip dari Pamekar (dengan "*Muhun* Pa Dokter" disingkat). *papanasan* = kepanasan.'
			},
			{
				speaker: 'Dokter',
				su: 'Mangga, Bu. Ieu dipaparin obat. Leueut sadinten dua kali.',
				id: 'Silakan, Bu. Ini diberi obat. Diminum sehari dua kali.',
				note: 'Dikutip dari Pamekar. *leueut* = minum (lemes), *sadinten* = sehari.'
			},
			{
				speaker: 'Ibu',
				su: 'Mangga, Dok. Hatur nuhun.',
				id: 'Baik, Dok. Terima kasih.'
			}
		],
		sources: ['sapopoe-pamekar-2', 'sapopoe-balai-kamus', 'arifin-2016-undak-usuk']
	},
	{
		id: 'meuli-papakean',
		title: 'Membeli baju di toko',
		situation: `Pembeli muda memilih kemeja di toko; penjual sopan. Pembeli memakai lemes untuk dirinya, penjual memakai lemes ringan kepada pembeli. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Pembeli',
				su: 'Punten, Kang. Kaméja ieu aya nu warna bodas?',
				id: 'Permisi, Mas. Kemeja ini ada yang warna putih?',
				note: '*kaméja* = kemeja (ejaan Balai). *warna bodas* = putih.'
			},
			{
				speaker: 'Penjual',
				su: 'Aya, Néng. Rék nu ukuran naon?',
				id: 'Ada, Neng. Mau ukuran apa?',
				note: '*ukuran* = ukuran (kata umum).'
			},
			{
				speaker: 'Pembeli',
				su: 'Ukuran M wé. Abdi tiasa nyobi heula?',
				id: 'Ukuran M saja. Boleh saya coba dulu?',
				note: '*nyobi* = mencoba (lemes untuk diri sendiri).'
			},
			{
				speaker: 'Penjual',
				su: 'Mangga, tempatna di tukang.',
				id: 'Silakan, tempatnya di belakang.',
				note: '*tukang* = belakang.'
			},
			{
				speaker: 'Pembeli',
				su: 'Cocog, Kang. Sabaraha hargana?',
				id: 'Cocok, Mas. Berapa harganya?',
				note: '*cocog* = cocok.'
			},
			{
				speaker: 'Penjual',
				su: 'Saratus lima puluh rébu, Néng.',
				id: 'Seratus lima puluh ribu, Neng.'
			},
			{
				speaker: 'Pembeli',
				su: 'Mahal teuing. Saratus rébu tiasa?',
				id: 'Kemahalan. Seratus ribu bisa?'
			},
			{
				speaker: 'Penjual',
				su: 'Saratus dua puluh lima wé, nya. Éta geus murah.',
				id: 'Seratus dua puluh lima ribu saja, ya. Itu sudah murah.',
				note: '*salawé* = 25, tetapi "saratus dua puluh lima" juga dipakai untuk 125.'
			},
			{
				speaker: 'Pembeli',
				su: 'Muhun, abdi mésér. Ieu artosna.',
				id: 'Baik, saya beli. Ini uangnya.',
				note: '*mésér* dan *artos* untuk diri sendiri.'
			}
		],
		sources: ['sapopoe-balai-kamus', 'sapopoe-pamekar-3', 'haibunda-110', 'arifin-2016-undak-usuk']
	},
	{
		id: 'di-sakola',
		title: 'Murid dan guru di kelas',
		situation: `Murid terlambat masuk kelas dan berbicara dengan gurunya. Murid memakai lemes (abdi, hapunten, naros); guru memakai loma kepada murid. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Murid',
				su: 'Wilujeng énjing, Bu. Hapunten, abdi telat.',
				id: 'Selamat pagi, Bu. Maaf, saya terlambat.'
			},
			{
				speaker: 'Guru',
				su: 'Naha telat, Jang?',
				id: 'Kenapa terlambat, Nak?',
				note: 'Guru kepada murid memakai loma (*naha*), ini wajar. *Jang* = sapaan untuk murid laki-laki.'
			},
			{
				speaker: 'Murid',
				su: 'Angkotna macét, Bu. Abdi nungguan lami.',
				id: 'Angkotnya macet, Bu. Saya tadi menunggu lama.',
				note: '*nungguan* = menunggu (kata dari kosakata dasar, sama untuk semua tingkat).'
			},
			{
				speaker: 'Guru',
				su: 'Nya geus. Hayu diuk. PR-na geus dijieun?',
				id: 'Ya sudah. Ayo duduk. PR-nya sudah dibuat?',
				note: '*dijieun* = dibuat (loma). PR = *pagawéan imah*, dipakai di Pamekar.'
			},
			{
				speaker: 'Murid',
				su: 'Parantos, Bu. Ieu bukuna.',
				id: 'Sudah, Bu. Ini bukunya.',
				note: '*parantos* = sudah (lemes).'
			},
			{
				speaker: 'Guru',
				su: 'Alus. Buka bukuna kana kaca dua puluh.',
				id: 'Bagus. Buka bukunya ke halaman dua puluh.',
				note: '*kaca* = halaman. Perintah loma dari guru.'
			},
			{
				speaker: 'Murid',
				su: 'Bu, abdi badé naros. Hartosna kecap ieu naon?',
				id: 'Bu, saya mau bertanya. Arti kata ini apa?',
				note: '*naros* = bertanya (diri sendiri), *hartos* = arti (lemes).'
			},
			{
				speaker: 'Guru',
				su: 'Mangga, tuduhkeun. Engké urang bahas babarengan.',
				id: 'Silakan, tunjukkan. Nanti kita bahas bersama.',
				note: '*urang* = kita (guru kepada murid).'
			}
		],
		sources: [
			'sapopoe-balai-kamus',
			'sapopoe-pamekar-4',
			'arifin-2016-undak-usuk',
			'detik-lemes-30'
		]
	},
	{
		id: 'di-kantor',
		title: 'Dua rekan kerja di kantor',
		situation: `Dua rekan kerja yang sebaya, Bu Dewi dan Pa Asép, saling meminta tolong. Hubungan resmi tetapi akrab: lemes ringan, saling memanggil Bu dan Pa. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Bu Dewi',
				su: 'Pa Asép, punten. Tiasa ngabantosan abdi sakedap?',
				id: 'Pak Asep, permisi. Bisa membantu saya sebentar?',
				note: '*ngabantosan* = membantu (bentuk hormat kepada penolong menurut tabel Wikipédia Sunda; Wikipedia Indonesia menyebut *bantos* lemes dusun, jadi perlu cek). *abdi* = saya.'
			},
			{
				speaker: 'Pa Asép',
				su: 'Mangga, Bu. Aya naon?',
				id: 'Silakan, Bu. Ada apa?'
			},
			{
				speaker: 'Bu Dewi',
				su: 'Laporanana teu tiasa dibuka. Pa Asép gaduh filena?',
				id: 'Laporannya tidak bisa dibuka. Pak Asep punya filenya?',
				note: '*gaduh* = punya (lemes), dipakai untuk Pa Asép (orang lain).'
			},
			{
				speaker: 'Pa Asép',
				su: 'Aya. Engké abdi kintun ka WhatsApp Ibu.',
				id: 'Ada. Nanti saya kirim ke WhatsApp Ibu.',
				note: '*kintun* = kirim (lemes; kirim menjadi *kintun* menurut Kats, Suherman dan Coolsma).'
			},
			{
				speaker: 'Bu Dewi',
				su: 'Nuhun, Pa. Rapat jam sabaraha, nya?',
				id: 'Terima kasih, Pak. Rapat jam berapa ya?',
				note: '*rapat* = pertemuan (Balai).'
			},
			{
				speaker: 'Pa Asép',
				su: 'Jam salapan, Bu. Ulah hilap nyandak laptop.',
				id: 'Jam sembilan, Bu. Jangan lupa membawa laptop.',
				note: '*nyandak* = membawa (bentuk untuk orang lain). *ngabantun* hanya untuk diri sendiri.'
			},
			{
				speaker: 'Bu Dewi',
				su: 'Muhun, Pa. Abdi badé nyiapkeun bahan heula.',
				id: 'Iya, Pak. Saya mau menyiapkan bahan dulu.'
			}
		],
		sources: ['sapopoe-balai-kamus', 'arifin-2016-undak-usuk', 'detik-lemes-30', 'mamikos-kalimat']
	},
	{
		id: 'wanohkeun-diri',
		title: 'Perkenalan lengkap dengan orang yang lebih tua',
		situation: `Hanif, mahasiswa, berkenalan dengan Pa Haji, tetangga ayah temannya. Hanif memakai lemes; Pa Haji loma yang akrab dan menyebut dirinya Bapa. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Pa Haji',
				su: 'Saha ngaranna, Jang? Ti mana?',
				id: 'Siapa namanya, Nak? Dari mana?',
				note: 'Pa Haji memakai loma: *saha ngaranna*.'
			},
			{
				speaker: 'Hanif',
				su: 'Nami abdi Hanif, Pa. Abdi ti Bandung, nuju kuliah di dieu.',
				id: 'Nama saya Hanif, Pak. Saya dari Bandung, sedang kuliah di sini.',
				note: '*nami* untuk diri sendiri berasal dari pengetahuan umum (lihat catatan levels.ts); *wasta* juga ada. *nuju* = sedang.'
			},
			{
				speaker: 'Pa Haji',
				su: 'Kuliah di mana? Jurusan naon?',
				id: 'Kuliah di mana? Jurusan apa?'
			},
			{
				speaker: 'Hanif',
				su: 'Di Unpad, Pa. Jurusan basa Sunda. Abdi hoyong tiasa basa Sunda.',
				id: 'Di Unpad, Pak. Jurusan bahasa Sunda. Saya ingin bisa berbahasa Sunda.',
				note: '*hoyong* = ingin (diri sendiri).'
			},
			{
				speaker: 'Pa Haji',
				su: 'Wah, alus pisan. Imah kolot hidep di mana?',
				id: 'Wah, bagus sekali. Rumah orang tuamu di mana?',
				note: '*hidep* = kamu (orang tua kepada anak muda).'
			},
			{
				speaker: 'Hanif',
				su: 'Rorompok kolot abdi di Tasikmalaya, Pa.',
				id: 'Rumah orang tua saya di Tasikmalaya, Pak.',
				note: '*rorompok* = rumah saya (merendah).'
			},
			{
				speaker: 'Pa Haji',
				su: 'Atuh kapan geus kawas urang dieu. Sok nyimpang ka imah.',
				id: 'Wah, berarti sudah seperti orang sini. Silakan mampir ke rumah.',
				note: '*kapan* = kan. *nyimpang* = mampir.'
			},
			{
				speaker: 'Hanif',
				su: 'Hatur nuhun, Pa. Insya Allah, abdi nyimpang.',
				id: 'Terima kasih, Pak. Insya Allah, saya mampir.'
			}
		],
		sources: ['sapopoe-balai-kamus', 'arifin-2016-undak-usuk', 'mamikos-kalimat', 'haibunda-110']
	}
];
