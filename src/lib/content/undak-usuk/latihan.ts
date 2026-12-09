import type { Dialogue, ReplyExercise, Source } from '../types.js';

/**
 * Family dialogues and speech-level exercises. Every dialogue and exercise was
 * composed for this site from the speech-level tables and example sentences in the
 * sources below; none is quoted from a recorded conversation. Research notes:
 * docs/research/undak-usuk/latihan.md. All items stay draft until a native speaker
 * has checked them.
 */
export const uuPracticeSources: Source[] = [
	{
		id: 'uu-ps-suwiki-tatakrama',
		title: 'Tatakrama basa Sunda (Wikipédia basa Sunda) dan citakan tabel kecapna',
		url: 'https://su.wikipedia.org/wiki/Tatakrama_basa_Sunda',
		author: 'Wikipédia basa Sunda',
		note: 'Tabel loma / hormat keur sorangan / hormat keur batur per tema (pancakaki, pagawéan awak, lalampahan, rasa awak, agama, kecap panyambung, dll.), dibaca dari wikitext mentah.'
	},
	{
		id: 'uu-ps-suwiki-sulur',
		title: 'Kecap sulur (Wikipédia basa Sunda)',
		url: 'https://su.wikipedia.org/wiki/Kecap_sulur',
		author: 'Wikipédia basa Sunda, mengutip Galuring Basa Sunda',
		note: 'Kata ganti dan kecap sesebutan: hidep, anjeun, aing, sia; orang tua menyebut dirinya Bapa, Ema, Aki ("Cing pangnyokotkeun sapatu Bapa!").'
	},
	{
		id: 'uu-ps-suherman-2022',
		title:
			'Contrastive analysis of errors in the use of Japanese and Sundanese speech level categories for themselves (Kenjougo and lemes keur sorangan), JRLLC 5(1), 2022',
		url: 'https://publikasi.dinus.ac.id/index.php/jrllc/article/download/6706/pdf',
		author: 'Eman Suherman',
		note: 'Tabel loma / lemes sorangan / lemes batur dan survei kesalahan: "abdi mulih", "abdi teu nyandak", "ngagaleuh abdi", "murangkalih abdi" sering dianggap benar.'
	},
	{
		id: 'uu-ps-pamekar-4',
		title:
			'Pamekar Diajar Basa Sunda pikeun murid SD/MI kelas IV (Disdik Jawa Barat, 2014), Pangajaran 7',
		url: 'https://ebin.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-iv-9786021300008-9786021300046.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Bacaan anak tentang Bapa dan Mamah dalam lemes, dan latihan "Ngalarapkeun Undak-Usuk Basa": Bapa mulih / abdi wangsul, Mamah tuang / abdi neda.'
	},
	{
		id: 'uu-ps-pamekar-guru-2',
		title: 'Pamekar Diajar Basa Sunda, buku tuturus guru SD/MI kelas II (Disdik Jawa Barat)',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-buku-tuturus-guru-sd-mi-kelas-ii-9786021300152-9786021300176.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Definisi kecap lemes J-1 (keur sorangan, neda) dan J-2 (keur batur, tuang), kecap sedeng dahar dan kecap kasar nyatu; latihan "Abdi mios ka sakola. Bapa angkat ka kantor."'
	},
	{
		id: 'uu-ps-sonora-dialog',
		title: '5 contoh dialog bahasa Sunda lengkap dengan artinya',
		url: 'https://www.sonora.id/read/423855845/5-contoh-dialog-bahasa-sunda-lengkap-dengan-artinya?page=all',
		author: 'Kumairoh, Sonora.id (2023)',
		note: 'Dialog Mamah dan anak: Mamah memakai loma (balik, kudu, dahar), anak menjawab lemes (muhun, uih, ameng, ngantosan).'
	},
	{
		id: 'uu-ps-mamikos-halus',
		title: '115 contoh kalimat bahasa Sunda halus beserta artinya dalam kehidupan sehari-hari',
		url: 'https://mamikos.com/info/contoh-kalimat-bahasa-sunda-halus-beserta-artinya-pljr/?halaman=all',
		author: 'Nana, Mamikos Info (2025)',
		note: 'Kalimat sapaan dan tamu: "Mangga linggih heula, Pa", "Pun biang nuju nyondong di bumi", "Hatur nuhun parantos ngalongok", "Sami-sami".'
	},
	{
		id: 'uu-ps-tirto-sungkem',
		title: 'Ucapan sungkem Idul Fitri bahasa Sunda dari anak ke orang tua',
		url: 'https://tirto.id/ucapan-sungkem-idul-fitri-bahasa-sunda-dari-anak-ke-orang-tua-g925',
		author: 'Nisa Hayyu Rahmia, tirto.id (2025)',
		note: 'Rumusan anak ke orang tua: "abdi neda dihapunten tina samudaya kalepatan", "nyuhunkeun hapunten", "wilujeng boboran siam".'
	},
	{
		id: 'uu-ps-tirto-balasan',
		title: 'Balasan sungkem Idul Fitri bahasa Sunda dari orang tua',
		url: 'https://tirto.id/balasan-sungkem-idul-fitri-bahasa-sunda-dari-orang-tua-g93t',
		author: 'Nisa Hayyu Rahmia, tirto.id (2025)',
		note: 'Orang tua menjawab anak dengan Jang/Neng, bageur, anaking, hidep, dan menyebut diri Bapa, Ibu, Emak.'
	},
	{
		id: 'uu-ps-detik-lebaran-2023',
		title: 'Kumpulan ucapan Lebaran bahasa Sunda 2023',
		url: 'https://www.detik.com/jabar/budaya/d-6686440/kumpulan-ucapan-lebaran-bahasa-sunda-2023',
		author: 'Hanif Hawari, detikJabar (2023)',
		note: 'Ucapan halus ("neda sih hapunten tina samudaya kalepatan lahir sinareng batin") dan loma untuk teman ("hampura lahir batin nya").'
	},
	{
		id: 'uu-ps-detik-tidur',
		title: '5 istilah tidur dalam bahasa Sunda beserta contoh kalimatnya',
		url: 'https://www.detik.com/jabar/berita/d-6601472/5-istilah-tidur-dalam-bahasa-sunda-beserta-contoh-kalimatnya',
		author: 'Istawa Faqih, detikJabar (2023)',
		note: 'kulem (halus untuk orang lain), saré dan héés (loma), bobo (untuk anak), mondok (lemes untuk diri sendiri, juga menginap): "Mah, abdi mondok di bumina Asep".'
	},
	{
		id: 'uu-ps-detik-makan',
		title: '20 istilah makan dalam bahasa Sunda, disertai contoh kalimat dan artinya',
		url: 'https://www.detik.com/jabar/budaya/d-6556576/20-istilah-makan-dalam-bahasa-sunda-disertai-contoh-kalimat-dan-artinya',
		author: 'Tya Eka Yulianti, detikJabar (2023)',
		note: 'neda (halus untuk diri sendiri), tuang (halus untuk orang lain), dahar (loma), emam (untuk anak); "Bapak mangga dituang atuh, punten saayana we".'
	},
	{
		id: 'uu-ps-detik-pancakaki',
		title: 'Pancakaki, silsilah keluarga dalam bahasa Sunda',
		url: 'https://www.detik.com/jabar/budaya/d-6691776/pancakaki-silsilah-keluarga-dalam-bahasa-sunda-nama-keturunan-dan-saudara',
		author: 'Tya Eka Yulianti, detikJabar (2023)',
		note: 'Istilah keluarga: ua (kakak ayah atau ibu), emang dan bibi (adik ayah atau ibu), mitoha, minantu, incu, lanceuk, adi.'
	},
	{
		id: 'uu-ps-cnn-aing-maneh',
		title: 'Aing-maneh dalam undak-usuk basa Sunda',
		url: 'https://www.cnnindonesia.com/edukasi/20171023150234-445-250340/aing-maneh-dalam-undak-usuk-basa-sunda',
		author: 'CNN Indonesia (2017)',
		note: 'aing dan sia kasar, tidak pantas di depan orang tua; manéh untuk teman sebaya, tidak untuk orang tua.'
	},
	{
		id: 'uu-ps-mojok-akang',
		title: "Panduan menggunakan kata 'akang' buat orang non-Sunda",
		url: 'https://mojok.co/terminal/panduan-menggunakan-kata-akang-buat-orang-non-sunda/',
		author: 'Rahadian, Terminal Mojok (2021)',
		note: 'akang untuk kakak laki-laki, untuk orang yang dihormati, dan dipakai istri kepada suami; anjeun terasa formal.'
	},
	{
		id: 'uu-ps-mojok-nyai',
		title:
			"Panduan menggunakan panggilan 'eneng', 'teteh', 'ceuceu', dan 'nyai' kepada perempuan Sunda",
		url: 'https://mojok.co/terminal/panduan-menggunakan-panggilan-eneng-teteh-ceuceu-dan-nyai-kepada-perempuan-sunda/',
		author: 'Raihan Rizkuloh Gantiar Putra, Terminal Mojok (2021)',
		note: 'téteh untuk kakak perempuan; nyai dulu dipakai mertua sebagai panggilan sayang kepada menantu (kesaksian keluarga penulis).'
	},
	{
		id: 'uu-ps-almaarief-2025',
		title:
			'Undak usuk basa as a reflection of social hierarchy in Sundanese communication (Al-Maarief 7(1), 2025)',
		url: 'https://ejurnal.iainpare.ac.id/index.php/ALMAARIEF/article/download/13092/2873/34901',
		author: 'Salsa Bila Az Zahra, Mirna Nur Alia Abdullah, Elisabeth Morimoto, Wilodati',
		note: 'Anak diharapkan memakai bahasa halus kepada orang tua, orang tua boleh memakai tingkat menengah atau rendah; nyatu untuk hewan, kasar bila untuk manusia.'
	},
	{
		id: 'uu-ps-idntimes-sampurasun',
		title: 'Arti sampurasun dan cara menjawabnya dalam bahasa Sunda',
		url: 'https://www.idntimes.com/life/education/arti-sampurasun-dan-cara-menjawabnya-dalam-bahasa-sunda-00-dfnzv-pthhly',
		author: 'Hanna Aprelia Elfrifda Saragih, IDN Times (2026)',
		note: 'Sampurasun dijawab rampés; rampés diartikan "dimaafkan".'
	}
];

const COMPOSED = 'Disusun untuk latihan, bukan kutipan percakapan nyata.';

