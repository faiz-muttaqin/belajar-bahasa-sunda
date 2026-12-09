import type { GrammarPoint, Source, VocabTheme } from '../types.js';

/**
 * Aturan undak-usuk basa (tatakrama basa) dan sebutan keluarga. Semua sumber dibaca
 * pada 2026-12-08. Kalimat contoh dikutip dari sumber dan dinormalkan ke ejaan é dan eu;
 * kalimat yang disusun sendiri dari kosakata sumber ditandai di `note`.
 * Catatan riset: docs/research/undak-usuk/aturan.md.
 */
export const uuRuleSources: Source[] = [
	{
		id: 'uu-rs-suwiki-tatakrama',
		title:
			'Tatakrama basa Sunda (Wikipédia basa Sunda), dengan citakan pancakaki, gaganti ngaran, laki rabi',
		url: 'https://su.wikipedia.org/wiki/Tatakrama_basa_Sunda',
		author: 'Wikipédia basa Sunda',
		note: 'Keputusan Kongrés Basa Sunda 1988 di Cipayung: istilah tatakrama basa menggantikan undak-usuk; basa hormat dan basa loma; basa kasar (garihal) untuk marah, bertengkar, dan hewan. Tabel pancakaki loma / hormat keur sorangan / hormat keur batur.'
	},
	{
		id: 'uu-rs-suwiki-pancakaki',
		title: 'Pancakaki (Wikipédia basa Sunda)',
		url: 'https://su.wikipedia.org/wiki/Pancakaki',
		author: 'Wikipédia basa Sunda',
		note: 'Daftar silsilah ke atas, ke bawah, ke samping, karena perkawinan, dan urutan anak (cikal, panengah, pangais bungsu, bungsu).'
	},
	{
		id: 'uu-rs-suwiki-kecap-sulur',
		title: 'Kecap sulur (Wikipédia basa Sunda)',
		url: 'https://su.wikipedia.org/wiki/Kecap_sulur',
		author: 'Wikipédia basa Sunda',
		note: 'Kata ganti orang pertama, kedua, ketiga dengan contoh kalimat, dan kecap sesebutan (bapa, ema, emang, aki, bibi, alo) sebagai pengganti kata ganti. Mengutip buku Galuring Basa Sunda.'
	},
	{
		id: 'uu-rs-idwiki-tatakrama',
		title: 'Tatakrama bahasa Sunda (Wikipedia bahasa Indonesia)',
		url: 'https://id.wikipedia.org/wiki/Tatakrama_bahasa_Sunda',
		author: 'Wikipedia',
		note: 'Pembagian hormat ka batur, hormat ka sorangan, loma; keputusan kongres 1988 dan 2001; cerita yang sama dalam ragam hormat dan loma; tabel kata ganti per tingkat.'
	},
	{
		id: 'uu-rs-idwiki-hormat',
		title: 'Hormat (Wikipedia bahasa Indonesia)',
		url: 'https://id.wikipedia.org/wiki/Hormat',
		author: 'Wikipedia',
		note: 'Versi lama (luhur, lemes, sedeng) dan versi baru (hormat ka batur, hormat ka sorangan); pola pun dan tuang; kata loma dipakai untuk diri sendiri bila tidak ada kata sedeng.'
	},
	{
		id: 'uu-rs-idwiki-loma',
		title: 'Loma (Wikipedia bahasa Indonesia)',
		url: 'https://id.wikipedia.org/wiki/Loma',
		author: 'Wikipedia',
		note: 'Versi lama loma (panengah, kasar, kasar pisan) dengan contoh, dan loma versi baru setelah kongres.'
	},
	{
		id: 'uu-rs-idwiki-kata-loma',
		title: 'Kata loma (Wikipedia bahasa Indonesia)',
		url: 'https://id.wikipedia.org/wiki/Kata_loma',
		author: 'Wikipedia',
		note: 'Kata loma juga disebut kata kasar di buku lama; kata tak bertingkat (naon, saha, iraha, sabaraha); tabel enam jenis kata dari cohag sampai lemes pisan.'
	},
	{
		id: 'uu-rs-idwiki-kata-sedeng',
		title: 'Kata sedeng (Wikipedia bahasa Indonesia)',
		url: 'https://id.wikipedia.org/wiki/Kata_sedeng',
		author: 'Wikipedia',
		note: 'Kata sedeng = kata untuk merendahkan diri (wangsul, bantun, rorompok, bojo, neda, mondok).'
	},
	{
		id: 'uu-rs-idwiki-kata-lemes-enteng',
		title: 'Kata lemes enteng (Wikipedia bahasa Indonesia)',
		url: 'https://id.wikipedia.org/wiki/Kata_lemes_enteng',
		author: 'Wikipedia',
		note: 'Kata lemes yang sama untuk diri sendiri dan orang lain (sareng, upami, supados, badé, kedah) dan pola pembentukannya (-os, -nten, a > i, u > a).'
	},
	{
		id: 'uu-rs-idwiki-kata-lemes-pisan',
		title: 'Kata lemes pisan (Wikipedia bahasa Indonesia)',
		url: 'https://id.wikipedia.org/wiki/Kata_lemes_pisan',
		author: 'Wikipedia',
		note: 'Kata untuk bangsawan, raja, dan Tuhan pada zaman feodal (linggih, kakasih, galih, ngandika); sekarang jarang dipakai.'
	},
	{
		id: 'uu-rs-idwiki-kata-cohag',
		title: 'Kata cohag (Wikipedia bahasa Indonesia)',
		url: 'https://id.wikipedia.org/wiki/Kata_cohag',
		author: 'Wikipedia',
		note: 'Kata kasar pisan atau garihal: kokod, molor, kéok, sudi, bentét, gegembung, begug.'
	},
	{
		id: 'uu-rs-idwiki-kata-panengah',
		title: 'Kata panengah (Wikipedia bahasa Indonesia)',
		url: 'https://id.wikipedia.org/wiki/Kata_panengah',
		author: 'Wikipedia',
		note: 'Kata panengah (mulang, panon, maot, cunduk), dulu ragam sendiri, sekarang dianggap loma.'
	},
	{
		id: 'uu-rs-idwiki-sejarah',
		title: 'Sejarah bahasa Sunda (Wikipedia bahasa Indonesia)',
		url: 'https://id.wikipedia.org/wiki/Sejarah_bahasa_Sunda',
		author: 'Wikipedia',
		note: 'Tingkatan bahasa mulai muncul pada masa bahasa Sunda Klasik (abad ke-17 sampai pertengahan abad ke-19), diadopsi dari kebudayaan monarki bercorak Islam.'
	},
	{
		id: 'uu-rs-suherman-2022',
		title:
			'Contrastive analysis of errors in the use of Japanese and Sundanese speech level categories for themselves (Kenjougo and Lemes Keur Sorangan), JRLLC 5(1), 2022',
		url: 'https://publikasi.dinus.ac.id/index.php/jrllc/article/download/6706/pdf',
		author: 'Eman Suherman',
		note: 'Pembagian tingkat menurut Ardiwinata, Coolsma, Adiwidjaja, Djajawiguna; tabel lemes keur sorangan / keur batur; angket kesalahan (22% dosen, 15% masyarakat umum) dengan kalimat yang salah.'
	},
	{
		id: 'uu-rs-afsari-2023',
		title: 'Diversity of Sundanese forms of address usage in family (TPLS 13(11), 2023)',
		url: 'https://tpls.academypublication.com/index.php/tpls/article/download/6886/5624/20341',
		author: 'Asri Soraya Afsari, Cece Sobarna, Wahya, Mikihiro Moriyama',
		note: 'Sapaan dalam keluarga Sunda di pinggiran Bandung: nama, sebutan kekerabatan, panggilan sayang, kata ganti; perubahan sapaan saat senang, sedih, marah. Banyak kalimat asli.'
	},
	{
		id: 'uu-rs-azzahra-2025',
		title:
			'Undak Usuk Basa as a reflection of social hierarchy in Sundanese communication (Al-Maarief 7, 2025)',
		url: 'https://ejurnal.iainpare.ac.id/index.php/ALMAARIEF/article/download/13092/2873/34901',
		author: 'Salsa Bila Az Zahra, Mirna Nur Alia Abdullah, Elisabeth Morimoto, Wilodati',
		note: 'Tinjauan pustaka: anak lemes ke orang tua, orang tua boleh loma; remaja kota memakai loma ke orang yang lebih tua; media digital mengikis undak-usuk.'
	},
	{
		id: 'uu-rs-asteka-2024',
		title:
			'Politeness in language in the undak usuk basa as a local wisdom of the Sundanese people (Kembara 10(2), 2024)',
		url: 'https://ejournal.umm.ac.id/index.php/kembara/article/download/36031/15746',
		author: 'Pipik Asteka, Risma Khairun Nisya, Ima Siti Rahmawati',
		note: 'Data tuturan siswa SMA di Kuningan dan Majalengka: ke guru, ke pedagang kantin, antarteman; contoh "hapunten ngawagel".'
	},
	{
		id: 'uu-rs-navita-2025',
		title:
			'Analisis kontrastif kata sapaan/panggilan dalam keluarga pada bahasa Sunda dan bahasa Indonesia (Jurnal Bastra 10(3), 2025)',
		url: 'https://bastra.uho.ac.id/index.php/journal/article/download/1499/722/3836',
		author: 'Nurkaila Navita, Arum Handayani, Odien Rosidin',
		note: 'Sapaan keluarga di Pandeglang (Bapak, Emak, Abah/Aki, Ende/Nini, Aa, Tétéh, Adé, Uwa, Mamang, Bibi) dengan contoh percakapan.'
	},
	{
		id: 'uu-rs-pamekar-4',
		title:
			'Pamekar Diajar Basa Sunda pikeun murid SD/MI kelas IV (Dinas Pendidikan Jawa Barat, 2014)',
		url: 'https://ebin.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-iv-9786021300008-9786021300046.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Bagian "Ngalarapkeun Undak-Usuk Basa": pasangan kalimat Bapa mulih / Abdi wangsul, Mamah tuang / Abdi neda, dan latihan untuk Wa, Mang, Pa Guru, Bu Guru.'
	},
	{
		id: 'uu-rs-detik-pancakaki',
		title:
			'Pancakaki, silsilah keluarga dalam bahasa Sunda: nama keturunan dan saudara (detikJabar, 2023)',
		url: 'https://www.detik.com/jabar/budaya/d-6691776/pancakaki-silsilah-keluarga-dalam-bahasa-sunda-nama-keturunan-dan-saudara',
		author: 'Tya Eka Yulianti (detikJabar)',
		note: 'Urutan keturunan ke atas dan ke bawah (buyut, bao, janggawaréng, udeg-udeg, gantung siwur), saudara ke samping, mertua, ipar; mengutip Peperenian Urang Sunda (2005).'
	},
	{
		id: 'uu-rs-detik-makan',
		title:
			'20 istilah makan dalam bahasa Sunda, disertai contoh kalimat dan artinya (detikJabar, 2023)',
		url: 'https://www.detik.com/jabar/budaya/d-6556576/20-istilah-makan-dalam-bahasa-sunda-disertai-contoh-kalimat-dan-artinya',
		author: 'Tya Eka Yulianti (detikJabar)',
		note: 'neda untuk diri sendiri, tuang untuk orang lain, dahar loma, dengan contoh kalimat.'
	},
	{
		id: 'uu-rs-cnn-aing-maneh',
		title: 'Aing-Maneh dalam undak-usuk basa Sunda (CNN Indonesia, 2017)',
		url: 'https://www.cnnindonesia.com/edukasi/20171023150234-445-250340/aing-maneh-dalam-undak-usuk-basa-sunda',
		author: 'CNN Indonesia',
		note: 'aing dan sia kasar, manéh dan urang loma, abdi dan anjeun lemes; aing tidak pantas di depan orang tua; orang Baduy tidak mengenal undak-usuk.'
	},
	{
		id: 'uu-rs-mojok-kasar',
		title:
			'10 kosakata bahasa Sunda yang sebenarnya kasar, tapi nggak disadari banyak orang (Mojok, 2024)',
		url: 'https://mojok.co/terminal/kosakata-bahasa-sunda-kasar-tapi-nggak-disadari-banyak-orang/',
		author: 'Erfransdo (Terminal Mojok)',
		note: 'aing, sia, beungeut, ngajedog sebagai kata kasar; meuli, dahar, saré, balik sebagai loma yang tidak pantas ke orang tua.'
	},
	{
		id: 'uu-rs-mojok-euy',
		title:
			'Panduan menggunakan kata euy secara tepat dalam percakapan bahasa Sunda sehari-hari (Mojok, 2021)',
		url: 'https://mojok.co/terminal/panduan-menggunakan-kata-euy-secara-tepat-dalam-percakapan-bahasa-sunda-sehari-hari/',
		author: 'Rahadian (Terminal Mojok)',
		note: 'euy untuk lawan bicara sebaya atau sangat akrab; ke orang yang lebih tua terkesan tidak sopan.'
	},
	{
		id: 'uu-rs-mojok-panggilan-perempuan',
		title:
			'Panduan menggunakan panggilan eneng, teteh, ceuceu, dan nyai kepada perempuan Sunda (Mojok, 2021)',
		url: 'https://mojok.co/terminal/panduan-menggunakan-panggilan-eneng-teteh-ceuceu-dan-nyai-kepada-perempuan-sunda/',
		author: 'Raihan Rizkuloh Gantiar Putra (Terminal Mojok)',
		note: 'Eneng/néng, tétéh/téh, ceuceu/ceu, nyai: untuk siapa dan seberapa sopan; contoh sopir angkot "Badé angkat ka mana, Neng?".'
	},
	{
		id: 'uu-rs-mojok-panggilan-pria',
		title: 'Panggilan pria berdasarkan usia dalam bahasa Sunda (Mojok, 2021)',
		url: 'https://mojok.co/terminal/panggilan-pria-berdasarkan-usia-dalam-bahasa-sunda/',
		author: 'Rahadian (Terminal Mojok)',
		note: 'Jang, yi (lebih sopan dari jang), aa, akang (lebih formal dari aa).'
	},
	{
		id: 'uu-rs-mojok-mang',
		title: 'Memahami panggilan mang di Sunda agar nggak salah kaprah (Mojok, 2020)',
		url: 'https://mojok.co/terminal/memahami-panggilan-mang-di-sunda-agar-nggak-salah-kaprah/',
		author: 'Muhammad Ridwansyah (Terminal Mojok)',
		note: 'Amang/mang = paman, juga untuk laki-laki dewasa, sesama santri, pedagang; contoh "Mang, ngiring!".'
	},
	{
		id: 'uu-rs-mojok-panggilan-sayang',
		title: '3 panggilan sayang dalam bahasa Sunda buat pasangan dimabuk asmara (Mojok, 2022)',
		url: 'https://mojok.co/terminal/3-panggilan-sayang-dalam-bahasa-sunda/',
		author: 'Raden Muhammad Wisnu (Terminal Mojok)',
		note: 'Engkang (istri ke suami, lebih hormat dari akang), nyai/nyi (suami ke istri), aa dan eneng antarpasangan.'
	},
	{
		id: 'uu-rs-mamikos-halus',
		title:
			'115 contoh kalimat bahasa Sunda halus beserta artinya dalam kehidupan sehari-hari (Mamikos, 2025)',
		url: 'https://mamikos.com/info/contoh-kalimat-bahasa-sunda-halus-beserta-artinya-pljr/?halaman=all',
		author: 'Nana (Mamikos Info)',
		note: 'Kalimat halus sehari-hari; dipakai hanya untuk "Dupi Akang/Tétéh nuju damel?" dan "Ieu mobil téh kagungan pun bapa".'
	}
];

