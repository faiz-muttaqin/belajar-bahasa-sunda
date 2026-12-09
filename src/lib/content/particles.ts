import type { Particle } from './types.js';

/**
 * Expressive particles (kecap panganteb, partikel fatis).
 * Examples quoted from a source keep its wording but are respelled with é/eu where
 * the source omitted diacritics. Examples marked "contoh disusun" were composed for
 * this site from the described function and need a native speaker check.
 */
export const particles: Particle[] = [
	{
		id: 'teh',
		word: 'téh',
		idEquivalent: 'tuh, itu (penanda topik), kan',
		function:
			'Menandai topik: hal yang sudah diketahui atau sedang dibicarakan. Diletakkan sesudah frasa yang menjadi topik, sebelum komentar. Tidak wajib secara tata bahasa, tetapi sangat sering dalam percakapan.',
		register: 'netral',
		examples: [
			{
				su: 'Ieu téh kopi.',
				id: 'Ini tuh kopi.',
				literal: 'ini TÉH kopi',
				note: 'Pola paling dasar: topik + *téh* + komentar.'
			},
			{
				su: 'Ujang téh nu indit ka Iowa téa?',
				id: 'Ujang itu yang pergi ke Iowa itu, kan?',
				literal: 'Ujang TÉH yang pergi ke Iowa TÉA',
				note: 'Dari Kurniawan 2013: Ujang sudah dikenal kedua penutur, jadi pakai *téh*.'
			},
			{
				su: 'Naha Ibu téh teu acan tuang?',
				id: 'Kenapa Ibu belum makan?',
				literal: 'kenapa Ibu TÉH belum makan',
				note: 'Dari Mamikos (lemes). *téh* tetap dipakai dalam bahasa halus.'
			},
			{
				su: 'Tadi soré téh, jol aya popotongan liwat ka hareupeun imah.',
				id: 'Tadi sore tuh, tiba-tiba ada mantan lewat depan rumah.',
				literal: 'tadi sore TÉH, tiba-tiba ada mantan lewat ke depan rumah',
				note: 'Dari wisatajabar: *téh* juga menempel pada keterangan waktu di awal kalimat.'
			}
		],
		pitfalls: [
			'*téh* bukan "teh" minuman. Minuman teh juga ditulis *téh* (Wiktionary mencatat pinjaman dari Melayu), jadi bedakan dari posisi: partikel selalu sesudah frasa, minuman adalah kata benda: "*Ngaleueut téh*" = minum teh.',
			'*Téh* atau *Tétéh* (huruf besar, di depan nama) = panggilan kakak perempuan, mis. "*Téh Rina*". Wiktionary mencatat arti "elder sister" ini.',
			'Jangan taruh *téh* sesudah informasi baru di akhir kalimat. Kurniawan 2013 menandai "*#Manéhna urang Amérika téh*" sebagai janggal untuk arti "Dia orang Amerika".',
			'*téa* (dengan a) berbeda: *téa* = "yang itu, yang tadi dibicarakan".'
		],
		sources: [
			'kurniawan-2013',
			'furihata-2019',
			'wiktionary-teh',
			'wisatajabar-mah-teh-tea',
			'mamikos-kalimat'
		]
	},
	{
		id: 'mah',
		word: 'mah',
		idEquivalent: 'sih, mah (Jakarta), kalau ... sih',
		function:
			'Menandai fokus atau kontras: "kalau soal X (beda dengan yang lain)". Dipakai untuk membandingkan, mengoreksi, merendah, atau menegaskan pendapat pribadi.',
		register: 'netral',
		examples: [
			{
				su: 'Lain, Ujang mah nu indit ka Ohio.',
				id: 'Bukan, kalau Ujang sih yang pergi ke Ohio.',
				literal: 'bukan, Ujang MAH yang pergi ke Ohio',
				note: 'Dari Kurniawan 2013: *mah* mengoreksi info sebelumnya.'
			},
			{
				su: 'Abdi mah asalna ti Ciamis.',
				id: 'Saya sih asalnya dari Ciamis.',
				literal: 'saya MAH asalnya dari Ciamis',
				note: 'Dari Wiktionary: "saya (berbeda dengan orang lain)".'
			},
			{
				su: 'Kamari mah panas pisan cuaca téh.',
				id: 'Kemarin sih panas sekali cuacanya.',
				literal: 'kemarin MAH panas sekali cuaca TÉH',
				note: 'Dari Mamikos: *mah* dan *téh* dalam satu kalimat.'
			},
			{
				su: 'Mun kitu mah, urang yakin pisan.',
				id: 'Kalau begitu sih, saya yakin banget.',
				literal: 'kalau begitu MAH, saya yakin sekali',
				note: 'Dari wisatajabar: *mah* sesudah anak kalimat syarat (*mun*/*lamun*).'
			}
		],
		pitfalls: [
			'*mah* bukan "mama/ibu". Kata Jakarta "mah" (Lu mah...) sebenarnya pinjaman dari Sunda dengan fungsi serupa.',
			'"*Abdi mah...*" sering terdengar merendah atau membedakan diri, bukan sekadar "saya".',
			'Menurut Gunawan dan Fauziyah 2021, *mah* modern tidak dipakai langsung sesudah kata kerja perintah.'
		],
		sources: [
			'kurniawan-2013',
			'wiktionary-mah',
			'mamikos-kalimat',
			'wisatajabar-mah-teh-tea',
			'mojok-mah-indonesia',
			'gunawan-fauziyah-2021'
		]
	},
	{
		id: 'teh-vs-mah',
		word: 'téh vs mah',
		idEquivalent: 'tuh (topik lama) vs sih (kontras/baru)',
		function:
			'Keduanya menempel di kanan frasa yang sama, tetapi *téh* menunjuk hal yang sudah diketahui bersama, sedangkan *mah* membandingkan atau mengoreksi. Furihata menyebut *téh* "topik resumtif" dan *mah* "topik kontrastif"; *mah* juga diucapkan dengan nada naik lebih tajam sebelum partikel.',
		register: 'netral',
		examples: [
			{
				su: 'Manéhna téh urang Amérika.',
				id: 'Dia (yang tadi kuceritakan) tuh orang Amerika.',
				literal: 'dia TÉH orang Amerika',
				note: 'Kurniawan 2013 (1a): merujuk orang yang sudah disebut.'
			},
			{
				su: 'Manéhna mah urang Amérika.',
				id: 'Kalau dia sih orang Amerika (beda dengan yang satunya).',
				literal: 'dia MAH orang Amerika',
				note: 'Kurniawan 2013 (1b): membandingkan dua orang asing.'
			},
			{
				su: 'Asep téh kuliah di UNY?',
				id: 'Asep tuh kuliah di UNY, kan?',
				literal: 'Asep TÉH kuliah di UNY',
				note: 'Mojok: mengonfirmasi hal yang dikira sudah diketahui.'
			},
			{
				su: 'Asep mah kuliah di UGM, lain di UNY.',
				id: 'Kalau Asep sih kuliah di UGM, bukan di UNY.',
				literal: 'Asep MAH kuliah di UGM, bukan di UNY',
				note: 'Mojok: koreksi atau kontras.'
			}
		],
		pitfalls: [
			'Kalau ragu, kalimat tanpa partikel tetap benar secara tata bahasa (Kurniawan 2013), hanya terdengar kaku.',
			'Menurut Kurniawan 2013, pembelajar mahir berbahasa ibu Indonesia bisa menguasai *téh* dan *mah* seperti penutur asli, jadi ini bisa dipelajari lewat banyak contoh.'
		],
		sources: ['kurniawan-2013', 'furihata-2019', 'mojok-partikel']
	},
	{
		id: 'tea',
		word: 'téa',
		idEquivalent: 'itu tuh, yang itu, yang tadi',
		function:
			'Memanggil kembali hal yang sudah pernah dibicarakan atau dianggap pengetahuan bersama. Dengan kata ganti orang pertama bisa bernada bangga.',
		register: 'netral',
		examples: [
			{
				su: 'Éta téa geuning, nu kamari diobrolkeun.',
				id: 'Itu tuh, yang kemarin diobrolin.',
				literal: 'itu TÉA GEUNING, yang kemarin diobrolkan',
				note: 'Dari wisatajabar.'
			},
			{
				su: 'Ngaranna buaya darat téa, hésé dipercaya.',
				id: 'Namanya juga buaya darat, susah dipercaya.',
				literal: 'namanya buaya darat TÉA, susah dipercaya',
				note: 'Dari wisatajabar: pengetahuan umum.'
			},
			{
				su: 'Aing téa atuh, urusan mawa motor mah pangjagona.',
				id: 'Aku dong, urusan bawa motor paling jago.',
				literal: 'aku TÉA ATUH, urusan bawa motor MAH paling jago',
				note: 'Dari wisatajabar: nada membanggakan diri, register kasar (*aing*).'
			}
		],
		pitfalls: [
			'*téa* beda dengan *téh*. "*Kopi téh*" = kopinya tuh; "*kopi téa*" = kopi yang itu (yang sudah kita bicarakan).'
		],
		sources: ['wisatajabar-mah-teh-tea', 'kurniawan-2013']
	},
	{
		id: 'atuh',
		word: 'atuh',
		idEquivalent: 'dong, deh, ya udah, lah',
		function:
			'Mendorong, membujuk, atau menegaskan; sering pada ajakan, perintah, dan reaksi. Wahya dkk. 2021 mencatat *atuh* sebagai fatis penegas paling sering muncul sesudah seruan (*ih atuh*, *is atuh*).',
		register: 'netral',
		examples: [
			{
				su: 'Hayu atuh urang dahar bareng!',
				id: 'Ayo dong kita makan bareng!',
				literal: 'ayo ATUH kita makan bersama',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Geura mandi atuh, geus soré kieu!',
				id: 'Cepat mandi dong, sudah sore begini!',
				literal: 'segera mandi ATUH, sudah sore begini',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Tong ngambek atuh.',
				id: 'Jangan marah dong.',
				literal: 'jangan marah ATUH',
				note: 'Dari HaiBunda.'
			},
			{
				su: 'Ih, atuh beda deui darajat mandor jeung darajat kuli mah.',
				id: 'Ih, ya beda lagi derajat mandor dengan derajat kuli.',
				literal: 'ih ATUH beda lagi derajat mandor dan derajat kuli MAH',
				note: 'Dari Wahya dkk. 2021: fatis emosi + *atuh* di awal kalimat.'
			}
		],
		pitfalls: [
			'*atuh* juga dipakai dalam kalimat lemes ("*Mangga atuh, Bu*"), jadi bukan kata kasar.',
			'Wiktionary hanya memberi glos Inggris "well, then"; padanan Indonesia "dong/deh" berasal dari HaiBunda dan contoh Mamikos.'
		],
		sources: ['wiktionary-atuh', 'mamikos-kalimat', 'haibunda-110', 'wahya-2021-fatis']
	},
	{
		id: 'euy',
		word: 'euy',
		idEquivalent: 'nih, euy, dong, woi',
		function:
			'Fatis pengungkap perasaan atau sapaan akrab. Bisa di awal, tengah, atau akhir kalimat berita; pada kalimat tanya hanya di tengah atau akhir (Wahya 2019). Sangat santai, untuk teman.',
		register: 'loma',
		examples: [
			{ su: 'Tunduh euy.', id: 'Ngantuk nih.', literal: 'ngantuk EUY', note: 'Dari HaiBunda.' },
			{
				su: 'Ih, ulah pundung, euy.',
				id: 'Ih, jangan ngambek dong.',
				literal: 'ih jangan merajuk EUY',
				note: 'Dari Wahya 2019 (data 12).'
			},
			{
				su: 'Euy, geuning euweuh manuk di dieu mah.',
				id: 'Wah, ternyata tidak ada burung di sini.',
				literal: 'EUY, GEUNING tidak ada burung di sini MAH',
				note: 'Dari Wahya 2019 (data 6): *euy* di awal.'
			},
			{
				su: 'Ah, piraku euy, budak sagedé kitu geus wani maling.',
				id: 'Ah, masa sih, anak sebesar itu sudah berani mencuri.',
				literal: 'ah masa EUY, anak sebesar itu sudah berani mencuri',
				note: 'Dari Wahya 2019 (data 4).'
			}
		],
		pitfalls: [
			'Jangan dipakai ke orang tua atau orang yang dihormati.',
			'Di media sosial "*euy*" sering ditulis sebagai ciri khas Sunda; di percakapan nyata dipakai antarteman.'
		],
		sources: ['wahya-2019-euy', 'haibunda-110']
	},
	{
		id: 'we-wae',
		word: 'wé / waé',
		idEquivalent: 'aja, saja, terus (melulu)',
		function:
			'*waé* = "saja"; *wé* adalah bentuk pendeknya yang sangat sering dalam percakapan santai. Sesudah kata kerja yang berulang, *waé* bisa berarti "terus-terusan". Sesudah *enya*: "*enya wé*" = iya deh.',
		register: 'netral',
		examples: [
			{
				su: 'Kumaha anjeun wé.',
				id: 'Terserah kamu aja.',
				literal: 'bagaimana kamu WÉ',
				note: 'Dari HaiBunda (ditulis "*weh*").'
			},
			{
				su: 'Ka ditu ka dieu waé.',
				id: 'Ke sana ke sini melulu.',
				literal: 'ke sana ke sini WAÉ',
				note: 'Dari Mamikos: "terus-terusan".'
			},
			{
				su: 'Enya wé, bener ceuk bapa ogé.',
				id: 'Iya deh, benar kata bapak juga.',
				literal: 'iya WÉ, benar kata bapak juga',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Ieu mah ngan ngabéjaan wé.',
				id: 'Ini cuma ngasih tahu aja.',
				literal: 'ini MAH cuma memberi tahu WÉ',
				note: 'Dari wisatajabar.'
			}
		],
		pitfalls: [
			'Ejaan beragam: *wé*, *weh*, *waé*, *wae*, *bae* (Wahya 2021: "*balik bae*"). Semuanya varian kata yang sama.',
			'Bentuk lemes yang dianjurkan biasanya "*waé*"; "*wé*" terasa sangat santai (pengetahuan umum, perlu cek).'
		],
		sources: ['haibunda-110', 'mamikos-kalimat', 'wisatajabar-mah-teh-tea', 'wahya-2021-fatis']
	},
	{
		id: 'da',
		word: 'da',
		idEquivalent: 'soalnya, kan, habis (alasan)',
		function:
			'Memberi alasan atau pembelaan, sering bernada "ya mau gimana lagi". Biasanya di awal klausa alasan.',
		register: 'netral',
		examples: [
			{
				su: 'Kuring da teu nyaho.',
				id: 'Saya kan nggak tahu.',
				literal: 'saya DA tidak tahu',
				note: 'Contoh disusun dari contoh Indonesia di Mojok ("Aku da nggak tahu juga"). Perlu cek penutur asli.'
			},
			{
				su: 'Ulah dicarékan, da manéhna mah masih budak.',
				id: 'Jangan dimarahi, soalnya dia masih anak-anak.',
				literal: 'jangan dimarahi, DA dia MAH masih anak',
				note: 'Contoh disusun dari pengetahuan umum; perlu cek.'
			},
			{
				su: 'Da kumaha deui atuh.',
				id: 'Ya mau gimana lagi.',
				literal: 'DA bagaimana lagi ATUH',
				note: 'Ungkapan umum; tidak ditemukan di sumber yang dibaca.'
			}
		],
		pitfalls: [
			'Mojok hanya menyebut *da* tanpa definisi. Fungsi di atas berdasar pengetahuan umum dan harus dicek penutur asli.',
			'Jangan samakan dengan "dan" atau "di".'
		],
		sources: ['mojok-partikel']
	},
	{
		id: 'geuning',
		word: 'geuning',
		idEquivalent: 'ternyata, lho, kok',
		function:
			'Menyatakan heran atau baru menyadari sesuatu: "ternyata". Juga dipakai untuk mengingatkan hal yang jelas ("tuh kan").',
		register: 'netral',
		examples: [
			{
				su: 'Euy, geuning euweuh manuk di dieu mah.',
				id: 'Wah, ternyata tidak ada burung di sini.',
				literal: 'EUY, GEUNING tidak ada burung di sini MAH',
				note: 'Dari Wahya 2019.'
			},
			{
				su: 'Éta téa geuning, nu kamari diobrolkeun.',
				id: 'Itu lho, yang kemarin diobrolin.',
				literal: 'itu TÉA GEUNING, yang kemarin diobrolkan',
				note: 'Dari wisatajabar.'
			},
			{
				su: 'Geuning bisa basa Sunda!',
				id: 'Lho, ternyata bisa bahasa Sunda!',
				literal: 'GEUNING bisa bahasa Sunda',
				note: 'Contoh disusun; perlu cek penutur asli.'
			}
		],
		pitfalls: ['Wiktionary menggolongkannya sebagai interjeksi ("look! apparently, indeed").'],
		sources: ['wiktionary-geuning', 'wahya-2019-euy', 'wisatajabar-mah-teh-tea']
	},
	{
		id: 'nya-tag',
		word: 'nya (akhir kalimat)',
		idEquivalent: 'ya',
		function:
			'Penanda minta persetujuan atau pengingat di akhir kalimat, sama seperti "ya" dalam bahasa Indonesia. Aman untuk loma dan lemes.',
		register: 'netral',
		examples: [
			{
				su: 'Engké soré urang tepang deui, nya.',
				id: 'Nanti sore kita bertemu lagi, ya.',
				literal: 'nanti sore kita bertemu lagi NYA',
				note: 'Dari Mamikos (lemes).'
			},
			{
				su: 'Tong hilap nya.',
				id: 'Jangan lupa ya.',
				literal: 'jangan lupa NYA',
				note: 'Dari HaiBunda.'
			},
			{ su: 'Tipayun nya!', id: 'Duluan ya!', literal: 'duluan NYA', note: 'Dari HaiBunda.' }
		],
		pitfalls: [
			'*nya* (partikel) berbeda dari akhiran -na (milik): "*imahna*" = rumahnya. Bahasa Indonesia "rumahnya" diterjemahkan -na, bukan *nya*.',
			'Varian "*nyah*" diminta dalam daftar riset tetapi tidak ditemukan di sumber yang dibaca; perlu cek apakah itu varian dialek atau salah ketik.'
		],
		sources: ['mamikos-kalimat', 'haibunda-110']
	},
	{
		id: 'nya-awal',
		word: 'nya (awal kalimat)',
		idEquivalent: 'ya sudah, ya',
		function:
			'Fatis penegas di awal kalimat, sering sesudah seruan "ah": tanda menerima atau memutuskan.',
		register: 'netral',
		examples: [
			{
				su: 'Ah, nya balik bae.',
				id: 'Ah, ya pulang saja.',
				literal: 'ah NYA pulang saja',
				note: 'Dari Wahya dkk. 2021 (data 11).'
			},
			{
				su: 'Ah, nya jig bae sampéan sorangan.',
				id: 'Ah, ya silakan saja sendirian.',
				literal: 'ah NYA pergilah saja kamu sendiri',
				note: 'Dari Wahya dkk. 2021 (data 7).'
			},
			{
				su: 'Nya geus atuh.',
				id: 'Ya sudah deh.',
				literal: 'NYA sudah ATUH',
				note: 'Ungkapan umum, contoh disusun; perlu cek.'
			}
		],
		sources: ['wahya-2021-fatis']
	},
	{
		id: 'ari',
		word: 'ari / dupi',
		idEquivalent: 'kalau (soal), adapun',
		function:
			'Membuka topik atau pertanyaan: "*Ari X ...*" = "Kalau X, ...". *dupi* adalah bentuk lemesnya. Juga bisa berarti "kalau/jika".',
		register: 'netral',
		examples: [
			{
				su: 'Ari éta téh naon?',
				id: 'Kalau itu apaan?',
				literal: 'ARI itu TÉH apa',
				note: 'Dari HaiBunda.'
			},
			{
				su: 'Dupi padamelan anjeun téh naon?',
				id: 'Kalau pekerjaan Anda itu apa?',
				literal: 'DUPI pekerjaan Anda TÉH apa',
				note: 'Dari Mamikos (lemes).'
			},
			{
				su: 'Ari ka sawah mah kudu bebekelan.',
				id: 'Kalau ke sawah harus bawa bekal.',
				literal: 'ARI ke sawah MAH harus berbekal',
				note: 'Dari Wahya 2019 (data 7), ejaan disesuaikan.'
			}
		],
		pitfalls: [
			'Wikipedia menyebut *dupi* (sopan) dan *ari* sebagai pembuka pertanyaan ya/tidak. Tabel Arifin 2016 memberi *ari* = *dupi* = "jika".'
		],
		sources: [
			'wikipedia-sundanese',
			'haibunda-110',
			'mamikos-kalimat',
			'arifin-2016-undak-usuk',
			'wahya-2019-euy'
		]
	},
	{
		id: 'ketang',
		word: 'kétang',
		idEquivalent: 'eh, nggak jadi; eh ralat; deng',
		function:
			'Mengoreksi atau menarik kembali ucapan sendiri, mirip "eh, salah deng" atau "eh, nggak ding" dalam bahasa gaul.',
		register: 'loma',
		examples: [
			{
				su: 'Isukan kuring ka dinya. Eh, pagéto kétang.',
				id: 'Besok saya ke situ. Eh, lusa deng.',
				literal: 'besok saya ke situ. eh, lusa KÉTANG',
				note: 'Contoh disusun dari pengetahuan umum; perlu cek penutur asli.'
			},
			{
				su: 'Kuring nu ngajemput. Ulah kétang, motor keur di bengkel.',
				id: 'Saya yang jemput. Eh nggak jadi deh, motornya lagi di bengkel.',
				literal: 'saya yang menjemput. jangan KÉTANG, motor sedang di bengkel',
				note: 'Contoh disusun; perlu cek.'
			}
		],
		pitfalls: [
			'Tidak ditemukan definisi *kétang* di sumber yang berhasil dibaca (pencarian khusus juga gagal). Seluruh entri ini dari pengetahuan umum dan wajib dicek penutur asli.'
		],
		sources: ['haibunda-110']
	},
	{
		id: 'pisan',
		word: 'pisan',
		idEquivalent: 'sekali, banget',
		function:
			'Penguat sesudah kata sifat atau kata kerja: "*X pisan*" = "X sekali". Netral, dipakai di semua tingkat.',
		register: 'netral',
		examples: [
			{
				su: 'Geulis pisan.',
				id: 'Cantik sekali.',
				literal: 'cantik PISAN',
				note: 'Dari HaiBunda.'
			},
			{
				su: 'Tadi di jalan loba pisan macétna.',
				id: 'Tadi di jalan banyak sekali macetnya.',
				literal: 'tadi di jalan banyak PISAN macetnya',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Hatur nuhun pisan.',
				id: 'Terima kasih banyak.',
				literal: 'terima kasih PISAN',
				note: 'Ungkapan umum.'
			}
		],
		pitfalls: [
			'Posisi *pisan* sesudah kata yang dikuatkan, bukan sebelum (beda dengan "sangat" di Indonesia).',
			'"*mani*" atau "*meni*" di depan kata sifat juga menguatkan: "*mani capé pisan*" (Mamikos).'
		],
		sources: ['haibunda-110', 'mamikos-kalimat']
	},
	{
		id: 'teuing',
		word: 'teuing',
		idEquivalent: 'terlalu; (sendirian) entah',
		function:
			'Sesudah kata sifat berarti "terlalu": *mahal teuing* = terlalu mahal. Diucapkan sendiri ("*Teuing*!") berarti "entah/nggak tahu".',
		register: 'netral',
		examples: [
			{
				su: 'Mahal teuing.',
				id: 'Terlalu mahal.',
				literal: 'mahal TEUING',
				note: 'Dari Wikivoyage.'
			},
			{
				su: 'Ulah ngomong tarik teuing.',
				id: 'Jangan bicara terlalu keras.',
				literal: 'jangan bicara keras TEUING',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Karunya teuing.',
				id: 'Kasihan banget.',
				literal: 'kasihan TEUING',
				note: 'Dari HaiBunda.'
			}
		],
		pitfalls: ['Arti "entah" berasal dari pengetahuan umum; tidak tercatat di sumber yang dibaca.'],
		sources: ['wikivoyage-sunda', 'mamikos-kalimat', 'haibunda-110']
	},
	{
		id: 'deui',
		word: 'deui',
		idEquivalent: 'lagi',
		function: 'Berarti "lagi" (mengulang atau menambah). Sesudah kata kerja atau keterangan.',
		register: 'netral',
		examples: [
			{
				su: 'Iraha anjeun badé sumping deui ka dieu?',
				id: 'Kapan Anda mau datang lagi ke sini?',
				literal: 'kapan Anda mau datang DEUI ke sini',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Sakedap deui.',
				id: 'Sebentar lagi.',
				literal: 'sebentar DEUI',
				note: 'Dari HaiBunda.'
			},
			{
				su: 'Saeutik deui pisan, euy!',
				id: 'Sedikit lagi!',
				literal: 'sedikit DEUI PISAN EUY',
				note: 'Dari Wahya 2019 (data 18).'
			}
		],
		sources: ['mamikos-kalimat', 'haibunda-110', 'wahya-2019-euy']
	},
	{
		id: 'meureun',
		word: 'meureun',
		idEquivalent: 'mungkin, barangkali, kali',
		function: 'Menyatakan dugaan. Bentuk lemesnya *panginten*.',
		register: 'loma',
		examples: [
			{
				su: 'Ah, meureun bae rusuh teuing, euy!',
				id: 'Ah, mungkin saja terlalu terburu-buru!',
				literal: 'ah MEUREUN saja terburu-buru TEUING EUY',
				note: 'Dari Wahya 2019 (data 19).'
			},
			{
				su: 'Panginten nuju di jalan.',
				id: 'Mungkin sedang di jalan.',
				literal: 'mungkin (lemes) sedang di jalan',
				note: 'Contoh disusun memakai *panginten* dari tabel Arifin 2016.'
			}
		],
		sources: ['wahya-2019-euy', 'arifin-2016-undak-usuk']
	},
	{
		id: 'sok',
		word: 'sok',
		idEquivalent: '(1) suka, sering; (2) silakan, ayo',
		function:
			'Dua fungsi: sebelum kata kerja berarti kebiasaan ("sering, suka"); di awal kalimat berarti mempersilakan ("*sok atuh*" = silakan dong).',
		register: 'netral',
		examples: [
			{
				su: 'Indung kuring sok ngambek.',
				id: 'Ibu saya suka marah.',
				literal: 'ibu saya SOK marah',
				note: 'Diadaptasi dari Wahya 2019 (data 8, "*indung dewek sok ngambek*").'
			},
			{
				su: 'Sok atuh cobi ku anjeun dibaca heula.',
				id: 'Silakan coba oleh Anda dibaca dulu.',
				literal: 'SOK ATUH coba oleh Anda dibaca dulu',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Tong sok api-api.',
				id: 'Jangan suka pura-pura.',
				literal: 'jangan SOK pura-pura',
				note: 'Dari HaiBunda.'
			}
		],
		pitfalls: [
			'"*sok*" Sunda bukan "*sok* (sombong)" dalam bahasa Indonesia gaul. "*Tong sok...*" = jangan suka/sering...'
		],
		sources: ['wahya-2019-euy', 'mamikos-kalimat', 'haibunda-110']
	},
	{
		id: 'mangga',
		word: 'mangga',
		idEquivalent: 'silakan; ya, baik (setuju); mari (pamit)',
		function:
			'Kata sopan serbaguna: mempersilakan, menyetujui permintaan, atau pamit ("*Mangga, abdi tipayun*"). Tabel Arifin mencatat *mangga* sebagai lemes dari *geura*/*pék*/*heug*.',
		register: 'lemes',
		examples: [
			{
				su: 'Mangga ieu caina dileueut heula.',
				id: 'Silakan ini airnya diminum dulu.',
				literal: 'MANGGA ini airnya diminum dulu',
				note: 'Dari detikJabar.'
			},
			{
				su: 'Mangga calik heula di dieu.',
				id: 'Silakan duduk dulu di sini.',
				literal: 'MANGGA duduk dulu di sini',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Mangga atuh ditambih sanguna.',
				id: 'Silakan dong ditambah nasinya.',
				literal: 'MANGGA ATUH ditambah nasinya',
				note: 'Dari detikJabar.'
			}
		],
		pitfalls: [
			'*mangga* bukan buah *mangga* (buah *mangga* = buah "*mangga*" juga di Sunda, konteks yang membedakan).',
			'Jawaban atas "*Punten*" biasanya "*Mangga*".'
		],
		sources: ['detik-lemes-30', 'mamikos-kalimat', 'arifin-2016-undak-usuk']
	},
	{
		id: 'hayu',
		word: 'hayu / yu',
		idEquivalent: 'ayo, yuk',
		function: 'Ajakan. "*Hayu*" di awal, "*yu*" (pendek) sering di akhir.',
		register: 'netral',
		examples: [
			{
				su: 'Hayu urang milarian inuman anu seger.',
				id: 'Ayo kita mencari minuman yang segar.',
				literal: 'HAYU kita mencari minuman yang segar',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Gun, balik yu, euy!',
				id: 'Gun, pulang yuk!',
				literal: 'Gun, pulang YU EUY',
				note: 'Dikutip Wahya 2019 dari penelitian sebelumnya.'
			}
		],
		sources: ['mamikos-kalimat', 'wahya-2019-euy']
	},
	{
		id: 'heula',
		word: 'heula',
		idEquivalent: 'dulu',
		function:
			'Sesudah kata kerja: "lakukan dulu". Membuat perintah dan tawaran terdengar lebih lembut.',
		register: 'netral',
		examples: [
			{
				su: 'Gentos heula acukna, bilih tiris.',
				id: 'Ganti dulu bajunya, takut kedinginan.',
				literal: 'ganti HEULA bajunya, takut kedinginan',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Mangga dileueut heula cikopina.',
				id: 'Silakan diminum dulu kopinya.',
				literal: 'silakan diminum HEULA kopinya',
				note: 'Dari Mamikos.'
			}
		],
		sources: ['mamikos-kalimat']
	},
	{
		id: 'cing',
		word: 'cing / cik',
		idEquivalent: 'coba, tolong',
		function: 'Pembuka permintaan atau perintah halus: "coba...". Lemes: *cobi* (Arifin 2016).',
		register: 'loma',
		examples: [
			{
				su: 'Cing atuh candakkeun baskom anu di dapur.',
				id: 'Coba tolong ambilkan baskom yang di dapur.',
				literal: 'CING ATUH ambilkan baskom yang di dapur',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Cik atuh ulah ngahésékeun batur waé.',
				id: 'Coba dong jangan menyusahkan orang lain terus.',
				literal: 'CIK ATUH jangan menyusahkan orang WAÉ',
				note: 'Dari Mamikos.'
			}
		],
		sources: ['mamikos-kalimat', 'arifin-2016-undak-usuk']
	},
	{
		id: 'kapan',
		word: 'kapan',
		idEquivalent: 'kan, bukankah',
		function:
			'Mengingatkan hal yang seharusnya sudah diketahui lawan bicara: "*Kapan...*" = "Kan...". Bukan kata tanya waktu (itu *iraha*).',
		register: 'netral',
		examples: [
			{
				su: 'Kapan kamari geus dibéjaan.',
				id: 'Kan kemarin sudah dikasih tahu.',
				literal: 'KAPAN kemarin sudah diberi tahu',
				note: 'Contoh disusun dari pengetahuan umum; perlu cek.'
			},
			{
				su: 'Kapan kuring mah sok datang mimiti.',
				id: 'Kan saya biasanya datang duluan.',
				literal: 'KAPAN saya MAH SOK datang pertama',
				note: 'Contoh disusun; perlu cek.'
			}
		],
		pitfalls: [
			'Jebakan besar: "*kapan*" Sunda = "kan", sedangkan "kapan?" Indonesia = "*iraha*?" dalam Sunda.',
			'Tidak ditemukan di sumber yang dibaca; arti dari pengetahuan umum.'
		],
		sources: ['haibunda-110']
	},
	{
		id: 'lah',
		word: 'lah',
		idEquivalent: 'lah, deh',
		function:
			'Penegas ringan atau pasrah, dipakai mirip "lah" Indonesia, sering di akhir ("*Nya enggeus lah*"). Kemungkinan pengaruh bahasa Indonesia.',
		register: 'loma',
		examples: [
			{
				su: 'Nya enggeus lah.',
				id: 'Ya sudahlah.',
				literal: 'ya sudah LAH',
				note: 'Contoh disusun; perlu cek.'
			}
		],
		pitfalls: [
			'Tidak ditemukan di sumber yang dibaca. Penutur asli mungkin lebih memilih *atuh* atau *wé*. Wajib dicek.'
		],
		sources: ['wahya-2021-fatis']
	},
	{
		id: 'heg-tuluy',
		word: 'heug / tuluy',
		idEquivalent: 'silakan / lalu, terus',
		function:
			'*heug* (juga *seug*, *pék*) = silakan, mempersilakan secara loma; lemesnya *mangga*. *tuluy* = lalu, kemudian (lemes: *teras*, *lajeng*), penting saat bercerita urutan kejadian.',
		register: 'loma',
		examples: [
			{
				su: 'Pék candak buku nu éta di méja!',
				id: 'Silakan ambil buku yang itu di meja!',
				literal: 'PÉK ambil buku yang itu di meja',
				note: 'Dari Mamikos (*pék*, sejenis *heug*).'
			},
			{
				su: 'Kuring dahar, tuluy saré.',
				id: 'Saya makan, lalu tidur.',
				literal: 'saya makan, TULUY tidur',
				note: 'Contoh disusun; kata *tuluy* dan padanan lemesnya dari Arifin 2016.'
			},
			{
				su: 'Ti dieu lempeng, teras mengkol ka kénca.',
				id: 'Dari sini lurus, terus belok ke kiri.',
				literal: 'dari sini lurus, TERAS belok ke kiri',
				note: 'Contoh disusun memakai *teras* (lemes).'
			}
		],
		pitfalls: [
			'Arifin 2016 menulis "*heug*, *seug*" dan "*geura*, *pek*, *heg*" sebagai loma untuk *mangga*. Ejaan *heg*/*heug* beragam.'
		],
		sources: ['arifin-2016-undak-usuk', 'mamikos-kalimat']
	},
	{
		id: 'oge',
		word: 'ogé',
		idEquivalent: 'juga',
		function:
			'Berarti "juga", sesudah kata yang dirujuk. Juga termasuk kecap panganteb menurut beberapa daftar sekolah.',
		register: 'netral',
		examples: [
			{
				su: 'Enya wé, bener ceuk bapa ogé.',
				id: 'Iya deh, benar kata bapak juga.',
				literal: 'iya WÉ, benar kata bapak OGÉ',
				note: 'Dari Mamikos.'
			},
			{
				su: 'Kuring ogé panggih jeung bulé.',
				id: 'Saya juga bertemu orang bule.',
				literal: 'saya OGÉ bertemu dengan bule',
				note: 'Diadaptasi dari Kurniawan 2013 (1b).'
			}
		],
		sources: ['mamikos-kalimat', 'kurniawan-2013']
	},
	{
		id: 'seruan',
		word: 'ah, ih, beu, is, euh, leuh, duh',
		idEquivalent: 'ah, ih, wah, aduh, oh',
		function:
			'Fatis pengungkap emosi di awal kalimat. Wahya dkk. 2021 menemukan pola seruan + penegas: "*ah, nya*", "*ih, atuh*", "*is, enya*", "*beu, atuh*".',
		register: 'loma',
		examples: [
			{
				su: 'Beu, nya pantes pisan jalma-jalma di dieu karuru kabéh.',
				id: 'Wah, pantas sekali orang-orang di sini kurus-kurus semua.',
				literal: 'BEU, NYA pantas sekali orang-orang di sini kurus semua',
				note: 'Dari Wahya dkk. 2021 (data 5).'
			},
			{
				su: 'Euh, enya, ayeuna mah kula inget.',
				id: 'Oh, iya, sekarang aku ingat.',
				literal: 'EUH, iya, sekarang MAH aku ingat',
				note: 'Dari Wahya dkk. 2021 (data 20).'
			},
			{
				su: 'Leuh, hanjakal teu keuna!',
				id: 'Aduh, sayang tidak kena!',
				literal: 'LEUH, sayang tidak kena',
				note: 'Dari Wahya 2019 (data 18).'
			}
		],
		sources: ['wahya-2021-fatis', 'wahya-2019-euy']
	}
];
