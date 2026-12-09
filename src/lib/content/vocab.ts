import type { VocabTheme } from './types.js';

/**
 * register: level of the `su` form. alt: the other-level form if any
 * (for a loma word, alt is lemes; "S:" = lemes for yourself, "B:" = lemes for others).
 * Sources often write without diacritics; spelling here is normalised to é and eu.
 */
export const vocab: VocabTheme[] = [
	{
		id: 'sapaan',
		title: 'Sapaan dan ungkapan dasar',
		items: [
			{
				su: 'Sampurasun',
				id: 'permisi, salam (saat bertamu)',
				register: 'lemes',
				note: 'Dijawab "*Rampés*" (silakan masuk).'
			},
			{
				su: 'Rampés',
				id: 'silakan (jawaban sampurasun)',
				register: 'lemes',
				note: 'Arifin 2016 mencatat *rampes* = *mangga*.'
			},
			{ su: 'Wilujeng énjing', id: 'selamat pagi', register: 'lemes' },
			{ su: 'Wilujeng siang', id: 'selamat siang', register: 'lemes' },
			{ su: 'Wilujeng sonten', id: 'selamat sore', register: 'lemes' },
			{ su: 'Wilujeng wengi', id: 'selamat malam', register: 'lemes' },
			{
				su: 'Kumaha damang?',
				id: 'apa kabar? (sehat?)',
				register: 'lemes',
				alt: 'Kumaha, cageur? (loma)'
			},
			{
				su: 'Pangéstu',
				id: 'baik, sehat (jawaban untuk diri sendiri)',
				register: 'lemes',
				note: 'Jangan jawab "*damang*" untuk diri sendiri dalam bahasa yang sangat halus; dalam praktik "*damang*" juga terdengar.'
			},
			{ su: 'Hatur nuhun', id: 'terima kasih', register: 'lemes', alt: 'nuhun (lebih santai)' },
			{ su: 'Sami-sami', id: 'sama-sama', register: 'lemes', alt: 'sawangsulna' },
			{
				su: 'Punten',
				id: 'permisi, maaf (mengganggu)',
				register: 'lemes',
				note: 'Dijawab "*Mangga*".'
			},
			{ su: 'Mangga', id: 'silakan, mari', register: 'lemes', alt: 'heug, pék (loma)' },
			{ su: 'Hapunten', id: 'maaf', register: 'lemes', alt: 'hampura (loma)' },
			{
				su: 'Muhun / Sumuhun',
				id: 'ya',
				register: 'lemes',
				alt: 'enya (loma), heueuh (kasar)',
				note: '*heueuh*: Coolsma memberi k.p. (kasar pisan) dan Wikikamus cohag; Mojok juga menyebutnya kasar, tetapi lazim dan akrab di antara teman, adik atau yang lebih muda. Jangan dipakai kepada orang yang dihormati, lebih tua atau belum dikenal.'
			},
			{ su: 'Teu', id: 'tidak', register: 'netral', alt: 'henteu' },
			{
				su: 'Badé ka mana?',
				id: 'mau ke mana? (sapaan di jalan)',
				register: 'lemes',
				alt: 'Rék ka mana? (loma)'
			},
			{ su: 'Tipayun nya!', id: 'duluan ya!', register: 'lemes' },
			{
				su: 'Wilujeng sumping',
				id: 'selamat datang',
				register: 'lemes',
				note: 'Pengetahuan umum; tidak ada di sumber yang dibaca.'
			},
			{ su: 'Aya naon?', id: 'ada apa?', register: 'netral' },
			{
				su: 'Teu nanaon',
				id: 'tidak apa-apa',
				register: 'netral',
				note: 'Pengetahuan umum; *sawios* (lemes) ada di Arifin 2016.'
			}
		],
		sources: [
			'wikivoyage-sunda',
			'detik-lemes-30',
			'haibunda-110',
			'mamikos-kalimat',
			'arifin-2016-undak-usuk'
		]
	},
	{
		id: 'angka',
		title: 'Angka',
		items: [
			{ su: 'hiji', id: 'satu', register: 'netral', alt: 'sa- (dalam gabungan: sapuluh, saratus)' },
			{ su: 'dua', id: 'dua', register: 'netral' },
			{ su: 'tilu', id: 'tiga', register: 'netral' },
			{ su: 'opat', id: 'empat', register: 'netral' },
			{ su: 'lima', id: 'lima', register: 'netral' },
			{ su: 'genep', id: 'enam', register: 'netral' },
			{ su: 'tujuh', id: 'tujuh', register: 'netral' },
			{ su: 'dalapan', id: 'delapan', register: 'netral' },
			{ su: 'salapan', id: 'sembilan', register: 'netral' },
			{ su: 'sapuluh', id: 'sepuluh', register: 'netral' },
			{
				su: 'sawelas',
				id: 'sebelas',
				register: 'netral',
				alt: 'sabelas',
				note: 'Coolsma 1913 (bab Telwoord dan lema WELAS) menulis *sawelas*; *sabelas* adalah varian yang ditulis Wikivoyage. Belasan dibentuk dengan *welas* (11 sampai 19), *tilu welas* = 13.'
			},
			{
				su: 'dua welas',
				id: 'dua belas',
				register: 'netral',
				alt: 'dua belas',
				note: 'Coolsma 1913 (lema WELAS) menulis *doewa welas* untuk 12; *belas* adalah varian yang kurang lazim di kamus itu. Wikivoyage menulis *dua balas*.'
			},
			{
				su: 'tilu welas',
				id: 'tiga belas',
				register: 'netral',
				alt: 'tilu belas',
				note: '*Welas* adalah pembentuk angka 11 sampai 19 (Coolsma 1913, lema WELAS). Lema BELAS di kamus itu hanya merujuk ke *welas* dengan keterangan *welas* lebih lazim, jadi *belas* adalah varian; Wikivoyage menulis *tilu belas*.'
			},
			{
				su: 'lima welas',
				id: 'lima belas',
				register: 'netral',
				alt: 'lima belas',
				note: 'Coolsma 1913 mencontohkan tanggal *salapan welas* (19). Varian *belas* seperti pada *tilu welas*.'
			},
			{ su: 'dua puluh', id: 'dua puluh', register: 'netral' },
			{
				su: 'salikur',
				id: 'dua puluh satu',
				register: 'netral',
				alt: 'dua likur (22), tilu likur (23)',
				note: 'Coolsma 1913 (lema LIKOER): *likur* membentuk 21 sampai 29, *salikur* = 21, *dua likur* = 22; Wikivoyage memuat *salikur*, *dua likur*, *tilu likur*.'
			},
			{
				su: 'salawé',
				id: 'dua puluh lima',
				register: 'netral',
				alt: 'lima likur',
				note: 'Coolsma 1913: 25 punya sebutan sendiri *salawe*, orang juga berkata *lima likur*. Wikivoyage memuat *salawe*.'
			},
			{ su: 'saratus', id: 'seratus', register: 'netral' },
			{ su: 'sarébu', id: 'seribu', register: 'netral' },
			{
				su: 'dua puluh rébu',
				id: 'dua puluh ribu',
				register: 'netral',
				note: '*rébu* = ribu, berguna di pasar.'
			},
			{ su: 'sajuta', id: 'sejuta', register: 'netral', note: 'Pengetahuan umum.' },
			{ su: 'satengah', id: 'setengah', register: 'netral', note: 'Pengetahuan umum.' },
			{ su: 'sabaraha', id: 'berapa', register: 'netral' }
		],
		sources: [
			'wikipedia-sundanese',
			'haibunda-110',
			'gnfi-100',
			'wikivoyage-sunda',
			'alam-coolsma-1913'
		]
	},
	{
		id: 'waktu',
		title: 'Waktu',
		items: [
			{ su: 'ayeuna', id: 'sekarang', register: 'netral' },
			{ su: 'kamari', id: 'kemarin', register: 'netral' },
			{ su: 'isukan', id: 'besok', register: 'loma', alt: 'énjing' },
			{ su: 'pagéto', id: 'lusa', register: 'netral', note: 'Pengetahuan umum.' },
			{ su: 'poé ieu', id: 'hari ini', register: 'loma', alt: 'dinten ieu' },
			{ su: 'poé', id: 'hari', register: 'loma', alt: 'dinten' },
			{ su: 'isuk-isuk', id: 'pagi-pagi', register: 'loma', alt: 'énjing-énjing' },
			{ su: 'beurang', id: 'siang', register: 'loma', alt: 'siang' },
			{ su: 'soré', id: 'sore', register: 'loma', alt: 'sonten' },
			{ su: 'peuting', id: 'malam', register: 'loma', alt: 'wengi' },
			{ su: 'engké', id: 'nanti', register: 'netral' },
			{ su: 'tadi', id: 'tadi', register: 'netral' },
			{ su: 'baheula', id: 'dulu, zaman dahulu', register: 'loma', alt: 'kapungkur' },
			{ su: 'sakeudeung', id: 'sebentar', register: 'loma', alt: 'sakedap' },
			{
				su: 'jam / tabuh',
				id: 'jam (pukul)',
				register: 'netral',
				note: 'Mamikos: "*tabuh opat sonten*" = jam empat sore.'
			},
			{ su: 'bulan', id: 'bulan', register: 'loma', alt: 'sasih' },
			{ su: 'taun', id: 'tahun', register: 'netral' },
			{ su: 'lila', id: 'lama', register: 'loma', alt: 'lami' },
			{ su: 'geus', id: 'sudah', register: 'loma', alt: 'parantos, atos' },
			{ su: 'keur', id: 'sedang', register: 'loma', alt: 'nuju' },
			{ su: 'iraha', id: 'kapan', register: 'netral' }
		],
		sources: [
			'arifin-2016-undak-usuk',
			'wikivoyage-sunda',
			'mamikos-kalimat',
			'haibunda-110',
			'detik-lemes-30'
		]
	},
	{
		id: 'keluarga',
		title: 'Keluarga dan sapaan orang',
		items: [
			{ su: 'bapa', id: 'bapak, ayah', register: 'loma', alt: 'S: pun bapa; B: tuang rama' },
			{
				su: 'indung',
				id: 'ibu',
				register: 'loma',
				alt: 'S: pun biang; B: tuang ibu',
				note: 'Sapaan langsung: *Ema, Mamah, Ibu*.'
			},
			{ su: 'aki', id: 'kakek', register: 'loma', alt: 'S: pun aki; B: tuang eyang' },
			{ su: 'nini', id: 'nenek', register: 'loma', alt: 'S: pun nini; B: tuang eyang' },
			{ su: 'lanceuk', id: 'kakak', register: 'loma', alt: 'S: pun lanceuk; B: tuang raka' },
			{ su: 'adi', id: 'adik', register: 'loma', alt: 'rai, rayi' },
			{ su: 'akang / aa', id: 'kakak laki-laki, mas (sapaan)', register: 'netral', alt: 'engkang' },
			{
				su: 'tétéh / téh',
				id: 'kakak perempuan, mbak (sapaan)',
				register: 'netral',
				note: 'Bedakan dengan partikel *téh* dan minuman *téh*.'
			},
			{ su: 'ujang / jang', id: 'sapaan anak laki-laki', register: 'netral' },
			{ su: 'enéng / néng', id: 'sapaan anak/perempuan muda', register: 'netral' },
			{ su: 'salaki', id: 'suami', register: 'loma', alt: 'caroge, tuang raka' },
			{ su: 'pamajikan', id: 'istri', register: 'loma', alt: 'S: pun bojo; B: tuang rayi' },
			{ su: 'budak', id: 'anak', register: 'loma', alt: 'murangkalih, putra' },
			{ su: 'barudak', id: 'anak-anak', register: 'loma' },
			{ su: 'incu', id: 'cucu', register: 'loma', alt: 'B: tuang putu' },
			{ su: 'mitoha', id: 'mertua', register: 'netral' },
			{ su: 'minantu', id: 'menantu', register: 'netral' },
			{ su: 'bibi', id: 'bibi, tante', register: 'netral', alt: 'S: pun bibi; B: tuang bibi' },
			{ su: 'alo', id: 'keponakan', register: 'loma', alt: 'S: pun alo; B: kapiputra' },
			{ su: 'dulur', id: 'saudara', register: 'loma', alt: 'wargi' },
			{ su: 'babaturan', id: 'teman', register: 'loma', alt: 'réréncangan' }
		],
		sources: ['arifin-2016-undak-usuk', 'haibunda-110', 'gnfi-100', 'wiktionary-teh']
	},
	{
		id: 'tubuh',
		title: 'Anggota tubuh',
		items: [
			{ su: 'sirah', id: 'kepala', register: 'loma', alt: 'mastaka' },
			{ su: 'panon', id: 'mata', register: 'loma', alt: 'soca' },
			{ su: 'irung', id: 'hidung', register: 'loma', alt: 'pangambung' },
			{ su: 'ceuli', id: 'telinga', register: 'loma', alt: 'cepil' },
			{ su: 'sungut', id: 'mulut', register: 'loma', alt: 'baham' },
			{ su: 'huntu', id: 'gigi', register: 'loma', alt: 'waos' },
			{ su: 'létah', id: 'lidah', register: 'loma', alt: 'ilat' },
			{ su: 'biwir', id: 'bibir', register: 'loma', alt: 'lambey' },
			{ su: 'beungeut', id: 'muka, wajah', register: 'loma', alt: 'raray, pameunteu' },
			{
				su: 'buuk',
				id: 'rambut',
				register: 'loma',
				alt: 'rambut',
				note: 'Pengetahuan umum; tidak ada di tabel Arifin.'
			},
			{ su: 'leungeun', id: 'tangan', register: 'loma', alt: 'panangan' },
			{ su: 'ramo', id: 'jari', register: 'loma', alt: 'rema' },
			{ su: 'suku', id: 'kaki', register: 'loma', alt: 'sampéan' },
			{ su: 'beuteung', id: 'perut', register: 'loma', alt: 'S: padaharan; B: patuangan' },
			{ su: 'tonggong', id: 'punggung', register: 'loma', alt: 'pungkur' },
			{ su: 'taktak', id: 'bahu', register: 'loma', alt: 'taraju' },
			{ su: 'tarang', id: 'dahi', register: 'loma', alt: 'taar' },
			{ su: 'pingping', id: 'paha', register: 'loma', alt: 'paha' },
			{ su: 'awak', id: 'badan', register: 'loma', alt: 'salira' },
			{ su: 'cangkéng', id: 'pinggang', register: 'loma', alt: 'angkéng' }
		],
		sources: ['arifin-2016-undak-usuk', 'haibunda-110']
	},
	{
		id: 'makanan',
		title: 'Makanan dan minuman',
		items: [
			{ su: 'sangu', id: 'nasi', register: 'netral', alt: 'kéjo (loma, kasar)' },
			{ su: 'béas', id: 'beras', register: 'netral' },
			{ su: 'cai', id: 'air', register: 'netral' },
			{ su: 'cikopi', id: 'kopi (minuman)', register: 'netral', alt: 'kopi' },
			{
				su: 'téh',
				id: 'teh (minuman)',
				register: 'netral',
				note: 'Sama bunyinya dengan partikel *téh*; konteks yang membedakan ("*téh manis*").'
			},
			{ su: 'endog', id: 'telur', register: 'netral' },
			{ su: 'uyah', id: 'garam', register: 'netral' },
			{ su: 'gula', id: 'gula', register: 'netral' },
			{
				su: 'lauk',
				id: 'ikan; lauk',
				register: 'netral',
				note: 'Di Sunda *lauk* biasanya berarti ikan (pengetahuan umum, perlu cek).'
			},
			{ su: 'hayam', id: 'ayam', register: 'netral', note: 'Pengetahuan umum.' },
			{ su: 'cau', id: 'pisang', register: 'netral' },
			{ su: 'bubur', id: 'bubur', register: 'netral' },
			{ su: 'sambel', id: 'sambal', register: 'netral' },
			{ su: 'lalab', id: 'lalapan', register: 'netral', note: 'Pengetahuan umum.' },
			{ su: 'oncom', id: 'oncom', register: 'netral' },
			{
				su: 'comro',
				id: 'comro (gorengan isi oncom)',
				register: 'loma',
				alt: 'combét',
				note: 'detikJabar: dalam lemes disebut *combét* (*oncom di jero*).'
			},
			{ su: 'ngeunah', id: 'enak', register: 'loma', alt: 'raos' },
			{ su: 'amis', id: 'manis', register: 'netral', note: 'Pengetahuan umum.' },
			{
				su: 'lada',
				id: 'pedas',
				register: 'netral',
				note: 'Pengetahuan umum. Hati-hati: *lada* di Sunda = pedas, bukan merica.'
			},
			{ su: 'haseum', id: 'asam', register: 'netral', note: 'Pengetahuan umum.' },
			{ su: 'lapar', id: 'lapar', register: 'netral' },
			{ su: 'seubeuh', id: 'kenyang', register: 'loma', alt: 'S: sesek; B: wareg' }
		],
		sources: ['mamikos-kalimat', 'detik-lemes-30', 'arifin-2016-undak-usuk', 'wikivoyage-sunda']
	},
	{
		id: 'tempat',
		title: 'Tempat dan arah',
		items: [
			{ su: 'imah', id: 'rumah', register: 'loma', alt: 'S: rorompok; B: bumi' },
			{ su: 'warung', id: 'warung', register: 'netral' },
			{ su: 'pasar', id: 'pasar', register: 'netral' },
			{ su: 'sakola', id: 'sekolah', register: 'netral' },
			{
				su: 'masigit',
				id: 'masjid',
				register: 'netral',
				note: 'Pengetahuan umum; masjid juga dipakai.'
			},
			{ su: 'jalan', id: 'jalan', register: 'netral' },
			{ su: 'kamar', id: 'kamar', register: 'netral' },
			{ su: 'dapur', id: 'dapur', register: 'loma', alt: 'pawon' },
			{ su: 'sawah', id: 'sawah', register: 'netral' },
			{ su: 'lembur', id: 'kampung', register: 'netral', note: 'Pengetahuan umum.' },
			{ su: 'di dieu', id: 'di sini', register: 'netral' },
			{ su: 'di dinya', id: 'di situ', register: 'netral' },
			{ su: 'di ditu', id: 'di sana', register: 'netral' },
			{ su: 'hareup', id: 'depan', register: 'loma', alt: 'payun' },
			{ su: 'tukang', id: 'belakang', register: 'loma', alt: 'pengker' },
			{ su: 'gigireun', id: 'sebelah, samping', register: 'loma', alt: 'gédéngeun' },
			{ su: 'luhur', id: 'atas', register: 'netral' },
			{ su: 'handap', id: 'bawah', register: 'netral', note: 'Pengetahuan umum.' },
			{ su: 'jero', id: 'dalam', register: 'loma', alt: 'lebet' },
			{ su: 'kénca', id: 'kiri', register: 'netral', alt: 'kiwa' },
			{ su: 'katuhu', id: 'kanan', register: 'netral', note: 'Pengetahuan umum.' },
			{ su: 'deukeut', id: 'dekat', register: 'loma', alt: 'caket' },
			{ su: 'jauh', id: 'jauh', register: 'loma', alt: 'tebih' }
		],
		sources: ['arifin-2016-undak-usuk', 'wikipedia-sundanese', 'mamikos-kalimat']
	},
	{
		id: 'kata-kerja',
		title: 'Kata kerja sehari-hari',
		items: [
			{ su: 'dahar', id: 'makan', register: 'loma', alt: 'S: neda; B: tuang' },
			{ su: 'nginum', id: 'minum', register: 'loma', alt: 'ngaleueut' },
			{ su: 'saré', id: 'tidur', register: 'loma', alt: 'S: mondok; B: kulem' },
			{ su: 'hudang', id: 'bangun', register: 'loma', alt: 'B: gugah' },
			{ su: 'mandi', id: 'mandi', register: 'loma', alt: 'ibak (loma); siram (B, perlu cek)' },
			{ su: 'indit', id: 'pergi', register: 'loma', alt: 'S: mios; B: angkat' },
			{ su: 'balik', id: 'pulang', register: 'loma', alt: 'S: wangsul; B: mulih' },
			{ su: 'datang', id: 'datang', register: 'loma', alt: 'S: dongkap; B: sumping' },
			{
				su: 'leumpang',
				id: 'berjalan kaki',
				register: 'loma',
				note: 'Wikipedia memberi *nyacat* sebagai lemes; jarang terdengar, perlu cek.'
			},
			{ su: 'lumpat', id: 'lari', register: 'netral' },
			{ su: 'diuk', id: 'duduk', register: 'loma', alt: 'S: calik; B: linggih' },
			{ su: 'nangtung', id: 'berdiri', register: 'loma', alt: 'ngadeg' },
			{ su: 'nénjo', id: 'melihat', register: 'loma', alt: 'S: ningal; B: ningali' },
			{ su: 'ngadéngé', id: 'mendengar', register: 'loma', alt: 'S: nguping; B: ngadangu' },
			{ su: 'ngomong', id: 'bicara', register: 'loma', alt: 'nyarios' },
			{ su: 'nanya', id: 'bertanya', register: 'loma', alt: 'S: naros; B: mariksa' },
			{ su: 'méré', id: 'memberi', register: 'loma', alt: 'masihan' },
			{ su: 'meuli', id: 'membeli', register: 'loma', alt: 'S: mésér; B: ngagaleuh' },
			{ su: 'nyokot', id: 'mengambil', register: 'loma', alt: 'S: ngabantun; B: nyandak' },
			{ su: 'mawa', id: 'membawa', register: 'loma', alt: 'B: nyandak' },
			{ su: 'ulin', id: 'bermain, main ke', register: 'loma', alt: 'ameng' },
			{ su: 'diajar', id: 'belajar', register: 'netral' },
			{ su: 'nyieun', id: 'membuat', register: 'loma', alt: 'ngadamel' },
			{ su: 'digawé', id: 'bekerja', register: 'loma', alt: 'damel' },
			{ su: 'nungguan', id: 'menunggu', register: 'loma', alt: 'ngantosan' }
		],
		sources: [
			'arifin-2016-undak-usuk',
			'wikipedia-sundanese',
			'detik-lemes-30',
			'haibunda-110',
			'denafri-2019-afiks'
		]
	},
	{
		id: 'kata-sifat',
		title: 'Kata sifat',
		items: [
			{ su: 'alus', id: 'bagus', register: 'loma', alt: 'saé' },
			{ su: 'goréng', id: 'jelek, buruk', register: 'loma', alt: 'awon' },
			{ su: 'gedé', id: 'besar', register: 'loma', alt: 'ageung' },
			{ su: 'leutik', id: 'kecil', register: 'loma', alt: 'alit' },
			{ su: 'geulis', id: 'cantik', register: 'netral' },
			{ su: 'kasép', id: 'ganteng', register: 'netral' },
			{ su: 'bageur', id: 'baik hati', register: 'netral' },
			{ su: 'pinter', id: 'pintar', register: 'netral' },
			{ su: 'mahal', id: 'mahal', register: 'loma', alt: 'awis' },
			{ su: 'murah', id: 'murah', register: 'loma', alt: 'mirah' },
			{ su: 'hésé', id: 'susah', register: 'loma', alt: 'sesah' },
			{ su: 'gampang', id: 'mudah', register: 'loma', alt: 'gampil' },
			{ su: 'loba', id: 'banyak', register: 'loma', alt: 'seueur' },
			{ su: 'saeutik', id: 'sedikit', register: 'loma', alt: 'sakedik' },
			{ su: 'beurat', id: 'berat', register: 'loma', alt: 'abot' },
			{ su: 'gancang', id: 'cepat', register: 'loma', alt: 'enggal' },
			{ su: 'heubeul', id: 'lama, tua (barang)', register: 'loma', alt: 'lami' },
			{ su: 'kolot', id: 'tua (orang)', register: 'loma', alt: 'sepuh' },
			{ su: 'ngora', id: 'muda', register: 'loma', alt: 'anom' },
			{ su: 'hareudang', id: 'gerah', register: 'netral' },
			{
				su: 'tiis',
				id: 'sejuk, dingin',
				register: 'netral',
				note: '*tiris* = kedinginan (rasa di badan).'
			},
			{ su: 'panas', id: 'panas', register: 'netral' }
		],
		sources: ['arifin-2016-undak-usuk', 'haibunda-110', 'detik-lemes-30', 'mamikos-kalimat']
	},
	{
		id: 'perasaan',
		title: 'Perasaan dan keadaan',
		items: [
			{ su: 'bungah', id: 'gembira', register: 'loma', alt: 'bingah' },
			{ su: 'ambek', id: 'marah', register: 'loma', alt: 'B: bendu' },
			{ su: 'ngambek', id: 'marah, ngambek', register: 'loma' },
			{ su: 'pundung', id: 'merajuk', register: 'loma' },
			{
				su: 'sieun',
				id: 'takut',
				register: 'netral',
				note: 'Pengetahuan umum; Arifin memberi *inggis*/*risi* dengan lemes *rempan*.'
			},
			{ su: 'éra', id: 'malu', register: 'loma', alt: 'S: isin; B: lingsem' },
			{ su: 'sono', id: 'kangen', register: 'netral', note: 'Pengetahuan umum.' },
			{ su: 'bogoh', id: 'cinta, naksir', register: 'netral' },
			{ su: 'resep', id: 'suka, senang', register: 'netral', note: 'Pengetahuan umum.' },
			{ su: 'hoream', id: 'malas', register: 'netral' },
			{ su: 'capé', id: 'capek', register: 'netral' },
			{ su: 'tunduh', id: 'mengantuk', register: 'netral' },
			{ su: 'hanaang', id: 'haus', register: 'netral', note: 'Pengetahuan umum.' },
			{ su: 'lieur', id: 'pusing, bingung', register: 'netral' },
			{ su: 'rieut', id: 'pusing (kepala)', register: 'loma', alt: 'puyeng' },
			{ su: 'reuwas', id: 'kaget', register: 'netral' },
			{ su: 'kaduhung', id: 'menyesal', register: 'netral' },
			{ su: 'karunya', id: 'kasihan', register: 'netral' },
			{ su: 'waas', id: 'terharu, rindu suasana lama', register: 'netral' },
			{ su: 'hariwang', id: 'khawatir', register: 'loma', alt: 'salempang' },
			{ su: 'keuheul', id: 'kesal, sebal', register: 'loma', note: 'Pengetahuan umum.' },
			{ su: 'hanjakal', id: 'sayang, menyesal (sayangnya)', register: 'netral' }
		],
		sources: ['haibunda-110', 'arifin-2016-undak-usuk', 'mamikos-kalimat', 'wahya-2019-euy']
	},
	{
		id: 'kata-tanya',
		title: 'Kata tanya',
		description:
			'Sepuluh kata tanya untuk memahami dan menjawab pertanyaan sehari-hari; bentuk lemes dicatat bila sumber memberinya.',
		items: [
			{ su: 'naon', id: 'apa', register: 'netral', note: 'Sama di loma dan lemes.' },
			{ su: 'saha', id: 'siapa', register: 'netral', note: 'Sama di loma dan lemes.' },
			{
				su: 'iraha',
				id: 'kapan',
				register: 'netral',
				note: 'Sama di loma dan lemes. *ti iraha* = sejak kapan.'
			},
			{
				su: 'di mana',
				id: 'di mana',
				register: 'loma',
				alt: 'di manten',
				note: 'Wikipedia Inggris memberi (di) *manten* sebagai bentuk lemes; Wikikamus mengartikan *manten* "mana".'
			},
			{
				su: 'ka mana',
				id: 'ke mana',
				register: 'netral',
				note: 'Pamekar Kelas II: "*Ka mana ibuna Randi meuli karcis*?"'
			},
			{
				su: 'ti mana',
				id: 'dari mana',
				register: 'netral',
				note: 'Pamekar Kelas II: "*Ari cai hujan ti mana asalna*?"'
			},
			{ su: 'kumaha', id: 'bagaimana', register: 'netral' },
			{ su: 'sabaraha', id: 'berapa', register: 'netral' },
			{
				su: 'naha / kunaon',
				id: 'kenapa',
				register: 'netral',
				note: 'Wikipedia Inggris menulis *naha*, *kunaon*; Wikikamus dan Wiktionary mengartikan keduanya "mengapa". Pamekar Kelas II: "*Ran, kunaon kamari teu sakola*?"'
			},
			{
				su: 'mana',
				id: 'yang mana',
				register: 'netral',
				note: '*Mana* tampak dalam di mana, *ka mana* dan *ti mana* di sumber. Arti "yang mana" berdiri sendiri belum ditemukan di sumber yang dibaca; berasal dari glos lama g:kalimat-tanya, perlu cek.'
			}
		],
		sources: [
			'wikipedia-sundanese',
			'sd-pamekar-2',
			'haibunda-110',
			'mamikos-kalimat',
			'celah-wikikamus-id',
			'alam-wikt-kaikki'
		]
	},
	{
		id: 'penunjuk',
		title: 'Kata penunjuk: ini, itu, sini, situ, sana',
		description: 'Penunjuk benda (ieu, éta), tempat (dieu, dinya, ditu) dan cara (kieu, kitu).',
		items: [
			{
				su: 'ieu',
				id: 'ini',
				register: 'netral',
				note: 'Wikikamus mencatat dua entri *ieu*, satu diartikan "ini" dan satu "itu"; yang "itu" tampak keliru karena Wiktionary Inggris dan Wikipedia Inggris ("*nu ieu*") sepakat "this".'
			},
			{
				su: 'éta',
				id: 'itu',
				register: 'netral',
				note: 'Wikikamus dan Wiktionary Inggris: "that". Wikikamus juga mencatat ejaan *eta*.'
			},
			{
				su: 'itu',
				id: 'itu',
				register: 'netral',
				example: { su: 'itu gedong', id: 'gedung itu' },
				note: 'Wikipédia Sunda (Kecap) mencantumkannya bersama *ieu*, *éta*, *kitu*, *kieu* sebagai *kecap panuduh wacana*, dengan contoh "*itu gedong*". Sumber lain di tema ini memakai *éta*; itu mungkin juga dikenal sebagai serapan, jadi *éta* tetap bentuk utama (perlu cek).'
			},
			{
				su: 'dieu',
				id: 'sini',
				register: 'netral',
				note: '*di dieu* = di sini, *ka dieu* = ke sini.'
			},
			{
				su: 'dinya',
				id: 'situ (dekat lawan bicara)',
				register: 'netral',
				note: 'Wiktionary Inggris: "there (at some distance from the speaker)"; juga dipakai sebagai kata ganti "kamu" (*dinya*). Wikikamus: *di dinya* = di situ.'
			},
			{
				su: 'ditu',
				id: 'sana (jauh dari pembicara dan lawan bicara)',
				register: 'netral',
				note: 'Wiktionary Inggris: "there (far away from the speaker and the addressee)".'
			},
			{
				su: 'kieu',
				id: 'begini',
				register: 'netral',
				note: 'Pamekar Kelas II: "*Kieu carana mah*."'
			},
			{
				su: 'kitu',
				id: 'begitu',
				register: 'netral',
				note: 'Wiktionary Inggris: "thus; in that way, like that". Pamekar Kelas I: "*Da apan kitu dina hirup mah*".'
			}
		],
		sources: [
			'wikipedia-sundanese',
			'sd-pamekar-2',
			'sd-pamekar-1',
			'celah-wikikamus-id',
			'alam-wikt-kaikki',
			'kuliah-wiki-kecap',
			'gaul-mojok-iya'
		]
	},
	{
		id: 'kata-depan-sambung',
		title: 'Kata depan dan kata sambung',
		description:
			'Kata depan tempat dan waktu, penghubung, dan pasangan lemesnya bila sumber memberinya.',
		items: [
			{
				su: 'di',
				id: 'di',
				register: 'netral',
				note: 'Penanda tempat (*di imah* = di rumah). Wikipedia Inggris: di untuk posisi.'
			},
			{
				su: 'ka',
				id: 'ke',
				register: 'netral',
				note: 'Arah menuju tempat atau orang (*ka pasar*). Wikipedia Inggris dan Wikikamus.'
			},
			{ su: 'ti', id: 'dari', register: 'netral', note: 'Asal (*ti Bandung*). Wikipedia Inggris.' },
			{
				su: 'dina',
				id: 'pada, di (tempat atau waktu khusus)',
				register: 'netral',
				note: 'Wikipedia Inggris: *dina* atau *na* untuk posisi khusus, dibedakan dari di. Pasangannya *kana* (ke, pada benda) dan *tina* (dari, terbuat dari).'
			},
			{
				su: 'ku',
				id: 'oleh; dengan, karena',
				register: 'netral',
				note: 'Penanda pelaku pada pasif (*dibantun ku abdi* = dibawa oleh saya). Wikikamus: "oleh, karena".'
			},
			{
				su: 'jeung',
				id: 'dan, dengan',
				register: 'loma',
				alt: 'sareng',
				note: 'Pasangan lemes menurut Arifin 2016 dan hibersunda (*sareng*).'
			},
			{
				su: 'tur',
				id: 'dan juga, serta',
				register: 'netral',
				alt: 'sarta',
				note: 'Wiktionary Inggris: *tur* "and also, as well as"; *sarta* "and; as well as". Hubungan loma dan lemes keduanya tidak tercatat di sumber.'
			},
			{ su: 'atawa', id: 'atau', register: 'netral' },
			{
				su: 'tapi',
				id: 'tetapi',
				register: 'loma',
				alt: 'nanging',
				note: 'Wikikamus: *nanging* = tetapi; hibersunda memuat *tapi*.'
			},
			{
				su: 'sabab',
				id: 'sebab, karena',
				register: 'loma',
				alt: 'margi',
				note: 'hibersunda: *sabab* loma, *margi* lemes (untuk orang lain).'
			},
			{
				su: 'lamun',
				id: 'kalau, jika',
				register: 'loma',
				alt: 'upami',
				note: 'hibersunda dan Wikikamus: *lamun* loma, *upami* lemes.'
			},
			{
				su: 'saméméh',
				id: 'sebelum',
				register: 'loma',
				alt: 'sateuacan',
				note: 'Wikipedia Inggris, tabel kata depan waktu.'
			},
			{
				su: 'sanggeus',
				id: 'sesudah',
				register: 'loma',
				alt: 'saparantos',
				note: 'Wikipedia Inggris dan hibersunda.'
			}
		],
		sources: [
			'wikipedia-sundanese',
			'arifin-2016-undak-usuk',
			'celah-hibersunda',
			'celah-wikikamus-id',
			'alam-wikt-kaikki'
		]
	},
	{
		id: 'hari-bulan',
		title: 'Nama hari dan bulan',
		description:
			'Tujuh nama hari dan dua belas bulan masehi. Nama bulan Sunda (Mulud, Rajab dan seterusnya) belum dimuat karena belum ada sumber yang dibaca.',
		items: [
			{
				su: 'Senén',
				id: 'Senin',
				register: 'netral',
				note: 'Pamekar Kelas II: "*Poé Senén tugas pikétna Yudi*".'
			},
			{ su: 'Salasa', id: 'Selasa', register: 'netral' },
			{ su: 'Rebo', id: 'Rabu', register: 'netral' },
			{ su: 'Kemis', id: 'Kamis', register: 'netral' },
			{
				su: "Juma'ah",
				id: 'Jumat',
				register: 'netral',
				note: "Wikivoyage menulis *Juma'ah*; Pamekar Kelas II menulis *Jumaah*."
			},
			{ su: 'Saptu', id: 'Sabtu', register: 'netral' },
			{
				su: 'Ahad',
				id: 'Minggu',
				register: 'netral',
				alt: 'Minggu',
				note: 'Wikivoyage: *Ahad* / Minggu.'
			},
			{ su: 'Januari', id: 'Januari', register: 'netral' },
			{ su: 'Pébruari', id: 'Februari', register: 'netral' },
			{ su: 'Maret', id: 'Maret', register: 'netral' },
			{ su: 'April', id: 'April', register: 'netral' },
			{ su: 'Méi', id: 'Mei', register: 'netral' },
			{ su: 'Juni', id: 'Juni', register: 'netral' },
			{ su: 'Juli', id: 'Juli', register: 'netral' },
			{ su: 'Agustus', id: 'Agustus', register: 'netral' },
			{ su: 'Séptémber', id: 'September', register: 'netral' },
			{ su: 'Oktober', id: 'Oktober', register: 'netral' },
			{ su: 'Nopémber', id: 'November', register: 'netral' },
			{ su: 'Désémber', id: 'Desember', register: 'netral' }
		],
		sources: ['wikivoyage-sunda', 'sd-pamekar-2', 'celah-wikikamus-id']
	},
	{
		id: 'kata-ganti',
		title: 'Kata ganti orang, dari lemes sampai kasar',
		description:
			'Orang pertama, kedua dan ketiga, tunggal dan jamak, urut dari paling halus ke paling kasar. Hanya bentuk yang ada di sumber; tidak ada bentuk kasar "mereka" di sumber, jadi tidak diisi. Basa kasar tidak termasuk tatakrama dan dipakai untuk marah, bertengkar atau kepada hewan. Terjemahan contoh adalah dari kami.',
		items: [
			{
				su: 'sim kuring',
				id: 'saya (orang pertama tunggal)',
				register: 'lemes',
				note: 'Paling halus untuk diri sendiri; resmi, kepada yang dihormati. Wikipedia Inggris menyebutnya formal.',
				example: {
					su: 'Sim kuring baris nyarengan lumangsungna ieu acara dugi ka réngsé.',
					id: 'Saya akan menemani jalannya acara ini sampai selesai.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'abdi',
				id: 'saya (orang pertama tunggal)',
				register: 'lemes',
				note: 'Lemes tidak resmi; yang paling umum dipakai kepada orang yang lebih tua atau belum akrab.',
				example: {
					su: 'Abdi wangsul ti Buah Batu, Bandung.',
					id: 'Saya pulang dari Buah Batu, Bandung.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'kuring',
				id: 'saya, aku',
				register: 'loma',
				note: 'Loma biasa. Wikipedia Inggris menyebutnya "formal" di tingkat loma, sedangkan Wikipédia Sunda hanya menulis loma.',
				example: {
					su: 'Kuring mah asa kakara manggih euy, domba sukuna lima mah.',
					id: 'Saya sih rasanya baru menemukan, domba berkaki lima.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'déwék',
				id: 'saya, aku',
				register: 'loma',
				note: 'Loma, sejajar dengan *kuring* (Wikipédia Sunda).'
			},
			{
				su: 'urang',
				id: 'saya, aku; kita (inklusif)',
				register: 'loma',
				note: 'Loma. Juga berarti "kita" bila lawan bicara ikut termasuk; kata *urang* lain berarti "orang".'
			},
			{
				su: 'kami / kaula',
				id: 'saya, aku (meninggikan diri)',
				register: 'loma',
				note: 'Loma yang "*ngaluhurkeun ajén sorangan*" (meninggikan nilai diri sendiri). Wikikamus: dipakai kepada orang yang sudah sangat akrab. Bukan "kami" eksklusif seperti di bahasa Indonesia.',
				example: {
					su: 'Kaula rék nitah ka Patih Lirbaya.',
					id: 'Aku mau menyuruh Patih Lirbaya.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'aing',
				id: 'aku (kasar)',
				register: 'kasar',
				note: 'Kasar; untuk marah, bertengkar, mengecam atau kepada hewan, tidak termasuk tatakrama (Wikipédia Sunda "Tatakrama basa Sunda").',
				example: {
					su: 'Teu sudi aing mah panggih jeung jalma kitu.',
					id: 'Aku tidak sudi bertemu orang seperti itu.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'sim kuring sadayana',
				id: 'kami (eksklusif)',
				register: 'lemes',
				note: 'Lemes resmi, jamak dari *sim kuring*; lawan bicara tidak ikut.',
				example: {
					su: 'Sim kuring sadayana baris dongkap luyu sareng pamundut.',
					id: 'Kami semua akan datang sesuai permintaan.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'abdi sadayana',
				id: 'kami (eksklusif)',
				register: 'lemes',
				note: 'Lemes tidak resmi, jamak dari *abdi*.',
				example: {
					su: 'Abdi sadayana nyanggakeun kumaha kasapukan balaréa waé.',
					id: 'Kami semua menyerahkan kepada kesepakatan bersama saja.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'urang samudayana',
				id: 'kita semua (inklusif)',
				register: 'lemes',
				note: 'Hanya di tabel Wikipedia Inggris, tingkat lemes untuk "kita" yang mencakup lawan bicara.'
			},
			{
				su: 'kuring saréréa',
				id: 'kami semua (eksklusif)',
				register: 'loma',
				note: 'Loma, jamak dari *kuring*.'
			},
			{
				su: 'arurang',
				id: 'kita (inklusif)',
				register: 'loma',
				alt: 'urang',
				note: 'Wikipedia Inggris: *arurang* / *urang* untuk "kita" loma; Wikikamus: *arurang* = kami, kita.'
			},
			{
				su: 'aing kabéhan',
				id: 'kami semua (kasar)',
				register: 'kasar',
				note: 'Hanya Wikipedia Inggris; bentuk kasar "kami" eksklusif. Tidak ada bentuk kasar "kita" di sumber.'
			},
			{
				su: 'bapa / ibu',
				id: 'Bapak / Ibu (kamu, untuk yang dihormati)',
				register: 'lemes',
				note: 'Orang kedua yang paling halus: kepada yang dihormati dipakai sapaan kekerabatan (bapa, ibu, dan seterusnya), bukan kata ganti.',
				example: {
					su: 'Bapa Pupuhu Sakola anu ku sim kuring dipikahormat.',
					id: 'Bapak Kepala Sekolah yang saya hormati.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'anjeun',
				id: 'Anda, kamu (sapantaran)',
				register: 'lemes',
				note: 'Lemes kepada yang sebaya atau sapantaran; juga dipakai kepada orang yang belum akrab.',
				example: {
					su: 'Anjeun téh pinter, ngan hanjakal mun di kelas tara nyarita.',
					id: 'Kamu pintar, hanya sayang kalau di kelas tidak pernah bicara.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'hidep',
				id: 'kamu (kepada yang lebih muda)',
				register: 'lemes',
				note: 'Wikipedia Inggris dan Wikikamus: lemes atau biasa kepada yang lebih muda atau anak kecil. Wikipédia Sunda (Citakan Tatakrama) menaruhnya di kolom loma bersama *manéh*; sumber berbeda.'
			},
			{
				su: 'manéh',
				id: 'kamu, engkau',
				register: 'loma',
				note: 'Loma, kepada teman sebaya atau yang lebih muda.',
				example: {
					su: 'Manéh mah dibéjaan téh tara ngagugu.',
					id: 'Kamu itu dikasih tahu tidak pernah menurut.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'silaing',
				id: 'kamu, engkau',
				register: 'loma',
				note: 'Loma, sejajar dengan *manéh* (Wikipédia Sunda dan Wikipedia Inggris).'
			},
			{
				su: 'sia',
				id: 'kamu (kasar)',
				register: 'kasar',
				note: 'Kasar; sepadan dengan *aing*.',
				example: {
					su: 'Sia ku aing rék diteunggeul.',
					id: 'Kamu mau kupukul.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'aranjeun',
				id: 'kalian',
				register: 'lemes',
				note: 'Lemes, jamak dari *anjeun*.',
				example: {
					su: 'Aranjeun kudu apal yén organisasi mah kudu digawé babarengan.',
					id: 'Kalian harus tahu bahwa organisasi itu harus dikerjakan bersama.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'haridep',
				id: 'kalian (kepada yang lebih muda)',
				register: 'lemes',
				note: 'Hanya Wikipedia Inggris dan Wikikamus.'
			},
			{
				su: 'hidep saréréa',
				id: 'kalian semua (kepada yang lebih muda)',
				register: 'lemes',
				note: 'Lemes kepada *sahandapeun* (yang lebih muda atau lebih rendah).',
				example: {
					su: 'Hidep saréréa adi-adi bapa sing junun lamun dialajarna téh.',
					id: 'Kalian semua, adik-adik Bapak, tekunlah dalam belajar.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'maranéh',
				id: 'kalian',
				register: 'loma',
				note: 'Loma, jamak dari *manéh*.',
				example: {
					su: 'Maranéh kudu bener dina nyanghareupan masalah jeung babaturan téh.',
					id: 'Kalian harus benar dalam menghadapi masalah dengan teman.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'saria / sararia',
				id: 'kalian (kasar)',
				register: 'kasar',
				note: 'Hanya Wikipedia Inggris (*saria*, *sararia*, kolom kasar); Wikikamus mengartikan *sararia* "kalian (lebih banyak lagi)".'
			},
			{
				su: 'mantenna',
				id: 'beliau, dia (yang sangat dihormati)',
				register: 'lemes',
				note: 'Lemes kepada yang dihormati; lebih tinggi dari *anjeunna*.',
				example: {
					su: 'Mantenna mah parantos jejem ku pangarti jeung pangalaman.',
					id: 'Beliau sudah matang dengan pengertian dan pengalaman (terjemahan jejem perlu cek).',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'anjeunna',
				id: 'dia, beliau',
				register: 'lemes',
				note: 'Lemes.',
				example: {
					su: 'Anjeunna janten conto pamingpin anu wijaksana.',
					id: 'Dia menjadi contoh pemimpin yang bijaksana.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'manéhna / inyana',
				id: 'dia',
				register: 'loma',
				note: 'Loma.',
				example: {
					su: 'Manéhna mah teu apaleun yén harga baju téh dimahalkeun.',
					id: 'Dia itu tidak tahu bahwa harga baju dimahalkan.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'si éta',
				id: 'dia (kasar)',
				register: 'kasar',
				note: 'Hanya Wikipedia Inggris (kolom kasar untuk orang ketiga).'
			},
			{
				su: 'aranjeunna',
				id: 'mereka',
				register: 'lemes',
				note: 'Lemes, jamak dari *anjeunna*.',
				example: {
					su: 'Aranjeunna mah langkung paos kana pasualan pangajaran di sakola mah.',
					id: 'Mereka lebih paham soal pengajaran di sekolah (terjemahan paos perlu cek).',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			},
			{
				su: 'maranéhna',
				id: 'mereka',
				register: 'loma',
				note: 'Loma, jamak dari *manéhna*.',
				example: {
					su: 'Maranéhna kudu apal kana aturan di pabrik anu teu meunang direumpak.',
					id: 'Mereka harus tahu aturan di pabrik yang tidak boleh dilanggar.',
					note: 'Wikipédia Sunda (Citakan Kecap gaganti); terjemahan kami.'
				}
			}
		],
		sources: [
			'kuliah-wiki-kecap',
			'kg-wiki-tatakrama-citakan',
			'wikipedia-sundanese',
			'kuliah-wiki-tatakrama',
			'celah-wikikamus-id',
			'celah-hibersunda',
			'alam-wikt-kaikki'
		]
	}
];