export const uuRules: GrammarPoint[] = [
	{
		id: 'uu-r-sajarah',
		title: 'Sejarah: dari banyak tingkat menjadi basa hormat dan basa loma',
		level: 'sma',
		explanation:
			'Dulu *undak-usuk basa* dibagi menjadi banyak tingkat, dan setiap ahli membaginya berbeda. Suherman (2022) mencatat: Ardiwinata membagi lemes pisan, lemes biasa, lemes *keur sorangan*, sedeng, songong, dan songong paranti nyarékan; Coolsma membagi lemes pisan, lemes, sedeng, kasar, kasar pisan; R.I. Adiwidjaja membagi luhur, lemes, sedeng, panengah, kasar, kasar pisan; Djajawiguna membagi lemes, sedeng, panengah, wajar (loma), dan cohag. Wikipedia Inggris meringkasnya menjadi enam: kasar, sedeng, lemes, lemes pisan, kasar pisan, dan panengah.\n' +
			'Tingkat lama ini mengikuti masyarakat feodal. Basa luhur atau lemes pisan dipakai bawahan kepada bupati, residen, raja, dan dalam doa kepada Tuhan. Panengah dipakai menak muda kepada rakyat yang lebih tua, atau pejabat kepada bawahannya. Kasar pisan dipakai bangsawan kepada orang rendahan, orang yang bertengkar, dan untuk hewan (Wikipedia Indonesia).\n' +
			'Kongrés Basa Sunda tahun 1988 di Cipayung, Bogor, menyederhanakannya menjadi dua ragam: *basa hormat* (lemes) dan *basa loma*. Istilah *undak-usuk basa* diganti dengan *tatakrama basa*, karena undak-usuk dianggap membedakan kelas sosial, sedangkan tatakrama dimaksudkan untuk saling menghormati (Wikipédia Sunda). Satu catatan kaki di Wikipedia Indonesia menyebut kongres itu sebagai kongres ke-5 tahun 1986; sumber lain menulis 1988. Suherman (2022, mengutip Gunardi dkk. 1996) juga mencatat penelitian pragmatik tahun 1991 yang membagi dua: kasar dan lemes. Konferensi Internasional Budaya Sunda 2001 tetap membagi dua, sedangkan Kongrés Basa Sunda VII 2001 di Garut menyebut tiga: loma, hormat *keur sorangan*, hormat *keur batur*. *Basa kasar* tetap ada, tetapi tidak dihitung sebagai bagian dari tatakrama.\n' +
			'Asal-usul: Wikipedia Indonesia menyebut tingkatan bahasa mulai muncul pada masa bahasa Sunda Klasik (abad ke-17 sampai pertengahan abad ke-19), diadopsi dari kebudayaan monarki bercorak Islam. Tulisan populer sering menghubungkannya dengan kekuasaan Mataram atas Priangan; klaim ini tidak ada di sumber yang dibaca langsung, jadi anggap belum terverifikasi. CNN (2017) mencatat orang Baduy tidak mengenal undak-usuk. Bandingkan dengan bahasa Jawa: Az Zahra dkk. (2025) menilai sistem Sunda lebih sederhana daripada krama, madya, ngoko di Jawa.',
		pattern:
			'Dulu: lemes pisan > lemes > sedeng > panengah > kasar (loma) > kasar pisan (cohag)\nSekarang: basa hormat (keur batur, keur sorangan) | basa loma | basa kasar di luar tatakrama',
		examples: [
			{
				su: 'ngajangkor, indit, miang, mios, angkat, jengkar',
				id: 'pergi, dari tingkat paling kasar sampai paling halus',
				literal: 'cohag, loma, panengah, sedeng, lemes, lemes pisan',
				note: 'Tabel enam jenis kata di Wikipedia Indonesia. Sekarang yang perlu dikuasai: *indit* (loma), *mios* (untuk diri sendiri), *angkat* (untuk orang yang dihormati).'
			},
			{
				su: 'aing, déwék, kuring, abdi, jisim abdi, abdi gusti',
				id: 'saya, dari tingkat paling kasar sampai paling halus',
				literal: 'cohag, loma, panengah, sedeng, lemes, lemes pisan',
				note: 'Tabel yang sama. *Abdi* sudah cukup untuk bicara sopan; *jisim abdi* dan *abdi gusti* adalah bentuk zaman feodal.'
			},
			{
				su: 'kojor, paéh, maot, nilar, pupus, perlaya',
				id: 'mati, meninggal, dari tingkat paling kasar sampai paling halus',
				literal: 'cohag, loma, panengah, sedeng, lemes, lemes pisan',
				note: 'Wikipedia menaruh *paéh* di loma dan *kojor* di cohag; levels.ts memberi *paéh* sebagai kasar. Untuk orang yang dihormati pakai *pupus*.'
			},
			{
				su: 'Mang Lebé, ulah teuing mulang ayeuna atuh.',
				id: 'Mang Lebé, jangan pulang sekarang dong.',
				literal: 'Mang Lebé, jangan sampai pulang(panengah) sekarang ATUH',
				note: 'Contoh ragam panengah zaman dulu (Wikipedia Indonesia, Loma). Sekarang *mulang* dianggap kata loma biasa.'
			},
			{
				su: 'Tong, kuring mah rék indit téh poé isuk baé, méméh lohor.',
				id: 'Nak, saya perginya besok saja, sebelum zuhur.',
				literal: 'Tong(nama panggilan), saya MAH mau pergi TÉH hari besok saja, sebelum zuhur',
				note: 'Ragam loma (Wikipedia Indonesia).'
			},
			{
				su: 'Hapunten, abdi mah badé mios ti payun baé, bilih kabujeng hujan!',
				id: 'Maaf, saya duluan saja, takut keburu hujan!',
				literal: 'maaf, saya MAH mau pergi(merendah) dari depan saja, kalau-kalau keburu hujan',
				note: 'Ragam hormat keur sorangan, isi yang sama dengan contoh loma di atas (Wikipedia Indonesia).'
			}
		],
		sources: [
			'uu-rs-suherman-2022',
			'wikipedia-sundanese',
			'uu-rs-suwiki-tatakrama',
			'uu-rs-idwiki-tatakrama',
			'uu-rs-idwiki-hormat',
			'uu-rs-idwiki-loma',
			'uu-rs-idwiki-kata-loma',
			'uu-rs-idwiki-sejarah',
			'uu-rs-cnn-aing-maneh',
			'uu-rs-azzahra-2025'
		]
	},
	{
		id: 'uu-r-ragam-kecap',
		title: 'Jenis kata di balik tingkat: loma, sedeng, lemes, lemes énténg, lemes pisan, cohag',
		level: 'kuliah',
		explanation:
			'Ragam (cara bicara) berbeda dengan jenis kata. Kata loma adalah dasar semua kosakata. Sekitar 400 sampai 500 kata loma punya padanan lemes; sisanya tak bertingkat dan dipakai di semua ragam, misalnya *naon*, *saha*, *iraha*, *sabaraha*, *kunaon*, *genep* (Wikipedia Indonesia, Kata loma).\n' +
			'Jenis kata yang perlu dikenali:\n' +
			'- Kata lemes: meninggikan orang lain (*tuang*, *kulem*, *mulih*, *bumi*).\n' +
			'- Kata sedeng: merendahkan diri sendiri (*neda*, *mondok*, *wangsul*, *bantun*, *rorompok*, *bojo*).\n' +
			'- Kata lemes énténg: satu bentuk lemes untuk kedua arah (*sareng*, *upami*, *supados*, *badé*, *kedah*, *sesah*, *hapunten*).\n' +
			'- Kata panengah: dulu ragam tersendiri (*mulang*, *panon*, *maot*, *cunduk*), sekarang dianggap loma.\n' +
			'- Kata lemes pisan: untuk bangsawan dan Tuhan (*linggih*, *kakasih*, *galih*, *ngandika*), sekarang jarang dan sering disamakan dengan lemes biasa.\n' +
			'- Kata cohag (kasar pisan, garihal): bentuknya lain sama sekali (*kokod*, *molor*, *gegembung*).\n' +
			'Banyak kata lemes dibentuk dengan pola bunyi: akhiran -os (*carita* > *carios*, *harti* > *hartos*, *rasa* > *raos*), -nten (*hampura* > *hapunten*, *kira* > *kinten*, *percaya* > *percanten*), a menjadi i (*warga* > *wargi*, *rupa* > *rupi*, *coba* > *cobi*), u menjadi a (*kudu* > *kedah*, *tepung* > *tepang*), -jeng (*laju* > *lajeng*, *buru* > *bujeng*). Pola ini membantu menebak, tetapi banyak kata lemes tidak beraturan dan harus dihafal (Suherman 2022).\n' +
			'Jebakan istilah: kamus dan tata bahasa lama (Coolsma) menandai kata loma dengan k atau K, kependekan kasar. Jadi "*kecap kasar*" di buku lama sering berarti loma, bukan makian. Dalam bahasa Indonesia, sisa sistem ini hanya terasa pada kata seperti beliau dan berkenan (Afsari dkk. 2023).',
		pattern:
			'loma (dasar) → sedeng (untuk diri) / lemes (untuk orang lain); lemes énténg = sama untuk keduanya',
		examples: [
			{
				su: 'balik, wangsul, mulih',
				id: 'pulang',
				literal: 'loma, sedeng (untuk diri), lemes (untuk orang lain)',
				note: 'Wikipedia Indonesia, Kata sedeng.'
			},
			{
				su: 'imah, rorompok, bumi',
				id: 'rumah',
				literal: 'loma, sedeng (rumah sendiri), lemes (rumah orang lain)',
				note: 'Wikipedia Indonesia dan Inggris.'
			},
			{
				su: 'jeung > sareng, lamun > upami, sangkan > supados',
				id: 'dengan, kalau, supaya',
				literal: 'loma > lemes énténg (sama untuk diri dan orang lain)',
				note: 'Wikipedia Indonesia, Kata lemes enteng.'
			},
			{
				su: 'kudu > kedah, kurang > kirang, coba > cobi',
				id: 'harus, kurang, coba',
				literal: 'pola u > a, u > i, a > i',
				note: 'Suherman 2022 dan Wikipedia Indonesia.'
			},
			{
				su: 'carita > carios, harti > hartos, hampura > hapunten',
				id: 'cerita, arti, maaf',
				literal: 'pola akhiran -os dan -nten',
				note: 'Suherman 2022 dan Wikipedia Indonesia.'
			},
			{
				su: 'diuk, calik, linggih',
				id: 'duduk',
				literal: 'loma, lemes, lemes pisan',
				note: 'Wikipedia Indonesia, Kata lemes pisan. Dalam pemakaian sekarang *calik* dan *linggih* sering sama-sama dipakai untuk orang yang dihormati (lihat catatan levels.ts).'
			},
			{
				su: 'kokod, leungeun, panangan',
				id: 'tangan',
				literal: 'cohag, loma, lemes',
				note: 'Wikipedia Indonesia, Kata cohag.'
			}
		],
		sources: [
			'uu-rs-idwiki-kata-loma',
			'uu-rs-idwiki-kata-sedeng',
			'uu-rs-idwiki-kata-lemes-enteng',
			'uu-rs-idwiki-kata-lemes-pisan',
			'uu-rs-idwiki-kata-panengah',
			'uu-rs-idwiki-kata-cohag',
			'uu-rs-suherman-2022',
			'uu-rs-afsari-2023',
			'wikipedia-sundanese'
		]
	},
	{
		id: 'uu-r-dua-arah',
		title: 'Basa hormat punya dua arah: meninggikan orang lain, merendahkan diri sendiri',
		explanation:
			'Bahasa Indonesia hampir tidak punya kata khusus untuk menghormati; paling-paling beliau dan berkenan. Bahasa Sunda punya dua arah sekaligus:\n' +
			'- Hormat *keur batur* (lemes untuk orang lain): untuk perbuatan, barang, dan tubuh orang yang dihormati. *Bapa mulih*, *Mamah tuang*, *bumi Aki*.\n' +
			'- Hormat *keur sorangan* (lemes untuk diri sendiri): untuk perbuatan dan milikmu sendiri saat bicara dengan orang yang dihormati. *Abdi wangsul*, *abdi neda*, *rorompok abdi*.\n' +
			'Kalimat yang sama bisa memakai keduanya: kata untuk orang tua tinggi, kata untuk diri sendiri rendah. Ini mirip sonkeigo dan kenjougo dalam bahasa Jepang (Suherman 2022) dan krama inggil dan krama andhap dalam bahasa Jawa (perbandingan Jawa dari pengetahuan umum). Bedanya dengan Jepang: tidak ada konsep orang dalam dan orang luar (uchi-soto); yang menentukan hanya apakah orang itu lebih dihormati (Suherman 2022).\n' +
			'Cara memakainya: sebelum memilih kata kerja, tanya siapa pelakunya. Pelakunya saya: kata *keur sorangan*. Pelakunya orang yang dihormati: kata *keur batur*. Pelakunya teman atau adik: kata loma.',
		pattern:
			'Pelaku saya → keur sorangan (neda, wangsul, mios) | Pelaku orang yang dihormati → keur batur (tuang, mulih, angkat)',
		examples: [
			{
				su: 'Bapa mulih ti kantor pasosonten.',
				id: 'Bapak pulang dari kantor sore-sore.',
				literal: 'Bapak pulang(hormat) dari kantor sore-sore',
				note: 'Pamekar kelas IV, bagian Ngalarapkeun Undak-Usuk Basa.'
			},
			{
				su: 'Abdi wangsul ti sakola siang kénéh.',
				id: 'Saya pulang dari sekolah masih siang.',
				literal: 'saya pulang(merendah) dari sekolah siang masih',
				note: 'Pasangan kalimat di atas (Pamekar IV). Versi loma: *Kuring balik ti sakola beurang kénéh*.'
			},
			{
				su: 'Pak Matsushima badé angkat ka Bandung.',
				id: 'Pak Matsushima akan pergi ke Bandung.',
				literal: 'Pak Matsushima akan pergi(hormat) ke Bandung',
				note: 'Suherman 2022: *angkat* untuk guru, orang tua, pejabat.'
			},
			{
				su: 'Sim kuring badé mios ka Bandung.',
				id: 'Saya akan pergi ke Bandung.',
				literal: 'saya(formal) akan pergi(merendah) ke Bandung',
				note: 'Suherman 2022: *mios* untuk diri sendiri.'
			},
			{
				su: 'Waktos énjing-énjing, abdi mios ka bumi pun Aki ngabantun ketu kanggo dipasihkeun ka anjeunna.',
				id: 'Pagi-pagi saya pergi ke rumah kakek saya membawa peci untuk diberikan kepadanya.',
				literal:
					'waktu pagi-pagi, saya pergi(merendah) ke rumah(hormat) PUN kakek membawa(merendah) peci untuk diberikan kepada beliau',
				note: 'Cerita contoh Wikipedia Indonesia. Rumah kakek *bumi*, peci yang masih milik pembicara *ketu* (sedeng), setelah diterima kakek disebut *kopéah* (lemes).'
			},
			{
				su: 'Teras abdi wangsul ka rorompok.',
				id: 'Lalu saya pulang ke rumah (saya).',
				literal: 'lalu saya pulang(merendah) ke rumah(merendah)',
				note: 'Akhir cerita yang sama. Versi loma: *Tuluy kuring balik ka imah*.'
			}
		],
		sources: [
			'uu-rs-pamekar-4',
			'uu-rs-suherman-2022',
			'uu-rs-idwiki-tatakrama',
			'wikipedia-sundanese'
		]
	},
	{
		id: 'uu-r-saha',
		title: 'Siapa mendapat tingkat apa, dan mengapa',
		explanation:
			'Pilihan tingkat ditentukan oleh umur, kedudukan, ilmu, keakraban, dan situasi, baik dari pembicara, lawan bicara, maupun orang yang dibicarakan (Wikipedia Indonesia).\n' +
			'- *Basa hormat*: orang yang lebih tua atau lebih tinggi kedudukannya, siapa saja yang dihormati, suasana resmi, dan orang yang belum dikenal (Wikipédia Sunda).\n' +
			'- *Basa loma*: teman sebaya yang sudah akrab, dan orang yang lebih muda yang sudah akrab (Wikipedia Indonesia).\n' +
			'- *Basa kasar*: marah, bertengkar, mengejek, hewan; di luar tatakrama.\n' +
			'Hubungannya tidak simetris: anak wajib lemes kepada orang tua, sedangkan orang tua boleh memakai loma kepada anak; murid lemes kepada guru, guru boleh lebih santai (Az Zahra dkk. 2025). Ini seperti bahasa Indonesia "Bapak sudah makan?" dari anak, dibalas "Kamu sudah makan?" dari bapak, tetapi di Sunda kata kerjanya juga berubah.\n' +
			'Ringkasnya untuk orang di luar keluarga:\n' +
			'- Guru, dosen, atasan, tamu: lemes.\n' +
			'- Orang asing: lemes, juga dari orang yang lebih tua kepada orang muda yang belum dikenal (sopir angkot kepada penumpang: *Badé angkat ka mana, Neng*?).\n' +
			'- Pedagang yang lebih tua: lemes. Asteka dkk. (2024) menilai siswa yang memakai loma kepada pedagang kantin yang lebih tua kurang pantas.\n' +
			'- Teman sebaya yang akrab: loma. Teman baru: hormat dulu.\n' +
			'Untuk anggota keluarga, lihat aturan berikutnya.',
		pattern:
			'Lebih tua, lebih tinggi, belum kenal, resmi → hormat | Sebaya akrab, lebih muda → loma | Marah, hewan → kasar',
		examples: [
			{
				su: 'Badé angkat ka mana, Neng?',
				id: 'Mau pergi ke mana, Neng?',
				literal: 'mau pergi(hormat) ke mana, Neng',
				note: 'Sopir angkot di Cicalengka kepada penumpang perempuan muda yang tidak dikenal (Mojok 2021).'
			},
			{
				su: 'Ibu, kumaha, tos tuang?',
				id: 'Bu, bagaimana, sudah makan?',
				literal: 'Ibu, bagaimana, sudah makan(hormat)',
				note: 'Murid kepada guru (Asteka dkk. 2024).'
			},
			{
				su: 'Hayang cilokna lima rébu.',
				id: 'Mau ciloknya lima ribu.',
				literal: 'mau(loma) cilok-nya lima ribu',
				note: 'Siswa kepada pedagang kantin yang lebih tua; peneliti menilai loma ini kurang pantas (Asteka dkk. 2024). Versi hormat yang disusun dari levels.ts: *Hoyong cilokna lima rébu*.'
			},
			{
				su: 'Hayu ah urang dahar di warung nu di péngkolan téa.',
				id: 'Ayo kita makan di warung di belokan itu.',
				literal: 'ayo AH kita makan(loma) di warung yang di belokan TÉA',
				note: 'Loma kepada teman (detikJabar).'
			},
			{
				su: 'Nibah, geuning can mangkat? Bisi kabeurangan, ngké mah hujan.',
				id: 'Nibah, kok belum berangkat? Nanti kesiangan, nanti hujan.',
				literal: 'Nibah, GEUNING belum berangkat? kalau-kalau kesiangan, nanti MAH hujan',
				note: 'Ayah kepada anak: loma, memanggil dengan nama (Afsari dkk. 2023).'
			},
			{
				su: 'Bapa, punten, ieu aya serat ti Pa Maman kanggo rapat wengi ayeuna.',
				id: 'Pak, permisi, ini ada surat dari Pak Maman untuk rapat malam ini.',
				literal:
					'Bapak, permisi, ini ada surat(lemes) dari Pak Maman untuk rapat malam(lemes) sekarang',
				note: 'Anak kepada ayah: lemes (Afsari dkk. 2023).'
			}
		],
		sources: [
			'uu-rs-idwiki-tatakrama',
			'uu-rs-suwiki-tatakrama',
			'uu-rs-idwiki-loma',
			'uu-rs-azzahra-2025',
			'uu-rs-asteka-2024',
			'uu-rs-mojok-panggilan-perempuan',
			'uu-rs-detik-makan',
			'uu-rs-afsari-2023'
		]
	},
	{
		id: 'uu-r-kulawarga',
		title: 'Di dalam keluarga: orang tua, kakek-nenek, uwa, paman, bibi, kakak, adik',
		explanation:
			'Keluarga adalah tempat undak-usuk paling dijaga. Az Zahra dkk. (2025), mengutip Haerudin (2019), mencatat 79,7% orang tua membiasakan anak memakai lemes kepada mereka. Pola yang terlihat di sumber:\n' +
			'- Orang tua (*Bapa, Apa, Mamah, Ema, Ibu*): anak memakai lemes. Perbuatan orang tua memakai kata *keur batur* (*Bapa mulih*, *Mamah tuang*), perbuatan sendiri kata *keur sorangan* (*abdi wangsul*, *abdi neda*). Orang tua membalas dengan loma.\n' +
			'- Kakek dan nenek (*Aki, Nini, Abah, Ende*, kadang *Ema*): lemes, seperti kepada orang tua. Kakek-nenek kepada cucu memakai loma (Afsari dkk. 2023).\n' +
			'- *Uwa, emang, bibi*: lemes. Buku sekolah memakai kata *keur batur* untuk mereka (*Wa Jéjén nuju siram*, *Mang Dédi ngagaleuh*). Tetapi hubungan keponakan dengan paman bisa santai (*Mang, ngiring*!).\n' +
			'- Kakak (*Aa, Akang, Tétéh, Ceu*): paling beragam. Ada contoh lemes (*Téh, sawios Dadan mios ti payun*?) dan contoh loma (*Aa, meni ka mana waé*?). Latihan Pamekar IV memasangkan "*Bapa sareng mamah parantos gugah*" dengan isian tentang *Aa* yang, menurut pola latihannya, diisi kata biasa; jadi kakak tidak setinggi orang tua (kesimpulan dari pola latihan, jawabannya tidak dicetak). Ikuti kebiasaan keluarga.\n' +
			'- Adik, anak, keponakan, cucu: loma. Orang tua sering memanggil anak sulung *Tétéh* atau *Akang* supaya adik-adiknya ikut menghormatinya (Afsari dkk. 2023).\n' +
			'Saran (bukan dari sumber): kalau ragu, mulai dengan lemes. Turun ke loma hanya kalau orang yang lebih tua sendiri mengajak dan suasananya memang akrab.',
		pattern:
			'Ke atas (orang tua, mertua, kakek-nenek, uwa, paman, bibi): lemes | Ke samping (kakak): ikuti keluarga | Ke bawah (adik, anak, cucu): loma',
		examples: [
			{
				su: 'Bapa sareng Mamah mah parantos kulem.',
				id: 'Bapak dan Mama sudah tidur.',
				literal: 'Bapak dan Mama MAH sudah tidur(hormat)',
				note: 'Pamekar IV. Versi loma: *Bapa jeung Mamah mah geus saré*.'
			},
			{
				su: 'Aki, abdi badé nyuhunkeun carita baheula, kumaha waktu Aki ngora?',
				id: 'Kek, saya mau minta cerita zaman dulu, bagaimana waktu Kakek muda?',
				literal: 'Kakek, saya mau minta(merendah) cerita dulu, bagaimana waktu Kakek muda',
				note: 'Cucu kepada kakek, Pandeglang (Navita dkk. 2025). Kakek dipanggil *Aki*, bukan *anjeun*.'
			},
			{
				su: 'Wa Jéjén nuju siram di jamban.',
				id: 'Uwa Jéjén sedang mandi di kamar mandi.',
				literal: 'Uwa Jéjén sedang mandi(hormat) di kamar mandi',
				note: 'Pamekar IV.'
			},
			{
				su: 'Dupi Emang mulih téh cios énjing téa?',
				id: 'Paman jadi pulang besok, kan?',
				literal: 'apakah Paman pulang(hormat) TÉH jadi besok TÉA',
				note: 'Ragam lemes (Wikipedia Indonesia, Hormat).'
			},
			{
				su: 'Téh, sawios Dadan mios ti payun?',
				id: 'Kak, tidak apa-apa Dadan berangkat duluan?',
				literal: 'Kak(perempuan), tidak apa-apa Dadan pergi(merendah) dari depan',
				note: 'Adik kepada kakak perempuan: menyebut diri dengan nama dan memakai *mios* (Wikipedia Indonesia).'
			},
			{
				su: 'Aa, meni ka mana waé? Panggih téh lebaran wé hungkul.',
				id: 'Kak, ke mana saja sih? Ketemunya cuma waktu Lebaran.',
				literal: 'Aa, kok ke mana saja? ketemu TÉH Lebaran WÉ saja',
				note: 'Adik perempuan kepada kakak laki-laki: loma (Afsari dkk. 2023).'
			},
			{
				su: 'Mang, ngiring!',
				id: 'Paman, ikut!',
				literal: 'Paman, ikut(lemes)',
				note: 'Keponakan kepada paman (Mojok 2020): sapaan santai, tetapi kata kerjanya lemes.'
			}
		],
		sources: [
			'uu-rs-azzahra-2025',
			'uu-rs-afsari-2023',
			'uu-rs-pamekar-4',
			'uu-rs-navita-2025',
			'uu-rs-idwiki-hormat',
			'uu-rs-idwiki-tatakrama',
			'uu-rs-mojok-mang'
		]
	},
	{
		id: 'uu-r-pasangan-mitoha',
		title: 'Pasangan, mertua, dan ipar',
		explanation:
			'Tidak ada sumber yang dibaca yang meneliti tingkat bahasa antara suami-istri atau kepada mertua secara langsung. Jadi bagian ini memisahkan yang bersumber dan yang asumsi.\n' +
			'Bersumber:\n' +
			'- Menyebut pasangan sendiri secara hormat: *pun bojo* (istri saya), *pun lanceuk* (suami saya). Menyebut pasangan orang lain: *tuang rai*, *tuang istri*, atau *geureuha* (istri Anda); *carogé* atau *tuang raka* (suami Anda) (tabel pancakaki Wikipédia Sunda; Suherman 2022 memberi *tuang garwa* untuk istri).\n' +
			'- Sapaan antarpasangan: istri memanggil suami *akang*, *kang*, *engkang* (lebih hormat), atau *aa*; suami memanggil istri *nyai*, *nyi*, *eneng*, atau *néng* (Mojok 2022).\n' +
			'- Mertua: *mitoha* (loma), mertua (hormat). Menantu: *minantu*, untuk menantu orang lain *mantu*. Besan: *bésan* atau *warang*. Kakak ipar: *dahuan*. Adik ipar: *adi beuteung*.\n' +
			'Asumsi (tanyakan kepada pasanganmu):\n' +
			'- Kepada mertua, pakai lemes penuh seperti kepada orang tua sendiri, dan panggil mereka dengan sapaan yang dipakai pasanganmu (*Bapa, Apa, Abah*; *Mamah, Ema, Ibu*).\n' +
			'- Kepada kakak ipar, pakai *Akang*, *Aa*, atau *Tétéh* dengan kata kerja lemes sampai mereka sendiri memakai loma kepadamu.\n' +
			'- Antara suami dan istri, banyak pasangan memakai loma; kata kerja lemes untuk pasangan menambah kesan hormat.',
		pattern:
			'Pasangan sendiri: pun bojo / pun lanceuk | Pasangan orang lain: tuang rai, geureuha / carogé, tuang raka | Mertua: mitoha (loma), mertua (hormat)',
		examples: [
			{
				su: 'Tuang rai Kang Ahmad mah geulis kacida.',
				id: 'Istri Kang Ahmad cantik sekali.',
				literal: 'istri(hormat) Kang Ahmad MAH cantik sekali',
				note: 'Hormat *ka batur* (Wikipedia Indonesia). *tuang* di sini kata ganti milik, bukan "makan".'
			},
			{
				su: 'pamajikan, pun bojo, tuang rai / tuang istri / geureuha',
				id: 'istri: loma, istri saya, istri Anda',
				literal: 'loma, hormat keur sorangan, hormat keur batur',
				note: 'Tabel pancakaki Wikipédia Sunda.'
			},
			{
				su: 'salaki, pun lanceuk, carogé / tuang raka',
				id: 'suami: loma, suami saya, suami Anda',
				literal: 'loma, hormat keur sorangan, hormat keur batur',
				note: 'Tabel pancakaki Wikipédia Sunda dan Suherman 2022.'
			},
			{
				su: 'mitoha, mertua; minantu, mantu',
				id: 'mertua; menantu',
				literal: 'loma, hormat',
				note: 'Tabel pancakaki Wikipédia Sunda: mertua dipakai untuk kedua arah hormat; *mantu* hanya untuk menantu orang lain.'
			},
			{
				su: 'Aa Aep, Neng Intan',
				id: 'panggilan sayang untuk suami atau pacar (Aa) dan istri atau pacar (Neng)',
				note: 'Mojok 2022. *Engkang* terasa lebih hormat dari *akang*, tetapi menurut penulisnya jarang terdengar di Bandung sekarang.'
			},
			{
				su: 'Mah, abdi badé wangsul heula. Hatur nuhun.',
				id: 'Ma, saya pulang dulu. Terima kasih.',
				literal: 'Mama(mertua), saya mau pulang(merendah) dulu. terima kasih',
				note: 'Disusun sendiri dari kosakata sumber, bukan kutipan. Asumsi: mertua dipanggil *Mamah* seperti oleh pasangan.'
			}
		],
		sources: [
			'uu-rs-suwiki-tatakrama',
			'uu-rs-idwiki-hormat',
			'uu-rs-suherman-2022',
			'uu-rs-mojok-panggilan-sayang',
			'uu-rs-suwiki-pancakaki',
			'uu-rs-detik-pancakaki'
		]
	},
	{
		id: 'uu-r-tuang-neda',
		title: 'Kesalahan klasik: "abdi badé tuang"',
		explanation:
			'*tuang* berarti makan, tetapi hanya untuk orang yang dihormati. Untuk dirimu sendiri pakai *neda*. "*Abdi badé tuang*" memakai kata penghormatan untuk diri sendiri; kalimat yang benar adalah "*Abdi badé neda*". Perhatikan bahwa *badé* sendiri tidak salah: *badé* adalah kata lemes yang sama untuk kedua arah. Yang salah hanya kata kerjanya.\n' +
			'Pasangan yang paling sering tertukar (kiri untuk diri sendiri, kanan untuk orang yang dihormati): *neda* / *tuang*, *mondok* / *kulem*, *wangsul* / *mulih*, *mios* / *angkat*, *dongkap* / *sumping*, *rorompok* / *bumi*, *ngabantun* / *nyandak*, *mésér* / *ngagaleuh*, *wasta* / *jenengan*, *budak*, *pun anak* / *murangkalih*, *tuang putra*.\n' +
			'Bukan hanya pelajar yang keliru. Suherman (2022) memberi angket kalimat yang sengaja salah kepada 22 dosen bahasa Jepang berbahasa ibu Sunda dan 13 orang dari masyarakat umum. Banyak yang menganggap *mulih*, *nyandak*, *ngagaleuh*, dan *murangkalih abdi* adalah bentuk untuk diri sendiri. Penyebabnya: banyak kata lemes memang sama untuk kedua arah (*badé*, *teu acan*, *lebet*, *dupi*, *supados*), sehingga orang mengira semuanya begitu.',
		pattern:
			'abdi + kata keur sorangan (neda, mondok, wangsul, mios) | Bapa/Ibu + kata keur batur (tuang, kulem, mulih, angkat)',
		examples: [
			{
				su: 'Abdi badé neda heula nya, sakedap.',
				id: 'Saya mau makan dulu ya, sebentar.',
				literal: 'saya mau makan(merendah) dulu NYA sebentar',
				note: 'detikJabar. Bukan: *abdi badé tuang*.'
			},
			{
				su: 'Mamah tuang di tengah bumi. Abdi neda di tengah bumi.',
				id: 'Mama makan di ruang tengah. Saya makan di ruang tengah.',
				literal: 'Mama makan(hormat) di tengah rumah. saya makan(merendah) di tengah rumah',
				note: 'Pamekar IV. Satu tempat, dua kata kerja. *bumi* di sini rumah orang tua; rumah milik sendiri disebut *rorompok*.'
			},
			{
				su: 'Bapak, mangga dituang atuh, punten saayana wé di lembur mah.',
				id: 'Bapak, silakan dimakan, maaf seadanya di kampung.',
				literal: 'Bapak, silakan dimakan(hormat) ATUH, maaf seadanya WÉ di kampung MAH',
				note: 'Kepada tamu yang dihormati (detikJabar).'
			},
			{
				su: 'Nembé pisan abdi wangsul ti Jakarta.',
				id: 'Saya baru saja pulang dari Jakarta.',
				literal: 'baru sekali saya pulang(merendah) dari Jakarta',
				note: 'Angket Suherman 2022 memakai "*abdi mulih*" sebagai kalimat salah; 13 dari 22 dosen menganggapnya benar.'
			},
			{
				su: 'dahar, neda, tuang',
				id: 'makan: loma, untuk diri sendiri, untuk orang yang dihormati',
				note: 'Tabel Suherman 2022. Bentuk kasar ada di aturan basa kasar.'
			}
		],
		sources: [
			'uu-rs-detik-makan',
			'uu-rs-pamekar-4',
			'uu-rs-suherman-2022',
			'uu-rs-idwiki-kata-sedeng'
		]
	},
	{
		id: 'uu-r-sami-dua-arah',
		title: 'Kata yang sama untuk dua arah, dan kata loma untuk diri sendiri',
		explanation:
			'Tidak semua kata punya tiga bentuk. Ada tiga kemungkinan:\n' +
			'1. Lemes énténg: satu bentuk lemes untuk kedua arah. Contoh: *badé*, *parantos*, *teu acan*, *nuju*, *kedah*, *tiasa*, *kénging*, *sareng*, *upami*, *supados*, *dupi*, *bilih*, *sawios*, *lebet*, *émut*, *raos*, *séép*, *bénten* (Suherman 2022; Wikipedia Indonesia). Kata ini aman dipakai untuk diri sendiri.\n' +
			'2. Kata lemes yang tidak punya bentuk *keur sorangan*. Untuk diri sendiri dipakai kata loma biasa: *nginum*, *hudang*, *mandi*, *nangtung*, *leumpang* (Wikipedia Indonesia, Hormat). Jadi "*Wa Jéjén nuju siram*", tetapi "*abdi badé mandi*"; "*Bapa parantos gugah*", tetapi "*abdi nembé hudang*".\n' +
			'3. Kata tak bertingkat: *naon*, *saha*, *iraha*, *sabaraha*, *kunaon*, angka. Dipakai sama di semua ragam.\n' +
			'Catatan: levels.ts memberi *ngaleueut* untuk minum diri sendiri, sedangkan Wikipedia Indonesia memberi *nginum*. Kedua bentuk tercatat; *nginum* untuk diri sendiri lebih sesuai dengan aturan nomor 2.',
		pattern:
			'Lemes énténg (badé, parantos, nuju, kedah, tiasa): untuk siapa saja | Tidak ada bentuk keur sorangan: diri sendiri pakai loma (mandi, hudang, nginum)',
		examples: [
			{
				su: 'Abdi mah teu acan lebet ka kelas, margi ngantosan réréncangan.',
				id: 'Saya belum masuk kelas karena menunggu teman.',
				literal: 'saya MAH belum masuk ke kelas, karena menunggu teman',
				note: 'Hormat *ka sorangan* (Wikipedia Indonesia). *teu acan*, *lebet*, *margi*, *ngantosan* sama untuk kedua arah.'
			},
			{
				su: 'Abdi mah ké sonten badé ngadu langlayangan.',
				id: 'Saya nanti sore mau adu layang-layang.',
				literal: 'saya MAH nanti sore mau mengadu layang-layang',
				note: 'Wikipedia Indonesia: *ngadu* tidak punya padanan lemes, jadi tetap kata loma dalam kalimat hormat.'
			},
			{
				su: 'Wa Jéjén nuju siram. Abdi badé mandi heula.',
				id: 'Uwa Jéjén sedang mandi. Saya mau mandi dulu.',
				literal: 'Uwa Jéjén sedang mandi(hormat). saya mau mandi(biasa) dulu',
				note: 'Kalimat pertama dari Pamekar IV; kalimat kedua disusun mengikuti aturan Wikipedia Indonesia (*mandi* untuk diri sendiri).'
			},
			{
				su: 'Upami kawidian, abdi badé ngiring ka Bali.',
				id: 'Kalau diizinkan, saya mau ikut ke Bali.',
				literal: 'kalau diizinkan, saya mau ikut ke Bali',
				note: 'Kecap sulur. *upami*, *badé*, *ngiring*: lemes yang aman untuk diri sendiri.'
			},
			{
				su: 'atawa > atanapi, sangkan > supados, béda > bénten',
				id: 'atau, supaya, beda',
				literal: 'loma > lemes énténg',
				note: 'Tabel Suherman 2022: bentuk *keur sorangan* dan *keur batur* sama.'
			}
		],
		sources: [
			'uu-rs-idwiki-hormat',
			'uu-rs-suherman-2022',
			'uu-rs-pamekar-4',
			'uu-rs-idwiki-kata-lemes-enteng',
			'uu-rs-idwiki-kata-loma',
			'uu-rs-suwiki-kecap-sulur'
		]
	},
	{
		id: 'uu-r-pun-tuang',
		title: 'Keluarga sendiri memakai pun, keluarga orang lain memakai tuang',
		explanation:
			'Dalam bahasa hormat, kata "saya punya" dan "Anda punya" untuk anggota keluarga diganti dengan kata di depan sebutan:\n' +
			'- *pun* + sebutan biasa = anggota keluargaku (merendah): *pun bapa, pun biang, pun lanceuk, pun adi, pun aki, pun nini, pun anak, pun incu, pun bojo*.\n' +
			'- *tuang* + sebutan lemes = anggota keluarga lawan bicara (meninggikan): *tuang rama, tuang ibu, tuang raka, tuang rai, tuang putra, tuang putu, tuang éyang*.\n' +
			'*tuang* di sini adalah kata ganti milik, berbeda dari *tuang* "makan" (Wikipedia Indonesia).\n' +
			'*pun* hanya merendahkan kata "milikku". Kalau anggota keluargamu lebih tua darimu, perbuatannya tetap boleh memakai kata *keur batur*: dalam cerita contoh Wikipedia, pembicara menyebut "*pun Aki*", tetapi peci yang dipakai kakek disebut *kopéah* dan dipakai di *mastaka* (kepala, lemes). Mamikos juga menulis "*kagungan pun bapa*" (milik ayah saya) dengan kata *keur batur kagungan*.\n' +
			'Bahasa Indonesia tidak punya pola ini; paling dekat "ayah saya" dan "ayahanda Bapak".',
		pattern: 'pun + sebutan (keluarga sendiri) | tuang + sebutan lemes (keluarga lawan bicara)',
		examples: [
			{
				su: 'Pun adi mah nembé kelas dua.',
				id: 'Adik saya baru kelas dua.',
				literal: 'PUN adik MAH baru kelas dua',
				note: 'Hormat *ka sorangan* (Wikipedia Indonesia). Versi loma: *Adi kuring mah kakara kelas dua*.'
			},
			{
				su: 'Dupi tuang putra iraha ciosna badé angkat ka Bali téh?',
				id: 'Putra Anda kapan jadinya berangkat ke Bali?',
				literal: 'apakah TUANG anak(hormat) kapan jadinya akan pergi(hormat) ke Bali TÉH',
				note: 'Hormat *ka batur* (Wikipedia Indonesia).'
			},
			{
				su: 'Ieu mobil téh kagungan pun bapa.',
				id: 'Mobil ini milik ayah saya.',
				literal: 'ini mobil TÉH milik(hormat) PUN ayah',
				note: 'Mamikos 2025.'
			},
			{
				su: 'pun bapa / tuang rama; pun biang / tuang ibu',
				id: 'ayah saya / ayah Anda; ibu saya / ibu Anda',
				note: 'Tabel pancakaki Wikipédia Sunda; Suherman 2022.'
			},
			{
				su: 'pun lanceuk / tuang raka; pun adi / tuang rai',
				id: 'kakak saya / kakak Anda; adik saya / adik Anda',
				note: 'Tabel pancakaki Wikipédia Sunda. Perhatikan *pun lanceuk* juga berarti suami saya, dan *tuang rai* juga istri Anda.'
			},
			{
				su: 'pun incu / tuang putu; pun aki, pun nini / tuang éyang',
				id: 'cucu saya / cucu Anda; kakek, nenek saya / kakek, nenek Anda',
				note: 'Tabel pancakaki Wikipédia Sunda.'
			}
		],
		sources: [
			'uu-rs-idwiki-hormat',
			'uu-rs-idwiki-tatakrama',
			'uu-rs-suwiki-tatakrama',
			'uu-rs-suherman-2022',
			'uu-rs-mamikos-halus'
		]
	},
	{
		id: 'uu-r-kecap-sulur',
		title:
			'Kata ganti per tingkat: aing, urang, kuring, abdi, sim kuring; sia, manéh, anjeun, salira',
		explanation:
			'Saya:\n' +
			'- *aing*: kasar. CNN (2017): tidak pantas diucapkan di depan siapa pun, terutama orang tua. Mojok (2024): tetap umum antarteman akrab.\n' +
			'- *urang*: loma, akrab; juga berarti kita. *déwék*: loma santai.\n' +
			'- *kuring*: loma yang lebih formal, umum dalam tulisan. *kami*: loma dengan nada lebih tinggi dari lawan bicara.\n' +
			'- *abdi*: lemes, pilihan aman sehari-hari kepada orang yang dihormati.\n' +
			'- *sim kuring* (juga ditulis *simkuring*): lemes formal, misalnya dalam pidato. *jisim abdi*: lemes pisan, kuno.\n' +
			'Kamu:\n' +
			'- *sia*: kasar. *silaing*: loma dengan nada dari atas ke bawah.\n' +
			'- *manéh*: loma, untuk teman sebaya; jangan untuk orang tua (CNN 2017). *di dinya* (harfiah "di situ"): loma akrab.\n' +
			'- *anjeun*: sopan dan netral. Wikipedia Inggris dan CNN menaruhnya di lemes, Wikipedia Indonesia di panengah. Aman untuk sebaya yang belum akrab, tetapi kepada orang tua lebih baik sebutan keluarga.\n' +
			'- *salira*: lemes. *sadérék*: lemes formal, misalnya kepada hadirin.\n' +
			'- *hidep*: dari orang tua kepada anak atau guru kepada murid; jangan dipakai ke atas.\n' +
			'Dia: *manéhna* (loma), *anjeunna* (hormat), *manténna* (sangat hormat). Mereka: *maranéhna*, *aranjeunna*.\n' +
			'Jangan mencampur *aing* atau *manéh* ke dalam kalimat bahasa Indonesia; CNN menyarankan aku-kamu atau saya-Anda.',
		pattern:
			'saya: aing < urang, kuring < abdi < sim kuring | kamu: sia < manéh < anjeun < salira | dia: manéhna < anjeunna < manténna',
		examples: [
			{
				su: 'Sia téh nangtang ka aing!',
				id: 'Kau menantang aku!',
				literal: 'kau(kasar) TÉH menantang ke aku(kasar)',
				note: 'Kecap sulur. Ucapan orang yang marah.'
			},
			{
				su: 'Kuring rék indit ka sakola.',
				id: 'Saya mau pergi ke sekolah.',
				literal: 'saya(loma) mau pergi ke sekolah',
				note: 'Kecap sulur. Versi lemes: *Abdi badé mios ka sakola*.'
			},
			{
				su: 'Langkung ti payun, sim kuring ngahaturkeun nuhun ka sadérék sadayana.',
				id: 'Sebelumnya, saya mengucapkan terima kasih kepada Saudara sekalian.',
				literal: 'lebih dari depan, saya(formal) menghaturkan terima kasih kepada saudara semua',
				note: 'Kecap sulur. Gaya pidato.'
			},
			{
				su: 'Ari silaing rék milu ka Pangandaran?',
				id: 'Kamu mau ikut ke Pangandaran?',
				literal: 'kalau kamu(loma) mau ikut ke Pangandaran',
				note: 'Kecap sulur.'
			},
			{
				su: 'Anjeun mah panginten tos lali ka abdi.',
				id: 'Anda mungkin sudah lupa kepada saya.',
				literal: 'Anda MAH mungkin sudah lupa(hormat) kepada saya',
				note: 'Kecap sulur.'
			},
			{
				su: 'Serat salira wengi tadi tos katampi.',
				id: 'Surat Anda tadi malam sudah diterima.',
				literal: 'surat Anda(lemes) malam tadi sudah diterima',
				note: 'Kecap sulur.'
			},
			{
				su: 'Hidep téh geus déwasa, geus kudu boga pacabakan.',
				id: 'Kamu sudah dewasa, sudah harus punya pekerjaan.',
				literal: 'kamu(orang tua ke anak) TÉH sudah dewasa, sudah harus punya pekerjaan',
				note: 'Kecap sulur. *hidep* dari atas ke bawah.'
			}
		],
		sources: [
			'uu-rs-suwiki-kecap-sulur',
			'uu-rs-suwiki-tatakrama',
			'uu-rs-idwiki-tatakrama',
			'wikipedia-sundanese',
			'uu-rs-cnn-aing-maneh',
			'uu-rs-mojok-kasar'
		]
	},
	{
		id: 'uu-r-sesebutan',
		title: 'Ganti "kamu" dengan sebutan keluarga: Bapa badé ka mana?',
		explanation:
			'Dalam bahasa Indonesia kita juga berkata "Bapak mau ke mana?", bukan "Kamu mau ke mana?" kepada ayah. Bahasa Sunda memakai pola ini lebih luas. *Kecap sesebutan* (*bapa, ema, emang, aki, bibi, alo*) bisa menggantikan kata ganti orang pertama, kedua, dan ketiga (Kecap sulur).\n' +
			'- Kepada orang tua, mertua, kakek-nenek, uwa, paman, bibi, dan kakak: pakai sebutan, bukan *anjeun*, apalagi *manéh*.\n' +
			'- Orang yang lebih tua juga menyebut dirinya dengan sebutan: *Ema rék ka warung heula*, *Aki mah geus kolot*.\n' +
			'- Orang yang lebih muda bisa menyebut dirinya dengan nama: *Téh, sawios Dadan mios ti payun*?\n' +
			'- Sebutan bisa digabung dengan nama: *Kang Wira*, *Pa Aslim*, *Ambu Ekob* (Afsari dkk. 2023).\n' +
			'Saat marah, sapaan berubah: ibu memanggil anaknya dengan nama lengkap, ayah memakai *manéh* (Afsari dkk. 2023).',
		pattern: 'Sebutan + badé/nuju/parantos + kata kerja keur batur → Bapa badé angkat ka mana?',
		examples: [
			{
				su: 'Bapak, badé ka sawah dinten ieu?',
				id: 'Pak, mau ke sawah hari ini?',
				literal: 'Bapak, mau ke sawah hari(lemes) ini',
				note: 'Anak kepada ayah, Pandeglang (Navita dkk. 2025).'
			},
			{
				su: 'Uwa, badé ka leuweung deui?',
				id: 'Uwa, mau ke hutan lagi?',
				literal: 'Uwa, mau ke hutan lagi',
				note: 'Navita dkk. 2025 (sumber menulis "*dei*", bentuk lisan *deui*).'
			},
			{
				su: 'Iraha Engkang sumping?',
				id: 'Kapan Kakak datang?',
				literal: 'kapan Kakak datang(hormat)',
				note: 'Ragam lemes (Wikipedia Indonesia, Hormat).'
			},
			{
				su: 'Bilih Ibu parantos palay, mangga geura kulem.',
				id: 'Kalau Ibu sudah ingin, silakan tidur.',
				literal: 'kalau-kalau Ibu sudah ingin(hormat), silakan segera tidur(hormat)',
				note: 'Ragam lemes (Wikipedia Indonesia, Hormat).'
			},
			{
				su: 'Tong ka mamana nya, Ema rék ka warung heula.',
				id: 'Jangan ke mana-mana ya, Ibu mau ke warung dulu.',
				literal: 'jangan ke mana-mana NYA, Ibu(menyebut diri) mau ke warung dulu',
				note: 'Kecap sulur: ibu menyebut dirinya *Ema* kepada anak.'
			},
			{
				su: 'Anak Bibi mah geus karawin, Jang.',
				id: 'Anak-anak Bibi sudah menikah semua, Nak.',
				literal: 'anak Bibi(menyebut diri) MAH sudah menikah semua, Jang',
				note: 'Kecap sulur: bibi menyebut dirinya Bibi kepada keponakan.'
			},
			{
				su: 'Ayeuna téh Alo ngajar di mana?',
				id: 'Sekarang kamu (keponakan) mengajar di mana?',
				literal: 'sekarang TÉH keponakan mengajar di mana',
				note: 'Kecap sulur: sebutan juga dipakai ke bawah sebagai pengganti kamu.'
			}
		],
		sources: [
			'uu-rs-suwiki-kecap-sulur',
			'uu-rs-idwiki-hormat',
			'uu-rs-idwiki-tatakrama',
			'uu-rs-navita-2025',
			'uu-rs-afsari-2023'
		]
	},
	{
		id: 'uu-r-jalma-katilu',
		title: 'Membicarakan orang ketiga: anjeunna dan kata keur batur',
		explanation:
			'Kata kerja tidak hanya ditentukan oleh lawan bicara, tetapi juga oleh orang yang dibicarakan.\n' +
			'- Membicarakan orang yang dihormati (orang tua, mertua, guru, tokoh): pakai *anjeunna* (beliau) dan kata *keur batur*, walaupun lawan bicaramu teman. Wikipedia Indonesia: hormat *ka batur* dipakai untuk menceritakan orang lain yang lebih tua.\n' +
			'- *manténna* untuk orang yang sangat dihormati, misalnya dalam doa untuk orang yang sudah wafat.\n' +
			'- Membicarakan orang yang lebih muda (adikmu, anakmu) kepada orang yang dihormati: pakai kata *keur sorangan*, karena ia "di pihakmu". Wikipedia Indonesia: hormat *ka sorangan* juga dipakai untuk membicarakan pihak ketiga yang usia dan kedudukannya lebih rendah.\n' +
			'Bandingkan dengan bahasa Indonesia: kita berkata "beliau sudah berangkat" tentang guru, tetapi kata kerjanya tetap "berangkat". Di Sunda, kata kerjanya ikut naik (*angkat*) atau turun (*mios*).',
		pattern:
			'Orang ketiga dihormati: anjeunna + kata keur batur | Orang ketiga lebih muda di depan orang yang dihormati: pun + kata keur sorangan',
		examples: [
			{
				su: 'Ramana parantos angkat ka Hongkong, wengi tadi.',
				id: 'Ayahnya sudah berangkat ke Hongkong tadi malam.',
				literal: 'ayahnya(hormat) sudah pergi(hormat) ke Hongkong, malam tadi',
				note: 'Hormat *ka batur* (Wikipedia Indonesia).'
			},
			{
				su: 'Pa Dani nembé lebet ka bumina.',
				id: 'Pak Dani baru masuk ke rumahnya.',
				literal: 'Pak Dani baru masuk ke rumah(hormat)-nya',
				note: 'Hormat *ka batur* (Wikipedia Indonesia, Hormat).'
			},
			{
				su: 'Anjeunna kungsi janten guru SMP di Garut.',
				id: 'Beliau pernah menjadi guru SMP di Garut.',
				literal: 'beliau pernah menjadi guru SMP di Garut',
				note: 'Kecap sulur.'
			},
			{
				su: 'Mugi-mugi amal ibadah manténna ditampi ku Alloh SWT.',
				id: 'Semoga amal ibadah beliau diterima oleh Allah SWT.',
				literal: 'semoga amal ibadah beliau(sangat hormat) diterima oleh Allah SWT',
				note: 'Kecap sulur.'
			},
			{
				su: 'Pun adi parantos mios sareng réréncanganana ka Palémbang.',
				id: 'Adik saya sudah berangkat bersama teman-temannya ke Palembang.',
				literal: 'PUN adik sudah pergi(merendah) bersama teman-temannya ke Palembang',
				note: 'Membicarakan adik kepada orang yang dihormati: *mios*, bukan *angkat* (Wikipedia Indonesia).'
			},
			{
				su: 'Manéhna téh kakara balik ti Jepang!',
				id: 'Dia baru pulang dari Jepang!',
				literal: 'dia(loma) TÉH baru pulang dari Jepang',
				note: 'Kecap sulur. Loma, untuk teman yang dibicarakan di antara teman.'
			}
		],
		sources: ['uu-rs-idwiki-tatakrama', 'uu-rs-idwiki-hormat', 'uu-rs-suwiki-kecap-sulur']
	},
	{
		id: 'uu-r-pananya-negasi',
		title: 'Kata tanya, negasi, dan kata bantu dalam kalimat lemes',
		explanation:
			'Kata tanya hampir tidak berubah. *naon*, *saha*, *iraha*, *sabaraha*, *kunaon* adalah kata tak bertingkat (Wikipedia Indonesia); *kumaha* dan *ka mana* dipakai sama dalam contoh lemes. Yang berubah:\n' +
			'- Pembuka tanya: *ari* (loma) menjadi *dupi* (lemes).\n' +
			'- Kata kerja di dalam pertanyaan: *badé angkat*, *nuju naon*, *parantos tuang*.\n' +
			'Negasi: *teu* dan *henteu* tetap. *lain* menjadi *sanés*. *embung* menjadi *alim* (diri sendiri) atau *teu kersa* (orang *lain*). *can*, *acan* menjadi *teu acan*. *euweuh* menjadi *teu aya*. *moal* tetap (Wikipedia Inggris).\n' +
			'Kata bantu (semuanya lemes énténg, jadi aman untuk diri sendiri):\n' +
			'- *rék*, *arék* → *badé*, *seja* (akan, mau)\n' +
			'- *geus* → *parantos*, sering disingkat *atos* atau *tos* (sudah)\n' +
			'- *keur* → *nuju* (sedang)\n' +
			'- *kudu* → *kedah* (harus)\n' +
			'- *bisa* → *tiasa* (bisa)\n' +
			'- *beunang* → *kénging* (dapat)\n' +
			'- *kakara* → *nembé* (baru)\n' +
			'- *bisi* → *bilih* (kalau-kalau)\n' +
			'- *lamun* → *upami* (kalau)\n' +
			'- *keun baé* → *sawios* (tidak apa-apa)\n' +
			'- *tuluy* → *teras*, *lajeng* (lalu)\n' +
			'Sumber: tabel Suherman 2022, Wikipedia Indonesia, dan levels.ts.',
		pattern: 'Dupi + sebutan + badé / parantos / nuju + kata kerja keur batur ... ?',
		examples: [
			{
				su: 'Ari adina tulus henteu indit ka Australia téh?',
				id: 'Adiknya jadi tidak pergi ke Australia?',
				literal: 'kalau adiknya jadi tidak pergi(loma) ke Australia TÉH',
				note: 'Loma (Wikipedia Indonesia).'
			},
			{
				su: 'Dupi tuang putra iraha ciosna badé angkat ka Bali téh?',
				id: 'Putra Anda kapan jadinya berangkat ke Bali?',
				literal: 'apakah TUANG anak kapan jadinya akan pergi(hormat) ke Bali TÉH',
				note: 'Hormat (Wikipedia Indonesia). *iraha* tetap; *ari* menjadi *dupi*.'
			},
			{
				su: 'Abdi teu acan neda. / Urang acan dahar.',
				id: 'Saya belum makan.',
				literal: 'lemes / loma',
				note: 'Wikipedia Inggris, bagian negasi.'
			},
			{
				su: 'Buku abdi mah sanés nu ieu. / Buku urang mah lain nu ieu.',
				id: 'Buku saya bukan yang ini.',
				literal: 'lemes / loma',
				note: 'Wikipedia Inggris, bagian negasi.'
			},
			{
				su: 'Abdi moal tiasa mios ayeuna.',
				id: 'Saya tidak akan bisa berangkat sekarang.',
				literal: 'saya tidak akan bisa pergi(merendah) sekarang',
				note: 'Wikipedia Indonesia, Hormat. Versi loma: *Kuring moal bisa indit ayeuna*.'
			},
			{
				su: 'Dupi Akang nuju damel?',
				id: 'Apakah Kakak sedang bekerja?',
				literal: 'apakah Kakak sedang bekerja(lemes)',
				note: 'Mamikos 2025 (ditulis "*Dupi Akang/Tétéh nuju damel*?").'
			}
		],
		sources: [
			'uu-rs-idwiki-kata-loma',
			'uu-rs-idwiki-tatakrama',
			'uu-rs-idwiki-hormat',
			'wikipedia-sundanese',
			'uu-rs-suherman-2022',
			'uu-rs-mamikos-halus'
		]
	},
	{
		id: 'uu-r-partikel',
		title: 'Partikel dalam kalimat lemes: téh, mah, nya, waé, atuh, dan euy',
		explanation:
			'Partikel tidak punya bentuk lemes khusus. Sumber memperlihatkan *téh*, *mah*, *téa*, *nya*, *baé* atau *waé*, bahkan *atuh* dan *wé*, muncul dalam kalimat lemes kepada orang yang dihormati:\n' +
			'- "*Dupi Emang mulih téh cios énjing téa*?" (Wikipedia Indonesia)\n' +
			'- "*Mangga angkat waé ti payun*" (Wikipedia Indonesia)\n' +
			'- "*Bapak, mangga dituang atuh, punten saayana wé di lembur mah*" kepada tamu (detikJabar)\n' +
			'Jadi *atuh* dan *wé* tidak otomatis tidak sopan; nadanya yang menentukan. Ini berbeda dari anggapan umum bahwa *atuh* dan *wé* hanya untuk loma.\n' +
			'Yang dibatasi sumber hanya *euy*. Wahya (2019) menyatakan *euy* hanya muncul dalam tuturan lisan tidak resmi pada tingkat tutur akrab, bukan halus, dalam hubungan pertemanan. Mojok (2021): *euy* untuk lawan bicara sebaya atau sangat akrab; kepada orang yang lebih tua terkesan tidak sopan. Orang tua boleh memakai *euy* kepada anak-anak (contoh tua kampung di novel Budak Teuneung).\n' +
			'Saran (bukan dari sumber): dalam lemes, pilih *waé* atau *baé* daripada *wé*, dan pakai *atuh* bersama *mangga* atau *sok* (Mangga *atuh*, Sok *atuh*).',
		pattern:
			'Aman dalam lemes: téh, mah, téa, nya, waé/baé, atuh (dengan mangga/sok) | Hanya loma: euy',
		examples: [
			{
				su: 'Mangga nya dilajengkeun ngaleueutna.',
				id: 'Silakan ya, lanjutkan minumnya.',
				literal: 'silakan NYA dilanjutkan minum(lemes)-nya',
				note: 'Siswa kepada teman di kantin (Asteka dkk. 2024; sumber menulis "*dilajeungkeun*").'
			},
			{
				su: 'Sok atuh dieueut heula ci kopina.',
				id: 'Silakan diminum dulu kopinya.',
				literal: 'silakan ATUH diminum(lemes) dulu air kopinya',
				note: 'detikJabar menandai *eueut* sebagai halus.'
			},
			{
				su: 'Mangga angkat waé ti payun, teu kedah ngantosan abdi!',
				id: 'Silakan duluan saja, tidak usah menunggu saya!',
				literal: 'silakan pergi(hormat) WAÉ dari depan, tidak harus menunggu saya',
				note: 'Hormat *ka batur* (Wikipedia Indonesia).'
			},
			{
				su: 'Ih, ulah pundung, euy.',
				id: 'Ih, jangan ngambek, dong.',
				literal: 'ih jangan merajuk EUY',
				note: 'Antarteman (Wahya 2019, data 12).'
			},
			{
				su: 'Edas, lucu euy, budak-budak geus boga pikiran nu sakitu hadéna.',
				id: 'Wah, lucu, masih anak-anak sudah punya pikiran sebaik itu.',
				literal: 'wah, lucu EUY, anak-anak sudah punya pikiran yang sebegitu baiknya',
				note: 'Tetua kampung kepada anak-anak (Wahya 2019, data 2). Dari atas ke bawah boleh; dari anak ke orang tua tidak.'
			}
		],
		sources: [
			'uu-rs-idwiki-tatakrama',
			'uu-rs-idwiki-hormat',
			'uu-rs-detik-makan',
			'uu-rs-asteka-2024',
			'wahya-2019-euy',
			'uu-rs-mojok-euy'
		]
	},
	{
		id: 'uu-r-campur',
		title: 'Mencampur tingkat, dan kapan loma kepada orang tua bisa terjadi',
		explanation:
			'Dalam percakapan nyata, orang sering mencampur tingkat:\n' +
			'- Afsari dkk. (2023), data mahasiswa Sastra Sunda dari pinggiran Bandung: anak kepada ibu "*Mah, Endes rék mésér pulsa*" (*rék* loma, *mésér* lemes); adik kepada kakak memakai loma; nenek kepada cucu memakai loma dengan kata lemes *pangmésérkeun*.\n' +
			'- Navita dkk. (2025), Pandeglang: kakak menyebut dirinya "*Aa angkat ka kota*", memakai *angkat* (kata untuk orang lain) untuk dirinya.\n' +
			'- Az Zahra dkk. (2025): keluarga dan komunitas tradisional masih menjaga lemes, tetapi remaja kota sering memakai loma bahkan kepada orang yang lebih tua, yang menurut norma tradisional tidak sopan.\n' +
			'- Asteka dkk. (2024): siswa yang terbiasa lemes di rumah juga memakai lemes kepada teman.\n' +
			'Tidak ada sumber yang menyatakan loma kepada orang tua "boleh". Yang ada: hal itu terjadi, terutama di kota, dalam suasana santai, dan di keluarga yang sudah berbahasa campur dengan bahasa Indonesia. Campuran yang paling sering di data: kata bantu loma (*rék*, *geus*) dengan kata kerja lemes (*mésér*, *tuang*). Yang tetap dinilai salah oleh buku dan penelitian: kata *keur batur* untuk diri sendiri.\n' +
			'Saran (bukan dari sumber): di keluarga pasangan, mulai dengan lemes penuh. Perhatikan cara pasanganmu dan saudara-saudaranya bicara kepada orang tua mereka, lalu ikuti. Jangan mencampur *aing* atau *manéh* ke dalam kalimat bahasa Indonesia (CNN 2017).',
		pattern:
			'Campuran umum: kata bantu loma (rék, geus) + kata kerja lemes | Tetap salah: kata keur batur untuk diri sendiri',
		examples: [
			{
				su: 'Mah, Endes rék mésér pulsa heula ka konter.',
				id: 'Ma, Endes mau beli pulsa dulu ke konter.',
				literal: 'Ma, Endes(menyebut diri) mau(loma) beli(merendah) pulsa dulu ke konter',
				note: 'Anak kepada ibu (Afsari dkk. 2023). Lemes penuh: *Mah, abdi badé mésér pulsa heula*.'
			},
			{
				su: 'Cu, buru Éma pangmésérkeun bako ka hareup.',
				id: 'Cu, cepat belikan Nenek tembakau ke depan.',
				literal: 'cucu, cepat Nenek(menyebut diri) belikan(lemes) tembakau ke depan',
				note: 'Nenek kepada cucu (Afsari dkk. 2023).'
			},
			{
				su: 'Muhun, engké Aa angkat ka kota, hayu titip waé.',
				id: 'Iya, nanti Kakak pergi ke kota, ayo titip saja.',
				literal: 'iya, nanti Aa(menyebut diri) pergi(hormat) ke kota, ayo titip WAÉ',
				note: 'Kakak menjawab adik (Navita dkk. 2025). Menurut aturan baku, untuk diri sendiri dipakai *mios*.'
			},
			{
				su: 'Mak, abdi lapar. Badé tuang naon ayeuna?',
				id: 'Mak, saya lapar. Mau makan apa sekarang?',
				literal: 'Mak, saya lapar. mau makan(hormat) apa sekarang',
				note: 'Anak kepada ibu, Pandeglang (Navita dkk. 2025). Kalau yang makan si anak, aturan baku memakai *neda*. Bisa variasi Banten atau pertanyaan tentang makanan ibu; perlu cek.'
			},
			{
				su: 'Ari ditanya ku kolot téh tong sok api-api teu ngadéngé, tuman, angger manéh mah.',
				id: 'Kalau ditanya orang tua jangan pura-pura tidak dengar, kebiasaan, kamu tidak berubah.',
				literal:
					'kalau ditanya oleh orang tua TÉH jangan suka pura-pura tidak dengar, kebiasaan, tetap kamu MAH',
				note: 'Ayah yang marah berpindah dari panggilan sayang ke *manéh* (Afsari dkk. 2023). Sumber menulis "*ngadéngétuman*"; pemisahan menjadi *ngadéngé*, *tuman* adalah tafsiran.'
			},
			{
				su: 'Rin, abdi teu janten kénging liburan gratis ka Bali.',
				id: 'Rin, saya tidak jadi dapat liburan gratis ke Bali.',
				literal: 'Rin, saya tidak jadi dapat(lemes) liburan gratis ke Bali',
				note: 'Siswa kepada teman sebaya memakai *abdi* dan *kénging* (Asteka dkk. 2024).'
			}
		],
		sources: [
			'uu-rs-afsari-2023',
			'uu-rs-navita-2025',
			'uu-rs-azzahra-2025',
			'uu-rs-asteka-2024',
			'uu-rs-cnn-aing-maneh'
		]
	},
	{
		id: 'uu-r-kasar',
		title: 'Basa kasar: kapan kamu akan mendengarnya',
		explanation:
			'Basa kasar (*garihal*, *cohag*, kasar pisan) dipakai saat marah, memarahi, bertengkar, mengejek, dan untuk hewan; karena itu tidak dihitung sebagai bagian tatakrama (Wikipédia Sunda). Wikipedia Inggris menambahkan: juga untuk menunjukkan keakraban, dan terutama dikenal di dialek Priangan.\n' +
			'Ciri kata kasar: bentuknya lain sama sekali dari loma dan lemes. Contoh: *kokod* (tangan), *cokor* (kaki hewan), *molor* (tidur), *gegembung* (perut), *kéok* (kalah), *bentét* (kenyang), *sudi* (mau), *begug* (bisa), *mantog* (pergi, pulang), *kojor* (mati). *nyatu* (makan) dipakai untuk hewan; untuk manusia dianggap kasar (Az Zahra dkk. 2025). Kata ganti: *aing* dan *sia*.\n' +
			'Di mana kamu akan mendengarnya:\n' +
			'- Antarteman yang sangat akrab, terutama remaja dan laki-laki (Mojok 2024: *aing* dan *sia* umum di tongkrongan).\n' +
			'- Saat marah atau bertengkar (CNN 2017).\n' +
			'- Saat bicara tentang atau kepada hewan.\n' +
			'- Sebagai identitas, misalnya "*Aing Sunda*" (CNN 2017).\n' +
			'Untuk pelajar: pahami, jangan dipakai, kecuali teman sebaya yang sangat akrab memang mengajak.\n' +
			'Jebakan istilah: buku lama menyebut kata loma sebagai "*kecap kasar*" (Wikipedia Indonesia), dan Asteka dkk. (2024) menggolongkan *manéh* dan *urang* antarteman sebagai kasar. Jadi saat orang berkata "itu kasar", tanyakan: kasar dalam arti loma (kurang sopan ke orang tua) atau kasar dalam arti makian?',
		pattern:
			'Kasar: aing, sia, kokod, molor, nyatu, mantog → marah, bertengkar, hewan, teman sangat akrab',
		examples: [
			{
				su: 'Jor mantog ka ditu!',
				id: 'Pergi sana!',
				literal: 'sana pergi(kasar) ke sana',
				note: 'Mengusir dengan marah (Wikipedia Indonesia, Loma, contoh kasar pisan). Wikipedia tidak menerjemahkan; arti dari konteks.'
			},
			{
				su: 'Cekel cokor hayam téh, ngarah teu teterejelan baé.',
				id: 'Pegang kaki ayam itu, supaya tidak meronta terus.',
				literal: 'pegang kaki(hewan) ayam TÉH, supaya tidak meronta-ronta BAÉ',
				note: 'Kosakata hewan (Wikipedia Indonesia, tanpa terjemahan; arti *teterejelan* perkiraan, perlu cek). *cokor* untuk kaki manusia terdengar menghina.'
			},
			{
				su: 'Sia téh rék jadi naon atuh, mana bangor-bangor teuing!',
				id: 'Kau mau jadi apa sih, nakal sekali!',
				literal: 'kau(kasar) TÉH mau jadi apa ATUH, kok nakal sekali',
				note: 'Kecap sulur. Memarahi.'
			},
			{
				su: 'Ngajedog atuh manéh téh!',
				id: 'Diam dong kamu!',
				literal: 'diam(kasar) ATUH kamu TÉH',
				note: 'Mojok 2024. Bentuk biasa: *cicing*.'
			},
			{
				su: 'molor, héés, kulem',
				id: 'tidur',
				literal: 'cohag, loma, lemes',
				note: 'Wikipedia Indonesia, Kata cohag.'
			},
			{
				su: 'Wud, ek ka endi manéh?',
				id: 'Wud, mau ke mana kamu?',
				literal: 'Wud, mau ke mana kamu',
				note: 'Antarsiswa di Majalengka, digolongkan peneliti sebagai kasar (Asteka dkk. 2024). Di sumber lain *manéh* disebut loma.'
			}
		],
		sources: [
			'uu-rs-suwiki-tatakrama',
			'wikipedia-sundanese',
			'uu-rs-idwiki-kata-cohag',
			'uu-rs-idwiki-loma',
			'uu-rs-idwiki-kata-loma',
			'uu-rs-azzahra-2025',
			'uu-rs-cnn-aing-maneh',
			'uu-rs-mojok-kasar',
			'uu-rs-suwiki-kecap-sulur',
			'uu-rs-asteka-2024'
		]
	},
	{
		id: 'uu-r-wa-telepon',
		title: 'WhatsApp dan telepon dengan orang tua dan mertua',
		explanation:
			'Tidak ada sumber yang dibaca yang memberi aturan khusus untuk chat atau telepon. Yang ada: penelitian menemukan media sosial membuat orang mengabaikan undak-usuk. Murid mengirim pesan kepada guru atau mengomentari unggahan orang tua tanpa bentuk sopan; kesopanan pindah ke emoji dan campuran seperti "*punten* guys" atau "*hatur nuhun* bestie" (Az Zahra dkk. 2025).\n' +
			'Saran (disusun dari aturan di atas, bukan dari sumber): anggap chat dan telepon kepada orang tua dan mertua sama dengan bicara langsung.\n' +
			'1. Buka dengan salam dan sebutan: Assalamualaikum, *Mah* / *Pa* / *Wa*.\n' +
			'2. Minta maaf mengganggu: *hapunten ngawagel* (dipakai siswa kepada guru, Asteka dkk. 2024).\n' +
			'3. Isi: kata *keur batur* untuk mereka (*tuang*, *kulem*, *damang*), kata *keur sorangan* untuk dirimu (*dongkap*, *wangsul*, *neda*).\n' +
			'4. Tutup dengan *hatur nuhun*.\n' +
			'Singkatan *tos* (*parantos*) muncul dalam ucapan sopan siswa (Asteka dkk. 2024), jadi wajar juga dalam chat. Jangan memakai *euy*, *aing*, atau *manéh*.',
		pattern:
			'Salam + sebutan + hapunten ngawagel + isi (keur batur untuk mereka, keur sorangan untuk diri) + hatur nuhun',
		examples: [
			{
				su: 'Assalamualaikum, Ibu, hapunten ngawagel. Badé naros, upami méja Bu Liska palih mana?',
				id: 'Assalamualaikum, Bu, maaf mengganggu. Mau tanya, meja Bu Liska sebelah mana?',
				literal:
					'Assalamualaikum, Ibu, maaf mengganggu. mau bertanya(merendah), kalau meja Bu Liska sebelah mana',
				note: 'Siswa kepada guru di ruang guru (Asteka dkk. 2024). Pembuka yang sama cocok untuk chat.'
			},
			{
				su: 'Assalamualaikum, Mah. Hapunten ngawagel, Mamah sareng Bapa parantos tuang?',
				id: 'Assalamualaikum, Ma. Maaf mengganggu, Mama dan Bapak sudah makan?',
				literal: 'Assalamualaikum, Ma. maaf mengganggu, Mama dan Bapak sudah makan(hormat)',
				note: 'Disusun sendiri dari kosakata sumber, bukan kutipan.'
			},
			{
				su: 'Pa, abdi parantos dongkap di Bandung. Hatur nuhun.',
				id: 'Pak, saya sudah sampai di Bandung. Terima kasih.',
				literal: 'Pak, saya sudah datang(merendah) di Bandung. terima kasih',
				note: 'Disusun sendiri. Bukan "*abdi parantos sumping*": *sumping* untuk orang lain (Wikipedia Indonesia).'
			},
			{
				su: 'Wa, kumaha damang?',
				id: 'Wa, apa kabar?',
				literal: 'Uwa, bagaimana sehat(hormat)',
				note: 'Disusun sendiri dari Pamekar IV (*Wa*) dan levels.ts (*damang*). Jawabannya biasanya *pangéstu*.'
			},
			{
				su: 'punten guys; hatur nuhun bestie',
				id: 'permisi, teman-teman; terima kasih, sahabat',
				note: 'Campuran khas media sosial (Az Zahra dkk. 2025). Wajar antarteman, jangan kepada orang tua atau mertua.'
			}
		],
		sources: [
			'uu-rs-azzahra-2025',
			'uu-rs-asteka-2024',
			'uu-rs-idwiki-tatakrama',
			'uu-rs-pamekar-4'
		]
	},
	{
		id: 'uu-r-kasalahan',
		title: 'Kesalahan umum orang Indonesia',
		explanation:
			'1. Kata keur batur untuk diri sendiri: *abdi badé tuang*, *abdi mulih*, *abdi angkat*, *abdi kulem*, *abdi sumping*. Penutur asli pun sering keliru: Suherman (2022) mencatat 22% kesalahan pada dosen berbahasa ibu Sunda dan 15% pada masyarakat umum.\n' +
			'2. Mengira semua kata lemes sama untuk kedua arah, karena banyak yang memang sama (*badé*, *teu acan*, *lebet*, *dupi*).\n' +
			'3. Memakai *anjeun* kepada orang tua atau mertua. Pakai sebutan keluarga.\n' +
			'4. Menyebut anak sendiri *murangkalih*. Pakai *budak* atau *pun anak*.\n' +
			'5. Menyebut rumah sendiri *bumi* kepada tamu. Pakai *rorompok* (Wikipedia Inggris).\n' +
			'6. Meniru *euy*, *aing*, atau *sia* dari media sosial karena terdengar "khas Sunda".\n' +
			'7. Percaya artikel populer tanpa cek. Contoh: Mojok (2024) menyarankan *neda* sebagai kata sopan untuk makan "di depan orang tua"; untuk dirimu sendiri itu benar, tetapi untuk orang tua yang makan dipakai *tuang*.\n' +
			'8. Mencampur *aing* atau *manéh* ke dalam kalimat bahasa Indonesia (CNN 2017).\n' +
			'9. Membaca "*kecap kasar*" di buku sekolah sebagai makian, padahal sering berarti loma.',
		pattern:
			'Sebelum bicara: siapa pelakunya? Saya → keur sorangan | Orang yang dihormati → keur batur | Panggil dengan sebutan, bukan anjeun',
		examples: [
			{
				su: 'Punten pisan, abdi teu ngabantun nanaon.',
				id: 'Maaf sekali, saya tidak membawa apa-apa.',
				literal: 'maaf sekali, saya tidak membawa(merendah) apa-apa',
				note: 'contoh disusun. Angket Suherman 2022 memakai "*abdi teu nyandak*" sebagai kalimat salah; *nyandak* untuk orang lain.'
			},
			{
				su: 'Ieu acuk téh kénging mésér abdi di Pasar Baru.',
				id: 'Baju ini saya beli di Pasar Baru.',
				literal: 'ini baju TÉH hasil beli(merendah) saya di Pasar Baru',
				note: 'Angket Suherman 2022 memakai "*kénging ngagaleuh abdi*" sebagai kalimat salah.'
			},
			{
				su: 'Ieu mah sanés budak abdi.',
				id: 'Ini bukan anak saya.',
				literal: 'ini MAH bukan anak saya',
				note: 'Angket Suherman 2022 memakai "*sanés murangkalih abdi*" sebagai kalimat salah. Bentuk hormat lain: *sanés pun anak*.'
			},
			{
				su: 'Bapak, badé ka sawah dinten ieu?',
				id: 'Pak, mau ke sawah hari ini?',
				literal: 'Bapak, mau ke sawah hari ini',
				note: 'Navita dkk. 2025. Bukan: *Anjeun badé ka sawah*?'
			},
			{
				su: 'rorompok abdi / bumi Bapa',
				id: 'rumah saya / rumah Bapak',
				note: 'Wikipedia Inggris: *rorompok* rumah sendiri, *bumi* rumah orang lain.'
			}
		],
		sources: [
			'uu-rs-suherman-2022',
			'wikipedia-sundanese',
			'uu-rs-mojok-kasar',
			'uu-rs-cnn-aing-maneh',
			'uu-rs-navita-2025',
			'uu-rs-idwiki-kata-loma'
		]
	}
];

