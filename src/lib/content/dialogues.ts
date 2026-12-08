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
				note: 'angkat (lemes keur batur) karena yang pergi Bu Euis.'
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
				note: 'mah: membandingkan tujuan Rina dengan tujuan Bu Euis.'
			},
			{
				speaker: 'Bu Euis',
				su: 'Oh muhun. Kumaha damang? Geuning tos lami teu tepang.',
				id: 'Oh iya. Apa kabar? Ternyata sudah lama tidak ketemu.',
				note: 'geuning = ternyata (baru sadar).'
			},
			{
				speaker: 'Rina',
				su: 'Pangéstu, Bu. Ibu kumaha, damang?',
				id: 'Baik, Bu. Ibu bagaimana, sehat?',
				note: 'Pangéstu untuk diri sendiri, damang untuk orang lain.'
			},
			{
				speaker: 'Bu Euis',
				su: 'Alhamdulillah, damang. Nya atuh, sing lancar di kantor.',
				id: 'Alhamdulillah, sehat. Ya sudah, semoga lancar di kantor.',
				note: 'nya atuh = ya sudah (menutup obrolan).'
			},
			{
				speaker: 'Rina',
				su: 'Hatur nuhun, Bu. Mangga, abdi tipayun.',
				id: 'Terima kasih, Bu. Mari, saya duluan.',
				note: 'mangga juga dipakai untuk pamit.'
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
				note: 'urang = saya (loma santai), bisa juga berarti kita.'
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
				note: 'mah: "kalau sedikit-sedikit sih (bisa), tapi..."; sok = suka/sering.'
			},
			{
				speaker: 'Dodi',
				su: 'Hahaha, gampang atuh. Engké ku urang diajarkeun.',
				id: 'Hahaha, gampang kok. Nanti saya ajarin.',
				note: 'Pasif di-...-keun dengan ku: "nanti oleh saya diajarkan".'
			},
			{
				speaker: 'Sinta',
				su: 'Nuhun pisan. Ari manéh asli Bandung?',
				id: 'Makasih banget. Kalau kamu asli Bandung?',
				note: 'ari = kalau (membuka topik baru).'
			},
			{
				speaker: 'Dodi',
				su: 'Lain, urang mah ti Garut.',
				id: 'Bukan, kalau saya sih dari Garut.',
				note: 'lain + mah: mengoreksi dugaan.'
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
				note: '-na = -nya.'
			},
			{
				speaker: 'Pedagang',
				su: 'Dua puluh rébu, Néng. Amis pisan ieu mah.',
				id: 'Dua puluh ribu, Neng. Yang ini sih manis banget.',
				note: 'ieu mah: menonjolkan barang ini dibanding yang lain.'
			},
			{
				speaker: 'Pembeli',
				su: 'Awis teuing atuh, Bu. Lima welas rébu nya?',
				id: 'Kemahalan dong, Bu. Lima belas ribu ya?',
				note: 'teuing = terlalu; atuh = dong.'
			},
			{
				speaker: 'Pedagang',
				su: 'Teu kénging, Néng. Dalapan welas wé.',
				id: 'Tidak boleh, Neng. Delapan belas saja.',
				note: 'wé = saja.'
			},
			{
				speaker: 'Pembeli',
				su: 'Upami mésér dua kilo, tiasa tilu puluh lima?',
				id: 'Kalau beli dua kilo, bisa tiga puluh lima?',
				note: 'mésér = beli (lemes untuk diri sendiri).'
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
				su: 'Punten, Kang, badé naros. Upami ka stasion ka palih mana?',
				id: 'Permisi, Mas, mau tanya. Kalau ke stasiun ke sebelah mana?',
				note: 'naros = bertanya (lemes untuk diri sendiri).'
			},
			{
				speaker: 'Akang',
				su: 'Mangga. Ti dieu lempeng waé, teras mengkol ka kénca di parapatan.',
				id: 'Silakan. Dari sini lurus saja, terus belok ke kiri di perempatan.'
			},
			{
				speaker: 'Pendatang',
				su: 'Tebih kénéh, Kang?',
				id: 'Masih jauh, Mas?',
				note: 'kénéh = masih.'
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
				note: 'geuning = ternyata.'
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
				note: 'bumi = rumah (lemes untuk orang lain).'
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
				note: 'Ibu tidak memakai angkat (lemes keur batur) untuk anaknya sendiri; keluarga sendiri diperlakukan seperti diri sendiri.'
			},
			{
				speaker: 'Dani',
				su: 'Mung badé nitip wartos, énjing téh rapat tabuh dalapan.',
				id: 'Cuma mau titip pesan, besok tuh rapat jam delapan.',
				note: 'téh menandai "besok" sebagai topik, bukan minuman.'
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
				note: 'Di sini téh = minuman teh. Bandingkan partikel téh.'
			},
			{ speaker: 'Rina', su: 'Teu kedah répot-répot, Bu.', id: 'Tidak usah repot-repot, Bu.' },
			{ speaker: 'Ibu', su: 'Ah, teu nanaon. Sakedap nya.', id: 'Ah, tidak apa-apa. Sebentar ya.' },
			{
				speaker: 'Rina',
				su: 'Mangga, Bu. Hatur nuhun.',
				id: 'Baik, Bu. Terima kasih.',
				note: 'mangga = baiklah (menyetujui).'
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
				note: 'wé atuh = aja dong; ieu mah = kalau ini sih.'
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
				note: 'artos = uang (lemes), sopan ke orang yang melayani.'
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
				note: 'euy di awal = panggilan akrab.'
			},
			{ speaker: 'Asep', su: 'Hayu atuh. Rék dahar di mana?', id: 'Ayo dong. Mau makan di mana?' },
			{
				speaker: 'Ujang',
				su: 'Ka warung Bu Iyah wé, sambelna lada pisan.',
				id: 'Ke warung Bu Iyah aja, sambalnya pedas banget.',
				note: 'lada = pedas.'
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
				note: 'manéh mah: kontras, "kalau kamu sih".'
			},
			{
				speaker: 'Asep',
				su: 'Ayeuna kuring nu mayar, da kamari mah manéh.',
				id: 'Sekarang saya yang bayar, soalnya kemarin kan kamu.',
				note: 'da = soalnya; kamari mah = kalau kemarin (kontras dengan sekarang).'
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
				note: 'deuih = juga, pula (perlu cek ejaan).'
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
				note: 'widi = izin (lemes, Arifin 2016).'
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
				note: 'ngarah = biar, supaya (loma).'
			},
			{
				speaker: 'Rian',
				su: 'Siap. Kuring nu ngajemput. Eh, ulah kétang, motor keur di bengkel.',
				id: 'Siap. Aku yang jemput. Eh, nggak jadi deh, motornya lagi di bengkel.',
				note: 'kétang = menarik ucapan sendiri (perlu cek).'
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
				note: 'kapan = kan (bukan "kapan?"); sok = biasanya.'
			},
			{
				speaker: 'Rian',
				su: 'Hahaha, piraku!',
				id: 'Hahaha, masa sih!',
				note: 'piraku = masa (Wahya 2019).'
			}
		],
		sources: ['wahya-2019-euy', 'haibunda-110', 'mamikos-kalimat']
	}
];
