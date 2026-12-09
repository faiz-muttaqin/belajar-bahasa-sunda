/**
 * Stage `dasar`, lessons D01 to D22 (docs/plans/jalur-pelajaran.md, sections 3.3 and 3.4). Lessons
 * only point at existing material by id; nothing is copied.
 */
import type { Lesson } from './types.js';

const vocab = (theme: string, words: string[]) => ({ type: 'vocab' as const, theme, words });
const level = (...ids: string[]) => ids.map((id) => ({ type: 'level' as const, id }));
const particle = (...ids: string[]) => ids.map((id) => ({ type: 'particle' as const, id }));

export const dasar: Lesson[] = [
	{
		id: 'd01',
		stage: 'dasar',
		seq: 1,
		title: 'Sapaan dan sopan santun',
		canDo: [
			'menyapa menurut waktu',
			'menjawab "Kumaha damang?"',
			'berterima kasih dan membalasnya',
			'meminta maaf dan permisi',
			'menjawab Sampurasun dengan Rampés dan Punten dengan Mangga',
			'membaca é, e dan eu dengan benar'
		],
		requires: [],
		hafal: [
			{
				cara: 'hafal',
				title: 'Sapaan dan balasannya',
				items: [
					vocab('sapaan', [
						'Sampurasun',
						'Rampés',
						'Wilujeng énjing',
						'Wilujeng siang',
						'Wilujeng sonten',
						'Wilujeng wengi',
						'Kumaha damang?',
						'Pangéstu',
						'Hatur nuhun',
						'Sami-sami',
						'Punten',
						'Mangga',
						'Hapunten',
						'Muhun / Sumuhun'
					])
				],
				supplements: level('sehat', 'silakan', 'maaf', 'ya')
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Membaca é, e dan eu',
				grammarIds: ['kuliah-vokal'],
				rule: 'Ada tujuh vokal (a, i, u, é, e, eu, o) dan é, e serta eu dibedakan dalam tulisan.',
				exceptions: [
					{
						su: 'é atau e',
						id: 'Ejaan tiap kata dihafal; huruf mana yang dipakai tidak bisa diturunkan dari aturan.'
					}
				],
				sources: ['wikipedia-id-bahasa-sunda', 'wikipedia-sundanese']
			}
		],
		dialogueIds: ['tetangga', 'bertamu'],
		exerciseIds: ['ex-damang', 'ex-sampurasun', 'ex-punten', 'uu-x-sampurasun'],
		review: { from: [] },
		note: 'Semua butirnya lemes, sengaja: sapaan kepada orang yang dikenal maupun tidak dikenal memakai lemes. Pola ejaan ini ringan dan hanya untuk pengenalan.',
		sources: ['wikivoyage-sunda']
	},
	{
		id: 'd02',
		stage: 'dasar',
		seq: 2,
		title: 'Abdi atau kuring: kata ganti dan arah hormat',
		canDo: [
			'memilih kata ganti diri dan lawan bicara menurut kedekatan',
			'memanggil orang dengan sebutan, bukan "kamu"',
			'tidak memakai kata hormat untuk diri sendiri'
		],
		requires: ['d01'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Kata ganti: loma dan lemes',
				items: level('saya', 'kamu', 'dia', 'mereka'),
				supplements: [
					vocab('kata-ganti', [
						'abdi',
						'kuring',
						'urang',
						'anjeun',
						'manéh',
						'anjeunna',
						'manéhna / inyana',
						'aranjeun',
						'maranéh'
					])
				]
			},
			{
				cara: 'hafal',
				title: 'Sebutan untuk memanggil',
				items: [
					vocab('keluarga', ['akang / aa', 'tétéh / téh', 'ujang / jang', 'enéng / néng']),
					vocab('uu-k-sapaan', ['Bapa / Bapak / Pa', 'Ibu / Bu'])
				]
			},
			{
				cara: 'kenal',
				title: 'Kata kasar: dikenali, tidak dipakai',
				items: [vocab('kata-ganti', ['aing', 'sia', 'si éta', 'aing kabéhan', 'saria / sararia'])]
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Arah hormat: siapa mendapat kata apa',
				grammarIds: ['uu-r-dua-arah', 'uu-r-kecap-sulur', 'uu-r-saha'],
				rule: 'Ragam dipilih menurut yang berbicara, yang diajak bicara dan yang dibicarakan; kata lemes untuk diri sendiri merendah, kata lemes untuk orang lain meninggikan.',
				exceptions: [
					{
						su: 'sami (dua arah)',
						id: 'Sebagian kata sama untuk dua arah, dan kata netral tidak punya pasangan.'
					}
				],
				sources: ['wikipedia-sundanese', 'kuliah-wiki-tatakrama']
			},
			{
				cara: 'pola',
				title: 'Kata ganti dari lemes sampai kasar',
				grammarIds: ['kuliah-kecap-gaganti'],
				rule: 'Kata ganti dibedakan menurut orang dan tingkat tutur: "saya" abdi (lemes), kuring atau urang (loma), aing (kasar); "kamu" anjeun (lemes), manéh (loma), sia (kasar); "dia" anjeunna (lemes), manéhna (loma).',
				exceptions: [
					{
						su: 'aranjeun, maranéh',
						id: 'Orang kedua jamak: aranjeun (lemes) dan maranéh (loma); orang ketiga jamak aranjeunna dan maranéhna.'
					},
					{
						su: 'si éta',
						id: 'Bentuk kasar untuk "dia" di daftar pasangan; tidak ada bentuk kasar untuk "mereka" di sumber yang dibaca.'
					}
				],
				tentative:
					'Kata ganti kasar (aing, sia) dikenali saja dan tidak dipakai kepada orang yang dihormati. Kepada orang tua lebih sopan memakai sebutan keluarga daripada anjeun (pengetahuan umum, perlu cek).',
				sources: ['kuliah-wiki-kecap', 'kuliah-sudaryat-2005', 'wikipedia-sundanese']
			}
		],
		dialogueIds: ['kenalan', 'tetangga'],
		exerciseIds: ['ex-teh-kakak', 'ex-ari', 'uu-x-hidep', 'uu-x-lanceuk'],
		review: { from: ['d01'] },
		note: 'Dua dialog dibaca berdampingan: yang satu loma, yang lain lemes, supaya lemes tidak disangka satu-satunya bentuk.',
		sources: ['wikipedia-sundanese', 'kuliah-wiki-tatakrama']
	},
	{
		id: 'd03',
		stage: 'dasar',
		seq: 3,
		title: 'Naon, saha, ka mana: kata tanya dan perkenalan',
		canDo: [
			'menanyakan dan menjawab nama, asal dan tujuan',
			'memahami "Badé ka mana?", "Nuju naon?" dan "Ti mana?"'
		],
		requires: ['d01', 'd02'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Sepuluh kata tanya',
				items: [
					vocab('kata-tanya', [
						'naon',
						'saha',
						'iraha',
						'di mana',
						'ka mana',
						'ti mana',
						'kumaha',
						'sabaraha',
						'naha / kunaon',
						'mana'
					])
				]
			},
			{
				cara: 'hafal',
				title: 'Pertanyaan sehari-hari',
				items: [vocab('sapaan', ['Badé ka mana?', 'Aya naon?'])]
			},
			{
				cara: 'hafal',
				title: 'Pasangan loma dan lemes',
				items: level('nama', 'tahu', 'benar')
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Urutan kalimat',
				grammarIds: ['pola-dasar'],
				rule: 'Urutannya seperti bahasa Indonesia (subjek, predikat, objek, keterangan); kalimat nominal tidak memakai "adalah".',
				sources: ['mamikos-kalimat']
			},
			{
				cara: 'pola',
				title: 'Kata tanya',
				grammarIds: ['kalimat-tanya'],
				rule: 'Kata tanya boleh di awal atau di akhir kalimat; pertanyaan ya atau tidak cukup dengan intonasi.',
				exceptions: [
					{
						su: 'kapan',
						id: 'Dalam bahasa Sunda berarti "kan", bukan "kapan?".'
					}
				],
				sources: ['haibunda-110', 'mamikos-kalimat', 'wikipedia-sundanese']
			}
		],
		dialogueIds: ['kenalan', 'telepon'],
		exerciseIds: ['ex-angkat', 'ex-nuju-naon', 'uu-x-wasta', 'uu-x-terang'],
		review: { from: ['d02', 'd01'] },
		note: 'Sepuluh kata tanya diambil dari penjelasan tata basa karena belum ada tema kosakata kata tanya (celah G1).',
		sources: ['haibunda-110', 'mamikos-kalimat', 'wikipedia-sundanese']
	},
	{
		id: 'd04',
		stage: 'dasar',
		seq: 4,
		title: 'Téh, mah, atuh: partikel inti',
		canDo: [
			'mengenali téh dan mah dan tahu bahwa keduanya bukan "teh" atau "mah" Indonesia',
			'membalas dengan atuh, wé, nya, pisan dan euy'
		],
		requires: ['d02', 'd03'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Partikel yang ada di hampir setiap kalimat',
				items: particle('teh', 'mah', 'atuh', 'we-wae', 'nya-tag', 'nya-awal', 'pisan', 'euy')
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Topik dan komentar',
				grammarIds: ['topik-komentar'],
				particleIds: ['teh-vs-mah'],
				rule: 'téh menandai topik yang sudah diketahui, mah menandai kontras atau fokus; keduanya menempel di kanan frasa.',
				exceptions: [
					{
						su: 'téh',
						id: 'Bukan aturan kaku; artinya dipelajari lewat contoh. téh juga berarti "kakak" dan "teh".'
					}
				],
				sources: ['wisatajabar-mah-teh-tea']
			}
		],
		dialogueIds: ['makan-teman', 'ojek'],
		exerciseIds: ['ex-ieu-teh', 'ex-mah-koreksi', 'ex-euy'],
		review: { from: ['d01', 'd02', 'd03'], mixed: true },
		note: 'Latihan baru tiga butir; latihan khusus pola belum ada (celah G4). Ulangan gabungan D01 sampai D04, lima butir per pelajaran.',
		sources: ['wisatajabar-mah-teh-tea']
	},
	{
		id: 'd05',
		stage: 'dasar',
		seq: 5,
		title: 'Teu, lain, can, geus: ingkar dan waktu kata kerja',
		canDo: [
			'menolak dan menyangkal',
			'membedakan teu dan lain',
			'menyebut sudah, belum, sedang, akan'
		],
		requires: ['d02'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Ingkar, ada, dan penanda waktu: loma dan lemes',
				items: level(
					'tidak',
					'bukan',
					'tidak-mau',
					'ada',
					'tidak-ada',
					'sudah',
					'belum',
					'sedang',
					'akan',
					'ingin',
					'bisa',
					'harus'
				)
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Ingkar',
				grammarIds: ['negasi', 'uu-r-pananya-negasi'],
				rule: 'teu atau henteu untuk kata kerja dan sifat, lain untuk kata benda; ulah atau tong berarti "jangan".',
				exceptions: [
					{
						su: 'lain dahar, tapi nginum',
						id: 'lain juga dipakai untuk mengoreksi kata kerja.'
					}
				],
				sources: ['wikipedia-sundanese']
			},
			{
				cara: 'pola',
				title: 'Penanda waktu',
				grammarIds: ['aspek'],
				rule: 'Kata kerja tidak berubah menurut waktu; dipasang kata bantu di depannya: keur, geus, rék, can.',
				exceptions: [
					{
						su: 'nuju, parantos, badé, teu acan',
						id: 'Pasangan lemes dari keur, geus, rék dan can dihafal.'
					}
				],
				sources: ['mamikos-kalimat', 'arifin-2016-undak-usuk']
			}
		],
		dialogueIds: ['izin-maaf', 'makan-teman'],
		exerciseIds: ['ex-ulah', 'ex-aya', 'uu-x-hoyong'],
		review: { from: ['d04', 'd02'] },
		sources: ['wikipedia-sundanese', 'mamikos-kalimat', 'arifin-2016-undak-usuk']
	},
	{
		id: 'd06',
		stage: 'dasar',
		seq: 6,
		title: 'Angka, harga, dan pasar',
		canDo: ['memahami dan menyebut angka sampai ribuan', 'menanyakan harga', 'menawar'],
		requires: ['d03', 'd04'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Angka',
				items: [
					vocab('angka', [
						'hiji',
						'dua',
						'tilu',
						'opat',
						'lima',
						'genep',
						'tujuh',
						'dalapan',
						'salapan',
						'sapuluh',
						'saratus',
						'sarébu',
						'sabaraha'
					])
				]
			},
			{
				cara: 'hafal',
				title: 'Harga dan membeli',
				items: level('mahal', 'murah', 'beli')
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Belasan, puluhan dan sa-',
				grammarIds: ['sa-pang-banding'],
				exampleRefs: [
					vocab('angka', [
						'sawelas',
						'dua welas',
						'tilu welas',
						'lima welas',
						'dua puluh',
						'dua puluh rébu'
					])
				],
				rule: 'sa- berarti "satu" pada kelipatan (sapuluh, saratus, sarébu), puluhan memakai puluh, dan belasan memakai satu akhiran tetap.',
				tentative:
					'Tentatif: akhiran belasan di situs ini welas (keputusan 8 Desember 2026, mengikuti Coolsma 1913), sedangkan Wikivoyage memakai belas. Bentuk 21 sampai 29 hanya ada di satu sumber.',
				sources: ['wikivoyage-sunda']
			}
		],
		dialogueIds: ['pasar', 'ojek'],
		exerciseIds: ['ex-sabaraha', 'uu-x-meser', 'uu-x-ngagaleuh'],
		review: { from: ['d05', 'd03'] },
		note: 'Pola angka masih tentatif sampai ada sumber kedua.',
		sources: ['wikivoyage-sunda']
	},
	{
		id: 'd07',
		stage: 'dasar',
		seq: 7,
		title: 'Keluarga dan cara memanggil',
		canDo: [
			'menyebut anggota keluarga inti dan keluarga besar',
			'memanggil dengan sapaan yang pantas',
			'memakai pun untuk keluarga sendiri dan tuang untuk keluarga orang lain'
		],
		requires: ['d02'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Anggota keluarga',
				items: [
					vocab('keluarga', [
						'bapa',
						'indung',
						'aki',
						'nini',
						'lanceuk',
						'adi',
						'salaki',
						'pamajikan',
						'budak',
						'incu'
					]),
					vocab('uu-k-inti', ['kolot']),
					vocab('uu-k-kulawarga-gede', ['uwa', 'paman / emang', 'bibi'])
				],
				supplements: level('ibu', 'anak', 'istri', 'umur')
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Pun dan tuang untuk keluarga',
				grammarIds: ['uu-r-kulawarga', 'uu-r-sesebutan', 'uu-r-pun-tuang'],
				rule: 'Keluarga sendiri didahului pun (merendah), keluarga lawan bicara didahului tuang (meninggikan).',
				sources: ['wikipedia-sundanese', 'kuliah-wiki-tatakrama']
			}
		],
		dialogueIds: ['uu-d-tatangga-sepuh', 'uu-d-adi-lanceuk'],
		exerciseIds: [
			'uu-x-pun-anak',
			'uu-x-pun-biang',
			'uu-x-tuang-putra',
			'uu-x-salaki-mitoha',
			'uu-x-sepuh'
		],
		review: { from: ['d06', 'd04'] },
		sources: ['wikipedia-sundanese', 'kuliah-wiki-tatakrama']
	},
	{
		id: 'd08',
		stage: 'dasar',
		seq: 8,
		title: 'Dahar, saré, indit: pasangan kata kerja untuk keluarga',
		canDo: [
			'bercakap dengan orang tua dan kerabat tentang makan, minum, tidur, bangun, pergi, datang dan pulang dengan arah yang benar',
			'menanyakan hal yang sama kepada orang lain tanpa salah arah'
		],
		requires: ['d02', 'd07'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Sepuluh pasang kata kerja dan benda rumah tangga',
				items: level(
					'makan',
					'minum',
					'tidur',
					'bangun',
					'pergi',
					'datang',
					'pulang',
					'rumah',
					'duduk',
					'masuk'
				)
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Kata hormat untuk siapa',
				grammarIds: ['uu-r-tuang-neda', 'uu-r-sami-dua-arah', 'uu-r-jalma-katilu'],
				rule: 'Kata hormat tidak dipakai untuk diri sendiri: diri sendiri memakai lemes untuk sorangan, lawan bicara dan orang ketiga yang dihormati memakai lemes untuk batur.',
				exceptions: [
					{
						su: 'sami (dua arah)',
						id: 'Beberapa kata sama untuk kedua arah, dan kata netral tidak berubah.'
					}
				],
				sources: ['wikipedia-sundanese', 'kuliah-wiki-tatakrama']
			}
		],
		dialogueIds: ['uu-d-anak-mamah-isuk', 'uu-d-bapa-anak-peuting'],
		exerciseIds: [
			'uu-x-neda-ka-mamah',
			'uu-x-tuang-ka-bapa',
			'uu-x-wangsul',
			'uu-x-bapa-mulih',
			'uu-x-mondok-kulem',
			'uu-x-hudang',
			'uu-x-mios',
			'uu-x-dongkap',
			'ex-tuang'
		],
		review: { from: ['d05', 'd06', 'd07'], mixed: true },
		note: 'Ulangan gabungan D05 sampai D08.',
		sources: ['wikipedia-sundanese', 'kuliah-wiki-tatakrama']
	},
	{
		id: 'd09',
		stage: 'dasar',
		seq: 9,
		title: 'Tempat dan arah',
		canDo: ['bertanya dan memahami arah', 'menyebut tempat umum dan jarak'],
		requires: ['d03', 'd08'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Tempat, arah dan jarak',
				items: [
					vocab('tempat', [
						'pasar',
						'warung',
						'sakola',
						'jalan',
						'di dieu',
						'di dinya',
						'di ditu',
						'hareup',
						'tukang',
						'kénca',
						'katuhu',
						'deukeut',
						'jauh'
					]),
					...level('ikut', 'bawa')
				]
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Akhiran -na dan nu',
				grammarIds: ['na-nu'],
				rule: '-na sama dengan -nya dalam bahasa Indonesia (milik orang ketiga), dan nu atau anu berarti "yang".',
				sources: ['haibunda-110', 'mamikos-kalimat', 'denafri-2019-afiks']
			},
			{
				cara: 'pola',
				title: 'Kata tanya tempat (ulang)',
				grammarIds: ['kalimat-tanya'],
				rule: 'di mana, ka mana dan ti mana ditaruh di awal atau di akhir kalimat.',
				sources: ['haibunda-110', 'mamikos-kalimat', 'wikipedia-sundanese']
			}
		],
		dialogueIds: ['tanya-jalan'],
		exerciseIds: ['ex-tanya-jalan', 'uu-x-ngiring', 'uu-x-bantun'],
		review: { from: ['d08', 'd06'] },
		note: 'lempeng, mengkol dan parapatan ada di dialog tetapi belum di tema kosakata mana pun (celah G6).',
		sources: ['denafri-2019-afiks', 'haibunda-110', 'mamikos-kalimat', 'wikipedia-sundanese']
	},
	{
		id: 'd10',
		stage: 'dasar',
		seq: 10,
		title: 'Waktu',
		canDo: [
			'menyebut kapan (tadi, hari ini, besok, lusa), bagian hari dan jam',
			'menunggu dan meminta sebentar',
			'mengingat dan lupa'
		],
		requires: ['d05', 'd06'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Waktu dan jam',
				items: [
					vocab('waktu', [
						'ayeuna',
						'kamari',
						'isukan',
						'pagéto',
						'beurang',
						'soré',
						'peuting',
						'engké',
						'tadi',
						'jam / tabuh'
					]),
					...level('sebentar', 'tunggu', 'lupa', 'ingat')
				]
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Penanda waktu dan jam',
				grammarIds: ['aspek'],
				rule: 'Kata bantu waktu (keur, geus, rék, can, kakara, kungsi, bakal) dipasang di depan kata kerja; jam disebut tabuh, angka, lalu bagian hari.',
				sources: ['mamikos-kalimat', 'arifin-2016-undak-usuk']
			}
		],
		dialogueIds: ['telepon', 'whatsapp'],
		exerciseIds: ['ex-ketang', 'uu-x-hilap', 'uu-x-ka-mamah-sambeang'],
		review: { from: ['d09', 'd06'] },
		note: 'Nama hari dan bulan belum ada di materi (celah G9).',
		sources: ['mamikos-kalimat', 'arifin-2016-undak-usuk']
	},
	{
		id: 'd11',
		stage: 'dasar',
		seq: 11,
		title: 'Kegiatan harian dan awalan',
		canDo: [
			'mengenali kata dasar di balik kata berawalan N- (nyokot dari cokot)',
			'mengenali di- pasif',
			'memakai 14 kata kerja harian'
		],
		requires: ['d08', 'd10'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Kata kerja harian',
				items: [
					...level('lihat', 'dengar', 'beri', 'baca', 'tulis', 'kerja', 'minta', 'punya'),
					vocab('kata-kerja', ['ulin', 'diajar', 'nyieun', 'lumpat', 'nangtung', 'leumpang'])
				]
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Awalan N-',
				grammarIds: ['prefiks-nasal', 'kuliah-nasal-alomorf'],
				rule: 'Huruf pertama kata dasar menentukan bentuk awalan: m-, n-, ng-, ny-, nga- atau nge-.',
				exceptions: [
					{
						su: 'b dan w',
						id: 'Awalan b tidak selalu m-, lebih sering ngab-; w lebih sering ngaw- daripada ng-.'
					},
					{ su: 'dahar, diuk', id: 'Kata kerja tanpa N- dihafal.' }
				],
				sources: ['kuliah-wiki-rk-n', 'wikipedia-sundanese']
			},
			{
				cara: 'pola',
				title: 'Di- dan ka-',
				grammarIds: ['di-ka'],
				rule: 'di- membentuk pasif tanpa mengubah bunyi (dibaca); ka- membentuk pasif tak sengaja (katincak).',
				exceptions: [
					{
						su: 'digawé, diajar',
						id: 'di- juga membentuk kata kerja aktif; di kata depan ditulis terpisah.'
					}
				],
				sources: ['kuliah-wiki-rk-di', 'kuliah-wiki-rk-ka']
			}
		],
		dialogueIds: ['whatsapp', 'makan-teman'],
		exerciseIds: ['uu-x-ka-mamah-gaduh', 'uu-x-nyuhunkeun-hapunten'],
		review: { from: ['d10', 'd08'] },
		note: 'Cari bentuk aktif dan pasif di dialog (ngajemput dan dijemput). Belum ada latihan yang mengubah bentuk kata (celah G4).',
		sources: ['kuliah-wiki-rk-n', 'wikipedia-sundanese', 'kuliah-wiki-rk-di', 'kuliah-wiki-rk-ka']
	},
	{
		id: 'd12',
		stage: 'dasar',
		seq: 12,
		title: 'Perintah, ajakan, ulangan',
		canDo: [
			'mengajak, menyuruh dengan halus dan meminta tolong',
			'menerima atau menolak ajakan',
			'mengikuti satu percakapan utuh yang memakai butir D01 sampai D11'
		],
		requires: ['d04', 'd11'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Partikel ajakan dan kata penghubung',
				items: [
					...particle('hayu', 'sok', 'heula', 'cing', 'deui', 'oge', 'geuning', 'da', 'kapan'),
					...level('dengan', 'tanya', 'bicara', 'katanya')
				]
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Perintah dan ajakan',
				grammarIds: ['perintah-ajakan', 'keun-an-pang'],
				rule: 'Pembuka (geura, cing, hayu, mangga) lalu kata kerja lalu penutup (heula, atuh); pang-...-keun berarti "tolong lakukan untuk".',
				exceptions: [{ su: 'geura, cing, hayu, mangga, pék', id: 'Set kata pembuka dihafal.' }],
				sources: ['mamikos-kalimat', 'kuliah-wiki-rk-pang-keun']
			}
		],
		dialogueIds: ['bertamu', 'whatsapp'],
		exerciseIds: ['ex-hayu', 'ex-sok', 'ex-geuning', 'ex-kapan'],
		review: {
			from: ['d01', 'd02', 'd03', 'd04', 'd05', 'd06', 'd07', 'd08', 'd09', 'd10', 'd11'],
			mixed: true
		},
		note: 'Dua dialog dibaca utuh sebagai ujian, tanpa petunjuk. Ulangan gabungan D01 sampai D12, 20 butir acak.',
		sources: ['mamikos-kalimat', 'kuliah-wiki-rk-pang-keun']
	},
	{
		id: 'd13',
		stage: 'dasar',
		seq: 13,
		title: 'Makanan, rasa, dan warung makan',
		canDo: [
			'memesan makanan dan minuman di warung',
			'menyebut rasa dan menyatakan lapar atau kenyang',
			'menyatakan "paling" dengan pang-...-na'
		],
		requires: ['d06', 'd12'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Makanan dan minuman',
				items: [vocab('makanan', ['sangu', 'hayam', 'sambel', 'cikopi'])]
			},
			{
				cara: 'hafal',
				title: 'Rasa, lapar dan kenyang',
				items: [
					vocab('makanan', ['ngeunah', 'lada', 'lapar', 'seubeuh']),
					vocab('alam-rasa-bau', ['pait', 'asin'])
				]
			},
			{
				cara: 'hafal',
				title: 'Menjual, banyak, kecil, besar: loma dan lemes',
				items: level('jual', 'banyak', 'kecil', 'besar')
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Paling dengan pang-...-na',
				grammarIds: ['sa-pang-banding'],
				rule: 'pang- + kata sifat + -na berarti "paling": panggedéna = paling besar.',
				sources: ['mamikos-kalimat', 'denafri-2019-afiks']
			}
		],
		dialogueIds: ['warung-nasi'],
		exerciseIds: ['uu-x-palay-tuang'],
		review: { from: ['d12', 'd06'] },
		note: 'Bentuk lemes *ngeunah* adalah *raos*; dalam dialog pembeli memakai lemes kepada penjual.',
		sources: ['mamikos-kalimat', 'denafri-2019-afiks']
	},
	{
		id: 'd14',
		stage: 'dasar',
		seq: 14,
		title: 'Tubuh, sehat dan sakit',
		canDo: [
			'menyebut bagian tubuh',
			'mengatakan bagian mana yang sakit dan bagaimana keadaanmu',
			'mengenali sisipan -ar- untuk jamak dan ka-...-an untuk "terkena"'
		],
		requires: ['d08', 'd12'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Bagian tubuh',
				items: [
					vocab('tubuh', [
						'panon',
						'irung',
						'ceuli',
						'sungut',
						'huntu',
						'beungeut',
						'buuk',
						'ramo',
						'beuteung',
						'tonggong',
						'awak'
					])
				]
			},
			{
				cara: 'hafal',
				title: 'Tangan, kepala, mandi, sakit: loma dan lemes',
				items: level('tangan', 'kepala', 'mandi', 'sakit')
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Sisipan -ar- untuk jamak',
				grammarIds: ['jamak-ar'],
				rule: 'Sisipan -ar- disisipkan setelah konsonan pertama dan menambah arti "banyak"; menjadi -al- bila kata dasar berawalan l atau berakhiran r, dan menjadi awalan ar- bila berawalan vokal.',
				exceptions: [
					{
						su: 'curiga, caruriga',
						id: 'Bila r ada di awal suku kata berikutnya, sisipannya tetap -ar- (bukan caluriga).'
					},
					{
						su: 'barudak, arulin, dalahar, balageur',
						id: 'Kata yang lazim memakai -ar- tidak punya daftar; bentuk lazim dihafal.'
					}
				],
				sources: ['kuliah-wiki-rk-ar', 'wikipedia-sundanese']
			},
			{
				cara: 'pola',
				title: 'ka-...-an: terkena',
				grammarIds: ['ka-an'],
				rule: 'ka-...-an sering berarti "terkena tanpa sengaja" atau "kelewat" (kahujanan, kabeurangan, katiisan), dan juga membentuk kata benda abstrak (kaéndahan) dan nama wilayah (kacamatan).',
				exceptions: [{ su: 'kapeutingan, katiisan, kabeurangan', id: 'Bentuk lazim dihafal.' }],
				sources: ['kuliah-wiki-rk-ka-an', 'denafri-2019-afiks']
			}
		],
		dialogueIds: ['ka-dokter'],
		exerciseIds: ['uu-x-pangestu-ua'],
		review: { from: ['d13', 'd08'] },
		note: 'Latihan -ar- ada di bagian "Latih polanya". Pelajaran ini tidak mengajarkan nama penyakit.',
		sources: [
			'kuliah-wiki-rk-ar',
			'kuliah-wiki-rk-ka-an',
			'wikipedia-sundanese',
			'denafri-2019-afiks'
		]
	},
	{
		id: 'd15',
		stage: 'dasar',
		seq: 15,
		title: 'Perasaan dan seruan',
		canDo: [
			'menyebut perasaan sendiri',
			'menanggapi dengan seruan seperti Edun!, Adeuh! dan Euleuh!',
			'menarik ucapan sendiri dengan kétang'
		],
		requires: ['d04', 'd12'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Perasaan',
				items: [
					vocab('perasaan', [
						'bungah',
						'ambek',
						'sieun',
						'éra',
						'sono',
						'resep',
						'hoream',
						'capé',
						'reuwas',
						'karunya'
					])
				]
			},
			{
				cara: 'hafal',
				title: 'Seruan',
				items: [
					vocab('gaul-emosi', ['Edun!', 'Adeuh!', 'Euleuh / euleuh-euleuh']),
					...particle('seruan', 'ketang')
				]
			}
		],
		pola: [],
		dialogueIds: ['makan-teman'],
		exerciseIds: ['ex-euy', 'uu-x-calik'],
		review: { from: ['d14', 'd04'] },
		note: 'Tidak ada pola baru: perasaan dan seruan dihafal lewat pemakaian.',
		sources: ['wahya-2021-fatis']
	},
	{
		id: 'd16',
		stage: 'dasar',
		seq: 16,
		title: 'Sifat dan perbandingan',
		canDo: [
			'menyebut sifat benda dan orang',
			'membandingkan dengan leuwih ... ti dan sarua',
			'menyatakan "terlalu" dengan teuing dan "mungkin" dengan meureun'
		],
		requires: ['d13'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Sifat',
				items: [
					vocab('kata-sifat', [
						'alus',
						'goréng',
						'geulis',
						'kasép',
						'bageur',
						'pinter',
						'gampang',
						'saeutik',
						'beurat',
						'gancang',
						'tiis',
						'panas'
					]),
					...level('susah')
				]
			},
			{
				cara: 'hafal',
				title: 'Terlalu dan mungkin',
				items: particle('teuing', 'meureun')
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Lebih dan sama',
				grammarIds: ['sa-pang-banding'],
				rule: 'leuwih (lemes langkung) + kata sifat + ti + pembanding berarti "lebih ... dari ..."; sarua berarti "sama".',
				sources: ['arifin-2016-undak-usuk', 'mamikos-kalimat']
			}
		],
		dialogueIds: ['cuaca', 'meuli-papakean'],
		exerciseIds: [],
		review: { from: ['d15', 'd13'] },
		note: 'Latihan membaca perbandingan ada di bagian "Latih polanya".',
		sources: ['arifin-2016-undak-usuk', 'mamikos-kalimat']
	},
	{
		id: 'd17',
		stage: 'dasar',
		seq: 17,
		title: 'Partikel lanjut',
		canDo: [
			'memahami ari, lah, téa dan heg-tuluy',
			'menunjuk benda dan tempat dengan ieu, éta, dieu, dinya, ditu, kieu dan kitu'
		],
		requires: ['d04', 'd12'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Partikel lanjut',
				items: particle('ari', 'lah', 'heg-tuluy', 'tea')
			},
			{
				cara: 'hafal',
				title: 'Kata penunjuk',
				items: [vocab('penunjuk', ['ieu', 'éta', 'dieu', 'dinya', 'ditu', 'kieu', 'kitu'])]
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Topik dengan téa',
				grammarIds: ['topik-komentar'],
				particleIds: ['tea'],
				rule: 'Seperti téh dan mah, partikel téa menempel di kanan frasa; téa memanggil kembali hal yang sudah pernah dibicarakan atau dianggap pengetahuan bersama.',
				exceptions: [
					{
						su: 'téh',
						id: 'Bukan aturan kaku: artinya dipelajari lewat contoh, dan téh juga berarti "kakak" dan "teh".'
					}
				],
				sources: ['wisatajabar-mah-teh-tea', 'furihata-2019']
			}
		],
		dialogueIds: ['kenalan'],
		exerciseIds: ['ex-ari'],
		review: { from: ['d16', 'd04'] },
		sources: ['wisatajabar-mah-teh-tea', 'furihata-2019']
	},
	{
		id: 'd18',
		stage: 'dasar',
		seq: 18,
		title: 'Alasan dan kalimat majemuk',
		canDo: [
			'memberi alasan dengan sabab',
			'menyambung kalimat dengan jeung, tur, atawa dan tapi',
			'menyatakan syarat dan urutan dengan lamun, saméméh dan sanggeus'
		],
		requires: ['d12'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Kata depan dan kata sambung',
				items: [
					vocab('kata-depan-sambung', [
						'di',
						'ka',
						'ti',
						'dina',
						'ku',
						'jeung',
						'tur',
						'atawa',
						'tapi',
						'sabab',
						'lamun',
						'saméméh',
						'sanggeus'
					])
				]
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Menyambung klausa',
				grammarIds: ['penghubung'],
				rule: 'Kata hubung menyambung dua klausa; klausa syarat dengan lamun sering ditutup mah ("Lamun hujan mah, ...").',
				exceptions: [
					{
						su: 'sareng, nanging, upami, saparantos, sateuacan',
						id: 'Pasangan lemes dari jeung, tapi, lamun, sanggeus dan saméméh dihafal.'
					}
				],
				sources: ['arifin-2016-undak-usuk', 'wikipedia-sundanese', 'mamikos-kalimat']
			}
		],
		dialogueIds: ['izin-maaf', 'angkot'],
		exerciseIds: ['uu-x-udur'],
		review: { from: ['d17', 'd12'] },
		sources: ['arifin-2016-undak-usuk', 'wikipedia-sundanese', 'mamikos-kalimat']
	},
	{
		id: 'd19',
		stage: 'dasar',
		seq: 19,
		title: 'Telepon dan chat',
		canDo: [
			'membuka dan menutup telepon atau chat dengan sopan',
			'memahami ungkapan chat sehari-hari',
			'mengenali singkatan chat yang sering muncul'
		],
		requires: ['d10', 'd12'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Ungkapan chat',
				items: [
					vocab('gaul-chat', [
						'Kunaon?',
						'Nuju naon?',
						'Nuju nyalsé',
						'Ti mana waé?',
						'Teu apal',
						'Duka',
						'Éta pisan',
						'Gaskeun',
						'Wayahna',
						'Piraku',
						'Mugia',
						'Kadé',
						'males',
						'ngomén'
					])
				]
			},
			{
				cara: 'kenal',
				title: 'Singkatan: dikenali, tidak perlu dipakai',
				items: [vocab('gaul-singkatan', ['etpis', 'hanupis', 'asbun', 'karhud'])]
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Chat kepada orang tua dan mertua',
				grammarIds: ['uu-r-wa-telepon'],
				rule: 'Perlakukan chat dan telepon kepada orang tua dan mertua seperti bicara langsung: buka dengan salam dan sebutan, minta maaf mengganggu, pakai kata lemes untuk mereka dan untuk dirimu sendiri, lalu tutup dengan hatur nuhun.',
				tentative:
					'Tidak ada sumber yang memberi aturan khusus untuk chat atau telepon; urutan ini saran yang disusun dari aturan undak-usuk, bukan kutipan.',
				exceptions: [
					{
						su: 'euy, aing, manéh',
						id: 'Tidak dipakai kepada orang tua atau mertua.'
					}
				],
				sources: ['uu-rs-azzahra-2025', 'uu-rs-asteka-2024']
			}
		],
		dialogueIds: ['telepon', 'whatsapp', 'uu-d-nelepon-mamah', 'janji-panggih'],
		exerciseIds: ['uu-x-sono'],
		review: { from: ['d18', 'd10'] },
		sources: ['uu-rs-azzahra-2025', 'uu-rs-asteka-2024']
	},
	{
		id: 'd20',
		stage: 'dasar',
		seq: 20,
		title: 'Silaturahmi, mertua, Lebaran',
		canDo: [
			'menyebut dan menyapa mertua, menantu, ipar dan besan',
			'membaca silsilah dengan pancakaki',
			'mengikuti percakapan keluarga besar saat Lebaran'
		],
		requires: ['d08', 'd12'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Keluarga karena pernikahan',
				items: [
					vocab('uu-k-kulawarga-gede', [
						'mitoha',
						'minantu',
						'bésan',
						'dahuan',
						'adi beuteung',
						'baraya'
					])
				]
			},
			{
				cara: 'hafal',
				title: 'Silsilah dan leluhur',
				items: [
					vocab('uu-k-pancakaki', [
						'pancakaki',
						'perenah',
						'buyut',
						'karuhun',
						'sesepuh',
						'bibit buit'
					]),
					...level('meninggal')
				]
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Menyebut pasangan dan mertua',
				grammarIds: ['uu-r-pasangan-mitoha'],
				rule: 'Pasangan sendiri disebut pun bojo (istri) atau pun lanceuk (suami); pasangan orang lain tuang rai, tuang istri atau geureuha (istri), carogé atau tuang raka (suami). Mertua: mitoha (loma), mertua (hormat).',
				tentative:
					'Tidak ada sumber yang meneliti tingkat bahasa antara suami istri atau kepada mertua secara langsung; memakai lemes penuh kepada mertua adalah asumsi, tanyakan kepada pasanganmu.',
				sources: [
					'uu-rs-suwiki-tatakrama',
					'uu-rs-idwiki-hormat',
					'uu-rs-suherman-2022',
					'uu-rs-mojok-panggilan-sayang',
					'uu-rs-suwiki-pancakaki'
				]
			},
			{
				cara: 'pola',
				title: 'Tingkat yang bercampur',
				grammarIds: ['uu-r-campur'],
				rule: 'Dalam percakapan nyata tingkat sering dicampur; yang paling sering kata bantu loma (rék, geus) dengan kata kerja lemes (mésér, tuang). Yang tetap dinilai salah adalah kata untuk orang lain dipakai untuk diri sendiri.',
				tentative:
					'Tidak ada sumber yang menyatakan loma kepada orang tua "boleh"; di keluarga pasangan, mulailah dengan lemes penuh dan ikuti cara pasanganmu (saran, bukan dari sumber).',
				sources: [
					'uu-rs-afsari-2023',
					'uu-rs-navita-2025',
					'uu-rs-azzahra-2025',
					'uu-rs-asteka-2024'
				]
			}
		],
		dialogueIds: [
			'uu-d-minantu-mitoha',
			'uu-d-lebaran-ua',
			'uu-d-tamu-imah-kolot',
			'uu-d-wanohkeun-kabogoh',
			'uu-d-salaki-pamajikan',
			'uu-d-incu-nini',
			'wanohkeun-diri'
		],
		exerciseIds: [
			'uu-x-mitoha-sumping',
			'uu-x-pangestu-ua',
			'uu-x-udur',
			'uu-x-ua-kawin',
			'uu-x-ngadeuheus'
		],
		review: { from: ['d19', 'd07', 'd08'] },
		sources: ['uu-rs-suwiki-pancakaki', 'uu-rs-detik-pancakaki', 'uu-rs-suherman-2022']
	},
	{
		id: 'd21',
		stage: 'dasar',
		seq: 21,
		title: 'Babasan dan paribasa harian',
		canDo: [
			'memahami arti dan makna harfiah 16 ungkapan yang lazim dipakai',
			'mengenali ungkapan itu saat muncul dalam percakapan atau bacaan'
		],
		requires: ['d12'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Babasan',
				items: [
					{ type: 'idiom', id: 'bp-amis-budi' },
					{ type: 'idiom', id: 'bp-gede-hulu' },
					{ type: 'idiom', id: 'bp-beurat-birit' },
					{ type: 'idiom', id: 'bp-hampang-birit' },
					{ type: 'idiom', id: 'bp-ateul-biwir' },
					{ type: 'idiom', id: 'bp-beuteung-karet' },
					{ type: 'idiom', id: 'bp-apal-cangkem' },
					{ type: 'idiom', id: 'bp-handap-asor' }
				]
			},
			{
				cara: 'hafal',
				title: 'Paribasa',
				items: [
					{ type: 'idiom', id: 'bp-silih-asih-silih-asah-silih-asuh' },
					{ type: 'idiom', id: 'bp-kawas-gula-jeung-peueut' },
					{ type: 'idiom', id: 'bp-sapapait-samamanis' },
					{ type: 'idiom', id: 'bp-ciri-sabumi-cara-sadesa' },
					{ type: 'idiom', id: 'bp-cikaracak-ninggang-batu' },
					{ type: 'idiom', id: 'bp-ulah-kumeok-memeh-dipacok' },
					{ type: 'idiom', id: 'bp-nete-taraje-nincak-hambalan' },
					{ type: 'idiom', id: 'bp-lodong-kosong-sok-ngalentrung' }
				]
			}
		],
		pola: [],
		dialogueIds: [],
		exerciseIds: [],
		review: { from: ['d20', 'd13'] },
		note: 'Dipilih dari 190 butir di berkas babasan: hanya yang punya contoh kalimat dan yang catatannya tidak menandai satu sumber atau arti yang belum dicek. Latihan khusus babasan belum ada.',
		sources: ['bp-src-rani-6sd', 'bp-src-suwiki-babasan']
	},
	{
		id: 'd22',
		stage: 'dasar',
		seq: 22,
		title: 'Undak-usuk intensif',
		canDo: [
			'memakai 16 pasangan kata yang paling sering muncul di percakapan keluarga situs ini',
			'membedakan kata lemes, sedeng dan lemes énténg',
			'menghindari kesalahan arah yang paling umum'
		],
		requires: ['d08', 'd12'],
		hafal: [
			{
				cara: 'hafal',
				title: 'Kata kerja: loma dan lemes',
				items: level(
					'uu-v-selesai',
					'uu-v-sarapan',
					'uu-v-bermain',
					'uu-v-mampir',
					'uu-v-mengambil',
					'uu-v-bertamu',
					'uu-v-menjenguk',
					'uu-v-membayar'
				)
			},
			{
				cara: 'hafal',
				title: 'Kata lain: loma dan lemes',
				items: level(
					'uu-o-sembuh',
					'uu-o-kalau',
					'uu-o-kabar',
					'uu-o-uang',
					'uu-o-baru-saja',
					'uu-o-hanya',
					'uu-o-untuk',
					'uu-o-hari'
				)
			}
		],
		pola: [
			{
				cara: 'pola',
				title: 'Jenis kata dan ragam',
				grammarIds: ['uu-r-ragam-kecap'],
				rule: 'Ragam berbeda dengan jenis kata: kata lemes meninggikan orang lain, kata sedeng merendahkan diri sendiri, dan sekitar 400 sampai 500 kata loma punya padanan lemes, sisanya tidak bertingkat.',
				exceptions: [
					{
						su: 'sareng, upami, supados, badé, kedah, sesah, hapunten',
						id: 'Kata lemes énténg: satu bentuk untuk kedua arah, dihafal.'
					},
					{
						su: 'carios, hapunten, wargi',
						id: 'Pola bunyi (-os, -nten, a menjadi i) membantu menebak, tetapi banyak kata lemes tidak beraturan dan harus dihafal.'
					}
				],
				sources: [
					'uu-rs-idwiki-kata-loma',
					'uu-rs-idwiki-kata-sedeng',
					'uu-rs-idwiki-kata-lemes-enteng',
					'uu-rs-suherman-2022'
				]
			},
			{
				cara: 'pola',
				title: 'Kesalahan umum',
				grammarIds: ['uu-r-kasalahan'],
				rule: 'Kesalahan paling umum adalah memakai kata untuk orang lain bagi diri sendiri (abdi badé tuang); pakailah sebutan keluarga, bukan anjeun, kepada orang tua dan mertua.',
				exceptions: [
					{
						su: 'neda, tuang',
						id: 'neda benar untuk dirimu sendiri; untuk orang tua yang makan dipakai tuang.'
					}
				],
				sources: ['uu-rs-suherman-2022', 'uu-rs-mojok-kasar']
			}
		],
		dialogueIds: ['di-sakola', 'di-kantor', 'uu-d-ngabejaan-gering', 'uu-d-rapat-kulawarga'],
		exerciseIds: [
			'uu-x-ka-mamah-mios',
			'uu-x-ka-mamah-tuang',
			'uu-x-ka-mamah-wangsul',
			'uu-x-ka-bapa-angkat',
			'uu-x-saur-mamah',
			'uu-x-saurna'
		],
		review: { from: ['d21', 'd20', 'd08'], mixed: true },
		note: 'Pasangan dipilih menurut seberapa sering kata itu muncul di dialog dan latihan situs ini, bukan menurut frekuensi bahasa sebenarnya (data frekuensi Sunda tidak ditemukan, celah G2). Kata keluarga dan kata tanya yang sudah muncul di pelajaran lain tidak diulang.',
		sources: ['uu-rs-suherman-2022', 'uu-rs-idwiki-kata-loma', 'uu-rs-mojok-kasar']
	}
];