export const familyTerms: VocabTheme[] = [
	{
		id: 'uu-k-inti',
		title: 'Sebutan keluarga inti',
		description:
			'Sebutan untuk orang tua, anak, saudara, dan pasangan. alt memberi bentuk hormat: pun ... untuk keluarga sendiri, tuang ... untuk keluarga lawan bicara.',
		items: [
			{
				su: 'kolot',
				id: 'orang tua',
				register: 'loma',
				alt: 'sepuh (hormat, untuk kedua arah)',
				class: 'barang',
				example: {
					su: 'Ari ditanya ku kolot téh tong sok api-api teu ngadéngé.',
					id: 'Kalau ditanya orang tua jangan pura-pura tidak dengar.',
					note: 'Afsari dkk. 2023.'
				},
				note: '*kolot* juga kata sifat "tua"; *sepuh* bentuk hormatnya (Wikipedia Indonesia).'
			},
			{
				su: 'bapa',
				id: 'ayah, bapak',
				register: 'loma',
				alt: 'pun bapa (ayah saya), tuang rama (ayah Anda)',
				class: 'barang',
				example: {
					su: 'Ieu mobil téh kagungan pun bapa.',
					id: 'Mobil ini milik ayah saya.',
					note: 'Mamikos 2025.'
				}
			},
			{
				su: 'indung',
				id: 'ibu',
				register: 'loma',
				alt: 'pun biang (ibu saya), tuang ibu (ibu Anda)',
				class: 'barang',
				note: 'Navita dkk. 2025: *indung* terasa klasik dan dalam; sebagai panggilan lebih sering *Ema, Emak, Mamah, Ibu*.'
			},
			{
				su: 'anak',
				id: 'anak (keturunan)',
				register: 'loma',
				alt: 'pun anak (anak saya), tuang putra (anak Anda)',
				class: 'barang',
				example: {
					su: 'Dupi tuang putra iraha ciosna badé angkat ka Bali téh?',
					id: 'Putra Anda kapan jadinya berangkat ke Bali?',
					note: 'Wikipedia Indonesia.'
				}
			},
			{
				su: 'budak',
				id: 'anak kecil, bocah',
				register: 'loma',
				alt: 'murangkalih (anak orang lain, hormat)',
				class: 'barang',
				note: 'Untuk anak sendiri tetap *budak*; *murangkalih* untuk anak sendiri dinilai salah (Suherman 2022).'
			},
			{
				su: 'lanceuk',
				id: 'kakak (laki-laki atau perempuan)',
				register: 'loma',
				alt: 'pun lanceuk (kakak saya), tuang raka (kakak Anda)',
				class: 'barang',
				note: 'Wikipédia Sunda: sering disebut *aceuk*. *pun lanceuk* juga berarti suami saya.'
			},
			{
				su: 'adi',
				id: 'adik',
				register: 'loma',
				alt: 'pun adi (adik saya), tuang rai (adik Anda)',
				class: 'barang',
				example: {
					su: 'Pun adi mah nembé kelas dua.',
					id: 'Adik saya baru kelas dua.',
					note: 'Wikipedia Indonesia.'
				}
			},
			{
				su: 'salaki',
				id: 'suami',
				register: 'loma',
				alt: 'pun lanceuk (suami saya), carogé atau tuang raka (suami Anda)',
				class: 'barang',
				note: 'Wikipédia Sunda (Pancakaki) menyamakan *salaki* dengan *carogé*; tabel tatakrama menaruh *carogé* di kolom hormat keur batur.'
			},
			{
				su: 'carogé',
				id: 'suami (hormat)',
				register: 'lemes',
				alt: 'salaki (loma)',
				class: 'barang',
				note: 'Suherman 2022 dan tabel Wikipédia Sunda: untuk suami orang lain.'
			},
			{
				su: 'pamajikan',
				id: 'istri',
				register: 'loma',
				alt: 'pun bojo (istri saya); tuang rai, tuang istri, geureuha, tuang garwa (istri Anda)',
				class: 'barang',
				example: {
					su: 'Tuang rai Kang Ahmad mah geulis kacida.',
					id: 'Istri Kang Ahmad cantik sekali.',
					note: 'Wikipedia Indonesia.'
				},
				note: '*tuang garwa* dari Suherman 2022; yang lain dari tabel Wikipédia Sunda.'
			},
			{
				su: 'bojo',
				id: 'istri (sendiri, merendah)',
				register: 'lemes',
				alt: 'pamajikan (loma), geureuha (istri orang lain)',
				class: 'barang',
				note: 'Kata sedeng (Wikipedia Indonesia), dipakai sebagai *pun bojo*.'
			},
			{
				su: 'geureuha',
				id: 'istri (orang yang dihormati)',
				register: 'lemes',
				alt: 'pamajikan (loma), pun bojo (istri sendiri)',
				class: 'barang'
			},
			{
				su: 'cikal',
				id: 'anak sulung',
				register: 'netral',
				alt: 'anak cikal (anak sulung saya), putra pangageungna (anak sulung Anda)',
				class: 'barang'
			},
			{
				su: 'panengah',
				id: 'anak tengah',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Sunda: biasanya untuk jumlah anak ganjil.'
			},
			{
				su: 'pangais bungsu',
				id: 'kakak si bungsu, anak kedua dari bawah',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'bungsu',
				id: 'anak bungsu',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'tunggal',
				id: 'anak tunggal',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'dulur',
				id: 'saudara',
				register: 'loma',
				alt: 'wargi (hormat); réréhan (saudara sendiri, merendah)',
				class: 'barang',
				note: 'Tabel pancakaki Wikipédia Sunda memberi bentuk hormat ini untuk *baraya* / *dulur*.'
			},
			{
				su: 'dulur teges',
				id: 'saudara kandung, seibu sebapak',
				register: 'netral',
				class: 'barang',
				note: 'Sinonim: *dulur pet ku hinis*, *dulur pituin* (Wikipédia Sunda, detikJabar).'
			},
			{
				su: 'téré',
				id: 'tiri',
				register: 'loma',
				alt: 'kawalon (hormat keur batur)',
				class: 'sipat',
				note: '*indung téré* (ibu tiri), *bapa téré* (ayah tiri), *anak téré* (anak tiri), *dulur patétéréan* (saudara tiri).'
			},
			{
				su: 'kulawarga',
				id: 'keluarga',
				register: 'netral',
				class: 'barang',
				note: 'Afsari dkk. 2023 mencatat penutur muda juga memakai kata Indonesia keluarga dalam kalimat Sunda.'
			}
		],
		sources: [
			'uu-rs-suwiki-tatakrama',
			'uu-rs-suwiki-pancakaki',
			'uu-rs-detik-pancakaki',
			'uu-rs-suherman-2022',
			'uu-rs-idwiki-hormat',
			'uu-rs-idwiki-tatakrama',
			'uu-rs-idwiki-kata-sedeng',
			'uu-rs-idwiki-kata-lemes-enteng',
			'uu-rs-afsari-2023',
			'uu-rs-navita-2025',
			'uu-rs-mamikos-halus'
		]
	},
	{
		id: 'uu-k-kulawarga-gede',
		title: 'Keluarga besar dan mertua',
		description:
			'Kakek-nenek, uwa, paman, bibi, sepupu, keponakan, mertua, ipar, dan kerabat jauh. Sumber: tabel pancakaki Wikipédia Sunda dan detikJabar.',
		items: [
			{
				su: 'aki',
				id: 'kakek',
				register: 'loma',
				alt: 'pun aki (kakek saya), tuang éyang (kakek Anda)',
				class: 'barang',
				example: {
					su: 'Rumasa Aki mah geus kolot, huntu ogé geus arompong.',
					id: 'Kakek merasa sudah tua, gigi juga sudah ompong.',
					note: 'Kecap sulur: kakek menyebut dirinya *Aki*.'
				}
			},
			{
				su: 'nini',
				id: 'nenek',
				register: 'loma',
				alt: 'pun nini (nenek saya), tuang éyang (nenek Anda)',
				class: 'barang'
			},
			{
				su: 'éyang',
				id: 'kakek atau nenek (orang yang dihormati)',
				register: 'lemes',
				alt: 'aki, nini (loma)',
				class: 'barang',
				note: 'Dipakai sebagai *tuang éyang*.'
			},
			{
				su: 'uwa',
				id: 'uwa: kakak ayah atau ibu (laki-laki atau perempuan)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Wa Jéjén nuju siram di jamban.',
					id: 'Uwa Jéjén sedang mandi di kamar mandi.',
					note: 'Pamekar IV: kata kerja hormat untuk uwa.'
				},
				note: 'Juga ditulis *ua*, *toa* (detikJabar); panggilan *Wa*. Tidak ada bentuk hormat khusus di sumber.'
			},
			{
				su: 'paman / emang',
				id: 'paman: adik laki-laki ayah atau ibu',
				register: 'loma',
				alt: 'pun paman (paman saya), tuang rama (paman Anda)',
				class: 'barang',
				note: 'Juga *mamang*. Wikipédia Sunda memberi *tuang rama*, sama dengan untuk ayah.'
			},
			{
				su: 'bibi',
				id: 'bibi: adik perempuan ayah atau ibu',
				register: 'loma',
				alt: 'pun bibi (bibi saya), tuang ibu (bibi Anda)',
				class: 'barang',
				note: 'Wikipédia Sunda memberi *tuang ibu*, sama dengan untuk ibu.'
			},
			{
				su: 'alo',
				id: 'keponakan (anak kakak)',
				register: 'loma',
				alt: 'pun alo (keponakan saya), kapiputra (keponakan Anda)',
				class: 'barang',
				note: 'Wikipédia Sunda: *alo* anak kakak, *suan* anak adik. detikJabar: *alo* atau *suan* untuk anak kakak maupun adik.'
			},
			{
				su: 'suan',
				id: 'keponakan (anak adik)',
				register: 'loma',
				class: 'barang'
			},
			{
				su: 'dulur misan',
				id: 'sepupu',
				register: 'netral',
				class: 'barang',
				note: 'detikJabar juga memberi *dulur sabrayna* dan *dulur sabaraya*.'
			},
			{
				su: 'kapilanceuk',
				id: 'sepupu, anak uwa (dianggap kakak)',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'kapiadi',
				id: 'sepupu, anak paman atau bibi (dianggap adik)',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'aki ti gigir / nini ti gigir',
				id: 'saudara kakek atau nenek',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'emang ti gigir / bibi ti gigir',
				id: 'sepupu orang tua (anak adik kakek atau nenek)',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'incu ti gigir',
				id: 'cucu saudara (anak keponakan)',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'mitoha',
				id: 'mertua',
				register: 'loma',
				alt: 'mertua (hormat, untuk kedua arah)',
				class: 'barang'
			},
			{
				su: 'minantu',
				id: 'menantu',
				register: 'loma',
				alt: 'mantu (menantu orang lain, hormat)',
				class: 'barang'
			},
			{
				su: 'bésan',
				id: 'besan: orang tua menantu',
				register: 'netral',
				alt: 'warang (sinonim, detikJabar)',
				class: 'barang'
			},
			{
				su: 'dahuan',
				id: 'kakak ipar: kakak suami atau istri',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'adi beuteung',
				id: 'adik ipar: adik suami atau istri',
				register: 'netral',
				class: 'barang',
				note: 'Kata ipar tidak muncul di daftar pancakaki yang dibaca; yang dipakai *dahuan* dan *adi beuteung*.'
			},
			{
				su: 'maru',
				id: 'madu: istri lain dari suami',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'popotongan',
				id: 'mantan suami atau mantan istri',
				register: 'loma',
				alt: 'patilasan (hormat)',
				class: 'barang'
			},
			{
				su: 'baraya',
				id: 'kerabat, saudara',
				register: 'loma',
				alt: 'wargi (hormat); réréhan (kerabat sendiri, merendah)',
				class: 'barang'
			},
			{
				su: 'baraya laér',
				id: 'kerabat jauh',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'bau-bau sinduk',
				id: 'masih kerabat walaupun jauh',
				register: 'netral',
				class: 'ungkapan'
			},
			{
				su: 'teu hir teu walahir',
				id: 'sama sekali bukan kerabat',
				register: 'netral',
				class: 'ungkapan'
			},
			{
				su: 'deungeun-deungeun',
				id: 'orang lain, bukan kerabat',
				register: 'loma',
				alt: 'nu sanés, sanés wargi (hormat)',
				class: 'barang'
			}
		],
		sources: [
			'uu-rs-suwiki-tatakrama',
			'uu-rs-suwiki-pancakaki',
			'uu-rs-detik-pancakaki',
			'uu-rs-suwiki-kecap-sulur',
			'uu-rs-pamekar-4'
		]
	},
	{
		id: 'uu-k-pancakaki',
		title: 'Silsilah (pancakaki)',
		description:
			'Urutan generasi ke atas dan ke bawah. detikJabar memakai urutan yang sama ke dua arah (buyut, bao, janggawaréng, udeg-udeg, gantung siwur); Wikipédia Sunda memakai urutan lain (uyut, bao, canggah, janggawaréng, ...) dan nama berbeda untuk keturunan.',
		items: [
			{
				su: 'pancakaki',
				id: 'silsilah; menelusuri hubungan kekerabatan',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Cing, papanggih urang di pancakaki heula, perenah kumaha saenyana Ujang jeung Emang téh?',
					id: 'Coba, cek di pancakaki dulu, bagaimana sebenarnya hubungan saya dan Paman?',
					note: 'detikJabar, mengutip Peperenian Urang Sunda (2005).'
				},
				note: 'Wikipédia Sunda mengutip Rigg (1862): menelusuri silsilah, mencari tahu bagaimana orang-orang bersaudara.'
			},
			{
				su: 'perenah',
				id: 'letak hubungan dalam keluarga',
				register: 'netral',
				class: 'barang',
				note: 'Arti disimpulkan dari contoh detikJabar dan frasa "*mapay perenahna kabarayaan*" di Wikipédia Sunda; perlu cek kamus.'
			},
			{
				su: 'incu',
				id: 'cucu',
				register: 'loma',
				alt: 'pun incu (cucu saya), tuang putu (cucu Anda)',
				class: 'barang'
			},
			{
				su: 'buyut',
				id: 'buyut: orang tua kakek-nenek; juga cicit (anak cucu)',
				register: 'netral',
				class: 'barang',
				note: 'detikJabar memakai *buyut* ke atas dan ke bawah. Wikipédia Sunda: *uyut* atau *buyut* ke atas.'
			},
			{
				su: 'uyut',
				id: 'buyut (orang tua kakek-nenek)',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Sunda.'
			},
			{
				su: 'bao',
				id: 'generasi keempat: orang tua buyut, atau anak buyut',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'canggah',
				id: 'orang tua bao (versi Wikipédia Sunda)',
				register: 'netral',
				class: 'barang',
				note: 'Tidak ada di daftar detikJabar; di sana *janggawaréng* juga ditulis *canggahwaréng*.'
			},
			{
				su: 'janggawaréng',
				id: 'generasi berikutnya setelah bao (ke atas atau ke bawah)',
				register: 'netral',
				class: 'barang',
				note: 'detikJabar: anak *bao* (turunan kelima). Wikipédia Sunda (ke atas): orang tua *canggah*. Juga ditulis *canggahwaréng*.'
			},
			{
				su: 'udeg-udeg',
				id: 'generasi setelah janggawaréng (ke atas atau ke bawah)',
				register: 'netral',
				class: 'barang',
				note: 'detikJabar: anak *janggawaréng*, cucu *bao*.'
			},
			{
				su: 'gantung siwur / kakait siwur',
				id: 'generasi setelah udeg-udeg (ke atas atau ke bawah)',
				register: 'netral',
				class: 'barang',
				note: 'detikJabar menulis *gantung-siwur* atau *kait siwur*; Wikipédia Sunda *kakait siwur*.'
			},
			{
				su: 'bau sinduk',
				id: 'generasi setelah gantung siwur (versi detikJabar)',
				register: 'netral',
				class: 'barang',
				note: 'Berbeda dari ungkapan *bau-bau sinduk* (masih kerabat walaupun jauh).'
			},
			{
				su: 'gerpak',
				id: 'orang tua kakait siwur (versi Wikipédia Sunda)',
				register: 'netral',
				class: 'barang',
				note: 'Hanya di Wikipédia Sunda, sesudahnya *tambak galeng*.'
			},
			{
				su: 'umpi',
				id: 'turunan ketiga, anak cucu (versi Wikipédia Sunda)',
				register: 'netral',
				class: 'barang',
				note: 'Wikipédia Sunda ke bawah: *anak, incu, umpi, cicip, muning, angga santana, kula santana, preti santana, wit wekas*. detikJabar ke bawah: *anak, incu, buyut, bao, janggawaréng, udeg-udeg, gantung siwur*.'
			},
			{
				su: 'cicip',
				id: 'turunan keempat, anak umpi (versi Wikipédia Sunda)',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'karuhun',
				id: 'leluhur yang sudah wafat',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'sesepuh',
				id: 'leluhur atau tetua yang masih hidup',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'anak teges / incu teges',
				id: 'anak kandung / cucu kandung',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'aki teges / nini teges',
				id: 'kakek / nenek kandung',
				register: 'netral',
				class: 'barang'
			},
			{
				su: 'bibit buit',
				id: 'asal-usul, keturunan asli',
				register: 'netral',
				class: 'ungkapan'
			},
			{
				su: 'sapiriumpi / saanak-incu',
				id: 'sekeluarga besar, seluruh anak cucu',
				register: 'netral',
				class: 'ungkapan'
			}
		],
		sources: ['uu-rs-suwiki-pancakaki', 'uu-rs-detik-pancakaki', 'uu-rs-suwiki-tatakrama']
	},
	{
		id: 'uu-k-sapaan',
		title: 'Cara memanggil',
		description:
			'Sapaan langsung yang menggantikan "kamu" dengan sopan. Variasinya banyak dan berbeda per keluarga dan daerah; ikuti yang dipakai keluarga.',
		items: [
			{
				su: 'Bapa / Bapak / Pa',
				id: 'Bapak, Ayah (sapaan); juga laki-laki dewasa yang dihormati',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Bapak, badé ka sawah dinten ieu?',
					id: 'Pak, mau ke sawah hari ini?',
					note: 'Navita dkk. 2025.'
				},
				note: '*Pa* + nama atau jabatan untuk orang luar: *Pa Guru*, *Pa Maman* (Pamekar IV, Afsari dkk. 2023).'
			},
			{
				su: 'Apa',
				id: 'Bapak, Ayah (sapaan)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Hidep ménta dongéng ka apa, ka ibu, ka lanceuk, ka emang atawa bibi.',
					id: 'Kamu minta dongeng kepada ayah, ibu, kakak, paman, atau bibi.',
					note: 'Pamekar IV, perintah guru kepada murid.'
				}
			},
			{
				su: 'Abah',
				id: 'Ayah; di sebagian keluarga kakek; juga tokoh yang dihormati',
				register: 'netral',
				class: 'barang',
				note: 'Afsari dkk. 2023: sapaan untuk ayah (juga pasangan *abah*-*umi*). Navita dkk. 2025: untuk kakek, terasa dekat.'
			},
			{
				su: 'Ama',
				id: 'Ayah (sapaan)',
				register: 'netral',
				class: 'barang',
				note: 'Afsari dkk. 2023.'
			},
			{
				su: 'Papah / Papih',
				id: 'Papa (sapaan modern)',
				register: 'netral',
				class: 'barang',
				note: 'Afsari dkk. 2023: pengaruh bahasa Belanda dan Inggris, berpasangan dengan *Mamah* / *Mamih*.'
			},
			{
				su: 'Ema / Ma',
				id: 'Ibu; di sebagian keluarga nenek',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Ema, ka marana ieu, geuning teu araya?',
					id: 'Nek, pada ke mana ini, kok tidak ada orang?',
					note: 'Cucu kepada nenek (Afsari dkk. 2023).'
				}
			},
			{
				su: 'Emak / Mak',
				id: 'Ibu (akrab)',
				register: 'netral',
				class: 'barang',
				note: 'Navita dkk. 2025: lebih sering dalam percakapan sehari-hari yang akrab.'
			},
			{
				su: 'Mamah / Mah',
				id: 'Mama (sapaan)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Mah, Endes rék mésér pulsa heula ka konter.',
					id: 'Ma, Endes mau beli pulsa dulu ke konter.',
					note: 'Afsari dkk. 2023: anak menyebut dirinya dengan nama.'
				},
				note: 'Afsari dkk. 2023 menggolongkan *mamah* sebagai kata Indonesia.'
			},
			{
				su: 'Ibu / Bu',
				id: 'Ibu; juga guru dan perempuan dewasa yang dihormati',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Ibu, kumaha, tos tuang?',
					id: 'Bu, bagaimana, sudah makan?',
					note: 'Murid kepada guru (Asteka dkk. 2024).'
				}
			},
			{
				su: 'Mimi / Embu / Umi',
				id: 'Ibu (variasi sapaan)',
				register: 'netral',
				class: 'barang',
				note: 'Afsari dkk. 2023 juga mencatat *embi*. *Umi* dari bahasa Arab.'
			},
			{
				su: 'Aki',
				id: 'Kakek (sapaan)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Aki, abdi badé nyuhunkeun carita baheula, kumaha waktu Aki ngora?',
					id: 'Kek, saya mau minta cerita zaman dulu, bagaimana waktu Kakek muda?',
					note: 'Navita dkk. 2025.'
				},
				note: 'Bentuk pendek *Ki* tidak ditemukan di sumber yang dibaca.'
			},
			{
				su: 'Nini / Ende',
				id: 'Nenek (sapaan)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Nini, abdi tiasa nyuhunkeun carita waktu Nini ngora?',
					id: 'Nek, bolehkah saya minta cerita waktu Nenek muda?',
					note: 'Navita dkk. 2025.'
				},
				note: 'Navita dkk. 2025: *ende* umum di beberapa daerah. Bentuk pendek *Ni* tidak ditemukan di sumber.'
			},
			{
				su: 'Aa / A',
				id: 'kakak laki-laki; laki-laki yang sedikit lebih tua; panggilan istri atau pacar kepada laki-laki',
				register: 'netral',
				alt: 'Akang (lebih formal), Engkang (lebih hormat)',
				class: 'barang',
				example: {
					su: 'Aa, abdi tiasa nitip mésér buku di toko?',
					id: 'Kak, bolehkah saya titip beli buku di toko?',
					note: 'Navita dkk. 2025.'
				},
				note: 'Afsari dkk. 2023 juga mencatat *kakang*, *kaka*, *aang*.'
			},
			{
				su: 'Akang / Kang',
				id: 'kakak laki-laki; laki-laki yang lebih tua',
				register: 'netral',
				alt: 'Engkang (hormat keur batur)',
				class: 'barang',
				example: {
					su: 'Dupi Akang nuju damel?',
					id: 'Apakah Kakak sedang bekerja?',
					note: 'Mamikos 2025.'
				},
				note: 'Mojok 2021: lebih formal dan bersahabat daripada *Aa*. *Kang* + nama: *Kang Wira* (Afsari dkk. 2023).'
			},
			{
				su: 'Engkang',
				id: 'Kakak (laki-laki), lebih hormat atau lebih sayang',
				register: 'lemes',
				alt: 'Akang (loma)',
				class: 'barang',
				example: {
					su: 'Iraha Engkang sumping?',
					id: 'Kapan Kakak datang?',
					note: 'Wikipedia Indonesia.'
				},
				note: 'Tabel gaganti ngaran Wikipédia Sunda: *akang* / *akang* / *engkang*. Mojok 2022: panggilan istri kepada suami yang lebih hormat.'
			},
			{
				su: 'Tétéh / Téh',
				id: 'kakak perempuan; perempuan yang sedikit lebih tua',
				register: 'netral',
				alt: 'Ceuceu (lebih akrab)',
				class: 'barang',
				example: {
					su: 'Tétéh, abdi tiasa nyuhunkeun bantosan?',
					id: 'Kak, bolehkah saya minta bantuan?',
					note: 'Diringkas dari Navita dkk. 2025.'
				},
				note: 'Orang tua sering memanggil anak perempuan sulung *Tétéh* supaya adiknya ikut (Afsari dkk. 2023). Jangan tertukar dengan partikel *téh*.'
			},
			{
				su: 'Ceuceu / Euceu / Ceu',
				id: 'kakak perempuan (akrab)',
				register: 'loma',
				alt: 'Tétéh (lebih sopan)',
				class: 'barang',
				note: 'Mojok 2021: kurang sopan dari *tétéh*, terasa kuno; jangan dipakai kepada perempuan yang tidak dikenal.'
			},
			{
				su: 'Eneng / Néng',
				id: 'anak atau adik perempuan; perempuan muda; panggilan sayang untuk istri',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Badé angkat ka mana, Neng?',
					id: 'Mau pergi ke mana, Neng?',
					note: 'Sopir angkot kepada penumpang (Mojok 2021).'
				}
			},
			{
				su: 'Nyai / Nyi',
				id: 'anak perempuan; menantu perempuan; istri (sayang)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Nyai, pangmésérkeun bako kangge Bi Minar.',
					id: 'Nak, tolong belikan tembakau untuk Bi Minar.',
					note: 'Kakek kepada cucu perempuan (Afsari dkk. 2023; sumber menulis *pangmeseurkeun*).'
				},
				note: 'Mojok 2021: hati-hati, pernah bermakna gundik pada zaman kolonial.'
			},
			{
				su: 'Enok / Nok',
				id: 'anak atau adik perempuan (sayang)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Nok, kumaha kuliah téh, lancar?',
					id: 'Dik, bagaimana kuliahnya, lancar?',
					note: 'Kakak kepada adik perempuan (Afsari dkk. 2023).'
				}
			},
			{
				su: 'Ujang / Jang',
				id: 'anak laki-laki, pemuda (dari orang yang lebih tua)',
				register: 'netral',
				alt: 'Ayi (lebih sopan, menurut Mojok)',
				class: 'barang',
				example: {
					su: 'Wayahna, Jang, hirup jauh ti kolot, jauh ti sasaha.',
					id: 'Sabar ya, Nak, hidup jauh dari orang tua, jauh dari siapa-siapa.',
					note: 'Ayah menghibur anak (Afsari dkk. 2023).'
				}
			},
			{
				su: 'Asép / Cép',
				id: 'anak laki-laki (sayang; dari kasép, tampan)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Ari Asép ayeuna di mana? Kuliah atawa gawé?',
					id: 'Kamu sekarang di mana? Kuliah atau kerja?',
					note: 'Paman kepada keponakan (Afsari dkk. 2023).'
				}
			},
			{
				su: 'Ayi / Yi',
				id: 'adik (dari ayi, rai)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Yi, kumaha keluarga di dinya, saréhat?',
					id: 'Dik, bagaimana keluarga di sana, sehat semua?',
					note: 'Kakak kepada adik laki-laki (Afsari dkk. 2023; sumber menulis *sarehat*). Kata Sunda untuk keluarga: *kulawarga*.'
				},
				note: 'Mojok 2021: lebih ramah dan sopan daripada *jang*.'
			},
			{
				su: 'Adé / Dé',
				id: 'adik',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Sibuk atuh, Dé, ayeuna mah.',
					id: 'Sibuk dong, Dik, sekarang.',
					note: 'Kakak kepada adik (Afsari dkk. 2023).'
				}
			},
			{
				su: 'Cu',
				id: 'cucu (sapaan, dari incu)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Cép Najmi, kadieu, Cu, Ema aya piobroleun.',
					id: 'Najmi sayang, sini, Cu, Nenek mau bicara.',
					note: 'Nenek kepada cucu (Afsari dkk. 2023).'
				}
			},
			{
				su: 'Wa / Uwa',
				id: 'Uwa (sapaan)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Uwa, badé ka leuweung deui?',
					id: 'Uwa, mau ke hutan lagi?',
					note: 'Navita dkk. 2025.'
				}
			},
			{
				su: 'Mang / Mamang / Amang',
				id: 'Paman (sapaan); juga laki-laki dewasa, pedagang, sesama santri',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Mang, ngiring!',
					id: 'Paman, ikut!',
					note: 'Keponakan kepada paman (Mojok 2020).'
				},
				note: 'Paman juga menyebut dirinya *amang*: "*ku amang dijajapkeun*" (Afsari dkk. 2023).'
			},
			{
				su: 'Bi / Ibi',
				id: 'Bibi (sapaan)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Anak Bibi mah geus karawin, Jang.',
					id: 'Anak-anak Bibi sudah menikah semua, Nak.',
					note: 'Kecap sulur: bibi menyebut dirinya Bibi.'
				},
				note: 'Afsari dkk. 2023 juga mencatat *embi*.'
			},
			{
				su: 'Alo',
				id: 'keponakan (sebagai sapaan)',
				register: 'netral',
				class: 'barang',
				example: {
					su: 'Ayeuna téh Alo ngajar di mana?',
					id: 'Sekarang kamu mengajar di mana?',
					note: 'Kecap sulur.'
				}
			},
			{
				su: 'anjeun',
				id: 'kamu, Anda (sopan)',
				register: 'lemes',
				alt: 'manéh (loma), sia (kasar)',
				class: 'gaganti',
				example: {
					su: 'Anjeun mah panginten tos lali ka abdi.',
					id: 'Anda mungkin sudah lupa kepada saya.',
					note: 'Kecap sulur.'
				},
				note: 'Wikipedia Indonesia menaruh *anjeun* di panengah, bukan lemes. Kepada orang tua lebih baik sebutan keluarga.'
			},
			{
				su: 'salira',
				id: 'Anda (lemes)',
				register: 'lemes',
				alt: 'manéh (loma)',
				class: 'gaganti',
				example: {
					su: 'Serat salira wengi tadi tos katampi.',
					id: 'Surat Anda tadi malam sudah diterima.',
					note: 'Kecap sulur.'
				}
			},
			{
				su: 'sadérék',
				id: 'Saudara (lemes formal, misalnya kepada hadirin)',
				register: 'lemes',
				class: 'gaganti',
				example: {
					su: 'Langkung ti payun, sim kuring ngahaturkeun nuhun ka sadérék sadayana.',
					id: 'Sebelumnya, saya mengucapkan terima kasih kepada Saudara sekalian.',
					note: 'Kecap sulur.'
				}
			},
			{
				su: 'hidep',
				id: 'kamu (orang tua kepada anak, guru kepada murid)',
				register: 'netral',
				class: 'gaganti',
				example: {
					su: 'Hidep téh geus déwasa, geus kudu boga pacabakan.',
					id: 'Kamu sudah dewasa, sudah harus punya pekerjaan.',
					note: 'Kecap sulur.'
				},
				note: 'Wikipedia Inggris menaruh *hidep* di lemes (untuk yang lebih muda); Wikipedia Indonesia di panengah. Jangan dipakai ke atas.'
			},
			{
				su: 'di dinya',
				id: 'kamu (akrab; harfiah "di situ")',
				register: 'loma',
				class: 'gaganti',
				example: {
					su: 'Lamun di dinya rék milu, engké disampeur ku di dieu.',
					id: 'Kalau kamu mau ikut, nanti dijemput oleh saya.',
					note: 'Kecap sulur: *di dieu* (di sini) = saya.'
				}
			}
		],
		sources: [
			'uu-rs-afsari-2023',
			'uu-rs-navita-2025',
			'uu-rs-mojok-panggilan-perempuan',
			'uu-rs-mojok-panggilan-pria',
			'uu-rs-mojok-mang',
			'uu-rs-mojok-panggilan-sayang',
			'uu-rs-suwiki-kecap-sulur',
			'uu-rs-suwiki-tatakrama',
			'uu-rs-idwiki-hormat',
			'uu-rs-idwiki-tatakrama',
			'uu-rs-pamekar-4',
			'uu-rs-asteka-2024',
			'uu-rs-mamikos-halus',
			'wikipedia-sundanese'
		]
	}
];