export const uuDialogues: Dialogue[] = [
	{
		id: 'uu-d-anak-mamah-isuk',
		title: 'Pagi hari: anak dan Mamah',
		situation: `Pagi di rumah. Anak (dewasa muda) berbicara lemes kepada Mamah; Mamah menjawab loma, seperti lazimnya orang tua kepada anak. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Mamah',
				su: 'Jang, geus hudang? Geura mandi, tuluy dahar.',
				id: 'Nak, sudah bangun? Cepat mandi, lalu makan.',
				note: 'Orang tua kepada anak memakai loma (*geura*, *dahar*). Ini wajar, bukan kasar. *Jang* (dari *Ujang*) = sapaan untuk anak laki-laki.'
			},
			{
				speaker: 'Anak',
				su: 'Muhun, Mah, abdi tos hudang ti subuh. Mamah parantos tuang?',
				id: 'Iya, Mah, saya sudah bangun dari subuh. Mamah sudah makan?',
				note: '*hudang* untuk diri sendiri; *gugah* hanya untuk orang yang dihormati. *tuang* karena yang makan Mamah.'
			},
			{
				speaker: 'Mamah',
				su: 'Can, engké baé bareng jeung Bapa. Hidep heula wé.',
				id: 'Belum, nanti saja bareng Bapak. Kamu duluan saja.',
				note: '*hidep* = kamu, dipakai orang tua kepada anak (dan guru kepada murid). Anak tidak memakai *hidep* kepada orang tua.'
			},
			{
				speaker: 'Anak',
				su: 'Abdi ogé badé neda engké waé, Mah, sareng Bapa.',
				id: 'Saya juga mau makan nanti saja, Mah, bersama Bapak.',
				note: '*neda* = makan untuk diri sendiri. Memakai *tuang* di sini adalah kesalahan klasik: kata hormat untuk orang lain dipakai untuk diri sendiri.'
			},
			{
				speaker: 'Mamah',
				su: 'Nya atuh. Poé ieu rék ka mana? Balik jam sabaraha?',
				id: 'Ya sudah. Hari ini mau ke mana? Pulang jam berapa?',
				note: '*rék* dan *balik*: loma dari Mamah.'
			},
			{
				speaker: 'Anak',
				su: 'Badé ka kampus, Mah. Insya Allah wangsul sonten.',
				id: 'Mau ke kampus, Mah. Insya Allah pulang sore.',
				note: '*wangsul* = pulang untuk diri sendiri; *mulih* untuk orang lain. *sonten* = sore (lemes).'
			},
			{
				speaker: 'Mamah',
				su: 'Kadé, ulah poho mawa payung, bisi hujan.',
				id: 'Hati-hati, jangan lupa bawa payung, kalau-kalau hujan.',
				note: '*kadé*, *poho*, *mawa*, *bisi*: semuanya loma.'
			},
			{
				speaker: 'Anak',
				su: 'Muhun, Mah, teu hilap. Payungna tos dibantun.',
				id: 'Iya, Mah, tidak lupa. Payungnya sudah dibawa.',
				note: '*hilap* (lupa, untuk diri sendiri), bukan *lali*. *dibantun* (dibawa oleh saya), bukan *dicandak*, karena yang membawa diri sendiri.'
			},
			{
				speaker: 'Mamah',
				su: 'Alus. Ari duit jajan masih aya?',
				id: 'Bagus. Kalau uang jajan masih ada?',
				note: '*ari* = kalau, membuka topik baru.'
			},
			{
				speaker: 'Anak',
				su: 'Artos mah aya kénéh, Mah. Mangga, abdi mios heula.',
				id: 'Kalau uang sih masih ada, Mah. Mari, saya berangkat dulu.',
				note: '*artos* = uang (lemes). *mios* = berangkat untuk diri sendiri; *angkat* hanya untuk orang lain.'
			},
			{
				speaker: 'Mamah',
				su: 'Heug. Sing salamet di jalan, Jang.',
				id: 'Ya. Semoga selamat di jalan, Nak.',
				note: '*salamet* adalah loma; bentuk hormatnya *wilujeng*.'
			}
		],
		sources: [
			'uu-ps-suwiki-tatakrama',
			'uu-ps-suherman-2022',
			'uu-ps-pamekar-4',
			'uu-ps-sonora-dialog',
			'uu-ps-suwiki-sulur',
			'uu-ps-almaarief-2025',
			'uu-ps-tirto-balasan'
		]
	},
	{
		id: 'uu-d-bapa-anak-peuting',
		title: 'Malam hari: Bapa dan anak',
		situation: `Malam di ruang tengah. Bapa berbicara loma dan menyebut dirinya "Bapa"; anak perempuan menjawab lemes. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Bapa',
				su: 'Néng, cing pangnyokotkeun kacamata Bapa dina méja.',
				id: 'Neng, tolong ambilkan kacamata Bapak di meja.',
				note: '*Bapa* menyebut dirinya "*Bapa*" (*kecap sesebutan*). Pola "*Cing pangnyokotkeun sapatu Bapa*!" ada di artikel Kecap sulur.'
			},
			{
				speaker: 'Anak',
				su: 'Mangga, Pa, ieu kacamatana. Bapa badé maos koran?',
				id: 'Silakan, Pak, ini kacamatanya. Bapak mau baca koran?',
				note: '*maos* untuk Bapa. Menurut tabel Wikipédia, untuk diri sendiri cukup *maca*.'
			},
			{
				speaker: 'Bapa',
				su: 'Enya, rék maca béja heula. Ari hidep, tugas geus anggeus?',
				id: 'Iya, mau baca berita dulu. Kalau kamu, tugas sudah selesai?',
				note: 'Bapa memakai *maca* untuk dirinya (loma).'
			},
			{
				speaker: 'Anak',
				su: 'Teu acan, Pa. Kantun hiji deui.',
				id: 'Belum, Pak. Tinggal satu lagi.',
				note: '*teu acan* (belum) dan *kantun* (tinggal) adalah bentuk lemes.'
			},
			{
				speaker: 'Bapa',
				su: 'Gancang atuh, ulah peuting teuing saréna. Isukan kudu hudang subuh.',
				id: 'Cepat dong, jangan terlalu malam tidurnya. Besok harus bangun subuh.'
			},
			{
				speaker: 'Anak',
				su: 'Muhun, Pa. Saparantos tugas réngsé, abdi langsung mondok.',
				id: 'Iya, Pak. Setelah tugas selesai, saya langsung tidur.',
				note: '*mondok* = tidur untuk diri sendiri (tabel Wikipédia, Suherman). detikJabar mencatat *mondok* juga berarti menginap.'
			},
			{
				speaker: 'Bapa',
				su: 'Bapa mah rék saré ayeuna, capé.',
				id: 'Bapak sih mau tidur sekarang, capek.',
				note: 'Orang tua boleh memakai *saré* dan *capé* untuk dirinya. Anak tidak memakai *saré* untuk Bapa.'
			},
			{
				speaker: 'Anak',
				su: 'Mangga, Pa, kulem heula. Tangtos palay pisan.',
				id: 'Silakan, Pak, tidur dulu. Pasti capek sekali.',
				note: '*kulem* = tidur untuk orang yang dihormati. *palay* di sini berarti capai (bentuk hormat dari *capé* menurut tabel Wikipédia); *palay* juga berarti ingin. Konteks yang menentukan.'
			},
			{
				speaker: 'Bapa',
				su: 'Mamah geus saré can?',
				id: 'Mamah sudah tidur belum?'
			},
			{
				speaker: 'Anak',
				su: 'Mamah mah parantos kulem ti tadi, Pa.',
				id: 'Mamah sih sudah tidur dari tadi, Pak.',
				note: 'Mamah juga dihormati, jadi *kulem*, bukan *saré* atau *mondok*.'
			},
			{
				speaker: 'Bapa',
				su: 'Nya geus. Hidep ogé ulah peuting teuing.',
				id: 'Ya sudah. Kamu juga jangan terlalu malam.'
			}
		],
		sources: [
			'uu-ps-suwiki-tatakrama',
			'uu-ps-suwiki-sulur',
			'uu-ps-suherman-2022',
			'uu-ps-detik-tidur',
			'uu-ps-almaarief-2025'
		]
	},
	{
		id: 'uu-d-minantu-mitoha',
		title: 'Menantu berkunjung ke rumah mertua',
		situation: `Rina (menantu perempuan) datang ke rumah mertua, ibu dari suaminya Asép. Ini situasi paling halus: menantu memakai lemes penuh; mertua menjawab campuran, kebanyakan loma yang lembut. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Minantu',
				su: 'Assalamualaikum. Punten, Mah, abdi sareng Kang Asép dongkap.',
				id: 'Assalamualaikum. Permisi, Mah, saya dan Kang Asep datang.',
				note: '*dongkap* = datang untuk diri sendiri. Menantu memanggil mertua sama seperti suaminya memanggil ibunya (di sini *Mamah*); ini kebiasaan umum yang berbeda antarkeluarga, perlu cek.'
			},
			{
				speaker: 'Mitoha',
				su: 'Waalaikumsalam. Geuning Nyai. Hayu, asup.',
				id: 'Waalaikumsalam. Ternyata Nyai. Ayo, masuk.',
				note: '*Nyai* dulu lazim sebagai panggilan sayang mertua kepada menantu (Mojok, dari kesaksian keluarga penulis); sekarang jarang.'
			},
			{
				speaker: 'Minantu',
				su: 'Mamah damang? Hapunten, abdi nembé tiasa ngalongok deui.',
				id: 'Mamah sehat? Maaf, saya baru bisa menjenguk lagi.',
				note: '*damang* untuk Mamah. *nembé* = baru; *ngalongok* = menjenguk, berkunjung.'
			},
			{
				speaker: 'Mitoha',
				su: 'Alhamdulillah, cageur. Ngan sok rieut saeutik ari peuting.',
				id: 'Alhamdulillah, sehat. Hanya suka pusing sedikit kalau malam.',
				note: 'Mertua memakai kata loma (*cageur*, *rieut*) untuk dirinya sendiri.'
			},
			{
				speaker: 'Minantu',
				su: 'Duh, Mamah sok puyeng? Parantos ka dokter?',
				id: 'Aduh, Mamah suka pusing? Sudah ke dokter?',
				note: 'Untuk Mamah, *rieut* menjadi *puyeng* (hormat *keur batur*, tabel Wikipédia).'
			},
			{
				speaker: 'Mitoha',
				su: 'Geus, cenah mah kurang saré wungkul.',
				id: 'Sudah, katanya cuma kurang tidur.'
			},
			{
				speaker: 'Minantu',
				su: 'Ieu abdi ngabantun bolu kanggo Mamah. Mangga dituang.',
				id: 'Ini saya bawakan bolu untuk Mamah. Silakan dimakan.',
				note: '*ngabantun* karena yang membawa diri sendiri; "*abdi teu nyandak*" termasuk kesalahan yang paling sering dalam survei Suherman (2022). *dituang* = dimakan (oleh Mamah).'
			},
			{
				speaker: 'Mitoha',
				su: 'Nuhun, Nyai. Ulah sok mawa nanaon atuh.',
				id: 'Terima kasih, Nyai. Jangan suka bawa apa-apa dong.'
			},
			{
				speaker: 'Minantu',
				su: 'Teu sawios, Mah, saayana.',
				id: 'Tidak apa-apa, Mah, seadanya.',
				note: '*sawios* = tidak apa-apa (lemes). *saayana* = seadanya (detikJabar: "*punten saayana we*").'
			},
			{
				speaker: 'Mitoha',
				su: 'Ari Asép ka mana? Geus dahar can manéhna?',
				id: 'Asep ke mana? Dia sudah makan belum?',
				note: 'Ibu membicarakan anaknya sendiri dengan loma (*manéhna*, *dahar*).'
			},
			{
				speaker: 'Minantu',
				su: 'Kang Asép nuju ka masjid heula, Mah. Teu acan, engké waé sareng Mamah.',
				id: 'Kang Asep sedang ke masjid dulu, Mah. Belum, nanti saja bersama Mamah.',
				note: 'Menyebut kegiatan suami di depan ibunya termasuk bagian paling halus; di sini kata kerjanya sengaja dihindari. Perlu cek penutur asli.'
			},
			{
				speaker: 'Mitoha',
				su: 'Nya atuh, urang antosan.',
				id: 'Ya sudah, kita tunggu.',
				note: 'Mertua mencampur loma dengan kata lemes (*antosan*). Orang tua memang boleh memakai tingkat menengah atau rendah kepada yang lebih muda (Az Zahra dkk. 2025).'
			}
		],
		sources: [
			'uu-ps-suwiki-tatakrama',
			'uu-ps-suherman-2022',
			'uu-ps-mojok-nyai',
			'uu-ps-detik-makan',
			'uu-ps-mamikos-halus',
			'uu-ps-almaarief-2025'
		]
	},
	{
		id: 'uu-d-incu-nini',
		title: 'Cucu berkunjung ke rumah Nini',
		situation: `Cucu (anak SD) datang ke rumah nenek di kampung. Cucu memakai lemes sederhana; Nini berbicara loma dan menyebut dirinya "Nini". ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Incu',
				su: 'Assalamualaikum, Ni! Abdi dongkap.',
				id: 'Assalamualaikum, Nek! Saya datang.',
				note: '*Ni* = *Nini* (nenek). *dongkap* = datang untuk diri sendiri.'
			},
			{
				speaker: 'Nini',
				su: 'Waalaikumsalam. Geuning incu Nini. Geus dahar can, Jang?',
				id: 'Waalaikumsalam. Ternyata cucu Nenek. Sudah makan belum, Nak?',
				note: '*Nini* menyebut dirinya "*Nini*" (*kecap sesebutan*), seperti "*Rumasa Aki mah geus kolot*" di artikel Kecap sulur.'
			},
			{
				speaker: 'Incu',
				su: 'Tos, Ni, tadi neda di jalan. Nini parantos tuang?',
				id: 'Sudah, Nek, tadi makan di jalan. Nenek sudah makan?',
				note: '*neda* untuk diri sendiri dan *tuang* untuk *Nini*, dalam satu giliran bicara.'
			},
			{
				speaker: 'Nini',
				su: 'Nini mah geus. Kadieu, diuk gigireun Nini.',
				id: 'Nenek sih sudah. Sini, duduk di samping Nenek.',
				note: '*diuk* dan *gigireun* adalah loma, dari Nini kepada cucu.'
			},
			{
				speaker: 'Incu',
				su: 'Muhun, Ni. Aki ka mana? Teu katingal.',
				id: 'Iya, Nek. Kakek ke mana? Tidak kelihatan.',
				note: '*katingal* = kelihatan (lemes); buku Pamekar IV: "*Bapa sok katingal maos buku*".'
			},
			{
				speaker: 'Nini',
				su: 'Aki keur ka sawah. Sakeudeung deui ogé balik.',
				id: 'Kakek sedang ke sawah. Sebentar lagi juga pulang.',
				note: 'Nini membicarakan suaminya kepada cucu dengan loma (*keur*, *balik*).'
			},
			{
				speaker: 'Incu',
				su: 'Upami Aki tos mulih, abdi hoyong ngiring ka kebon, Ni.',
				id: 'Kalau Kakek sudah pulang, saya ingin ikut ke kebun, Nek.',
				note: '*mulih* untuk *Aki* (bukan *wangsul*); *hoyong* untuk diri sendiri (bukan *palay*); *ngiring* = ikut.'
			},
			{
				speaker: 'Nini',
				su: 'Heug. Tapi kadé, ulah ulin di walungan, nya.',
				id: 'Boleh. Tapi hati-hati, jangan main di sungai, ya.'
			},
			{
				speaker: 'Incu',
				su: 'Muhun, Ni. Abdi moal ulin ka walungan.',
				id: 'Iya, Nek. Saya tidak akan main ke sungai.',
				note: 'Untuk diri sendiri *ulin*; *ameng* untuk orang lain (tabel Wikipédia Sunda). Dalam dialog Sonora anak juga memakai *ameng* ("*Da tara ameng heula*"), jadi keduanya terdengar.'
			},
			{
				speaker: 'Nini',
				su: 'Bageur incu Nini.',
				id: 'Anak baik, cucu Nenek.',
				note: '*bageur* = baik hati, penurut; juga dipakai orang tua sebagai sapaan sayang (tirto).'
			}
		],
		sources: [
			'uu-ps-suwiki-tatakrama',
			'uu-ps-suwiki-sulur',
			'uu-ps-pamekar-4',
			'uu-ps-sonora-dialog',
			'uu-ps-tirto-balasan',
			'uu-ps-detik-pancakaki'
		]
	},
	{
		id: 'uu-d-adi-lanceuk',
		title: 'Adik dan kakak: loma dengan Akang dan Téteh',
		situation: `Tiga saudara kandung di rumah: adik bungsu, Akang (kakak laki-laki) dan Téteh (kakak perempuan). Antarsaudara biasanya loma, tetapi adik tetap memanggil Kang dan Téh, bukan manéh. Ketika membicarakan Mamah, kata untuk Mamah tetap hormat. ${COMPOSED}`,
		register: 'loma',
		lines: [
			{
				speaker: 'Adi',
				su: 'Kang, urang nginjeum motor, nya. Rék ka pasar.',
				id: 'Kang, aku pinjam motor, ya. Mau ke pasar.',
				note: '*urang* = saya (loma). Kepada kakak cukup loma, tetapi sapaannya *Kang*, bukan *manéh*.'
			},
			{
				speaker: 'Akang',
				su: 'Rék naon ka pasar?',
				id: 'Mau apa ke pasar?'
			},
			{
				speaker: 'Adi',
				su: 'Dititah Mamah meuli endog jeung minyak.',
				id: 'Disuruh Mamah beli telur dan minyak.',
				note: 'Tabel Wikipédia: *titah* (loma), *nitah* (keur sorangan), *ngajurung* (keur batur). Di obrolan loma antarsaudara dipakai *dititah*; bentuk yang lebih hormat untuk Mamah belum dicek.'
			},
			{
				speaker: 'Akang',
				su: 'Ari Mamah geus tuang can?',
				id: 'Mamah sudah makan belum?',
				note: 'Kalimatnya loma (*geus*, *can*), tetapi untuk Mamah tetap *tuang*. Pilihan kata ditentukan juga oleh orang yang dibicarakan (Wikipédia, Tatakrama basa Sunda).'
			},
			{
				speaker: 'Adi',
				su: 'Can, Kang. Saurna mah engké baé, rék nungguan Bapa.',
				id: 'Belum, Kang. Katanya sih nanti saja, mau menunggu Bapak.',
				note: 'Tabel Wikipédia: *cenah* (loma dan keur sorangan), *saurna* (keur batur). Karena yang berkata Mamah, dipakai *saurna*.'
			},
			{
				speaker: 'Akang',
				su: 'Nya geus, koncina dina méja. Kadé, ulah ngebut.',
				id: 'Ya sudah, kuncinya di meja. Hati-hati, jangan ngebut.'
			},
			{
				speaker: 'Téteh',
				su: 'Dé, sakalian meuli gula, nya. Ieu duitna.',
				id: 'Dik, sekalian beli gula, ya. Ini uangnya.',
				note: '*Dé* (dari *adé*) = panggilan untuk adik atau anak kecil (detikJabar: "*Sok ade ayeunamah geura bobo*").'
			},
			{
				speaker: 'Adi',
				su: 'Siap, Téh. Aya deui?',
				id: 'Siap, Kak. Ada lagi?',
				note: '*Téh* = *Téteh*, kakak perempuan, bukan teh minuman.'
			},
			{
				speaker: 'Téteh',
				su: 'Euweuh. Mun aya sésana, jajan wé.',
				id: 'Tidak ada. Kalau ada sisanya, jajan saja.'
			},
			{
				speaker: 'Adi',
				su: 'Nuhun, Téh! Kang, urang indit heula.',
				id: 'Makasih, Kak! Kang, aku berangkat dulu.',
				note: '*indit* (loma) cocok antarsaudara; kepada Mamah akan menjadi *mios*.'
			}
		],
		sources: [
			'uu-ps-suwiki-tatakrama',
			'uu-ps-cnn-aing-maneh',
			'uu-ps-mojok-akang',
			'uu-ps-mojok-nyai',
			'uu-ps-detik-tidur',
			'uu-ps-detik-pancakaki'
		]
	},
	{
		id: 'uu-d-salaki-pamajikan',
		title: 'Suami dan istri merencanakan menengok orang tua',
		situation: `Asép dan istrinya Rina di rumah sendiri. Bahasa di antara mereka loma; istri memanggil suami Akang, suami memanggil istri Néng. Ketika membicarakan orang tua Asép, kata untuk orang tua tetap hormat. ${COMPOSED}`,
		register: 'loma',
		lines: [
			{
				speaker: 'Pamajikan',
				su: 'Kang, isukan jadi ka bumi Mamah?',
				id: 'Kang, besok jadi ke rumah Mamah?',
				note: '*bumi* (bukan *imah*) karena itu rumah orang tua yang dihormati, walau obrolannya loma. *Akang* dipakai istri kepada suami (Mojok).'
			},
			{
				speaker: 'Salaki',
				su: 'Jadi, Néng. Tadi Bapa nelepon, saurna Mamah keur teu damang.',
				id: 'Jadi, Neng. Tadi Bapak menelepon, katanya Mamah sedang sakit.',
				note: 'Kalimat loma (*keur*), tetapi untuk ibu dipakai *teu damang* dan *saurna*.'
			},
			{
				speaker: 'Pamajikan',
				su: 'Innalillahi. Teu damang naon, Kang?',
				id: 'Innalillahi. Sakit apa, Kang?'
			},
			{
				speaker: 'Salaki',
				su: 'Saur Bapa mah ngan nyenyepan. Landongna geus aya.',
				id: 'Kata Bapak sih cuma demam. Obatnya sudah ada.',
				note: '*nyenyepan* = demam (hormat keur batur dari *muriang*); *landong* = obat (hormat keur batur dari obat/*ubar*). Keduanya dari tabel Wikipédia.'
			},
			{
				speaker: 'Pamajikan',
				su: 'Atuh urang mawa naon? Jeruk meureun, nya?',
				id: 'Kalau begitu kita bawa apa? Jeruk mungkin, ya?',
				note: '*mawa* dan *meureun*: loma, wajar antara suami dan istri.'
			},
			{
				speaker: 'Salaki',
				su: 'Heueuh, jeruk wé. Mamah resep jeruk.',
				id: 'Iya, jeruk saja. Mamah suka jeruk.',
				note: '*heueuh* = iya, kasar tetapi lazim antarteman dekat dan pasangan akrab (Coolsma: k.p.; Mojok); jangan dipakai kepada orang tua.'
			},
			{
				speaker: 'Pamajikan',
				su: 'Akang geus dahar can? Aya sangu jeung sayur.',
				id: 'Akang sudah makan belum? Ada nasi dan sayur.',
				note: 'Antara suami dan istri *dahar* biasa dipakai. Sebagian istri memakai lemes kepada suami; ikuti kebiasaan keluarga (perlu cek).'
			},
			{
				speaker: 'Salaki',
				su: 'Geus, tadi di kantor. Néng mah geus?',
				id: 'Sudah, tadi di kantor. Kalau Neng sudah?'
			},
			{
				speaker: 'Pamajikan',
				su: 'Geus, Kang.',
				id: 'Sudah, Kang.'
			},
			{
				speaker: 'Salaki',
				su: 'Nya geus, isuk subuh urang indit, ambéh teu macét.',
				id: 'Ya sudah, besok subuh kita berangkat, supaya tidak macet.',
				note: '*ambéh* = supaya (loma); lemesnya *supados*.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-mojok-akang', 'uu-ps-detik-tidur', 'gaul-mojok-iya']
	},
	{
		id: 'uu-d-lebaran-ua',
		title: 'Lebaran di rumah Ua: silaturahmi dan minta maaf',
		situation: `Hari Lebaran. Keponakan (alo) berkunjung ke rumah Ua (kakak ayahnya); Bibi dan Emang juga ada. Keponakan memakai lemes; para orang tua menjawab loma. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Alo',
				su: 'Assalamualaikum, Wa. Wilujeng boboran siam.',
				id: 'Assalamualaikum, Wa. Selamat Idulfitri.',
				note: '*Ua* = kakak dari ayah atau ibu (detikJabar). *boboran siam* = Lebaran (tabel Wikipédia).'
			},
			{
				speaker: 'Ua',
				su: 'Waalaikumsalam. Geuning Ujang. Kadieu, asup. Kumaha, cageur?',
				id: 'Waalaikumsalam. Ternyata Ujang. Sini, masuk. Bagaimana, sehat?'
			},
			{
				speaker: 'Alo',
				su: 'Pangéstu, Wa. Abdi nyuhunkeun dihapunten samudaya kalepatan, lahir sareng batin.',
				id: 'Baik, Wa. Saya mohon dimaafkan segala kesalahan, lahir dan batin.',
				note: '*pangéstu* untuk keadaan sendiri. *nyuhunkeun* (minta, untuk diri sendiri), bukan *mundut*. Rumusan "*neda/nyuhunkeun dihapunten ... samudaya kalepatan*" ada di kumpulan ucapan tirto dan detikJabar.'
			},
			{
				speaker: 'Ua',
				su: 'Sami-sami, Jang. Ua ogé loba salah. Hampura, nya.',
				id: 'Sama-sama, Nak. Ua juga banyak salah. Maafkan, ya.',
				note: '*Ua* memakai loma (*hampura*) kepada keponakan; detikJabar memberi "*hampura ... nya*" untuk orang dekat.'
			},
			{
				speaker: 'Alo',
				su: 'Ua damang? Saur Bapa, minggu kamari Ua teu damang.',
				id: 'Ua sehat? Kata Bapak, minggu lalu Ua sakit.',
				note: '*saur Bapa* (kata Bapak) dan *teu damang* untuk *Ua*: keduanya hormat keur batur.'
			},
			{
				speaker: 'Ua',
				su: 'Alhamdulillah, ayeuna mah geus cageur deui.',
				id: 'Alhamdulillah, sekarang sudah sehat lagi.'
			},
			{
				speaker: 'Bibi',
				su: 'Jang, geura dahar heula. Aya kupat jeung opor.',
				id: 'Nak, ayo makan dulu. Ada ketupat dan opor.',
				note: 'Bibi = adik perempuan ayah atau ibu. Bibi kepada keponakan memakai loma.'
			},
			{
				speaker: 'Alo',
				su: 'Hatur nuhun, Bi. Abdi tadi parantos neda di rorompok.',
				id: 'Terima kasih, Bi. Saya tadi sudah makan di rumah.',
				note: '*rorompok* = rumah sendiri; *bumi* untuk rumah orang lain (tabel Wikipédia; bacaan Pamekar IV: "*Abdi mah tabuh 12.00 ogé tos di rorompok*").'
			},
			{
				speaker: 'Bibi',
				su: 'Saeutik deui atuh, keur lebaran ieu.',
				id: 'Sedikit lagi dong, mumpung Lebaran.'
			},
			{
				speaker: 'Alo',
				su: 'Mangga atuh, Bi, saeutik waé.',
				id: 'Baiklah, Bi, sedikit saja.',
				note: '*saeutik* sama untuk loma dan keur sorangan; *sakedik* juga dipakai (tabel Wikipédia).'
			},
			{
				speaker: 'Emang',
				su: 'Ari Ujang iraha kawin? Geus boga calon?',
				id: 'Ujang kapan menikah? Sudah punya calon?',
				note: '*Emang* = adik laki-laki ayah atau ibu.'
			},
			{
				speaker: 'Alo',
				su: "Insya Allah, Mang. Nyuhunkeun du'ana waé.",
				id: 'Insya Allah, Mang. Minta doanya saja.',
				note: 'Untuk diri sendiri *nyuhunkeun*; *mundut* adalah "minta" untuk orang yang dihormati.'
			}
		],
		sources: [
			'uu-ps-suwiki-tatakrama',
			'uu-ps-tirto-sungkem',
			'uu-ps-detik-lebaran-2023',
			'uu-ps-detik-pancakaki',
			'uu-ps-pamekar-4',
			'uu-ps-mamikos-halus'
		]
	},
	{
		id: 'uu-d-nelepon-mamah',
		title: 'Menelepon Mamah dari perantauan',
		situation: `Anak perempuan yang bekerja di Jakarta menelepon Mamah di kampung. Anak memakai lemes, Mamah loma. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Anak',
				su: 'Halo, assalamualaikum, Mah.',
				id: 'Halo, assalamualaikum, Mah.'
			},
			{
				speaker: 'Mamah',
				su: 'Waalaikumsalam. Néng! Kumaha, cageur?',
				id: 'Waalaikumsalam. Neng! Bagaimana, sehat?'
			},
			{
				speaker: 'Anak',
				su: 'Alhamdulillah, pangéstu, Mah. Mamah sareng Bapa damang?',
				id: 'Alhamdulillah, baik, Mah. Mamah dan Bapak sehat?',
				note: '*pangéstu* untuk diri sendiri, *damang* untuk orang tua (Wikivoyage, tabel Wikipédia).'
			},
			{
				speaker: 'Mamah',
				su: 'Alhamdulillah, sehat. Bapa keur ka masjid.',
				id: 'Alhamdulillah, sehat. Bapak sedang ke masjid.'
			},
			{
				speaker: 'Anak',
				su: 'Hapunten, Mah, abdi nembé tiasa nelepon. Kamari-kamari abdi répot pisan.',
				id: 'Maaf, Mah, saya baru bisa menelepon. Kemarin-kemarin saya repot sekali.',
				note: 'Tabel Wikipédia: *ripuh* (loma), *ripuh* atau *répot* (keur sorangan), *répot* (keur batur).'
			},
			{
				speaker: 'Mamah',
				su: 'Teu nanaon. Ari dahar mah teratur? Ulah poho dahar.',
				id: 'Tidak apa-apa. Makannya teratur? Jangan lupa makan.'
			},
			{
				speaker: 'Anak',
				su: 'Muhun, Mah, abdi neda teratur. Teu hilap.',
				id: 'Iya, Mah, saya makan teratur. Tidak lupa.',
				note: '*neda* dan *hilap*: lemes keur sorangan.'
			},
			{
				speaker: 'Mamah',
				su: 'Iraha rék balik? Mamah geus sono.',
				id: 'Kapan mau pulang? Mamah sudah kangen.'
			},
			{
				speaker: 'Anak',
				su: 'Abdi ogé sono, Mah. Insya Allah, boboran siam abdi wangsul.',
				id: 'Saya juga kangen, Mah. Insya Allah, Lebaran saya pulang.',
				note: '*sono* tetap *sono* untuk diri sendiri; *honeng* adalah bentuk hormat untuk orang lain. *wangsul*, bukan *mulih*.'
			},
			{
				speaker: 'Mamah',
				su: 'Heug atuh. Kadé di ditu, jaga kaséhatan.',
				id: 'Baiklah. Hati-hati di sana, jaga kesehatan.'
			},
			{
				speaker: 'Anak',
				su: 'Muhun, Mah. Salam kanggo Bapa. Wassalamualaikum.',
				id: 'Iya, Mah. Salam untuk Bapak. Wassalamualaikum.'
			}
		],
		sources: [
			'uu-ps-suwiki-tatakrama',
			'wikivoyage-sunda',
			'uu-ps-suherman-2022',
			'uu-ps-almaarief-2025'
		]
	},
	{
		id: 'uu-d-wanohkeun-kabogoh',
		title: 'Memperkenalkan pacar kepada orang tua',
		situation: `Néng membawa pacarnya, Dimas, ke rumah untuk dikenalkan kepada Bapa dan Mamah. Dimas memakai lemes penuh dan bentuk merendah untuk dirinya dan keluarganya; orang tua menjawab campuran. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Néng',
				su: 'Mah, Pa, ieu Dimas, réréncangan abdi nu ti kampus téa.',
				id: 'Mah, Pak, ini Dimas, teman saya yang dari kampus itu.',
				note: '*réréncangan* = teman (lemes, Suherman). *téa* = yang sudah pernah dibicarakan.'
			},
			{
				speaker: 'Dimas',
				su: 'Assalamualaikum, Pa, Bu. Wasta abdi Dimas.',
				id: 'Assalamualaikum, Pak, Bu. Nama saya Dimas.',
				note: '*wasta* = nama untuk diri sendiri; *jenengan* untuk orang lain (Suherman, tabel 2).'
			},
			{
				speaker: 'Bapa',
				su: 'Waalaikumsalam. Mangga, calik. Ti mana, Jang?',
				id: 'Waalaikumsalam. Silakan duduk. Dari mana, Nak?',
				note: 'Kepada tamu muda, *Bapa* memakai *mangga calik* (sopan) tetapi tetap santai.'
			},
			{
				speaker: 'Dimas',
				su: 'Abdi ti Cimahi, Pa. Rorompok abdi caket stasion.',
				id: 'Saya dari Cimahi, Pak. Rumah saya dekat stasiun.',
				note: '*rorompok* untuk rumah sendiri, bukan *bumi*. *caket* = dekat; tabel Wikipédia menaruh *caket* di kolom keur batur, Suherman di kedua kolom.'
			},
			{
				speaker: 'Mamah',
				su: 'Oh, Cimahi. Ari sepuh masih di Cimahi?',
				id: 'Oh, Cimahi. Orang tuamu masih di Cimahi?',
				note: '*sepuh* = orang tua (keur batur); untuk orang tua sendiri tabel memberi *kolot*.'
			},
			{
				speaker: 'Dimas',
				su: 'Sumuhun, Bu. Pun bapa sareng pun biang di Cimahi kénéh.',
				id: 'Iya, Bu. Ayah dan ibu saya masih di Cimahi.',
				note: '*pun bapa, pun biang* = ayah saya, ibu saya (merendah). Jangan memakai *tuang rama* atau *tuang ibu* untuk orang tua sendiri.'
			},
			{
				speaker: 'Bapa',
				su: 'Ayeuna gawé di mana?',
				id: 'Sekarang kerja di mana?'
			},
			{
				speaker: 'Dimas',
				su: 'Abdi janten pagawé bank, Pa, di Bandung.',
				id: 'Saya jadi pegawai bank, Pak, di Bandung.',
				note: 'Sumber berbeda soal *damel* untuk diri sendiri: tabel Wikipédia memberi *gawé* (sorangan) dan *damel* (batur), Suherman menganggap "*abdi ... ngadamel*" keliru. Kalimat ini memakai *janten*, pola buku Pamekar IV ("*Mamah janten guru SD*").'
			},
			{
				speaker: 'Mamah',
				su: 'Mangga atuh, dileueut heula caina.',
				id: 'Silakan, diminum dulu airnya.',
				note: 'Kalimat dari daftar Mamikos. *dileueut* = diminum (lemes).'
			},
			{
				speaker: 'Dimas',
				su: 'Hatur nuhun, Bu. Hapunten, abdi teu ngabantun nanaon.',
				id: 'Terima kasih, Bu. Maaf, saya tidak membawa apa-apa.',
				note: '*ngabantun* untuk diri sendiri. "*Punten pisan abdi teu nyandak ...*" termasuk kalimat yang paling sering dianggap benar padahal keliru dalam survei Suherman (2022).'
			},
			{
				speaker: 'Bapa',
				su: 'Teu nanaon. Sing betah, nya.',
				id: 'Tidak apa-apa. Semoga betah, ya.'
			}
		],
		sources: [
			'uu-ps-suwiki-tatakrama',
			'uu-ps-suherman-2022',
			'uu-ps-mamikos-halus',
			'uu-ps-pamekar-4'
		]
	},
	{
		id: 'uu-d-ngabejaan-gering',
		title: 'Mengabarkan Nini sakit kepada Ua',
		situation: `Lewat telepon, keponakan memberi kabar kepada Ua bahwa Nini (ibu dari Ua) sakit. Keponakan memakai lemes, Ua menjawab loma. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Alo',
				su: 'Assalamualaikum, Wa. Punten ngaganggu, aya wartos.',
				id: 'Assalamualaikum, Wa. Maaf mengganggu, ada kabar.',
				note: '*wartos* = kabar (lemes dari *béja* atau kabar, tabel Wikipédia).'
			},
			{
				speaker: 'Ua',
				su: 'Waalaikumsalam. Aya naon, Jang? Naha sorana siga nu reuwas?',
				id: 'Waalaikumsalam. Ada apa, Nak? Kenapa suaranya seperti kaget?'
			},
			{
				speaker: 'Alo',
				su: 'Nini teu damang, Wa. Ti kamari nyenyepan, ayeuna rada wales.',
				id: 'Nini sakit, Wa. Sejak kemarin demam, sekarang agak parah.',
				note: 'Untuk *Nini*: *teu damang* (sakit), *nyenyepan* (demam), *wales* (parah). Untuk diri sendiri tabel memberi *udur*, *muriang*, *répot*. Pamekar IV: "*Bu Guru teu damang wales di rumah sakit*".'
			},
			{
				speaker: 'Ua',
				su: 'Innalillahi. Geus dibawa ka dokter?',
				id: 'Innalillahi. Sudah dibawa ke dokter?'
			},
			{
				speaker: 'Alo',
				su: 'Parantos, Wa. Ayeuna Nini di rumah sakit. Saur dokter kedah istirahat sababaraha dinten.',
				id: 'Sudah, Wa. Sekarang Nini di rumah sakit. Kata dokter harus istirahat beberapa hari.',
				note: '*saur* dokter: dokter orang yang dihormati, jadi *saur*, bukan *ceuk*.'
			},
			{
				speaker: 'Ua',
				su: 'Ari Bapa aya di ditu?',
				id: 'Bapakmu ada di sana?'
			},
			{
				speaker: 'Alo',
				su: 'Aya, Wa. Bapa nuju ngantosan di rumah sakit.',
				id: 'Ada, Wa. Bapak sedang menunggu di rumah sakit.',
				note: '*ngantosan* sama untuk diri sendiri dan orang lain.'
			},
			{
				speaker: 'Ua',
				su: 'Nya, isuk Ua ka dinya. Ayeuna mah can bisa indit.',
				id: 'Ya, besok Ua ke sana. Sekarang belum bisa berangkat.',
				note: '*Ua* menyebut dirinya "*Ua*" dan memakai *indit* (loma) untuk dirinya.'
			},
			{
				speaker: 'Alo',
				su: 'Mangga, Wa. Upami Ua sumping énjing, abdi jajapkeun ti stasion.',
				id: 'Baik, Wa. Kalau Ua datang besok, saya antar dari stasiun.',
				note: '*sumping* untuk *Ua*. *jajap* = mengantar, bentuk untuk diri sendiri; *nyarengan* untuk orang lain (tabel Wikipédia).'
			},
			{
				speaker: 'Ua',
				su: "Nuhun, Jang. Sing sabar. Du'akeun Nini sing gancang cageur.",
				id: 'Terima kasih, Nak. Yang sabar. Doakan Nini cepat sembuh.'
			},
			{
				speaker: 'Alo',
				su: 'Aamiin. Hatur nuhun, Wa.',
				id: 'Aamiin. Terima kasih, Wa.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-pamekar-4', 'uu-ps-mamikos-halus']
	},
	{
		id: 'uu-d-tamu-imah-kolot',
		title: 'Tamu sepuh datang ke rumah orang tua',
		situation: `Pak Haji, tetangga yang lebih tua, datang ke rumah orang tuamu. Kamu (anak dewasa) yang membukakan pintu. Kepada tamu, keluarga sendiri disebut dengan pun, tetapi kegiatan Bapa tetap memakai kata hormat. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Tamu',
				su: 'Sampurasun.',
				id: 'Permisi (salam di depan pintu).',
				note: '*Sampurasun* dijawab *rampés* (IDN Times).'
			},
			{
				speaker: 'Anak',
				su: 'Rampés. Geuning Pa Haji. Mangga lebet, Pa.',
				id: 'Silakan. Ternyata Pak Haji. Silakan masuk, Pak.',
				note: 'Tabel Wikipédia menaruh *rampés* di kolom loma untuk "silakan" (lemesnya *mangga*); IDN Times mengartikannya "dimaafkan". *lebet* = masuk.'
			},
			{
				speaker: 'Tamu',
				su: 'Teu kudu, di dieu wé. Bapa aya, Jang?',
				id: 'Tidak usah, di sini saja. Bapak ada, Nak?'
			},
			{
				speaker: 'Anak',
				su: 'Pun bapa nuju angkat ka pasar, Pa. Sakedap deui ogé mulih. Mangga calik heula.',
				id: 'Ayah saya sedang pergi ke pasar, Pak. Sebentar lagi juga pulang. Silakan duduk dulu.',
				note: '*pun bapa* (ayah saya) merendah, tetapi *angkat* dan *mulih* tetap untuk *Bapa*. Mamikos memberi pola serupa: "*Pun biang nuju nyondong di bumi*". Suherman (2022) mencatat bahasa Sunda tidak mengenal pembedaan orang dalam dan orang luar seperti bahasa Jepang. Perlu cek penutur asli.'
			},
			{
				speaker: 'Tamu',
				su: 'Oh, nya. Ari Ema hidep aya?',
				id: 'Oh, ya. Kalau ibumu ada?'
			},
			{
				speaker: 'Anak',
				su: 'Pun biang nuju nyondong, Pa. Sakedap, abdi ka lebet heula.',
				id: 'Ibu saya ada, Pak. Sebentar, saya ke dalam dulu.',
				note: '*nyondong* = sedang ada di tempat (keur batur, tabel Wikipédia).'
			},
			{
				speaker: 'Tamu',
				su: 'Teu kudu, keun baé. Ieu ngan rék mikeun ondangan.',
				id: 'Tidak usah, biarkan saja. Ini cuma mau memberi undangan.',
				note: 'Tamu yang lebih tua boleh memakai loma (*keun baé*, *mikeun*).'
			},
			{
				speaker: 'Anak',
				su: 'Oh, mangga, Pa. Engké ku abdi dihaturkeun ka pun bapa.',
				id: 'Oh, baik, Pak. Nanti saya sampaikan kepada ayah saya.',
				note: '*ngahaturkeun* = memberikan kepada orang yang dihormati (tabel Wikipédia: *bikeun*, *maparinkeun* atau *masihkeun*, *ngahaturkeun* atau *nyanggakeun*).'
			},
			{
				speaker: 'Tamu',
				su: 'Nya, béjakeun acarana minggu hareup.',
				id: 'Ya, kabarkan acaranya minggu depan.'
			},
			{
				speaker: 'Anak',
				su: 'Mangga, Pa. Hatur nuhun parantos sumping.',
				id: 'Baik, Pak. Terima kasih sudah datang.',
				note: 'Mamikos: "*Hatur nuhun kana kasumpinganana*" dan "*Hatur nuhun parantos ngalongok*".'
			},
			{
				speaker: 'Tamu',
				su: 'Sami-sami. Mangga, Jang.',
				id: 'Sama-sama. Mari, Nak.',
				note: '*mangga* juga dipakai untuk pamit.'
			}
		],
		sources: [
			'uu-ps-suwiki-tatakrama',
			'uu-ps-idntimes-sampurasun',
			'uu-ps-suherman-2022',
			'uu-ps-mamikos-halus'
		]
	},
	{
		id: 'uu-d-rapat-kulawarga',
		title: 'Rapat keluarga: mengurus Nini',
		situation: `Setelah Nini pulang dari rumah sakit, keluarga besar berkumpul. Ua (anak sulung Nini) memimpin. Bapa berbicara kepada kakaknya dengan sopan; para cucu memakai lemes kepada Ua; Ua menjawab loma. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Ua',
				su: 'Hayu urang badami heula, kumaha ngurus Nini sabada balik ti rumah sakit.',
				id: 'Ayo kita musyawarah dulu, bagaimana mengurus Nini setelah pulang dari rumah sakit.',
				note: '*badami* = musyawarah (loma); lemesnya *badanten*. *sabada* = sesudah (loma); lemesnya *saparantos*.'
			},
			{
				speaker: 'Bapa',
				su: 'Mangga, Kang. Kumaha saéna waé.',
				id: 'Silakan, Kang. Bagaimana baiknya saja.',
				note: 'Bapa memanggil kakaknya *Kang* dan memakai *mangga*, *saé*. *Akang* juga dipakai untuk orang yang dihormati (Mojok). Seberapa halus adik dewasa kepada kakaknya berbeda antarkeluarga, perlu cek.'
			},
			{
				speaker: 'Ua',
				su: 'Ceuk Ua mah, Nini samentara di imah Ua heula. Kamarna geus disadiakeun.',
				id: 'Menurut Ua sih, Nini sementara di rumah Ua dulu. Kamarnya sudah disiapkan.'
			},
			{
				speaker: 'Téteh',
				su: 'Punten, Wa, upami diwidian, abdi badé ngiring ngajaga Nini unggal Saptu Minggu.',
				id: 'Permisi, Wa, kalau diizinkan, saya mau ikut menjaga Nini setiap Sabtu Minggu.',
				note: '*upami diwidian* = kalau diizinkan (Suherman; Kecap sulur: "*Upami kawidian, abdi badé ngiring ...*"). *jaga* untuk diri sendiri, *jagi* untuk orang lain.'
			},
			{
				speaker: 'Ua',
				su: 'Alus, Téh. Ari Ujang kumaha?',
				id: 'Bagus, Teh. Kalau Ujang bagaimana?'
			},
			{
				speaker: 'Anak',
				su: 'Abdi sanggem, Wa, ngajajapkeun Nini ka dokter unggal sasih.',
				id: 'Saya sanggup, Wa, mengantar Nini ke dokter setiap bulan.',
				note: '*sanggem* = sanggup (lemes). Mengantar oleh diri sendiri: *ngajajapkeun*. *sasih* = bulan.'
			},
			{
				speaker: 'Bapa',
				su: 'Ari biayana urang tanggung babarengan, nya, Kang.',
				id: 'Biayanya kita tanggung bersama, ya, Kang.'
			},
			{
				speaker: 'Ua',
				su: 'Satuju. Engké Ua nu nyatet.',
				id: 'Setuju. Nanti Ua yang mencatat.'
			},
			{
				speaker: 'Téteh',
				su: 'Mangga, Wa. Upami aya nu kedah dipésér, abdi siap.',
				id: 'Baik, Wa. Kalau ada yang harus dibeli, saya siap.',
				note: '*dipésér* karena yang membeli diri sendiri; *ngagaleuh* untuk orang lain.'
			},
			{
				speaker: 'Ua',
				su: 'Nya geus. Rempug kabéh? Nuhun geus kumpul.',
				id: 'Ya sudah. Semua sepakat? Terima kasih sudah berkumpul.',
				note: '*rempug* = sepakat (loma dan keur sorangan), *rempag* untuk orang lain. *kumpul* (loma), *kempel* (lemes).'
			},
			{
				speaker: 'Bapa',
				su: 'Rempug, Kang. Hatur nuhun.',
				id: 'Sepakat, Kang. Terima kasih.'
			}
		],
		sources: [
			'uu-ps-suwiki-tatakrama',
			'uu-ps-suherman-2022',
			'uu-ps-suwiki-sulur',
			'uu-ps-mojok-akang'
		]
	},
	{
		id: 'uu-d-tatangga-sepuh',
		title: 'Menanyakan kabar keluarga kepada tetangga sepuh',
		situation: `Pulang kampung, kamu (perempuan muda) bertemu Ni Iyah, tetangga yang sudah sepuh, di depan rumah. Untuk keluarga sendiri dipakai pun, untuk keluarga Ni Iyah dipakai tuang. ${COMPOSED}`,
		register: 'lemes',
		lines: [
			{
				speaker: 'Anak',
				su: 'Wilujeng énjing, Ni Iyah. Badé angkat ka mana?',
				id: 'Selamat pagi, Nek Iyah. Mau pergi ke mana?',
				note: 'Mamikos: "*Wilujeng énjing, Bapa/Ibu*" dan "*Badé angkat ka mana*?". *angkat* karena yang pergi Ni Iyah.'
			},
			{
				speaker: 'Ni Iyah',
				su: 'Ieu, rék ka warung. Geuning Néng. Iraha datang?',
				id: 'Ini, mau ke warung. Ternyata Neng. Kapan datang?'
			},
			{
				speaker: 'Anak',
				su: 'Abdi nembé dongkap kamari sonten, Ni. Nini damang?',
				id: 'Saya baru datang kemarin sore, Nek. Nenek sehat?',
				note: '*dongkap* untuk diri sendiri. Ni Iyah memakai *datang* (loma) karena ia lebih tua.'
			},
			{
				speaker: 'Ni Iyah',
				su: 'Alhamdulillah, cageur. Ari Ema jeung Bapa Néng?',
				id: 'Alhamdulillah, sehat. Kalau ibu dan bapaknya Neng?'
			},
			{
				speaker: 'Anak',
				su: 'Alhamdulillah, pun biang sareng pun bapa damang, Ni. Kumaha tuang putra, Kang Dédi?',
				id: 'Alhamdulillah, ibu dan ayah saya sehat, Nek. Bagaimana putra Nenek, Kang Dedi?',
				note: '*pun biang*, *pun bapa* = ibu saya, ayah saya; *tuang putra* = putra Anda (tabel pancakaki Wikipédia). Orang tua sendiri tetap disebut *damang*, bukan *pangéstu*; perlu cek penutur asli.'
			},
			{
				speaker: 'Ni Iyah',
				su: 'Dédi mah ayeuna di Bandung. Geus boga budak dua.',
				id: 'Dedi sekarang di Bandung. Sudah punya anak dua.'
			},
			{
				speaker: 'Anak',
				su: 'Alhamdulillah. Tuang putu nu cikal parantos sakola, Ni?',
				id: 'Alhamdulillah. Cucu Nenek yang sulung sudah sekolah, Nek?',
				note: '*tuang putu* = cucu Anda; *pun incu* = cucu saya. *cikal* = anak sulung.'
			},
			{
				speaker: 'Ni Iyah',
				su: 'Geus, kelas hiji SD. Ari Néng geus boga budak?',
				id: 'Sudah, kelas satu SD. Kalau Neng sudah punya anak?'
			},
			{
				speaker: 'Anak',
				su: "Teu acan, Ni. Nyuhunkeun du'ana waé.",
				id: 'Belum, Nek. Minta doanya saja.'
			},
			{
				speaker: 'Ni Iyah',
				su: 'Nya, mugia. Salam ka Ema, nya.',
				id: 'Ya, semoga. Salam untuk ibumu, ya.'
			},
			{
				speaker: 'Anak',
				su: 'Mangga, Ni, engké diwartosan. Hatur nuhun.',
				id: 'Baik, Nek, nanti saya sampaikan. Terima kasih.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-mamikos-halus', 'uu-ps-detik-pancakaki']
	}
];

