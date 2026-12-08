/**
 * Stage `dasar`, lessons D01 to D12 (docs/plans/jalur-pelajaran.md, section 3.3). Lessons only
 * point at existing material by id; nothing is copied. D13 to D22 are a later task.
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
				items: level('saya', 'kamu', 'dia', 'mereka')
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
				items: [vocab('gaul-kasar', ['aing', 'sia'])]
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
					{
						type: 'grammar',
						id: 'kalimat-tanya',
						words: [
							{ su: 'naon', id: 'apa' },
							{ su: 'saha', id: 'siapa' },
							{ su: 'iraha', id: 'kapan' },
							{ su: 'di mana', id: 'di mana' },
							{ su: 'ka mana', id: 'ke mana' },
							{ su: 'ti mana', id: 'dari mana' },
							{ su: 'kumaha', id: 'bagaimana' },
							{ su: 'sabaraha', id: 'berapa' },
							{ su: 'naha / kunaon', id: 'kenapa' },
							{ su: 'mana', id: 'yang mana' }
						]
					}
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
						'sabelas',
						'dua belas',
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
	}
];
