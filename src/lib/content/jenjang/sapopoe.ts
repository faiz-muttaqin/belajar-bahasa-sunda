import type { Source, VocabTheme } from '../types.js';

/**
 * Kosakata kehidupan sehari-hari (sapopoé): kegiatan pagi, pekerjaan rumah, dapur dan masak,
 * ibadah harian, kerja, belanja dan uang, barang di rumah, pakaian, serta arah dan
 * transportasi. Mengisi celah G3 dan G6 di docs/plans/jalur-pelajaran.md.
 *
 * Sumber utama: Kamus Indonesia-Sunda-Cerbon (Balai Bahasa Provinsi Jawa Barat, edisi
 * revisi 2022), yang memberi kata Sunda untuk tiap kata Indonesia dan menandai bentuk lemes
 * dengan "(lem)"; teks buku Pamekar Diajar Basa Sunda SD/MI Kelas I sampai VI (bacaan
 * berbahasa Sunda tanpa definisi, dipakai untuk memastikan kata itu dipakai dan untuk contoh
 * kutipan); Wikipédia Sunda untuk angkot dan beus; Wikikamus, Wiktionary (kaikki.org) dan
 * hibersunda sebagai pembanding tingkat bahasa. Kata yang sudah ada di vocab.ts, levels.ts,
 * jenjang/alam.ts, jenjang/gaul.ts dan undak-usuk/ (misalnya dahar, hudang, mandi, saré, indit,
 * balik, digawé, meuli, mésér, solat, ngaji, puasa, calana, topi, dapur, pasar, warung, duit,
 * artos, mahal, murah, kénca, katuhu) tidak diulang di sini.
 *
 * Tingkat bahasa: Balai hanya menandai bentuk lemes. Kata yang tidak ditandai dan tidak punya
 * pasangan lemes diberi 'netral'; kata dengan pasangan lemes diberi 'loma' dan pasangannya
 * ditulis di `alt` (dengan awalan "lemes:"). Contoh yang bernote "Pamekar" dikutip dari buku
 * itu (sebagian dipendekkan); contoh bernote "contoh disusun" disusun untuk situs ini.
 *
 * Diverifikasi 8 Desember 2026 terhadap teks sumber yang dikutip; belum dicek penutur asli.
 * Metode dan hasil: docs/research/jenjang/sapopoe.md.
 */