const TO_MAMAH = 'Pilih versi lemes untuk berbicara dengan ibu (Mamah).';

export const uuExercises: ReplyExercise[] = [
	{
		id: 'uu-x-neda-ka-mamah',
		prompt: { su: 'Jang, geus dahar can?', id: 'Nak, sudah makan belum?' },
		context: 'Mamah bertanya kepadamu (anaknya) di rumah.',
		choices: [
			{
				su: 'Parantos, Mah. Abdi tos neda.',
				id: 'Sudah, Mah. Saya sudah makan.',
				correct: true,
				why: '*neda* = makan untuk diri sendiri (J-1 di buku guru Pamekar). *parantos* dan *tos* = sudah.'
			},
			{
				su: 'Parantos, Mah. Abdi tos tuang.',
				id: 'Sudah, Mah. Saya sudah makan.',
				correct: false,
				why: '*tuang* adalah makan untuk orang yang dihormati. Memakainya untuk diri sendiri sama dengan meninggikan diri. Kesalahan ini umum; daftar Mamikos pun memuat "*Abdi tos wareg tuang*".'
			},
			{
				su: 'Geus, Mah, geus dahar.',
				id: 'Sudah, Mah, sudah makan.',
				correct: false,
				why: 'Maknanya benar, tetapi loma. Anak diharapkan memakai bahasa halus kepada orang tua (Az Zahra dkk. 2025).'
			},
			{
				su: 'Geus nyatu.',
				id: 'Sudah makan (kasar).',
				correct: false,
				why: '*nyatu* adalah kata kasar (buku guru Pamekar), biasanya untuk hewan.'
			}
		],
		sources: [
			'uu-ps-pamekar-guru-2',
			'uu-ps-suwiki-tatakrama',
			'uu-ps-mamikos-halus',
			'uu-ps-almaarief-2025'
		]
	},
	{
		id: 'uu-x-tuang-ka-bapa',
		prompt: {
			su: 'Jang, béjaan Bapa, sangu geus asak.',
			id: 'Nak, kasih tahu Bapak, nasi sudah matang.'
		},
		context: 'Mamah menyuruhmu memanggil Bapa makan. Apa yang kamu katakan kepada Bapa?',
		choices: [
			{
				su: 'Pa, mangga tuang. Saur Mamah sangu parantos asak.',
				id: 'Pak, silakan makan. Kata Mamah nasi sudah matang.',
				correct: true,
				why: '*tuang* untuk *Bapa*, *saur* untuk perkataan Mamah. detikJabar: "*Bapak mangga dituang atuh*".'
			},
			{
				su: 'Pa, mangga neda heula.',
				id: 'Pak, silakan makan dulu.',
				correct: false,
				why: '*neda* adalah bentuk merendah untuk diri sendiri; dipakai untuk *Bapa* justru tidak sopan.'
			},
			{
				su: 'Pa, geura dahar, ceuk Mamah.',
				id: 'Pak, cepat makan, kata Mamah.',
				correct: false,
				why: '*geura*, *dahar*, *ceuk*: semuanya loma, kurang sopan kepada ayah.'
			},
			{
				su: 'Pa, hayu nyatu.',
				id: 'Pak, ayo makan (kasar).',
				correct: false,
				why: '*nyatu* adalah kata kasar.'
			}
		],
		sources: ['uu-ps-detik-makan', 'uu-ps-suwiki-tatakrama', 'uu-ps-pamekar-guru-2']
	},
	{
		id: 'uu-x-wangsul',
		prompt: { su: 'Iraha rék balik ka dieu?', id: 'Kapan mau pulang ke sini?' },
		context: 'Mamah bertanya lewat telepon; kamu sedang merantau.',
		choices: [
			{
				su: 'Insya Allah dinten Saptu abdi wangsul, Mah.',
				id: 'Insya Allah hari Sabtu saya pulang, Mah.',
				correct: true,
				why: '*wangsul* = pulang untuk diri sendiri (Pamekar IV: "*Abdi wangsul ti sakola*"). *dinten* = hari.'
			},
			{
				su: 'Insya Allah dinten Saptu abdi mulih, Mah.',
				id: 'Insya Allah hari Sabtu saya pulang, Mah.',
				correct: false,
				why: '*mulih* untuk orang yang dihormati. Dalam survei Suherman (2022), "*Nembé pisan abdi mulih ti Jakarta*" dianggap benar oleh sebagian besar responden, padahal menurut kaidah keliru.'
			},
			{
				su: 'Saptu balik, Mah.',
				id: 'Sabtu pulang, Mah.',
				correct: false,
				why: '*balik* adalah loma.'
			}
		],
		sources: ['uu-ps-suherman-2022', 'uu-ps-pamekar-4', 'uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-bapa-mulih',
		prompt: { su: 'Bapa geus balik can?', id: 'Bapak sudah pulang belum?' },
		context: 'Mamah bertanya kepadamu tentang Bapa.',
		choices: [
			{
				su: 'Teu acan, Mah. Bapa teu acan mulih.',
				id: 'Belum, Mah. Bapak belum pulang.',
				correct: true,
				why: '*mulih* untuk Bapa (Pamekar IV: "*Bapa mulih ti kantor*").'
			},
			{
				su: 'Teu acan, Mah. Bapa teu acan wangsul.',
				id: 'Belum, Mah. Bapak belum pulang.',
				correct: false,
				why: '*wangsul* adalah pulang untuk diri sendiri; untuk *Bapa* terdengar merendahkan.'
			},
			{
				su: 'Can, Mah, can balik.',
				id: 'Belum, Mah, belum pulang.',
				correct: false,
				why: '*can* dan *balik* adalah loma.'
			}
		],
		sources: ['uu-ps-pamekar-4', 'uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-mondok-kulem',
		prompt: { su: 'Geus peuting, hidep geura saré.', id: 'Sudah malam, kamu cepat tidur.' },
		context: 'Mamah menyuruhmu tidur. Jawab, lalu persilakan Mamah juga tidur.',
		choices: [
			{
				su: 'Muhun, Mah, abdi badé mondok. Mamah ogé mangga kulem.',
				id: 'Iya, Mah, saya mau tidur. Mamah juga silakan tidur.',
				correct: true,
				why: '*mondok* untuk diri sendiri, *kulem* untuk Mamah (tabel Wikipédia; Suherman).'
			},
			{
				su: 'Muhun, Mah, abdi badé kulem. Mamah ogé mangga mondok.',
				id: 'Iya, Mah, saya mau tidur. Mamah juga silakan tidur.',
				correct: false,
				why: 'Tertukar: *kulem* untuk orang yang dihormati, *mondok* untuk diri sendiri.'
			},
			{
				su: 'Enya, Mah, rék saré. Mamah ogé geura saré.',
				id: 'Iya, Mah, mau tidur. Mamah juga cepat tidur.',
				correct: false,
				why: 'Loma. Menyuruh Mamah "*geura saré*" kurang sopan.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-suherman-2022', 'uu-ps-detik-tidur']
	},
	{
		id: 'uu-x-hudang',
		prompt: { su: 'Jang, geus hudang?', id: 'Nak, sudah bangun?' },
		context: 'Nini mengetuk pintu kamarmu pagi-pagi.',
		choices: [
			{
				su: 'Muhun, Ni, abdi tos hudang.',
				id: 'Iya, Nek, saya sudah bangun.',
				correct: true,
				why: '*hudang* sama untuk loma dan untuk diri sendiri; *gugah* hanya untuk orang lain (tabel Wikipédia).'
			},
			{
				su: 'Muhun, Ni, abdi tos gugah.',
				id: 'Iya, Nek, saya sudah bangun.',
				correct: false,
				why: '*gugah* adalah bangun untuk orang yang dihormati (Pamekar IV: "*Bapa sareng mamah parantos gugah*").'
			},
			{
				su: 'Heueuh, geus.',
				id: 'Iya, sudah.',
				correct: false,
				why: '*heueuh* adalah kata kasar yang hanya lazim antarteman dekat; tidak dipakai kepada nenek.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-pamekar-4', 'gaul-mojok-iya']
	},
	{
		id: 'uu-x-mios',
		prompt: { su: 'Rék ka mana, Néng?', id: 'Mau ke mana, Neng?' },
		context: 'Bapa bertanya ketika kamu bersiap keluar rumah.',
		choices: [
			{
				su: 'Badé ka pasar, Pa. Abdi mios heula.',
				id: 'Mau ke pasar, Pak. Saya berangkat dulu.',
				correct: true,
				why: '*mios* = pergi untuk diri sendiri (buku guru Pamekar: "*Abdi mios ka sakola. Bapa angkat ka kantor*").'
			},
			{
				su: 'Abdi badé angkat ka pasar, Pa.',
				id: 'Saya mau pergi ke pasar, Pak.',
				correct: false,
				why: '*angkat* adalah pergi untuk orang yang dihormati.'
			},
			{
				su: 'Rék ka pasar, Pa.',
				id: 'Mau ke pasar, Pak.',
				correct: false,
				why: '*rék* adalah loma; kepada ayah lebih sopan *badé*.'
			},
			{
				su: 'Naon sia nanya-nanya?',
				id: 'Apa urusanmu tanya-tanya? (kasar)',
				correct: false,
				why: '*sia* adalah kasar, dipakai saat marah atau bertengkar (Wikipédia, Tatakrama basa Sunda). Tidak pernah kepada orang tua.'
			}
		],
		sources: ['uu-ps-pamekar-guru-2', 'uu-ps-suwiki-tatakrama', 'uu-ps-suwiki-sulur']
	},
	{
		id: 'uu-x-dongkap',
		prompt: { su: 'Geus nepi can, Néng?', id: 'Sudah sampai belum, Neng?' },
		context: 'Mamah menelepon setelah kamu bepergian jauh.',
		choices: [
			{
				su: 'Parantos dugi, Mah. Abdi nembé dongkap.',
				id: 'Sudah sampai, Mah. Saya baru datang.',
				correct: true,
				why: '*dongkap* = datang untuk diri sendiri. *dugi* (sampai) dan *nembé* (baru) adalah lemes (tabel Wikipédia).'
			},
			{
				su: 'Parantos, Mah. Abdi nembé sumping.',
				id: 'Sudah, Mah. Saya baru datang.',
				correct: false,
				why: '*sumping* adalah datang untuk orang yang dihormati (buku guru Pamekar memasangkan "*Rudi dongkap ti sakola*" dengan *sumping* untuk Bapa Rudi).'
			},
			{
				su: 'Geus, Mah, kakara datang.',
				id: 'Sudah, Mah, baru datang.',
				correct: false,
				why: '*geus*, *kakara*, *datang*: loma.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-pamekar-guru-2']
	},
	{
		id: 'uu-x-mitoha-sumping',
		prompt: {
			su: 'Assalamualaikum. Aya di imah, Nyai?',
			id: 'Assalamualaikum. Ada di rumah, Nyai?'
		},
		context: 'Mertuamu (ibu suamimu) datang ke rumahmu tanpa kabar.',
		choices: [
			{
				su: 'Waalaikumsalam. Mangga lebet, Mah. Iraha sumping ti Garut?',
				id: 'Waalaikumsalam. Silakan masuk, Mah. Kapan datang dari Garut?',
				correct: true,
				why: '*sumping* untuk mertua, *lebet* = masuk (lemes).'
			},
			{
				su: 'Waalaikumsalam. Mangga lebet, Mah. Iraha dongkap ti Garut?',
				id: 'Waalaikumsalam. Silakan masuk, Mah. Kapan datang dari Garut?',
				correct: false,
				why: '*dongkap* adalah datang untuk diri sendiri; untuk mertua harus *sumping*.'
			},
			{
				su: 'Waalaikumsalam. Asup, Mah. Iraha datang ti Garut?',
				id: 'Waalaikumsalam. Masuk, Mah. Kapan datang dari Garut?',
				correct: false,
				why: '*asup* dan *datang* adalah loma. Kepada mertua paling aman lemes penuh.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-pamekar-guru-2']
	},
	{
		id: 'uu-x-bantun',
		prompt: { su: 'Naon éta nu dibawa, Nyai?', id: 'Apa itu yang dibawa, Nyai?' },
		context: 'Kamu datang ke rumah mertua membawa kue.',
		choices: [
			{
				su: 'Ieu, Mah, abdi ngabantun bolu kanggo Mamah.',
				id: 'Ini, Mah, saya membawa bolu untuk Mamah.',
				correct: true,
				why: '*ngabantun* = membawa untuk diri sendiri (buku guru Pamekar: "*Abdi ka sakola ngabantun sapédah*").'
			},
			{
				su: 'Ieu, Mah, abdi nyandak bolu kanggo Mamah.',
				id: 'Ini, Mah, saya membawa bolu untuk Mamah.',
				correct: false,
				why: '*nyandak* untuk orang yang dihormati. Dalam survei Suherman (2022) "*abdi teu nyandak*" sering dianggap benar padahal keliru.'
			},
			{
				su: 'Ieu, Mah, kuring mawa bolu.',
				id: 'Ini, Mah, aku bawa bolu.',
				correct: false,
				why: '*kuring* dan *mawa* adalah loma; kepada mertua terlalu santai.'
			}
		],
		sources: ['uu-ps-suherman-2022', 'uu-ps-pamekar-guru-2', 'uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-meser',
		prompt: { su: 'Baju anyar? Meuli di mana?', id: 'Baju baru? Beli di mana?' },
		context: 'Bapa melihat baju barumu.',
		choices: [
			{
				su: 'Muhun, Pa. Abdi mésér di Pasar Baru.',
				id: 'Iya, Pak. Saya beli di Pasar Baru.',
				correct: true,
				why: '*mésér* = membeli untuk diri sendiri.'
			},
			{
				su: 'Muhun, Pa. Abdi ngagaleuh di Pasar Baru.',
				id: 'Iya, Pak. Saya beli di Pasar Baru.',
				correct: false,
				why: '*ngagaleuh* untuk orang yang dihormati. Suherman (2022) mencatat "*Ieu acuk téh kénging ngagaleuh abdi*" sebagai kesalahan yang sering.'
			},
			{
				su: 'Enya, Pa, meuli di Pasar Baru.',
				id: 'Iya, Pak, beli di Pasar Baru.',
				correct: false,
				why: '*enya* dan *meuli* adalah loma.'
			}
		],
		sources: ['uu-ps-suherman-2022', 'uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-ngagaleuh',
		prompt: { su: 'Tingali, Mamah boga panci anyar.', id: 'Lihat, Mamah punya panci baru.' },
		context: 'Tanyakan kepada Mamah di mana beliau membelinya.',
		choices: [
			{
				su: 'Saé pisan, Mah. Ngagaleuh di mana?',
				id: 'Bagus sekali, Mah. Beli di mana?',
				correct: true,
				why: '*ngagaleuh* untuk Mamah (Pamekar IV: "*Mang Dédi ngagaleuh kulkas ti toko*").'
			},
			{
				su: 'Saé pisan, Mah. Mésér di mana?',
				id: 'Bagus sekali, Mah. Beli di mana?',
				correct: false,
				why: '*mésér* adalah membeli untuk diri sendiri.'
			},
			{
				su: 'Alus, Mah. Meuli di mana?',
				id: 'Bagus, Mah. Beli di mana?',
				correct: false,
				why: '*alus* dan *meuli* adalah loma.'
			}
		],
		sources: ['uu-ps-pamekar-4', 'uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-pun-anak',
		prompt: { su: 'Éta budak saha, Néng?', id: 'Itu anak siapa, Neng?' },
		context: 'Tetangga sepuh menanyakan anak kecil yang kamu gandeng, yaitu anakmu sendiri.',
		choices: [
			{
				su: 'Ieu pun anak, Ni.',
				id: 'Ini anak saya, Nek.',
				correct: true,
				why: '*pun anak* = anak saya (merendah), tabel pancakaki Wikipédia.'
			},
			{
				su: 'Ieu budak abdi, Ni.',
				id: 'Ini anak saya, Nek.',
				correct: true,
				why: '*budak* juga ada di kolom keur sorangan (tabel Wikipédia), jadi tetap sopan.'
			},
			{
				su: 'Ieu murangkalih abdi, Ni.',
				id: 'Ini anak saya, Nek.',
				correct: false,
				why: '*murangkalih* adalah anak orang lain yang dihormati. Suherman (2022) mencatat "*Ieu mah sanés murangkalih abdi*" sebagai kesalahan yang sering.'
			},
			{
				su: 'Ieu anak aing.',
				id: 'Ini anakku (kasar).',
				correct: false,
				why: '*aing* adalah kasar, tidak pantas di depan orang tua (CNN Indonesia).'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-suherman-2022', 'uu-ps-cnn-aing-maneh']
	},
	{
		id: 'uu-x-tuang-putra',
		prompt: { su: 'Néng, geus lila teu tepung.', id: 'Neng, sudah lama tidak bertemu.' },
		context: 'Tetangga sepuh menyapamu. Tanyakan kabar anak laki-lakinya.',
		choices: [
			{
				su: 'Muhun, Ni. Kumaha tuang putra, damang?',
				id: 'Iya, Nek. Bagaimana putra Nenek, sehat?',
				correct: true,
				why: '*tuang putra* = anak Anda (hormat). *tuang* di sini berarti "milik Anda", bukan "makan".'
			},
			{
				su: 'Muhun, Ni. Kumaha pun anak, damang?',
				id: 'Iya, Nek. Bagaimana anak saya, sehat?',
				correct: false,
				why: '*pun anak* berarti anak saya sendiri, jadi maknanya salah.'
			},
			{
				su: 'Enya, Ni. Kumaha anak Nini, cageur?',
				id: 'Iya, Nek. Bagaimana anak Nenek, sehat?',
				correct: false,
				why: '*enya* dan *cageur* adalah loma; kepada orang sepuh terlalu santai.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-suherman-2022']
	},
	{
		id: 'uu-x-pun-biang',
		prompt: { su: 'Kumaha Ema, damang?', id: 'Bagaimana ibumu, sehat?' },
		context: 'Tetangga sepuh menanyakan ibumu.',
		choices: [
			{
				su: 'Alhamdulillah, pun biang damang, Ni.',
				id: 'Alhamdulillah, ibu saya sehat, Nek.',
				correct: true,
				why: '*pun biang* = ibu saya. Kesehatan ibu tetap disebut *damang* (perlu cek penutur asli).'
			},
			{
				su: 'Alhamdulillah, tuang ibu damang, Ni.',
				id: 'Alhamdulillah, ibu Anda sehat, Nek.',
				correct: false,
				why: '*tuang ibu* = ibu Anda. Untuk ibu sendiri: *pun biang*.'
			},
			{
				su: 'Alhamdulillah, indung kuring cageur.',
				id: 'Alhamdulillah, ibuku sehat.',
				correct: false,
				why: '*indung*, *kuring*, *cageur*: loma.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-suherman-2022', 'uu-ps-mamikos-halus']
	},
	{
		id: 'uu-x-wasta',
		prompt: { su: 'Saha jenengan téh, Jang?', id: 'Siapa namanya, Nak?' },
		context: 'Ayah pacarmu bertanya saat kamu pertama kali berkunjung.',
		choices: [
			{
				su: 'Wasta abdi Dimas, Pa.',
				id: 'Nama saya Dimas, Pak.',
				correct: true,
				why: '*wasta* = nama untuk diri sendiri (Suherman, tabel 2).'
			},
			{
				su: 'Jenengan abdi Dimas, Pa.',
				id: 'Nama saya Dimas, Pak.',
				correct: false,
				why: '*jenengan* adalah nama untuk orang yang dihormati.'
			},
			{
				su: 'Ngaran kuring Dimas.',
				id: 'Namaku Dimas.',
				correct: false,
				why: '*ngaran* dan *kuring* adalah loma.'
			},
			{
				su: 'Ngaran aing Dimas.',
				id: 'Namaku Dimas (kasar).',
				correct: false,
				why: '*aing* adalah kasar.'
			}
		],
		sources: ['uu-ps-suherman-2022', 'uu-ps-cnn-aing-maneh']
	},
	{
		id: 'uu-x-rorompok',
		prompt: { su: 'Bumina di mana, Jang?', id: 'Rumahnya di mana, Nak?' },
		context: 'Ibu pacarmu bertanya.',
		choices: [
			{
				su: 'Rorompok abdi di Cimahi, Bu.',
				id: 'Rumah saya di Cimahi, Bu.',
				correct: true,
				why: '*rorompok* = rumah sendiri (Suherman; tabel Wikipédia).'
			},
			{
				su: 'Bumi abdi di Cimahi, Bu.',
				id: 'Rumah saya di Cimahi, Bu.',
				correct: false,
				why: '*bumi* adalah rumah orang lain. Ibu itu memakai *bumina* karena bertanya tentang rumahmu; kamu menjawab dengan *rorompok*.'
			},
			{
				su: 'Imah kuring di Cimahi.',
				id: 'Rumahku di Cimahi.',
				correct: false,
				why: '*imah* dan *kuring* adalah loma.'
			}
		],
		sources: ['uu-ps-suherman-2022', 'uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-sepuh',
		prompt: { su: 'Ari sepuh masih di Cimahi?', id: 'Orang tuamu masih di Cimahi?' },
		context: 'Calon mertua menanyakan orang tuamu.',
		choices: [
			{
				su: 'Sumuhun, Bu. Pun bapa sareng pun biang masih di Cimahi.',
				id: 'Iya, Bu. Ayah dan ibu saya masih di Cimahi.',
				correct: true,
				why: '*pun bapa* dan *pun biang* = ayah dan ibu saya (merendah).'
			},
			{
				su: 'Sumuhun, Bu. Tuang rama sareng tuang ibu masih di Cimahi.',
				id: 'Iya, Bu. Ayah dan ibu Anda masih di Cimahi.',
				correct: false,
				why: '*tuang rama* dan *tuang ibu* = ayah dan ibu Anda. Untuk orang tua sendiri dipakai *pun*.'
			},
			{
				su: 'Heueuh, kolot kuring di Cimahi kénéh.',
				id: 'Iya, orang tuaku masih di Cimahi.',
				correct: false,
				why: '*heueuh* adalah kata kasar yang hanya lazim antarteman dekat, dan *kuring* loma; keduanya terlalu akrab untuk orang yang dihormati.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-suherman-2022', 'gaul-mojok-iya']
	},
	{
		id: 'uu-x-sono',
		prompt: { su: 'Mamah sono ka hidep.', id: 'Mamah kangen sama kamu.' },
		context: 'Mamah berkata begitu lewat telepon.',
		choices: [
			{
				su: 'Abdi ogé sono, Mah.',
				id: 'Saya juga kangen, Mah.',
				correct: true,
				why: 'Menurut tabel Wikipédia, *sono* tetap *sono* untuk diri sendiri.'
			},
			{
				su: 'Abdi ogé honeng, Mah.',
				id: 'Saya juga kangen, Mah.',
				correct: false,
				why: '*honeng* adalah bentuk hormat untuk orang lain (tabel Wikipédia).'
			},
			{
				su: 'Aing ogé sono.',
				id: 'Aku juga kangen (kasar).',
				correct: false,
				why: '*aing* adalah kasar.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-cnn-aing-maneh']
	},
	{
		id: 'uu-x-hilap',
		prompt: { su: 'Ulah poho dahar, nya.', id: 'Jangan lupa makan, ya.' },
		context: 'Mamah berpesan sebelum kamu berangkat merantau.',
		choices: [
			{
				su: 'Muhun, Mah. Abdi moal hilap neda.',
				id: 'Iya, Mah. Saya tidak akan lupa makan.',
				correct: true,
				why: '*hilap* dan *neda*: bentuk untuk diri sendiri.'
			},
			{
				su: 'Muhun, Mah. Abdi moal lali tuang.',
				id: 'Iya, Mah. Saya tidak akan lupa makan.',
				correct: false,
				why: '*lali* dan *tuang* adalah bentuk hormat untuk orang lain (tabel Wikipédia).'
			},
			{
				su: 'Heueuh, moal poho.',
				id: 'Iya, tidak akan lupa.',
				correct: false,
				why: '*heueuh* adalah kata kasar dan *poho* loma.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-detik-makan', 'gaul-mojok-iya']
	},
	{
		id: 'uu-x-terang',
		prompt: {
			su: 'Jang, nyaho imah Mang Dadang nu anyar?',
			id: 'Nak, tahu rumah Mang Dadang yang baru?'
		},
		context: 'Ua bertanya kepadamu.',
		choices: [
			{
				su: 'Teu acan terang, Wa.',
				id: 'Belum tahu, Wa.',
				correct: true,
				why: '*terang* = tahu untuk diri sendiri (tabel Wikipédia: *nyaho*, *terang*, *uninga*).'
			},
			{
				su: 'Teu acan uninga, Wa.',
				id: 'Belum tahu, Wa.',
				correct: false,
				why: '*uninga* adalah tahu untuk orang yang dihormati.'
			},
			{
				su: 'Can nyaho, Wa.',
				id: 'Belum tahu, Wa.',
				correct: false,
				why: '*can* dan *nyaho* adalah loma.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-ngiring',
		prompt: { su: 'Bapa rék ka masjid. Milu?', id: 'Bapak mau ke masjid. Ikut?' },
		context: 'Bapa mengajakmu.',
		choices: [
			{
				su: 'Mangga, Pa, abdi ngiring.',
				id: 'Baik, Pak, saya ikut.',
				correct: true,
				why: '*ngiring* = ikut (lemes untuk diri sendiri dan orang lain).'
			},
			{
				su: 'Hayu, milu.',
				id: 'Ayo, ikut.',
				correct: false,
				why: '*hayu* dan *milu* adalah loma.'
			},
			{
				su: 'Mangga, Pa, abdi angkat heula.',
				id: 'Baik, Pak, saya pergi duluan.',
				correct: false,
				why: '*angkat* untuk orang lain, dan kalimat ini tidak menjawab ajakan.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'detik-lemes-30']
	},
	{
		id: 'uu-x-hoyong',
		prompt: { su: 'Hayang naon, Jang? Ku Nini dijieunkeun.', id: 'Mau apa, Nak? Nenek buatkan.' },
		context: 'Nini menawarkan untuk memasak.',
		choices: [
			{
				su: 'Abdi hoyong sayur asem, Ni.',
				id: 'Saya ingin sayur asem, Nek.',
				correct: true,
				why: '*hoyong* = ingin untuk diri sendiri.'
			},
			{
				su: 'Abdi palay sayur asem, Ni.',
				id: 'Saya ingin sayur asem, Nek.',
				correct: false,
				why: '*palay* adalah ingin untuk orang yang dihormati (tabel Wikipédia).'
			},
			{
				su: 'Hayang sayur asem!',
				id: 'Mau sayur asem!',
				correct: false,
				why: '*hayang* adalah loma.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-palay-tuang',
		prompt: { su: 'Duh, Mamah lapar.', id: 'Aduh, Mamah lapar.' },
		context: 'Mertuamu berkata ia lapar. Tawarkan untuk membelikan makanan.',
		choices: [
			{
				su: 'Mamah palay tuang naon? Ku abdi dipésérkeun.',
				id: 'Mamah ingin makan apa? Saya belikan.',
				correct: true,
				why: 'Tabel Wikipédia untuk "lapar": lapar (loma), *hoyong neda* (keur sorangan), *palay tuang* (keur batur). *dipésérkeun* karena yang membeli kamu.'
			},
			{
				su: 'Mamah hoyong neda naon?',
				id: 'Mamah ingin makan apa?',
				correct: false,
				why: '*hoyong neda* adalah bentuk untuk diri sendiri.'
			},
			{
				su: 'Mamah hayang dahar naon?',
				id: 'Mamah mau makan apa?',
				correct: false,
				why: '*hayang* dan *dahar* adalah loma; kepada mertua terlalu santai.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-pangestu-ua',
		prompt: { su: 'Kumaha, damang, Jang?', id: 'Bagaimana, sehat, Nak?' },
		context: 'Ua menyapamu saat Lebaran.',
		choices: [
			{
				su: 'Pangéstu, Wa. Ua kumaha, damang?',
				id: 'Baik, Wa. Ua bagaimana, sehat?',
				correct: true,
				why: '*pangéstu* untuk keadaan sendiri, *damang* untuk *Ua*, lalu bertanya balik (Wikivoyage: "*Pangéstu, hatur nuhun*").'
			},
			{
				su: 'Damang, Wa. Ua kumaha, pangéstu?',
				id: 'Sehat, Wa. Ua bagaimana, baik?',
				correct: false,
				why: 'Tertukar: *damang* untuk orang lain, *pangéstu* untuk diri sendiri.'
			},
			{
				su: 'Cageur, Wa.',
				id: 'Sehat, Wa.',
				correct: false,
				why: '*cageur* adalah loma, dan tidak bertanya balik.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'wikivoyage-sunda']
	},
	{
		id: 'uu-x-udur',
		prompt: { su: 'Naha kamari teu datang, Nyai?', id: 'Kenapa kemarin tidak datang, Nyai?' },
		context: 'Mertua bertanya mengapa kamu tidak hadir di acara keluarga.',
		choices: [
			{
				su: 'Hapunten, Mah, abdi kamari nuju udur.',
				id: 'Maaf, Mah, kemarin saya sedang sakit.',
				correct: true,
				why: '*udur* = sakit untuk diri sendiri (tabel Wikipédia: *gering*, *udur*, *teu damang*).'
			},
			{
				su: 'Hapunten, Mah, abdi kamari nuju teu damang.',
				id: 'Maaf, Mah, kemarin saya sedang sakit.',
				correct: false,
				why: 'Menurut tabel, *teu damang* adalah bentuk untuk orang lain. Dalam praktik banyak orang memakainya untuk diri sendiri (Wikivoyage memakainya untuk "saya sakit"), jadi tidak terdengar kasar, tetapi *udur* lebih tepat.'
			},
			{
				su: 'Kuring kamari gering, Mah.',
				id: 'Aku kemarin sakit, Mah.',
				correct: false,
				why: '*kuring* dan *gering* adalah loma.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'wikivoyage-sunda']
	},
	{
		id: 'uu-x-saur-mamah',
		prompt: { su: 'Ceuk Mamah naon tadi?', id: 'Tadi Mamah bilang apa?' },
		context: 'Bapa bertanya tentang pesan Mamah.',
		choices: [
			{
				su: 'Saur Mamah, Bapa kedah énggal mulih.',
				id: 'Kata Mamah, Bapak harus cepat pulang.',
				correct: true,
				why: '*saur* untuk perkataan *Mamah*, *mulih* untuk *Bapa* (Pamekar IV: "*Saur Mamah sareng Bapa ...*").'
			},
			{
				su: 'Sanggem Mamah, Bapa kedah énggal wangsul.',
				id: 'Kata Mamah, Bapak harus cepat pulang.',
				correct: false,
				why: '*sanggem* dan *wangsul* adalah bentuk untuk diri sendiri (Suherman: *ceuk*, *sanggem*, *saur*).'
			},
			{
				su: 'Ceuk Mamah, Bapa kudu gancang balik.',
				id: 'Kata Mamah, Bapak harus cepat pulang.',
				correct: false,
				why: '*ceuk*, *kudu*, *gancang*, *balik*: loma.'
			}
		],
		sources: ['uu-ps-pamekar-4', 'uu-ps-suherman-2022', 'uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-saurna',
		prompt: { su: 'Ari Bapa iraha ka dieu?', id: 'Bapakmu kapan ke sini?' },
		context: 'Bibi bertanya kapan ayahmu datang.',
		choices: [
			{
				su: 'Saurna mah énjing sumping, Bi.',
				id: 'Katanya sih besok datang, Bi.',
				correct: true,
				why: '*saurna* = katanya, untuk orang yang dihormati; *sumping* untuk *Bapa*; *énjing* = besok.'
			},
			{
				su: 'Saurna mah énjing dongkap, Bi.',
				id: 'Katanya sih besok datang, Bi.',
				correct: false,
				why: '*dongkap* adalah datang untuk diri sendiri, bukan untuk *Bapa*.'
			},
			{
				su: 'Cenah mah isukan datang, Bi.',
				id: 'Katanya sih besok datang, Bi.',
				correct: false,
				why: '*cenah*, *isukan*, *datang*: loma.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-ngadeuheus',
		prompt: { su: 'Tumben ka dieu, Jang?', id: 'Tumben ke sini, Nak?' },
		context: 'Kamu berkunjung ke rumah Ua.',
		choices: [
			{
				su: 'Muhun, Wa, abdi ngadeuheus, sakalian silaturahmi.',
				id: 'Iya, Wa, saya berkunjung, sekalian silaturahmi.',
				correct: true,
				why: '*ngadeuheus* = berkunjung untuk diri sendiri (tabel Wikipédia: *nganjang*, *ngadeuheus*, *natamu*).'
			},
			{
				su: 'Muhun, Wa, abdi natamu ka Ua.',
				id: 'Iya, Wa, saya bertamu ke Ua.',
				correct: false,
				why: '*natamu* adalah berkunjung untuk orang yang dihormati.'
			},
			{
				su: 'Enya, Wa, nganjang wé.',
				id: 'Iya, Wa, main saja.',
				correct: false,
				why: '*enya* dan *nganjang* adalah loma.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-nyuhunkeun-hapunten',
		prompt: { su: 'Wilujeng boboran siam, Jang.', id: 'Selamat Lebaran, Nak.' },
		context: 'Nini menyambutmu saat Lebaran. Mintalah maaf kepadanya.',
		choices: [
			{
				su: 'Sami-sami, Ni. Abdi nyuhunkeun dihapunten samudaya kalepatan.',
				id: 'Sama-sama, Nek. Saya mohon dimaafkan segala kesalahan.',
				correct: true,
				why: '*nyuhunkeun* = minta untuk diri sendiri; rumusan ini ada di kumpulan ucapan sungkem tirto.'
			},
			{
				su: 'Sami-sami, Ni. Abdi mundut dihapunten samudaya kalepatan.',
				id: 'Sama-sama, Nek. Saya minta dimaafkan segala kesalahan.',
				correct: false,
				why: '*mundut* adalah "minta" untuk orang yang dihormati (tabel Wikipédia: *ménta*, *neda* atau *nyuhunkeun*, *mundut*).'
			},
			{
				su: 'Sami-sami, Ni. Hampura, nya.',
				id: 'Sama-sama, Nek. Maaf, ya.',
				correct: false,
				why: '*hampura* adalah loma; detikJabar memakainya untuk teman ("*hampura lahir batin nya*").'
			}
		],
		sources: ['uu-ps-tirto-sungkem', 'uu-ps-suwiki-tatakrama', 'uu-ps-detik-lebaran-2023']
	},
	{
		id: 'uu-x-ameng',
		prompt: { su: 'Ti isuk ka mana waé, Jang?', id: 'Dari pagi ke mana saja, Nak?' },
		context: 'Nini bertanya ketika kamu pulang sore.',
		choices: [
			{
				su: 'Abdi ulin ka bumina Dédi, Ni.',
				id: 'Saya main ke rumah Dedi, Nek.',
				correct: true,
				why: 'Untuk diri sendiri pakai *ulin*; *ameng* untuk orang lain (tabel Wikipédia Sunda). Sebagian penutur, seperti dalam dialog Sonora, juga memakai *ameng*. Rumah orang lain disebut *bumi* (detikJabar: "*abdi mondok di bumina Asep*").'
			},
			{
				su: 'Abdi ulin ka rorompok Dédi, Ni.',
				id: 'Saya main ke rumah Dedi, Nek.',
				correct: false,
				why: '*rorompok* hanya untuk rumah sendiri.'
			},
			{
				su: 'Ulin ka imah Dédi.',
				id: 'Main ke rumah Dedi.',
				correct: false,
				why: '*imah* adalah loma (rumah orang lain disebut *bumi*), dan tanpa *abdi* serta sapaan *Ni* terdengar ketus.'
			}
		],
		sources: ['uu-ps-sonora-dialog', 'uu-ps-detik-tidur', 'uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-mondok-bumina',
		prompt: { su: 'Peuting ieu saré di mana?', id: 'Malam ini tidur di mana?' },
		context: 'Mamah bertanya karena kamu mau menginap di rumah teman.',
		choices: [
			{
				su: 'Abdi mondok di bumina Asép, Mah.',
				id: 'Saya menginap di rumah Asep, Mah.',
				correct: true,
				why: 'Kalimat contoh detikJabar. *mondok* = tidur atau menginap untuk diri sendiri.'
			},
			{
				su: 'Abdi kulem di bumina Asép, Mah.',
				id: 'Saya tidur di rumah Asep, Mah.',
				correct: false,
				why: '*kulem* adalah tidur untuk orang lain yang dihormati.'
			},
			{
				su: 'Saré di imah Asép.',
				id: 'Tidur di rumah Asep.',
				correct: false,
				why: '*saré* dan *imah* adalah loma.'
			}
		],
		sources: ['uu-ps-detik-tidur', 'uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-ka-mamah-mios',
		prompt: { su: 'Kuring rék indit ka pasar.', id: 'Aku mau pergi ke pasar.' },
		context: TO_MAMAH,
		choices: [
			{
				su: 'Abdi badé mios ka pasar, Mah.',
				id: 'Saya mau pergi ke pasar, Mah.',
				correct: true,
				why: '*abdi*, *badé*, *mios*: semuanya bentuk untuk diri sendiri.'
			},
			{
				su: 'Abdi badé angkat ka pasar, Mah.',
				id: 'Saya mau pergi ke pasar, Mah.',
				correct: false,
				why: '*angkat* adalah pergi untuk orang yang dihormati (buku guru Pamekar: "*Abdi mios ka sakola. Bapa angkat ka kantor*").'
			},
			{
				su: 'Kuring badé indit ka pasar, Mah.',
				id: 'Aku mau pergi ke pasar, Mah.',
				correct: false,
				why: 'Setengah jadi: *kuring* dan *indit* masih loma.'
			},
			{
				su: 'Aing rék indit ka pasar.',
				id: 'Aku mau pergi ke pasar (kasar).',
				correct: false,
				why: '*aing* adalah kasar, tidak pantas diucapkan di depan orang tua (CNN Indonesia).'
			}
		],
		sources: ['uu-ps-pamekar-guru-2', 'uu-ps-cnn-aing-maneh', 'uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-ka-mamah-tuang',
		prompt: { su: 'Manéh geus dahar can?', id: 'Kamu sudah makan belum?' },
		context: TO_MAMAH,
		choices: [
			{
				su: 'Mamah parantos tuang?',
				id: 'Mamah sudah makan?',
				correct: true,
				why: 'Kepada ibu, ganti kata ganti dengan sapaan *Mamah* dan pakai *tuang*.'
			},
			{
				su: 'Anjeun parantos neda?',
				id: 'Anda sudah makan?',
				correct: false,
				why: '*neda* adalah makan untuk diri sendiri, jadi merendahkan ibu. *anjeun* juga terasa formal (Mojok); kepada ibu lebih lazim sapaan *Mamah*.'
			},
			{
				su: 'Mamah geus dahar can?',
				id: 'Mamah sudah makan belum?',
				correct: false,
				why: 'Sapaannya sudah benar, tetapi *geus*, *dahar*, *can* adalah loma.'
			},
			{
				su: 'Sia geus nyatu?',
				id: 'Kamu sudah makan? (kasar)',
				correct: false,
				why: '*sia* dan *nyatu* adalah kasar.'
			}
		],
		sources: [
			'uu-ps-suwiki-tatakrama',
			'uu-ps-mojok-akang',
			'uu-ps-pamekar-guru-2',
			'uu-ps-cnn-aing-maneh'
		]
	},
	{
		id: 'uu-x-ka-mamah-wangsul',
		prompt: { su: 'Kuring geus balik ti kantor.', id: 'Aku sudah pulang dari kantor.' },
		context: TO_MAMAH,
		choices: [
			{
				su: 'Abdi parantos wangsul ti kantor, Mah.',
				id: 'Saya sudah pulang dari kantor, Mah.',
				correct: true,
				why: '*wangsul* = pulang untuk diri sendiri.'
			},
			{
				su: 'Abdi parantos mulih ti kantor, Mah.',
				id: 'Saya sudah pulang dari kantor, Mah.',
				correct: false,
				why: '*mulih* untuk orang lain. Ini kesalahan paling sering di survei Suherman (2022).'
			},
			{
				su: 'Kuring tos balik ti kantor, Mah.',
				id: 'Aku sudah pulang dari kantor, Mah.',
				correct: false,
				why: 'Campuran: *kuring* dan *balik* masih loma.'
			}
		],
		sources: ['uu-ps-suherman-2022', 'uu-ps-pamekar-4']
	},
	{
		id: 'uu-x-ka-mamah-kulem',
		prompt: { su: 'Bapa geus saré.', id: 'Bapak sudah tidur.' },
		context: TO_MAMAH,
		choices: [
			{
				su: 'Bapa parantos kulem, Mah.',
				id: 'Bapak sudah tidur, Mah.',
				correct: true,
				why: '*kulem* untuk *Bapa* (Pamekar IV: "*Bapa sareng mamah mah parantos kulem*").'
			},
			{
				su: 'Bapa parantos mondok, Mah.',
				id: 'Bapak sudah tidur, Mah.',
				correct: false,
				why: '*mondok* adalah tidur untuk diri sendiri; untuk *Bapa* terdengar merendahkan.'
			},
			{
				su: 'Bapa geus saré, Mah.',
				id: 'Bapak sudah tidur, Mah.',
				correct: false,
				why: '*saré* adalah loma; untuk *Bapa* pakai *kulem*.'
			}
		],
		sources: ['uu-ps-pamekar-4', 'uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-ka-mamah-mandi',
		prompt: { su: 'Kuring hayang mandi heula.', id: 'Aku mau mandi dulu.' },
		context: TO_MAMAH,
		choices: [
			{
				su: 'Abdi hoyong mandi heula, Mah.',
				id: 'Saya ingin mandi dulu, Mah.',
				correct: true,
				why: 'Untuk diri sendiri tetap *mandi*; *siram* untuk orang lain (tabel Wikipédia; latihan Pamekar IV: "*Wa Jéjén nuju siram di jamban*"). *hoyong* = ingin.'
			},
			{
				su: 'Abdi palay siram heula, Mah.',
				id: 'Saya ingin mandi dulu, Mah.',
				correct: false,
				why: '*palay* dan *siram* adalah bentuk hormat untuk orang lain.'
			},
			{
				su: 'Kuring hayang mandi heula, Mah.',
				id: 'Aku mau mandi dulu, Mah.',
				correct: false,
				why: '*kuring* dan *hayang* adalah loma.'
			}
		],
		sources: ['uu-ps-pamekar-4', 'uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-ka-mamah-gaduh',
		prompt: { su: 'Kuring teu boga duit.', id: 'Aku tidak punya uang.' },
		context: TO_MAMAH,
		choices: [
			{
				su: 'Abdi teu gaduh artos, Mah.',
				id: 'Saya tidak punya uang, Mah.',
				correct: true,
				why: '*gaduh* = punya untuk diri sendiri; *artos* = uang (tabel Wikipédia: *malarat*, *jalmi teu gaduh, teu kagungan nanaon*).'
			},
			{
				su: 'Abdi teu kagungan artos, Mah.',
				id: 'Saya tidak punya uang, Mah.',
				correct: false,
				why: '*kagungan* adalah punya untuk orang yang dihormati (Mamikos: "*Ieu mobil téh kagungan pun bapa*").'
			},
			{
				su: 'Kuring teu boga duit, Mah.',
				id: 'Aku tidak punya uang, Mah.',
				correct: false,
				why: '*kuring*, *boga*, *duit*: loma.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-mamikos-halus']
	},
	{
		id: 'uu-x-ka-mamah-sambeang',
		prompt: {
			su: 'Dagoan sakeudeung, kuring rék solat heula.',
			id: 'Tunggu sebentar, aku mau salat dulu.'
		},
		context: TO_MAMAH,
		choices: [
			{
				su: 'Antosan sakedap, Mah, abdi badé sambéang heula.',
				id: 'Tunggu sebentar, Mah, saya mau salat dulu.',
				correct: true,
				why: 'Tabel Wikipédia: *solat* (loma), *sambéang* (keur sorangan), *netepan* (keur batur). *antosan* = tunggu.'
			},
			{
				su: 'Antosan sakedap, Mah, abdi badé netepan heula.',
				id: 'Tunggu sebentar, Mah, saya mau salat dulu.',
				correct: false,
				why: 'Menurut tabel, *netepan* untuk orang lain. Catatan: dalam dialog Sonora seorang anak memakai *netepan* untuk dirinya, jadi pemakaian sehari-hari longgar.'
			},
			{
				su: 'Dagoan sakeudeung, Mah, kuring rék solat heula.',
				id: 'Tunggu sebentar, Mah, aku mau salat dulu.',
				correct: false,
				why: 'Semua kata masih loma.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-sonora-dialog']
	},
	{
		id: 'uu-x-ka-mamah-hilap',
		prompt: { su: 'Kuring poho mawa konci.', id: 'Aku lupa bawa kunci.' },
		context: TO_MAMAH,
		choices: [
			{
				su: 'Abdi hilap ngabantun konci, Mah.',
				id: 'Saya lupa membawa kunci, Mah.',
				correct: true,
				why: '*hilap* dan *ngabantun*: bentuk untuk diri sendiri.'
			},
			{
				su: 'Abdi lali nyandak konci, Mah.',
				id: 'Saya lupa membawa kunci, Mah.',
				correct: false,
				why: '*lali* dan *nyandak* adalah bentuk hormat untuk orang lain.'
			},
			{
				su: 'Kuring poho mawa konci, Mah.',
				id: 'Aku lupa bawa kunci, Mah.',
				correct: false,
				why: 'Hanya ditambah "*Mah*"; semua kata masih loma.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-suherman-2022']
	},
	{
		id: 'uu-x-ka-bapa-angkat',
		prompt: { su: 'Bapa rék indit ka mana?', id: 'Bapak mau pergi ke mana?' },
		context: 'Pilih versi lemes untuk bertanya kepada Bapa.',
		choices: [
			{
				su: 'Bapa badé angkat ka mana?',
				id: 'Bapak mau pergi ke mana?',
				correct: true,
				why: '*angkat* untuk orang yang dihormati (Suherman: "*Pak Matsushima badé angkat ka Bandung*").'
			},
			{
				su: 'Bapa badé mios ka mana?',
				id: 'Bapak mau pergi ke mana?',
				correct: false,
				why: '*mios* adalah pergi untuk diri sendiri.'
			},
			{
				su: 'Bapa rék indit ka mana?',
				id: 'Bapak mau pergi ke mana?',
				correct: false,
				why: 'Sapaannya benar, tetapi *rék* dan *indit* adalah loma.'
			}
		],
		sources: ['uu-ps-suherman-2022', 'uu-ps-mamikos-halus']
	},
	{
		id: 'uu-x-lanceuk',
		prompt: { su: 'Rék ka mana manéh?', id: 'Mau ke mana kamu?' },
		context: 'Kakak laki-lakimu bertanya. Kalian akrab.',
		choices: [
			{
				su: 'Rék ka warung, Kang.',
				id: 'Mau ke warung, Kang.',
				correct: true,
				why: 'Antarsaudara loma wajar; yang penting adik memakai sapaan *Kang*.'
			},
			{
				su: 'Badé ka warung, Kang.',
				id: 'Mau ke warung, Kang.',
				correct: true,
				why: 'Lemes juga sopan dan tidak salah kepada kakak.'
			},
			{
				su: 'Rék ka warung. Ari manéh rék ka mana?',
				id: 'Mau ke warung. Kalau kamu mau ke mana?',
				correct: false,
				why: '*manéh* untuk teman sebaya (CNN Indonesia); kepada kakak lebih sopan memakai sapaan *Akang*.'
			},
			{
				su: 'Naon sia?',
				id: 'Apa urusanmu? (kasar)',
				correct: false,
				why: '*sia* adalah kasar.'
			}
		],
		sources: ['uu-ps-cnn-aing-maneh', 'uu-ps-mojok-akang']
	},
	{
		id: 'uu-x-salaki-mitoha',
		prompt: { su: 'Néng, Mamah geus dahar can?', id: 'Neng, Mamah sudah makan belum?' },
		context: 'Suamimu bertanya tentang ibunya (mertuamu) yang sedang menginap.',
		choices: [
			{
				su: 'Parantos tuang, Kang, tadi sareng abdi.',
				id: 'Sudah makan, Kang, tadi bersama saya.',
				correct: true,
				why: '*tuang* untuk mertua.'
			},
			{
				su: 'Geus tuang, Kang.',
				id: 'Sudah makan, Kang.',
				correct: true,
				why: 'Antara suami dan istri boleh loma (*geus*), asal kata untuk ibu tetap *tuang*.'
			},
			{
				su: 'Parantos neda, Kang.',
				id: 'Sudah makan, Kang.',
				correct: false,
				why: '*neda* adalah bentuk untuk diri sendiri; untuk mertua merendahkan.'
			},
			{
				su: 'Geus nyatu.',
				id: 'Sudah makan (kasar).',
				correct: false,
				why: '*nyatu* adalah kasar, biasanya untuk hewan (Az Zahra dkk. 2025).'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-almaarief-2025']
	},
	{
		id: 'uu-x-ua-kawin',
		prompt: { su: 'Iraha rék kawin, Jang?', id: 'Kapan mau menikah, Nak?' },
		context: 'Ua menggoda saat kumpul Lebaran.',
		choices: [
			{
				su: "Insya Allah, Wa. Nyuhunkeun du'ana waé.",
				id: 'Insya Allah, Wa. Minta doanya saja.',
				correct: true,
				why: '*nyuhunkeun* = minta untuk diri sendiri.'
			},
			{
				su: "Insya Allah, Wa. Mundut du'ana waé.",
				id: 'Insya Allah, Wa. Minta doanya saja.',
				correct: false,
				why: '*mundut* adalah minta untuk orang yang dihormati.'
			},
			{
				su: 'Embung ah, Wa, engké wé.',
				id: 'Nggak mau ah, Wa, nanti saja.',
				correct: false,
				why: '*embung* adalah loma dan terdengar ketus; untuk diri sendiri lemesnya *alim* (tabel Wikipédia).'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-sampurasun',
		prompt: { su: 'Sampurasun.', id: 'Permisi (salam di depan pintu).' },
		context: 'Ada tamu sepuh di depan pintu rumah orang tuamu.',
		choices: [
			{
				su: 'Rampés. Mangga lebet, Pa.',
				id: 'Silakan. Silakan masuk, Pak.',
				correct: true,
				why: '*Sampurasun* dijawab *rampés* (IDN Times), lalu persilakan masuk dengan *lebet*.'
			},
			{
				su: 'Sampurasun, Pa.',
				id: 'Permisi, Pak.',
				correct: false,
				why: 'Salam ini dijawab *rampés*, bukan diulang.'
			},
			{
				su: 'Saha éta? Asup wé.',
				id: 'Siapa itu? Masuk saja.',
				correct: false,
				why: 'Loma dan ketus kepada tamu sepuh.'
			}
		],
		sources: ['uu-ps-idntimes-sampurasun', 'uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-tamu-bapa',
		prompt: { su: 'Bapa aya, Jang?', id: 'Bapak ada, Nak?' },
		context: 'Tamu yang lebih tua menanyakan ayahmu, yang sedang ke masjid.',
		choices: [
			{
				su: 'Bapa nuju angkat ka masjid, Pa. Mangga calik heula.',
				id: 'Bapak sedang pergi ke masjid, Pak. Silakan duduk dulu.',
				correct: true,
				why: '*angkat* untuk ayahmu, walau berbicara kepada orang luar (bandingkan Mamikos: "*Pun biang nuju nyondong di bumi*").'
			},
			{
				su: 'Bapa nuju mios ka masjid, Pa.',
				id: 'Bapak sedang pergi ke masjid, Pak.',
				correct: false,
				why: '*mios* adalah pergi untuk diri sendiri; ayah tetap dihormati.'
			},
			{
				su: 'Keur indit ka masjid.',
				id: 'Sedang pergi ke masjid.',
				correct: false,
				why: '*keur* dan *indit* adalah loma.'
			}
		],
		sources: ['uu-ps-mamikos-halus', 'uu-ps-suherman-2022', 'uu-ps-suwiki-tatakrama']
	},
	{
		id: 'uu-x-calik',
		prompt: { su: 'Duh, capé geuning.', id: 'Aduh, ternyata capek.' },
		context: 'Mertuamu baru tiba dan terlihat lelah. Persilakan duduk.',
		choices: [
			{
				su: 'Mangga calik heula, Mah.',
				id: 'Silakan duduk dulu, Mah.',
				correct: true,
				why: 'Tabel Wikipédia memberi *calik* dan *linggih* untuk orang lain. Catatan: tabel lain di situs ini menaruh *calik* di kolom diri sendiri.'
			},
			{
				su: 'Mangga linggih heula, Mah.',
				id: 'Silakan duduk dulu, Mah.',
				correct: true,
				why: '*linggih* untuk orang lain (Mamikos: "*Mangga linggih heula, Pa*").'
			},
			{
				su: 'Diuk heula, Mah.',
				id: 'Duduk dulu, Mah.',
				correct: false,
				why: '*diuk* adalah loma.'
			}
		],
		sources: ['uu-ps-suwiki-tatakrama', 'uu-ps-mamikos-halus']
	},
	{
		id: 'uu-x-hidep',
		prompt: {
			su: 'Hidep geus gedé, kudu bisa mandiri.',
			id: 'Kamu sudah besar, harus bisa mandiri.'
		},
		context: 'Bapa menasihatimu.',
		choices: [
			{
				su: 'Muhun, Pa. Abdi émut.',
				id: 'Iya, Pak. Saya ingat.',
				correct: true,
				why: '*émut* = ingat (lemes untuk diri sendiri dan orang lain).'
			},
			{
				su: 'Muhun, Pa. Hidep ogé kedah émut.',
				id: 'Iya, Pak. Kamu juga harus ingat.',
				correct: false,
				why: '*hidep* dipakai orang tua atau guru kepada anak (Kecap sulur, tirto); anak tidak memakainya kepada *Bapa*.'
			},
			{
				su: 'Heueuh, nyaho.',
				id: 'Iya, tahu.',
				correct: false,
				why: '*heueuh* adalah kata kasar dan *nyaho* loma; keduanya terdengar ketus.'
			}
		],
		sources: [
			'uu-ps-suwiki-sulur',
			'uu-ps-tirto-balasan',
			'uu-ps-suwiki-tatakrama',
			'gaul-mojok-iya'
		]
	}
];
