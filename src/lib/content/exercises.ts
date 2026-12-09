import type { ReplyExercise } from './types.js';

/**
 * "Understand and reply" items. Prompts and replies were composed for this site
 * from the cited vocabulary, speech-level tables and particle descriptions.
 */
export const replyExercises: ReplyExercise[] = [
	{
		id: 'ex-damang',
		prompt: { su: 'Kumaha damang, Néng?', id: 'Apa kabar, Neng?' },
		context: 'Ibu tetangga yang lebih tua menyapamu.',
		choices: [
			{
				su: 'Pangéstu, Bu. Ibu kumaha, damang?',
				id: 'Baik, Bu. Ibu bagaimana, sehat?',
				correct: true,
				why: '*Pangéstu* untuk diri sendiri, *damang* untuk orang lain, lalu bertanya balik.'
			},
			{
				su: 'Damang pisan abdi mah, Bu.',
				id: 'Saya sehat sekali, Bu.',
				correct: false,
				why: '*damang* adalah lemes *keur batur*; untuk diri sendiri yang tepat *pangéstu* (meski dalam praktik terdengar juga).'
			},
			{
				su: 'Cageur, manéh kumaha?',
				id: 'Sehat, kamu gimana?',
				correct: false,
				why: 'Register loma dan *manéh* tidak sopan untuk orang tua.'
			}
		],
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30']
	},
	{
		id: 'ex-angkat',
		prompt: { su: 'Badé angkat ka mana?', id: 'Mau pergi ke mana?' },
		context: 'Bapak di warung bertanya saat kamu lewat.',
		choices: [
			{
				su: 'Badé ka pasar, Pa.',
				id: 'Mau ke pasar, Pak.',
				correct: true,
				why: 'Lemes dan tidak memakai *angkat* untuk diri sendiri.'
			},
			{
				su: 'Abdi badé angkat ka pasar.',
				id: 'Saya mau pergi ke pasar.',
				correct: false,
				why: '*angkat* adalah lemes *keur batur*; jangan dipakai untuk diri sendiri.'
			},
			{
				su: 'Rék ka pasar.',
				id: 'Mau ke pasar.',
				correct: false,
				why: 'Maknanya benar tetapi *rék* adalah loma, kurang sopan ke orang tua.'
			}
		],
		sources: ['arifin-2016-undak-usuk', 'mamikos-kalimat']
	},
	{
		id: 'ex-ieu-teh',
		prompt: { su: 'Ieu téh naon?', id: 'Ini tuh apa?' },
		context: 'Temanmu menunjuk gelas di meja.',
		choices: [
			{
				su: 'Éta téh kopi.',
				id: 'Itu tuh kopi.',
				correct: true,
				why: '*téh* di sini partikel topik, bukan minuman teh.'
			},
			{
				su: 'Lain, éta mah lain téh.',
				id: 'Bukan, itu sih bukan teh.',
				correct: false,
				why: 'Salah paham: penanya tidak bertanya apakah itu teh. "*Ieu téh*" = "ini tuh".'
			},
			{
				su: 'Muhun, téh manis.',
				id: 'Iya, teh manis.',
				correct: false,
				why: 'Menjawab seolah ditanya "ini teh?", padahal pertanyaannya "ini apa?".'
			}
		],
		sources: ['kurniawan-2013', 'wiktionary-teh', 'furihata-2019']
	},
	{
		id: 'ex-teh-kakak',
		prompt: { su: 'Téh, badé ngaleueut téh?', id: 'Kak, mau minum teh?' },
		context: 'Adik menawarimu minum. Kamu perempuan dan lebih tua.',
		choices: [
			{
				su: 'Mangga, hatur nuhun.',
				id: 'Boleh, terima kasih.',
				correct: true,
				why: '*Téh* pertama = panggilan kakak perempuan, *téh* kedua = minuman.'
			},
			{
				su: 'Naon téh?',
				id: 'Apa sih?',
				correct: false,
				why: 'Tidak menanggapi tawaran; dua kata *téh* di prompt jelas dari posisinya.'
			},
			{
				su: 'Embung, kuring lain téh.',
				id: 'Nggak mau, aku bukan teh.',
				correct: false,
				why: 'Salah tangkap panggilan *Téh* sebagai minuman.'
			}
		],
		sources: ['wiktionary-teh']
	},
	{
		id: 'ex-mah-koreksi',
		prompt: { su: 'Ujang téh nu indit ka Iowa téa?', id: 'Ujang itu yang pergi ke Iowa itu, kan?' },
		context: 'Kamu tahu Ujang sebenarnya pergi ke Ohio.',
		choices: [
			{
				su: 'Lain, Ujang mah nu indit ka Ohio.',
				id: 'Bukan, kalau Ujang sih yang ke Ohio.',
				correct: true,
				why: 'Mengoreksi memakai *mah*, sesuai contoh Kurniawan 2013.'
			},
			{
				su: 'Lain, Ujang téh nu indit ka Ohio.',
				id: 'Bukan, Ujang tuh yang ke Ohio.',
				correct: false,
				why: 'Bisa dimengerti, tetapi koreksi atau kontras lebih tepat dengan *mah*.'
			},
			{
				su: 'Enya, ka Iowa.',
				id: 'Iya, ke Iowa.',
				correct: false,
				why: 'Isinya salah menurut konteks.'
			}
		],
		sources: ['kurniawan-2013']
	},
	{
		id: 'ex-tuang',
		prompt: { su: 'Parantos tuang, Bu?', id: 'Sudah makan, Bu?' },
		context: 'Kamu bertanya ke ibu kos; dia balik bertanya "Néng parantos?"',
		choices: [
			{
				su: 'Parantos, Bu. Abdi tadi tos neda.',
				id: 'Sudah, Bu. Saya tadi sudah makan.',
				correct: true,
				why: '*neda* untuk diri sendiri.'
			},
			{
				su: 'Parantos, Bu. Abdi tadi tos tuang.',
				id: 'Sudah, Bu. Saya tadi sudah makan.',
				correct: false,
				why: '*tuang* adalah lemes untuk orang lain, terdengar meninggikan diri sendiri.'
			},
			{
				su: 'Geus, tadi dahar.',
				id: 'Sudah, tadi makan.',
				correct: false,
				why: 'Loma, kurang sopan ke ibu kos.'
			}
		],
		sources: ['arifin-2016-undak-usuk', 'detik-lemes-30', 'wikipedia-sundanese']
	},
	{
		id: 'ex-sabaraha',
		prompt: { su: 'Dua puluh rébu sakilo, Néng.', id: 'Dua puluh ribu sekilo, Neng.' },
		context: 'Di pasar, kamu merasa harganya mahal.',
		choices: [
			{
				su: 'Awis teuing atuh, Bu. Lima welas nya?',
				id: 'Kemahalan dong, Bu. Lima belas ya?',
				correct: true,
				why: 'Menawar dengan sopan; *teuing* = terlalu, *atuh* melunakkan.'
			},
			{
				su: 'Mahal pisan, sia!',
				id: 'Mahal banget, lu!',
				correct: false,
				why: '*sia* adalah kasar, menyinggung.'
			},
			{
				su: 'Mirah pisan, Bu.',
				id: 'Murah sekali, Bu.',
				correct: false,
				why: 'Maknanya terbalik dari maksudmu.'
			}
		],
		sources: ['wikivoyage-sunda', 'arifin-2016-undak-usuk', 'wikipedia-sundanese']
	},
	{
		id: 'ex-punten',
		prompt: { su: 'Punten...', id: 'Permisi...' },
		context: 'Ada yang mengetuk pintu rumahmu.',
		choices: [
			{ su: 'Mangga!', id: 'Silakan!', correct: true, why: 'Jawaban standar untuk *punten*.' },
			{
				su: 'Hapunten.',
				id: 'Maaf.',
				correct: false,
				why: 'Itu permintaan maaf, bukan jawaban salam.'
			},
			{
				su: 'Sami-sami.',
				id: 'Sama-sama.',
				correct: false,
				why: 'Jawaban untuk terima kasih, bukan untuk *punten*.'
			}
		],
		sources: ['wikivoyage-sunda', 'detik-lemes-30']
	},
	{
		id: 'ex-sampurasun',
		prompt: { su: 'Sampurasun!', id: 'Permisi! (salam bertamu)' },
		context: 'Tamu datang ke rumah.',
		choices: [
			{ su: 'Rampés!', id: 'Silakan!', correct: true, why: 'Pasangan tradisional *sampurasun*.' },
			{
				su: 'Wilujeng wengi.',
				id: 'Selamat malam.',
				correct: false,
				why: 'Salam waktu, bukan jawaban *sampurasun*.'
			},
			{ su: 'Naon?', id: 'Apa?', correct: false, why: 'Kasar dan tidak menjawab salam.' }
		],
		sources: ['wikivoyage-sunda', 'arifin-2016-undak-usuk']
	},
	{
		id: 'ex-euy',
		prompt: { su: 'Tunduh euy.', id: 'Ngantuk nih.' },
		context: 'Teman sekelas mengeluh di kelas siang.',
		choices: [
			{
				su: 'Sarua, kuring ogé tunduh.',
				id: 'Sama, aku juga ngantuk.',
				correct: true,
				why: 'Loma, menanggapi isi keluhan.'
			},
			{
				su: 'Saha éta Euy?',
				id: 'Siapa itu Euy?',
				correct: false,
				why: '*euy* bukan nama orang, hanya partikel rasa.'
			},
			{
				su: 'Hapunten, abdi teu uninga.',
				id: 'Maaf, saya tidak tahu.',
				correct: false,
				why: 'Terlalu lemes dan tidak nyambung.'
			}
		],
		sources: ['wahya-2019-euy', 'haibunda-110']
	},
	{
		id: 'ex-kapan',
		prompt: { su: 'Kapan kamari geus dibéjaan.', id: 'Kan kemarin sudah dikasih tahu.' },
		context: 'Temanmu kesal karena kamu lupa jadwal.',
		choices: [
			{
				su: 'Hampura, kuring poho.',
				id: 'Maaf, aku lupa.',
				correct: true,
				why: '*kapan* = "kan", jadi ini teguran, bukan pertanyaan.'
			},
			{
				su: 'Kamari.',
				id: 'Kemarin.',
				correct: false,
				why: 'Mengira *kapan* = "kapan?" seperti bahasa Indonesia.'
			},
			{ su: 'Isukan.', id: 'Besok.', correct: false, why: 'Mengira kalimat itu pertanyaan waktu.' }
		],
		sources: ['haibunda-110']
	},
	{
		id: 'ex-ari',
		prompt: { su: 'Ari manéh asli mana?', id: 'Kalau kamu asli mana?' },
		context: 'Teman baru seumuran bertanya.',
		choices: [
			{
				su: 'Urang mah ti Bekasi.',
				id: 'Kalau aku sih dari Bekasi.',
				correct: true,
				why: '*mah* membedakan diri dari asal temanmu; register loma cocok.'
			},
			{
				su: 'Abdi mah ti Bekasi.',
				id: 'Saya sih dari Bekasi.',
				correct: true,
				why: 'Benar juga; sedikit lebih sopan, tetap wajar.'
			},
			{
				su: 'Ari kuring.',
				id: 'Kalau aku.',
				correct: false,
				why: 'Mengulang *ari* tanpa menjawab.'
			}
		],
		sources: ['wiktionary-mah', 'haibunda-110', 'wikipedia-sundanese']
	},
	{
		id: 'ex-hayu',
		prompt: { su: 'Hayu atuh urang dahar bareng!', id: 'Ayo dong kita makan bareng!' },
		context: 'Teman kantor mengajak makan siang.',
		choices: [
			{
				su: 'Hayu! Ka mana?',
				id: 'Ayo! Ke mana?',
				correct: true,
				why: 'Menerima ajakan dengan register yang sama.'
			},
			{
				su: 'Engké heula, kuring keur digawé.',
				id: 'Nanti dulu, aku lagi kerja.',
				correct: true,
				why: 'Menolak halus; *keur* = sedang.'
			},
			{
				su: 'Atuh saha?',
				id: 'Dong siapa?',
				correct: false,
				why: '*atuh* bukan kata yang bisa ditanyakan; tidak nyambung.'
			}
		],
		sources: ['mamikos-kalimat', 'wiktionary-atuh']
	},
	{
		id: 'ex-ulah',
		prompt: {
			su: 'Ulah poho mawa payung, bisi hujan.',
			id: 'Jangan lupa bawa payung, takut hujan.'
		},
		context: 'Ibumu berpesan sebelum kamu berangkat.',
		choices: [
			{ su: 'Muhun, Mah.', id: 'Iya, Ma.', correct: true, why: 'Menyanggupi dengan sopan.' },
			{
				su: 'Moal hujan, Mah.',
				id: 'Nggak bakal hujan, Ma.',
				correct: true,
				why: 'Bisa diterima sebagai jawaban santai ke ibu sendiri; *moal* = tidak akan.'
			},
			{
				su: 'Payung téh naon?',
				id: 'Payung tuh apa?',
				correct: false,
				why: '*payung* sama dengan bahasa Indonesia.'
			}
		],
		sources: ['mamikos-kalimat', 'wikipedia-sundanese']
	},
	{
		id: 'ex-nuju-naon',
		prompt: { su: 'Nuju naon, Jang?', id: 'Sedang apa, Nak?' },
		context: 'Kakek bertanya ke cucu laki-laki.',
		choices: [
			{
				su: 'Nuju diajar, Ki.',
				id: 'Sedang belajar, Kek.',
				correct: true,
				why: 'Memakai *nuju* (lemes) ke kakek.'
			},
			{
				su: 'Keur diajar.',
				id: 'Lagi belajar.',
				correct: false,
				why: 'Maknanya benar, tetapi *keur* adalah loma; ke kakek lebih pantas *nuju*.'
			},
			{ su: 'Naon nuju?', id: 'Apa sedang?', correct: false, why: 'Hanya membalik kata tanya.' }
		],
		sources: ['haibunda-110', 'arifin-2016-undak-usuk']
	},
	{
		id: 'ex-geuning',
		prompt: { su: 'Geuning bisa basa Sunda!', id: 'Lho, ternyata bisa bahasa Sunda!' },
		context: 'Orang Sunda kaget mendengarmu bicara Sunda.',
		choices: [
			{
				su: 'Saeutik-saeutik mah bisa.',
				id: 'Sedikit-sedikit sih bisa.',
				correct: true,
				why: 'Merendah dengan *mah*, wajar.'
			},
			{
				su: 'Muhun, nuju diajar kénéh.',
				id: 'Iya, masih belajar.',
				correct: true,
				why: 'Sopan dan nyambung.'
			},
			{
				su: 'Geuning saha?',
				id: 'Geuning siapa?',
				correct: false,
				why: '*geuning* bukan nama; artinya "ternyata".'
			}
		],
		sources: ['wiktionary-geuning', 'mamikos-kalimat']
	},
	{
		id: 'ex-tanya-jalan',
		prompt: { su: 'Lempeng waé, teras mengkol ka kénca.', id: 'Lurus saja, terus belok ke kiri.' },
		context: 'Kamu baru bertanya arah ke orang asing.',
		choices: [
			{
				su: 'Hatur nuhun, Kang.',
				id: 'Terima kasih, Mas.',
				correct: true,
				why: 'Sopan dan sesuai.'
			},
			{
				su: 'Ka katuhu nya?',
				id: 'Ke kanan ya?',
				correct: false,
				why: '*kénca* = kiri, bukan kanan.'
			},
			{ su: 'Waé saha?', id: 'Saja siapa?', correct: false, why: '*waé* = saja, bukan nama.' }
		],
		sources: ['arifin-2016-undak-usuk', 'haibunda-110']
	},
	{
		id: 'ex-sok',
		prompt: { su: 'Sok atuh, dileueut heula.', id: 'Silakan dong, diminum dulu.' },
		context: 'Tuan rumah menyuguhkan minum.',
		choices: [
			{
				su: 'Mangga, hatur nuhun.',
				id: 'Baik, terima kasih.',
				correct: true,
				why: '*sok* di awal = mempersilakan; jawab dengan menerima.'
			},
			{
				su: 'Abdi teu sok.',
				id: 'Saya tidak sombong.',
				correct: false,
				why: '*sok* Sunda bukan "sok" sombong dalam bahasa gaul Indonesia.'
			},
			{
				su: 'Dileueut ku saha?',
				id: 'Diminum oleh siapa?',
				correct: false,
				why: 'Pasif di sini adalah perintah halus untukmu.'
			}
		],
		sources: ['mamikos-kalimat']
	},
	{
		id: 'ex-ketang',
		prompt: {
			su: 'Isukan kuring ka dinya. Eh, pagéto kétang.',
			id: 'Besok aku ke situ. Eh, lusa deng.'
		},
		context: 'Temanmu memberi kabar lewat chat.',
		choices: [
			{
				su: 'Oké, pagéto nya.',
				id: 'Oke, lusa ya.',
				correct: true,
				why: '*kétang* menarik ucapan sebelumnya, jadi yang berlaku lusa.'
			},
			{
				su: 'Oké, isukan nya.',
				id: 'Oke, besok ya.',
				correct: false,
				why: 'Tidak menangkap koreksi *kétang*.'
			},
			{
				su: 'Kétang téh naon?',
				id: 'Kétang tuh apa?',
				correct: false,
				why: 'Bisa saja ditanyakan, tetapi tidak menanggapi isi.'
			}
		],
		sources: ['haibunda-110']
	},
	{
		id: 'ex-aya',
		prompt: { su: 'Asepna aya, Bu?', id: 'Asepnya ada, Bu?' },
		context: 'Kamu ibunya Asep; Asep sedang tidur.',
		choices: [
			{
				su: 'Aya, nuju mondok.',
				id: 'Ada, sedang tidur.',
				correct: true,
				why: 'Untuk anak sendiri dipakai lemes *keur sorangan* (*mondok*), bukan *kulem*.'
			},
			{
				su: 'Aya, nuju kulem.',
				id: 'Ada, sedang tidur.',
				correct: false,
				why: '*kulem* meninggikan anak sendiri di depan tamu; menurut tabel dipakai untuk orang yang dihormati.'
			},
			{
				su: 'Euweuh.',
				id: 'Tidak ada.',
				correct: false,
				why: 'Isinya tidak sesuai konteks dan loma.'
			}
		],
		sources: ['arifin-2016-undak-usuk']
	}
];