export const sapopoeSources: Source[] = [
	{
		id: 'sapopoe-balai-kamus',
		title: 'Kamus Indonesia-Sunda-Cerbon (Balai Bahasa Provinsi Jawa Barat, edisi revisi 2022)',
		url: 'https://balaibahasajabar.kemendikdasmen.go.id/wp-content/uploads/2023/09/Buku-Kamus19-Lengkap_compressed.pdf',
		author: 'Balai Bahasa Provinsi Jawa Barat',
		note: 'Kata Indonesia dengan padanan Sunda; bentuk lemes bertanda "(lem)". Teks PDF dibaca dengan pdftotext; dipakai untuk hampir semua kata di berkas ini.'
	},
	{
		id: 'sapopoe-pamekar-1',
		title: 'Pamekar Diajar Basa Sunda pikeun Murid SD/MI Kelas I (Kurikulum 2013)',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-i-9786021300008-9786021300015.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Latihan membaca kata (sabun, lampu, kaos, sendal, sapatu), bacaan selokan (runtah), dialog membeli lauk (masak) dan pantun anak tentang mandi.'
	},
	{
		id: 'sapopoe-pamekar-2',
		title: 'Pamekar Diajar Basa Sunda pikeun Murid SD/MI Kelas II (Kurikulum 2013)',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-ii-9786021300008-9786021300022.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Bacaan "Pancén Yudi" (rutinitas pagi: mandi, ngosok huntu, anduk, ngeunteung, sajadah, sarung, sasarap) dengan daftar padanan kata.'
	},
	{
		id: 'sapopoe-pamekar-3',
		title: 'Pamekar Diajar Basa Sunda pikeun Murid SD/MI Kelas III (Kurikulum 2013)',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-iii-9786021300008-9786021300039.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Bacaan pasar (dagang, balanja, papakéan) dan bacaan piknik naik angkot.'
	},
	{
		id: 'sapopoe-pamekar-4',
		title: 'Pamekar Diajar Basa Sunda pikeun Murid SD/MI Kelas IV (Kurikulum 2013)',
		url: 'https://ebin.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-iv-9786021300008-9786021300046.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Bacaan kebersihan lingkungan (terminal, setatsion).'
	},
	{
		id: 'sapopoe-pamekar-5',
		title: 'Pamekar Diajar Basa Sunda pikeun Murid SD/MI Kelas V (Kurikulum 2013)',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-v-9786021300008-9786021300053.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Bacaan kecelakaan di jalan (meuntas jalan) dan kutipan wawancara (mayar).'
	},
	{
		id: 'sapopoe-pamekar-6',
		title: 'Pamekar Diajar Basa Sunda pikeun Murid SD/MI Kelas VI (Kurikulum 2013)',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-vi-9786021300008-9786021300060.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Bacaan kesehatan (ngumbah leungeun disabunan).'
	},
	{
		id: 'sapopoe-pamekar-sma-11',
		title: 'Pamekar Diajar Basa Sunda pikeun Murid SMA/SMK/MA/MAK Kelas XI',
		url: 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-sma-smk-ma-mak-kelas-xi-9786021300114-9786021300138.html',
		author: 'Dinas Pendidikan Provinsi Jawa Barat',
		note: 'Bacaan perjalanan (jalan lempeng, nanjak, pungkal-péngkol) dan bacaan Hélaran Jampana Tasikmalaya (jalan parapatan).'
	},
	{
		id: 'sapopoe-suwiki-angkot',
		title: 'Angkot (Wikipédia basa Sunda)',
		url: 'https://su.wikipedia.org/wiki/Angkot',
		author: 'Wikipédia Sunda',
		note: 'Angkot singgetan tina Angkutan Kota/Perkotaan, sebutan untuk salah satu model kendaraan umum.'
	},
	{
		id: 'sapopoe-suwiki-beus',
		title: 'Beus (Wikipédia basa Sunda)',
		url: 'https://su.wikipedia.org/wiki/Beus',
		author: 'Wikipédia Sunda',
		note: 'Beus: kendaraan besar beroda yang dipakai membawa banyak penumpang; berasal dari kata Latin omnibus.'
	},
	{
		id: 'sapopoe-idwikt',
		title: 'Wikikamus bahasa Indonesia: lema bahasa Sunda',
		url: 'https://id.wiktionary.org/wiki/Kategori:su:Lema',
		author: 'Wikikamus',
		note: 'Arti dan tingkat bahasa (loma, lemes) untuk eunteung, dangdan, anggoan, méngkol, dan lain-lain; dibaca dari static/data/kamus.json.'
	},
	{
		id: 'sapopoe-kaikki',
		title: 'Wiktionary (bahasa Inggris), entri bahasa Sunda, ekstrak kaikki.org',
		url: 'https://kaikki.org/dictionary/Sundanese/index.html',
		author: 'Kontributor Wiktionary, diolah kaikki.org',
		note: 'Arti Inggris untuk kasur, kulkas, dompét, lempeng, istrika, payung dan lain-lain; dibaca dari static/data/kamus.json.'
	},
	{
		id: 'sapopoe-hibersunda',
		title: 'hibersunda: undakUsukBasa.json (kamus undak-usuk basa)',
		url: 'https://github.com/hiberin/hibersunda',
		author: 'Rumah Inovasi Hiberin Digital',
		note: 'Pasangan loma dan lemes (lisah, pajeng, kacapanon, sambetan); dibaca dari static/data/kamus.json.'
	}
];

const BALAI = 'sapopoe-balai-kamus';

export const sapopoeVocab: VocabTheme[] = [
	{
		id: 'kegiatan-pagi',
		title: 'Kegiatan pagi: bangun sampai berangkat',
		description:
			'Rutinitas dari bangun tidur sampai berangkat sekolah atau kerja. Hudang, mandi, dahar, indit dan balik sudah ada di tema Kata kerja sehari-hari.',
		items: [
			{
				su: 'ngosok huntu',
				id: 'menggosok gigi',
				register: 'netral',
				example: {
					su: 'Tara poho disabun jeung ngosok huntu.',
					id: 'Tidak lupa bersabun dan menggosok gigi.',
					note: 'Pamekar II, "Pancén Yudi".'
				}
			},
			{
				su: 'sabun',
				id: 'sabun',
				register: 'netral',
				example: {
					su: 'Naha mandi kudu maké sabun?',
					id: 'Mengapa mandi harus memakai sabun?',
					note: 'Pamekar I (pertanyaan bacaan).'
				}
			},
			{
				su: 'anduk',
				id: 'handuk',
				register: 'netral',
				example: {
					su: 'Mun geus mandi, sok dielap ku anduk.',
					id: 'Kalau sudah mandi, biasanya dilap dengan handuk.',
					note: 'Pamekar II, "Pancén Yudi".'
				}
			},
			{
				su: 'eunteung',
				id: 'cermin',
				register: 'loma',
				note: 'Wikikamus menandai loma; Balai: cermin = *eunteung*. Pasangan lemes tidak ditemukan di sumber yang dibaca.'
			},
			{
				su: 'ngeunteung',
				id: 'bercermin',
				register: 'loma',
				alt: 'ngaca',
				example: {
					su: 'Bari ngeunteung, Yudi rarat-rérét ka luhur ka handap.',
					id: 'Sambil bercermin, Yudi melirik ke atas dan ke bawah.',
					note: 'Pamekar II, "Pancén Yudi".'
				},
				note: 'Pamekar II menyamakan *ngeunteung* dengan *ngaca*.'
			},
			{
				su: 'nyisir',
				id: 'menyisir (rambut)',
				register: 'netral',
				note: 'Balai: menyisir = *nyisir*. Rambut ada di tema Anggota tubuh.'
			},
			{
				su: 'maké baju',
				id: 'berpakaian',
				register: 'netral',
				note: 'Balai: berpakaian = *maké baju*.',
				example: {
					su: 'Rap maké baju jeung sarung.',
					id: 'Cepat mengenakan baju dan sarung.',
					note: 'Pamekar II, "Pancén Yudi".'
				}
			},
			{
				su: 'ngaganti',
				id: 'mengganti, berganti',
				register: 'netral',
				example: {
					su: 'Yudi ngaganti sarung ku calan saragam sakola.',
					id: 'Yudi mengganti sarung dengan celana seragam sekolah.',
					note: 'Pamekar II, "Pancén Yudi" (ditulis *calan*).'
				}
			}
		],
		sources: [BALAI, 'sapopoe-pamekar-1', 'sapopoe-pamekar-2', 'sapopoe-idwikt']
	},
	{
		id: 'kerja-rumah',
		title: 'Pekerjaan rumah: menyapu, mencuci, membersihkan',
		description:
			'Kata kerja dan alat untuk membersihkan dan merapikan rumah. Ada pasangan kata kerja lemes untuk ngumbah di kamus-pagawean.ts (undak-usuk).',
		items: [
			{ su: 'sapu', id: 'sapu', register: 'netral', note: 'Balai: sapu = *sapu*.' },
			{ su: 'nyapu', id: 'menyapu', register: 'netral' },
			{ su: 'ngepél', id: 'mengepel', register: 'netral' },
			{
				su: 'kaén pél',
				id: 'kain pel',
				register: 'netral',
				note: 'Balai: pel = *kaén pél*.'
			},
			{
				su: 'ngistrika',
				id: 'menyetrika',
				register: 'netral',
				alt: 'ngalicin',
				note: 'Balai: menyetrika = *ngistrika*; *ngalicin*.'
			},
			{
				su: 'istrika',
				id: 'setrika',
				register: 'netral',
				alt: 'licinan',
				note: 'Balai: setrika = *istrika*; *licinan*. Wiktionary (kaikki) memuat *istrika* sebagai alat dan sebagai kata kerja.'
			},
			{
				su: 'moé',
				id: 'menjemur',
				register: 'netral',
				alt: 'poéan (jemuran)',
				note: 'Balai: menjemur = *moé*; jemuran = *poéan*. Bentuk dengan awalan tidak ditemukan di sumber yang dibaca.'
			},
			{
				su: 'ngumbah leungeun',
				id: 'mencuci tangan',
				register: 'loma',
				example: {
					su: 'Ngumbah leungeun disabunan téh saméméh sarapan, saméméh dahar.',
					id: 'Mencuci tangan dengan sabun itu sebelum sarapan, sebelum makan.',
					note: 'Pamekar VI (bacaan kesehatan), dipendekkan.'
				},
				note: 'Balai: cuci = *nyeuseuh*; *ngumbah*. Pamekar memakai *ngumbah* untuk tangan.'
			},
			{ su: 'émbér', id: 'ember', register: 'netral' },
			{ su: 'gayung', id: 'gayung', register: 'netral', alt: 'siwur' },
			{ su: 'baskom', id: 'baskom', register: 'netral' },
			{
				su: 'runtah',
				id: 'sampah',
				register: 'netral',
				example: {
					su: 'Urang ulah miceun runtah ka solokan.',
					id: 'Kita jangan membuang sampah ke selokan.',
					note: 'Pamekar I (bacaan tentang selokan tersumbat).'
				}
			},
			{ su: 'miceun', id: 'membuang', register: 'netral' },
			{
				su: 'beresih',
				id: 'bersih',
				register: 'netral',
				note: 'Balai: bersih = *beresih*. Wikikamus juga memuat *bersih* (*hégar*).'
			},
			{
				su: 'ngaberesihan',
				id: 'membersihkan',
				register: 'netral',
				note: 'Balai: membersihkan = *ngaberesihan*.'
			},
			{ su: 'kotor', id: 'kotor', register: 'netral' },
			{ su: 'ngarapihkeun', id: 'merapikan', register: 'netral' },
			{
				su: 'nyimpen',
				id: 'menyimpan',
				register: 'netral',
				alt: 'neundeun',
				note: 'Balai: menyimpan = *nyimpen*; *neundeun*.'
			},
			{
				su: 'ngahurungkeun',
				id: 'menyalakan',
				register: 'netral',
				note: 'Balai: menyalakan = *ngahurungkeun*. Pamekar III dan IV memuat *ngahurungkeun*. Kata untuk "mematikan" lampu tidak ditemukan di sumber yang dibaca (Balai memberi *maéhan*, yang berarti membunuh).'
			},
			{ su: 'konci', id: 'kunci', register: 'netral' },
			{ su: 'ngonci', id: 'mengunci', register: 'netral' }
		],
		sources: [
			BALAI,
			'sapopoe-pamekar-1',
			'sapopoe-pamekar-3',
			'sapopoe-pamekar-4',
			'sapopoe-pamekar-6',
			'sapopoe-kaikki',
			'sapopoe-idwikt'
		]
	},
	{
		id: 'dapur-masak',
		title: 'Dapur dan memasak',
		description:
			'Alat dapur, bahan dasar dan cara memasak. Dapur dan pawon ada di tema Tempat dan arah.',
		items: [
			{
				su: 'masak',
				id: 'memasak',
				register: 'netral',
				alt: 'olah, ngolah',
				example: {
					su: 'Apan ibu mah ahli masak.',
					id: 'Bukankah ibu itu ahli memasak.',
					note: 'Pamekar I (dialog membeli lauk emas).'
				},
				note: 'Balai: memasak = *olah*; *masak*.'
			},
			{
				su: 'kompor',
				id: 'kompor',
				register: 'netral',
				note: 'Tidak ada di Balai. Pamekar I, III dan IV memuat *kompor*.'
			},
			{ su: 'seuneu', id: 'api', register: 'netral', note: 'Balai: api = *seuneu*.' },
			{
				su: 'ngaliwet',
				id: 'menanak nasi (cara liwet)',
				register: 'netral',
				note: 'Muncul delapan kali di Pamekar; arti diambil dari konteks dan pengetahuan umum (nasi liwet), tidak ada definisi di sumber yang dibaca.'
			},
			{
				su: 'ngagodog',
				id: 'merebus',
				register: 'netral',
				alt: 'godogan (rebusan)',
				note: 'Balai: rebus = *ngagodog*; rebusan = *godogan*.'
			},
			{
				su: 'minyak',
				id: 'minyak',
				register: 'loma',
				alt: 'lemes: lisah',
				note: 'Balai: minyak = *minyak*; (lem) *lisah*. hibersunda dan Wikikamus mencatat *lisah* sebagai lemes.'
			},
			{
				su: 'kawali',
				id: 'wajan',
				register: 'netral',
				alt: 'katél',
				note: 'Balai: wajan = *katél*; *kawali*.'
			},
			{ su: 'panci', id: 'panci', register: 'netral' },
			{ su: 'piring', id: 'piring', register: 'netral' },
			{ su: 'gelas', id: 'gelas', register: 'netral' },
			{ su: 'séndok', id: 'sendok', register: 'netral' },
			{ su: 'garpuh', id: 'garpu', register: 'netral' },
			{ su: 'mangkok', id: 'mangkuk', register: 'netral' },
			{ su: 'kulkas', id: 'kulkas', register: 'netral' }
		],
		sources: [
			BALAI,
			'sapopoe-pamekar-1',
			'sapopoe-pamekar-3',
			'sapopoe-pamekar-4',
			'sapopoe-kaikki',
			'sapopoe-hibersunda'
		]
	},
	{
		id: 'ibadah-harian',
		title: 'Ibadah harian dan waktu salat',
		description:
			'Kata di sekitar salat dan doa. Solat, ngaji dan puasa (dan bentuk lemesnya) sudah ada di kamus-pagawean.ts (undak-usuk); masjid ada di tema Tempat dan arah.',
		items: [
			{
				su: 'adan',
				id: 'azan',
				register: 'netral',
				note: 'Balai: azan = *adan*.'
			},
			{
				su: 'ngadua',
				id: 'berdoa',
				register: 'netral',
				example: {
					su: 'Saméméh diajar urang kudu ngadu’a heula.',
					id: 'Sebelum belajar kita harus berdoa dulu.',
					note: 'Pamekar II, "Pancén Yudi" (ditulis *ngadu’a*).'
				},
				note: 'Balai: berdoa = *ngadua*; doa = *dua* (bukan angka dua).'
			},
			{
				su: 'wulu',
				id: 'wudu',
				register: 'loma',
				alt: 'lemes: abdas',
				note: 'Balai: wudu = *wulu*; (lem) *abdas*. hibersunda mencatat *abdas* sebagai lemes untuk orang lain.'
			},
			{
				su: 'sajadah',
				id: 'sajadah',
				register: 'netral',
				example: {
					su: 'Tuluy ngamparkeun sajadah.',
					id: 'Lalu menggelar sajadah.',
					note: 'Pamekar II, "Pancén Yudi".'
				}
			},
			{ su: 'mukena', id: 'mukena', register: 'netral', note: 'Balai: mukena = *mukena*.' },
			{
				su: 'subuh',
				id: 'waktu subuh',
				register: 'netral',
				example: {
					su: 'Cong Yudi solat subuh.',
					id: 'Lalu Yudi salat subuh.',
					note: 'Pamekar II, "Pancén Yudi".'
				}
			},
			{
				su: 'magrib',
				id: 'waktu magrib',
				register: 'netral',
				note: 'Muncul di beberapa buku Pamekar tanpa definisi; arti dari konteks dan pengetahuan umum.'
			}
		],
		sources: [BALAI, 'sapopoe-pamekar-2', 'sapopoe-hibersunda']
	},
	{
		id: 'kerja-harian',
		title: 'Kerja dan tempat kerja',
		description:
			'Pekerjaan, kantor, gaji dan libur. Gawé atau digawé (kerja) ada di tema Kata kerja sehari-hari.',
		items: [
			{
				su: 'ngantor',
				id: 'berkantor, pergi ke kantor',
				register: 'netral',
				note: 'Balai: berkantor = *ngantor*.'
			},
			{ su: 'kantor', id: 'kantor', register: 'netral' },
			{ su: 'pabrik', id: 'pabrik', register: 'netral' },
			{
				su: 'pagawé',
				id: 'karyawan, pekerja',
				register: 'netral',
				note: 'Balai: karyawan = *pagawé*.'
			},
			{
				su: 'buruh',
				id: 'buruh',
				register: 'netral',
				note: 'Balai: buruh = *buruh*. Balai juga memberi *buruh* sebagai padanan gaji; arti itu tidak dipakai di sini.'
			},
			{
				su: 'patani',
				id: 'petani',
				register: 'netral',
				note: 'Balai: petani = *patani*.'
			},
			{
				su: 'gajih',
				id: 'gaji',
				register: 'netral',
				note: 'Balai: gaji = *gajih*.'
			},
			{
				su: 'gajihan',
				id: 'gajian (hari menerima gaji)',
				register: 'netral',
				note: 'Balai: gajian = *gajihan*.'
			},
			{
				su: 'peré',
				id: 'libur',
				register: 'netral',
				note: 'Balai: libur = *peré*. Libur sendiri juga dipakai dalam percakapan, tetapi tidak ditemukan di sumber yang dibaca.'
			},
			{ su: 'rapat', id: 'rapat (pertemuan)', register: 'netral', note: 'Balai: rapat = *rapat*.' }
		],
		sources: [BALAI]
	},
	{
		id: 'balanja-duit',
		title: 'Belanja dan uang',
		description:
			'Berbelanja, menjual, membayar dan meminjam. Meuli, mésér, duit, artos, harga, mahal dan murah sudah ada di tema lain dan di undak-usuk.',
		items: [
			{
				su: 'balanja',
				id: 'berbelanja',
				register: 'netral',
				example: {
					su: 'Di pasar ramé ku anu dagang jeung nu balanja.',
					id: 'Di pasar ramai oleh yang berjualan dan yang berbelanja.',
					note: 'Pamekar III (bacaan tentang pasar).'
				},
				note: 'Balai: berbelanja = *balanja*; belanja (n) = *balanja*.'
			},
			{
				su: 'jualan',
				id: 'berjualan; barang dagangan',
				register: 'netral',
				alt: 'icalan',
				note: 'Balai: berjualan = *jualan*; *icalan*.'
			},
			{
				su: 'nu meuli',
				id: 'pembeli',
				register: 'netral',
				note: 'Balai: pembeli = *nu meuli*.'
			},
			{
				su: 'nu dagang',
				id: 'pedagang, penjual',
				register: 'netral',
				note: 'Balai: pedagang = *nu dagang*; penjual = *nu ngajual*; *nu ngical*.'
			},
			{
				su: 'nawar',
				id: 'menawar',
				register: 'loma',
				note: 'hibersunda mencatat *nawar* sebagai loma. Balai memuat tawar hanya untuk rasa hambar, tidak untuk menawar harga.'
			},
			{ su: 'ongkos', id: 'ongkos, biaya', register: 'netral', note: 'Balai: ongkos = *ongkos*.' },
			{
				su: 'pulangan',
				id: 'kembalian',
				register: 'netral',
				note: 'Balai: kembalian = *pulangan*.'
			},
			{
				su: 'teundeunan',
				id: 'tabungan',
				register: 'netral',
				alt: 'tabungan',
				note: 'Balai: tabungan = *tabungan*; *teundeunan*.'
			},
			{
				su: 'dompét',
				id: 'dompet',
				register: 'netral',
				note: 'Balai: dompet = *dompét*; *tempat duit*. Wiktionary (kaikki): *dompét* = wallet.'
			},
			{ su: 'toko', id: 'toko', register: 'netral', note: 'Balai: toko = *warung*; *toko*.' },
			{ su: 'kasir', id: 'kasir', register: 'netral' },
			{ su: 'bank', id: 'bank', register: 'netral' },
			{ su: 'karcis', id: 'karcis, tiket', register: 'netral', note: 'Balai: karcis = *karcis*.' }
		],
		sources: [BALAI, 'sapopoe-pamekar-3', 'sapopoe-hibersunda', 'sapopoe-kaikki']
	},
	{
		id: 'barang-imah',
		title: 'Barang dan bagian rumah',
		description:
			'Perabot, bagian rumah dan benda kecil di rumah. Imah dan kamar ada di tema Tempat dan arah.',
		items: [
			{ su: 'kasur', id: 'kasur', register: 'netral', note: 'Balai: kasur = *kasur*.' },
			{ su: 'samak', id: 'tikar', register: 'netral', note: 'Balai: tikar = *samak*.' },
			{ su: 'korsi', id: 'kursi', register: 'netral' },
			{ su: 'méja', id: 'meja', register: 'netral' },
			{ su: 'lomari', id: 'lemari', register: 'netral' },
			{ su: 'jandéla', id: 'jendela', register: 'netral' },
			{ su: 'panto', id: 'pintu', register: 'netral', note: 'Balai: pintu = *panto*.' },
			{ su: 'hateup', id: 'atap', register: 'netral' },
			{ su: 'lanté', id: 'lantai', register: 'netral' },
			{
				su: 'dingding',
				id: 'dinding',
				register: 'netral',
				alt: 'pipinding',
				note: 'Pamekar memakai *témbok*.'
			},
			{ su: 'pager', id: 'pagar', register: 'netral' },
			{
				su: 'buruan',
				id: 'halaman (rumah)',
				register: 'netral',
				note: 'Balai: halaman (pekarangan) = *buruan*.'
			},
			{
				su: 'lampu',
				id: 'lampu',
				register: 'netral',
				note: 'Balai: lampu = *lampu*. Pamekar I memuatnya sebagai latihan membaca kata.'
			},
			{ su: 'kipas', id: 'kipas', register: 'netral', alt: 'ilir' },
			{ su: 'radio', id: 'radio', register: 'netral' },
			{
				su: 'jam',
				id: 'jam (benda)',
				register: 'netral',
				alt: 'béker',
				note: 'Balai: jam = *jam*; *béker*. Jam sebagai waktu ada di tema Waktu.'
			}
		],
		sources: [BALAI, 'sapopoe-pamekar-1', 'sapopoe-idwikt', 'sapopoe-hibersunda']
	},
	{
		id: 'pakaian',
		title: 'Pakaian dan perlengkapan',
		description:
			'Pakaian, alas kaki dan benda yang dibawa. Baju, calana, topi dan sarung (atau samping) sudah ada di undak-usuk; papakéan berarti pakaian secara umum.',
		items: [
			{
				su: 'papakéan',
				id: 'pakaian (umum)',
				register: 'netral',
				example: {
					su: 'Anu dagang sayur henteu ngahiji jeung nu dagang papakéan.',
					id: 'Yang berjualan sayur tidak bergabung dengan yang berjualan pakaian.',
					note: 'Pamekar III (bacaan tentang pasar).'
				},
				note: 'Balai memberi *acuk* dan *baju* untuk pakaian (di undak-usuk). *Papakéan* dikutip dari Pamekar.'
			},
			{
				su: 'kaméja',
				id: 'kemeja',
				register: 'netral',
				note: 'Balai: kemeja = *kaméja*.'
			},
			{ su: 'kaos', id: 'kaus', register: 'netral', note: 'Balai: kaus = *kaos*.' },
			{
				su: 'kaos kaki',
				id: 'kaus kaki',
				register: 'netral',
				note: 'Balai: kaus kaki = *kaos kaki*.'
			},
			{
				su: 'sapatu',
				id: 'sepatu',
				register: 'netral',
				example: {
					su: 'Ka sakola kudu maké sapatu.',
					id: 'Ke sekolah harus memakai sepatu.',
					note: 'contoh disusun'
				},
				note: 'Balai: sepatu = *sapatu*. Pamekar memuatnya 36 kali.'
			},
			{ su: 'sendal', id: 'sandal', register: 'netral', alt: 'ceplék (sandal jepit)' },
			{ su: 'jékét', id: 'jaket', register: 'netral' },
			{ su: 'dasi', id: 'dasi', register: 'netral' },
			{
				su: 'beubeur',
				id: 'sabuk, ikat pinggang',
				register: 'netral',
				alt: 'beulitan',
				note: 'Balai: sabuk = *beubeur*; *beulitan*. Wikikamus dan hibersunda memberi *beubeur* sebagai loma untuk gesper.'
			},
			{ su: 'kancing', id: 'kancing', register: 'netral' },
			{
				su: 'pésak',
				id: 'saku, kantong baju',
				register: 'netral',
				alt: 'saku',
				note: 'Balai: saku = *saku*; *pésak*. Wiktionary (kaikki): *pésak* = pocket.'
			},
			{ su: 'tas', id: 'tas', register: 'netral', alt: 'tas tonggong (ransel)' },
			{
				su: 'kacamata',
				id: 'kacamata',
				register: 'loma',
				alt: 'lemes: kacapanon',
				note: 'Balai: kacamata = (lem) *kacapanon*. Wikikamus menandai *kacapanon* sebagai loma; di sini mengikuti Balai (lemes).'
			},
			{
				su: 'érloji',
				id: 'arloji, jam tangan',
				register: 'netral',
				note: 'Balai: arloji = *érloji*.'
			},
			{ su: 'kaén', id: 'kain', register: 'netral', alt: 'lawon' }
		],
		sources: [
			BALAI,
			'sapopoe-pamekar-1',
			'sapopoe-pamekar-3',
			'sapopoe-idwikt',
			'sapopoe-hibersunda'
		]
	},
	{
		id: 'arah-transportasi',
		title: 'Arah jalan dan transportasi',
		description:
			'Menanyakan dan memahami arah, kendaraan dan tempat naik. Kénca, katuhu, hareup, tukang, deukeut dan jauh ada di tema Tempat dan arah; naék dan turun dengan bentuk lemesnya di undak-usuk.',
		items: [
			{
				su: 'lempeng',
				id: 'lurus',
				register: 'netral',
				example: {
					su: 'Jalan lempeng, jalan nanjak, pungkal-péngkol.',
					id: 'Jalan lurus, jalan menanjak, berkelok-kelok.',
					note: 'Pamekar XI (SMA, bacaan perjalanan), dipendekkan.'
				},
				note: 'Balai: lurus = *lempeng*. Wiktionary (kaikki): *lempeng* = straight.'
			},
			{
				su: 'méngkol',
				id: 'berbelok',
				register: 'netral',
				alt: 'péngkol (belokan)',
				example: {
					su: 'Ti dieu lempeng waé, tuluy méngkol ka kénca.',
					id: 'Dari sini lurus saja, lalu belok ke kiri.',
					note: 'contoh disusun'
				},
				note: 'Wikikamus: *méngkol* = berbelok; Pamekar XI: *pungkal-péngkol*. Balai memuat *pengkol* (a) = *méngkol*; *péngkolan*. Dialog di dialogues.ts menulis *mengkol* tanpa é; di sini ditulis *méngkol* seperti di Wikikamus dan Balai.'
			},
			{
				su: 'parapatan',
				id: 'perempatan',
				register: 'netral',
				example: {
					su: 'Ti dieu lempeng waé, nepi ka parapatan, tuluy méngkol ka katuhu.',
					id: 'Dari sini lurus saja sampai perempatan, lalu belok ke kanan.',
					note: 'contoh disusun'
				},
				note: 'Balai: perempatan = *parapatan*. Pamekar XI: jalan *parapatan* Nagarawangi (bacaan Hélaran Jampana Tasikmalaya).'
			},
			{
				su: 'simpang',
				id: 'simpangan jalan, persimpangan',
				register: 'netral',
				note: 'Balai: simpang = *simpang*.'
			},
			{
				su: 'alun-alun',
				id: 'alun-alun',
				register: 'netral',
				note: 'Balai: alun-alun = *alun-alun*.'
			},
			{
				su: 'setatsion',
				id: 'stasiun',
				register: 'netral',
				alt: 'stasion',
				example: {
					su: 'Geura pék ilikan di sisi jalan, di terminal, di setatsion.',
					id: 'Coba perhatikan di pinggir jalan, di terminal, di stasiun.',
					note: 'Pamekar IV, dipendekkan.'
				},
				note: 'Balai: stasiun = *setatsion*; Pamekar IV menulis *setatsion*. Dialog dan latihan di situs ini menulis *stasion* (ejaan serapan, juga di Pamekar sebagai judul drama).'
			},
			{ su: 'terminal', id: 'terminal', register: 'netral' },
			{
				su: 'macét',
				id: 'macet',
				register: 'netral',
				alt: 'magol',
				note: 'Balai: macet = *macét*; *magol*. Pamekar memuatnya 11 kali.'
			},
			{ su: 'gang', id: 'gang', register: 'netral', note: 'Balai: gang = *gang*.' },
			{ su: 'trotoar', id: 'trotoar', register: 'netral' },
			{
				su: 'sasak',
				id: 'jembatan',
				register: 'netral',
				alt: 'jambatan',
				note: 'Balai: jembatan = *jambatan*; *sasak*. Wikikamus: *sasak* = jembatan.'
			},
			{
				su: 'meuntas',
				id: 'menyeberang',
				register: 'netral',
				example: {
					su: 'Maranéhna kakara sadar, meuntas jalan gedé kurang ati-ati.',
					id: 'Mereka baru sadar, menyeberang jalan besar kurang hati-hati.',
					note: 'Pamekar V (bacaan kecelakaan), dipendekkan.'
				},
				note: 'Balai: menyeberang = *meuntas*.'
			},
			{
				su: 'kasasar',
				id: 'tersesat, nyasar',
				register: 'netral',
				note: 'Balai: tersesat = *kasasar*.'
			},
			{
				su: 'pituduh',
				id: 'petunjuk',
				register: 'netral',
				note: 'Balai: petunjuk = *pituduh*.'
			},
			{ su: 'peta', id: 'peta', register: 'netral' },
			{
				su: 'ngaliwatan',
				id: 'melewati',
				register: 'netral',
				note: 'Balai: melewati = *ngaliwatan*; lewat = *liwat*.'
			},
			{
				su: 'ngajemput',
				id: 'menjemput',
				register: 'netral',
				alt: 'mapag',
				note: 'Balai: menjemput = *ngajemput*; *mapag*.'
			},
			{
				su: 'angkot',
				id: 'angkot (angkutan kota)',
				register: 'netral',
				example: {
					su: 'Miosna kana angkot, ngahaja kénging nyéwa.',
					id: 'Berangkatnya naik angkot, sengaja menyewa.',
					note: 'Pamekar III, dipendekkan. Kalimat memakai lemes.'
				},
				note: 'Wikipédia Sunda: *singgetan tina* Angkutan Kota/Perkotaan, sebutan untuk salah satu model kendaraan umum.'
			},
			{
				su: 'beus',
				id: 'bus',
				register: 'netral',
				note: 'Wikipédia Sunda: kendaraan besar beroda untuk membawa banyak penumpang, dari kata Latin omnibus.'
			},
			{
				su: 'karéta',
				id: 'kereta',
				register: 'netral',
				alt: 'karéta api',
				note: 'Balai: kereta api = *karéta api*.'
			},
			{ su: 'mobil', id: 'mobil', register: 'netral' },
			{
				su: 'motor',
				id: 'sepeda motor',
				register: 'netral',
				note: 'Balai: sepeda motor = *motor*.'
			},
			{
				su: 'sapédah',
				id: 'sepeda',
				register: 'netral',
				example: {
					su: 'Abdi ka sakola ngabantun sapédah.',
					id: 'Saya ke sekolah membawa sepeda.',
					note: 'Pamekar II (latihan kalimat). Kalimat memakai lemes (*abdi*, *ngabantun*).'
				},
				note: 'Balai: sepeda = *sapédah*.'
			},
			{
				su: 'ojég',
				id: 'ojek',
				register: 'netral',
				alt: 'ngojég (mengojek)'
			},
			{ su: 'béca', id: 'becak', register: 'netral' },
			{ su: 'taksi', id: 'taksi', register: 'netral' },
			{ su: 'treuk', id: 'truk', register: 'netral' },
			{
				su: 'parahu',
				id: 'perahu',
				register: 'netral',
				note: 'Balai: perahu = *parahu*.'
			},
			{ su: 'kapal', id: 'kapal', register: 'netral', alt: 'kapal terbang (pesawat)' },
			{
				su: 'supir',
				id: 'sopir',
				register: 'netral',
				note: 'Balai: sopir = *supir*.'
			},
			{
				su: 'panumpang',
				id: 'penumpang',
				register: 'netral',
				note: 'Balai: penumpang = *panumpang*.'
			}
		],
		sources: [
			BALAI,
			'sapopoe-pamekar-3',
			'sapopoe-pamekar-4',
			'sapopoe-pamekar-5',
			'sapopoe-pamekar-sma-11',
			'sapopoe-suwiki-angkot',
			'sapopoe-suwiki-beus',
			'sapopoe-idwikt',
			'sapopoe-kaikki'
		]
	}
];
