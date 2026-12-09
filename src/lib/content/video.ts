/**
 * Listening and shadowing videos from YouTube (docs/research/video-percakapan.md).
 *
 * Titles and channels are copied exactly from YouTube oEmbed on `checkedOn`, including its odd
 * spaces (double or trailing); never retype or tidy them. `scripts/cek-video.ts` compares them.
 * Nobody has watched these videos yet: every entry is `belum-ditinjau`, and `ragam`, `tingkat`,
 * `hasText` and `isi` are guesses from the title, channel and duration. The user watches them
 * later and says which to keep or drop; record that in `TINJAUAN`, not in the data below.
 *
 * Privacy: the site never loads anything from YouTube on its own. A video is a plain link until
 * the reader presses "Putar di sini" (see `VideoKartu.svelte`).
 */

/** Group on the `/video/` page. */
export type Kategori =
	| 'tutorial'
	| 'percakapan'
	| 'podcast-vlog'
	| 'film-komedi'
	| 'dongeng-wayang'
	| 'video-ajar'
	| 'warta';

export const KATEGORI: readonly Kategori[] = [
	'tutorial',
	'percakapan',
	'podcast-vlog',
	'film-komedi',
	'dongeng-wayang',
	'video-ajar',
	'warta'
];

export const KATEGORI_LABELS: Record<Kategori, string> = {
	tutorial: 'Tutorial',
	percakapan: 'Percakapan dan dialog',
	'podcast-vlog': 'Podcast dan vlog',
	'film-komedi': 'Film dan komedi',
	'dongeng-wayang': 'Dongéng dan wayang',
	'video-ajar': 'Video ajar sekolah',
	warta: 'Warta'
};

/** What each group is good for, in one sentence. */
export const KATEGORI_PENJELASAN: Record<Kategori, string> = {
	tutorial:
		'Pengajar menjelaskan kata, kalimat atau aturan. Cocok untuk pemula dan untuk meniru satu kalimat.',
	percakapan:
		'Dua penutur atau lebih bertukar kalimat. Sebagian tugas sekolah, jadi ucapannya perlu dinilai dulu.',
	'podcast-vlog':
		'Obrolan alami dan cepat. Dengarkan sebagai latihan telinga, per potongan, jangan ditiru kalimat demi kalimat.',
	'film-komedi': 'Percakapan dengan cerita dan lawakan. Sering tanpa teks dan memakai ragam gaul.',
	'dongeng-wayang':
		'Satu penutur bercerita atau dalang bermain wayang. Bagus untuk irama dan babasan, bukan percakapan sehari-hari.',
	'video-ajar': 'Video pelajaran muatan lokal SD, SMP dan SMA, atau tugas murid.',
	warta: 'Berita berbahasa Sunda dengan ragam resmi (lemes). Untuk tahap lanjut.'
};

export type Tingkat = 'pemula' | 'pemula-menengah' | 'menengah' | 'menengah-lanjut' | 'lanjut';

export const TINGKAT_LABELS: Record<Tingkat, string> = {
	pemula: 'Pemula',
	'pemula-menengah': 'Pemula sampai menengah',
	menengah: 'Menengah',
	'menengah-lanjut': 'Menengah ke atas',
	lanjut: 'Lanjut'
};

/** Speech level of the video, guessed from the title. `belum-dicek` when even a guess is not possible. */
export type RagamVideo = 'loma' | 'lemes' | 'campuran' | 'belum-dicek';

export const RAGAM_LABELS: Record<RagamVideo, string> = {
	loma: 'Loma',
	lemes: 'Lemes',
	campuran: 'Loma dan lemes',
	'belum-dicek': 'Belum dicek'
};

/** Subtitles or transcript. Only set when the title says so. */
export type AdaTeks = 'sunda' | 'indonesia' | 'tidak' | 'belum-dicek';

export const TEKS_LABELS: Record<AdaTeks, string> = {
	sunda: 'Teks Sunda',
	indonesia: 'Subtitle Indonesia',
	tidak: 'Tanpa teks',
	'belum-dicek': 'Teks belum dicek'
};

/**
 * Review state. `belum-ditinjau`: nobody has watched it (shown with that label). `dipakai`: the
 * user watched it and keeps it (label gone). `dibuang`: the user dropped it (shown nowhere).
 */
export type StatusTinjauan = 'belum-ditinjau' | 'dipakai' | 'dibuang';

/** The user's verdict on one video; see `TINJAUAN`. */
export type Tinjauan = {
	status: Exclude<StatusTinjauan, 'belum-ditinjau'>;
	/** What the user said, for example "ucapan jelas, tempo pas". */
	catatan?: string;
	/** Date of the verdict, `YYYY-MM-DD`. */
	tanggal: string;
};

/** A video with its review state filled in. */
export type VideoTinjau = {
	status: StatusTinjauan;
	catatan?: string;
	tanggal?: string;
};

/**
 * Lesson codes: `D01` to `D22` for the basic path, `S01` to `S10` (SD), `M01` to `M06` (SMP) and
 * `A01` to `A08` (SMA) and `K01` to `K07` (university) for the enrichment stages.
 */
export type KodePelajaran = string;

export const KODE_PELAJARAN = /^(D(0[1-9]|1\d|2[0-2])|S(0[1-9]|10)|M0[1-6]|A0[1-8]|K0[1-7])$/;

export type Video = {
	/** Order of the research table: `V01` to `V41`. Stable; the lesson map uses it. */
	kode: string;
	/** YouTube id, 11 characters. */
	id: string;
	/** Exactly as oEmbed returned it. */
	title: string;
	/** True when the title is mostly Sundanese, so it is set apart with `lang="su"`. */
	titleSunda?: true;
	/** Exactly as oEmbed returned it. */
	channel: string;
	/** `m:ss` or `h:mm:ss`. */
	duration: string;
	kategori: Kategori;
	/** The research table's own word for the format, for example "tutorial panjang". */
	format: string;
	tingkat: Tingkat;
	ragam: RagamVideo;
	/** What the video covers, guessed from the title. */
	isi: string;
	/** Dialect, when the channel or title suggests something other than Priangan. A guess. */
	dialect?: string;
	hasText: AdaTeks;
	/** Lessons this video belongs to; see `PETA_PELAJARAN` for the order shown in a lesson. */
	lessons: KodePelajaran[];
	/** Why it was picked and what to watch out for. */
	note: string;
	/** Date the oEmbed check passed, `YYYY-MM-DD`. */
	checkedOn: string;
	/** Filled in from `TINJAUAN`; `belum-ditinjau` when the user has not given a verdict. */
	review: VideoTinjau;
	/** Start and end of the chosen cut, in seconds. */
	startSeconds?: number;
	endSeconds?: number;
};

export type Kanal = {
	/** Exactly as oEmbed returned it for the example video. */
	name: string;
	catatan: string;
	contoh: { id: string; title: string };
	checkedOn: string;
};

const CEK = '2026-12-08';

/** Researched data only. Never put a verdict here; use `TINJAUAN`. */
const daftarMentah: Omit<Video, 'review'>[] = [
	{
		kode: 'V01',
		id: 'ZhQN2HyADnk',
		title: 'Belajar Percakapan Bahasa Sunda Sehari-hari dengan Mudah',
		channel: 'Belajar Bahasa Sunda',
		duration: '6:16',
		kategori: 'tutorial',
		format: 'tutorial',
		tingkat: 'pemula',
		ragam: 'campuran',
		isi: 'percakapan pendek; tingkat campuran (dugaan)',
		hasText: 'belum-dicek',
		lessons: ['D01', 'D03'],
		note: 'Judul menjanjikan percakapan sehari-hari; kanal sama punya versi 1 jam dan 20 menit.',
		checkedOn: CEK
	},
	{
		kode: 'V02',
		id: '_V2Jo1dO-ko',
		title: 'Full Satu Jam Belajar Bahasa Sunda Dengan Mudah',
		channel: 'Belajar Bahasa Sunda',
		duration: '1:00:04',
		kategori: 'tutorial',
		format: 'tutorial panjang',
		tingkat: 'pemula',
		ragam: 'campuran',
		isi: 'kompilasi; campuran (dugaan)',
		hasText: 'belum-dicek',
		lessons: [],
		note: 'Satu jam: pakai sebagai bank bahan, jangan ditonton sekali duduk. Cari bab yang sesuai pelajaran.',
		checkedOn: CEK
	},
	{
		kode: 'V03',
		id: 'eNFe2eiojY0',
		title: '10+ Percakapan Bahasa Sunda Sehari-hari yang Sering Dipakai',
		channel: 'Sundain Yuk!',
		duration: '5:05',
		kategori: 'tutorial',
		format: 'tutorial',
		tingkat: 'pemula',
		ragam: 'loma',
		isi: 'percakapan; ragam anak muda menurut hasil pencarian',
		hasText: 'belum-dicek',
		lessons: ['D01'],
		note: 'Hasil pencarian menyebut frasa ini lazim dipakai anak muda; ragam kemungkinan loma.',
		checkedOn: CEK
	},
	{
		kode: 'V04',
		id: 'rsEIG70y0HE',
		title: 'Kalimat Bahasa Sunda Sehari-hari dan Artinya -  Belajar Bahasa Sunda #1',
		channel: 'Sundain Yuk!',
		duration: '6:58',
		kategori: 'tutorial',
		format: 'tutorial',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'kalimat sehari-hari (bukan dialog utuh)',
		hasText: 'belum-dicek',
		lessons: ['D01'],
		note: 'Seri bernomor (#1); daftar kalimat, cocok untuk menirukan satu kalimat sekali.',
		checkedOn: CEK
	},
	{
		kode: 'V05',
		id: 'uVaUw7VF9Po',
		title: 'Penggunaan kata Mah, Atuh, Tea, Teh, Dalam Bahasa Sunda - Belajar Bahasa Sunda',
		channel: 'Sundain Yuk!',
		duration: '3:42',
		kategori: 'tutorial',
		format: 'tutorial partikel',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'penjelasan dengan contoh',
		hasText: 'belum-dicek',
		lessons: ['D04'],
		note: 'Topiknya *mah*, *atuh*, *téa*, *téh*: sama dengan inti D04.',
		checkedOn: CEK
	},
	{
		kode: 'V06',
		id: 'G5d7gO2G-AY',
		title: '"SIMKURING", "ABDI", "UING" dan "AING" ini bedanya. #bahasasunda #amonestv',
		channel: 'AMONES TV',
		duration: '2:15',
		kategori: 'tutorial',
		format: 'tutorial pendek',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'membedakan simkuring, abdi, uing, aing',
		hasText: 'belum-dicek',
		lessons: ['D02'],
		note: 'Cocok untuk membangun rasa arah hormat kata ganti.',
		checkedOn: CEK
	},
	{
		kode: 'V07',
		id: '_41emd53xo0',
		title: 'Aing, Urang, Abdi, Simkuring Bedanya Adalah ll Belajar Bahasa Sunda',
		channel: 'Pemimpi07',
		duration: '3:50',
		kategori: 'tutorial',
		format: 'tutorial pendek',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'aing, urang, abdi, simkuring',
		hasText: 'belum-dicek',
		lessons: ['D02'],
		note: 'Pembanding untuk video di atas; bandingkan apakah penjelasannya sejalan.',
		checkedOn: CEK
	},
	{
		kode: 'V08',
		id: 'Q9fDF1RBlyo',
		title: 'Cara Perkenalan Diri dalam Bahasa Sunda ❗ Wawanohan Basa Sunda',
		channel: 'Aldi MR',
		duration: '6:25',
		kategori: 'tutorial',
		format: 'tutorial',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'perkenalan diri',
		hasText: 'belum-dicek',
		lessons: ['D03'],
		note: 'Judul: wawanohan basa Sunda; cocok dengan kata tanya dan perkenalan.',
		checkedOn: CEK
	},
	{
		kode: 'V09',
		id: 'qppDSjtCt5Q',
		title: 'Belajar Bahasa Sunda Sehari hari: Cara Beli atau Jajan dalam Bahasa Sunda',
		channel: 'Belajar Bahasa Sunda',
		duration: '8:03',
		kategori: 'tutorial',
		format: 'tutorial',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'jajan dan membeli',
		hasText: 'belum-dicek',
		lessons: ['D06'],
		note: 'Percakapan membeli; cocok dengan harga dan pasar.',
		checkedOn: CEK
	},
	{
		kode: 'V10',
		id: 'wP_MveJVkBg',
		title: 'Belajar bahasa sunda percakapan sehar-hari | beli beras ke warung',
		channel: 'cai sunda',
		duration: '2:34',
		kategori: 'percakapan',
		format: 'percakapan peran',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'beli beras ke warung',
		hasText: 'belum-dicek',
		lessons: ['D06', 'D13'],
		note: 'Judul menyebut situasi warung; pendek, mudah ditiru.',
		checkedOn: CEK
	},
	{
		kode: 'V11',
		id: 'oynwTLOJh5o',
		title: 'belajar bahasa sunda percakapan sehari-hari | ketika bertamu ke rumah teman',
		channel: 'cai sunda',
		duration: '3:02',
		kategori: 'percakapan',
		format: 'percakapan peran',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'bertamu ke rumah teman',
		hasText: 'belum-dicek',
		lessons: ['D12'],
		note: 'Situasi bertamu sama dengan dialog `bertamu` di D12.',
		checkedOn: CEK
	},
	{
		kode: 'V12',
		id: 'A_TBLloLpaw',
		title: 'Ucapan Idul Fitri dalam Bahasa Sunda Sehari-Hari II Lebaran',
		channel: 'Belajar Bahasa Sunda',
		duration: '4:34',
		kategori: 'tutorial',
		format: 'tutorial',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'ucapan Idul Fitri',
		hasText: 'belum-dicek',
		lessons: ['D01', 'D20'],
		note: 'Ucapan Lebaran; berguna sebelum silaturahmi keluarga.',
		checkedOn: CEK
	},
	{
		kode: 'V13',
		id: 'zwLDzAQWbKw',
		title: 'Percakapan Bahasa Sunda Sehari-hari - Cara Memberikan Respon Bahagia',
		channel: 'Sundain Yuk!',
		duration: '6:02',
		kategori: 'percakapan',
		format: 'percakapan',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'cara menanggapi kabar baik',
		hasText: 'belum-dicek',
		lessons: ['D15'],
		note: 'Tanggapan emosi dan seruan.',
		checkedOn: CEK
	},
	{
		kode: 'V14',
		id: 'LW93IButd8k',
		title: 'Kalimat bahasa Sunda Lemes dan Artinya |  Belajar Bahasa Sunda #6',
		channel: 'Sundain Yuk!',
		duration: '10:34',
		kategori: 'tutorial',
		format: 'tutorial lemes',
		tingkat: 'pemula-menengah',
		ragam: 'lemes',
		isi: 'kalimat lemes dan artinya',
		hasText: 'belum-dicek',
		lessons: ['D08', 'D22'],
		note: 'Seri bernomor (#6); contoh kalimat lemes untuk dituruti sebagai pola.',
		checkedOn: CEK
	},
	{
		kode: 'V15',
		id: 'vsC-MZ8MF54',
		title: 'Undak Uduk Basa dina Paguneman (Sunda7)',
		titleSunda: true,
		channel: 'Sundanisa',
		duration: '5:45',
		kategori: 'tutorial',
		format: 'tutorial dengan dialog',
		tingkat: 'menengah',
		ragam: 'campuran',
		isi: 'undak-usuk basa dalam paguneman',
		hasText: 'belum-dicek',
		lessons: ['D08', 'D22'],
		note: 'Judul menyebut *paguneman*: peluang melihat loma dan lemes dalam dialog.',
		checkedOn: CEK
	},
	{
		kode: 'V16',
		id: 'W4yM8MI69BE',
		title: 'Ragam Basa Hormat (basa loma, lemes keur sorangan, lemes keur batur)',
		titleSunda: true,
		channel: 'edwin rachmatulloh',
		duration: '9:42',
		kategori: 'tutorial',
		format: 'tutorial sekolah',
		tingkat: 'menengah',
		ragam: 'campuran',
		isi: 'loma, lemes keur sorangan, lemes keur batur',
		hasText: 'belum-dicek',
		lessons: ['D02', 'D22'],
		note: 'Sama dengan pembagian ragam yang dipakai di situs.',
		checkedOn: CEK
	},
	{
		kode: 'V17',
		id: 'TXYs7L3Oz9s',
		title: 'PERBEDAAN SUNDA KASAR DAN HALUS | saung kalingga',
		channel: 'Saung Kalingga',
		duration: '15:59',
		kategori: 'tutorial',
		format: 'tutorial',
		tingkat: 'pemula-menengah',
		ragam: 'campuran',
		isi: 'perbedaan Sunda kasar dan halus',
		hasText: 'belum-dicek',
		lessons: ['D22'],
		note: 'Cukup panjang; pakai untuk mengenali beda kasar, loma dan lemes.',
		checkedOn: CEK
	},
	{
		kode: 'V18',
		id: 'pu6oohTtGXs',
		title: 'Paguneman Telepon || Percakapan || Bahasa Sunda || Al-Irsyad Satya Islamic School',
		channel: 'SundaNice',
		duration: '5:48',
		kategori: 'percakapan',
		format: 'dialog sekolah',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'paguneman telepon',
		hasText: 'belum-dicek',
		lessons: ['D19'],
		note: 'Tugas sekolah: dialog telepon, mungkin dibacakan murid.',
		checkedOn: CEK
	},
	{
		kode: 'V19',
		id: 'UjIA_oln64A',
		title: 'Paguneman (Percakapan dina Telpon)',
		channel: 'Dina Herlina',
		duration: '1:07',
		kategori: 'percakapan',
		format: 'dialog pendek',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'paguneman dina telepon',
		hasText: 'belum-dicek',
		lessons: ['D19'],
		note: 'Sangat pendek; cocok untuk tiru satu kali.',
		checkedOn: CEK
	},
	{
		kode: 'V20',
		id: '3K8kDcVCLoI',
		title: 'Teman Sekamar Eps. 55 | Basa Sunda feat Budi Dalton',
		channel: 'Guzman Sige',
		duration: '1:08:00',
		kategori: 'podcast-vlog',
		format: 'podcast',
		tingkat: 'menengah-lanjut',
		ragam: 'belum-dicek',
		isi: 'basa Sunda bersama Budi Dalton; obrolan santai',
		hasText: 'belum-dicek',
		lessons: ['D20'],
		note: 'Judul menyebut basa Sunda dan Budi Dalton, tokoh budaya Sunda. Panjang dan cepat: dengar dengan sengaja, per potongan.',
		checkedOn: CEK
	},
	{
		kode: 'V21',
		id: 'g7ytusW7Sqg',
		title: 'ABG - ARIF BRATA BELAJAR NGOMONG SUNDA DARI KAMAL OCON',
		channel: 'Bintang Emon',
		duration: '59:15',
		kategori: 'podcast-vlog',
		format: 'podcast komedi',
		tingkat: 'pemula-menengah',
		ragam: 'belum-dicek',
		isi: 'pelajaran ngomong Sunda untuk penutur nonSunda',
		hasText: 'belum-dicek',
		lessons: ['D04'],
		note: 'Judul: belajar ngomong Sunda; penutur Sunda mengajar orang luar. Sifat hiburan; kebenaran perlu dicek.',
		checkedOn: CEK
	},
	{
		kode: 'V22',
		id: '5YoD9a_gHLU',
		title: 'NU TIASA NYARIOS SUNDA KADARIEU feat GUZMAN SIGE',
		titleSunda: true,
		channel: 'Pandji Pragiwaksono',
		duration: '35:43',
		kategori: 'podcast-vlog',
		format: 'podcast',
		tingkat: 'menengah',
		ragam: 'belum-dicek',
		isi: 'membahas berbahasa Sunda',
		hasText: 'belum-dicek',
		lessons: ['D17', 'D18'],
		note: 'Kanal nasional; kualitas bahasa Sunda perlu dinilai user.',
		checkedOn: CEK
	},
	{
		kode: 'V23',
		id: 'CJFrMJXFvO8',
		title: 'CITRA KIRANA TERAPKAN BERBAHASA SUNDA DIRUMAH, REZKY ADHITYA KEBINGUNGAN!!',
		channel: 'CikyCitraRezky',
		duration: '12:52',
		kategori: 'podcast-vlog',
		format: 'vlog keluarga',
		tingkat: 'pemula-menengah',
		ragam: 'belum-dicek',
		isi: 'berbahasa Sunda di rumah',
		hasText: 'belum-dicek',
		lessons: ['D07', 'D08'],
		note: 'Judul: keluarga berbahasa Sunda di rumah: dekat dengan tujuan percakapan keluarga.',
		checkedOn: CEK
	},
	{
		kode: 'V24',
		id: 'oTFDi0oPcGo',
		title: 'PERSIAPAN BAHASA SUNDA UNTUK PULANG KAMPUNG KE BANDUNG! 🧳',
		channel: 'Kimbab Family',
		duration: '19:55',
		kategori: 'podcast-vlog',
		format: 'vlog',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'persiapan bahasa Sunda untuk pulang kampung ke Bandung',
		hasText: 'belum-dicek',
		lessons: ['D20'],
		note: 'Judul menyebut persiapan pulang kampung; sesuai dengan silaturahmi.',
		checkedOn: CEK
	},
	{
		kode: 'V25',
		id: 'yPFT-oVeVS8',
		title: 'Fajar: Bahasa Sunda (Study Tour)',
		channel: 'Stand Up Kompas TV',
		duration: '3:00',
		kategori: 'film-komedi',
		format: 'stand up',
		tingkat: 'menengah',
		ragam: 'belum-dicek',
		isi: 'bahasa Sunda sebagai bahan lawakan',
		hasText: 'belum-dicek',
		lessons: ['D04'],
		note: 'Hiburan, bukan pelajaran. Berguna mengenali intonasi dan partikel.',
		checkedOn: CEK
	},
	{
		kode: 'V26',
		id: 'TVKLf05QWas',
		title: 'KABAYAN 2018 || Film Pendek (bahasa sunda) sub indo',
		channel: 'BYFILMS PRODUCTION ',
		duration: '8:27',
		kategori: 'film-komedi',
		format: 'film pendek',
		tingkat: 'menengah',
		ragam: 'belum-dicek',
		isi: 'bahasa Sunda; tokoh Kabayan',
		hasText: 'indonesia',
		lessons: ['D12'],
		note: 'Judul menyebut subtitle Indonesia: calon terbaik untuk dengar dengan teks.',
		checkedOn: CEK
	},
	{
		kode: 'V27',
		id: 'SrLV0EE7Y-E',
		title:
			'Wayang Bodoran - Giri Harja III - Cepot Paranormal - Asep Sunandar | SUBTITLE INDONESIA',
		channel: 'Dian Records Official',
		duration: '58:41',
		kategori: 'dongeng-wayang',
		format: 'wayang golek',
		tingkat: 'menengah-lanjut',
		ragam: 'belum-dicek',
		isi: 'Cepot bersama dalang Asep Sunandar; ragam wayang',
		hasText: 'indonesia',
		lessons: ['D15', 'D21'],
		note: 'Ragam pedalangan, bukan sehari-hari. Berguna untuk irama, humor dan babasan.',
		checkedOn: CEK
	},
	{
		kode: 'V28',
		id: 'T27Tl_DRjfM',
		title: 'FILM CERITA SUNDA PAMAJIKAN BAWEL MATAK JENGKEL',
		channel: 'KASBA OFFICIAL (Katineung Sunda Baheula) ',
		duration: '20:16',
		kategori: 'film-komedi',
		format: 'film cerita',
		tingkat: 'menengah',
		ragam: 'belum-dicek',
		isi: 'percakapan pasangan; ragam rumah tangga',
		hasText: 'belum-dicek',
		lessons: ['D07', 'D15'],
		note: 'Situasi rumah tangga: nada keluarga. Mungkin tanpa teks.',
		checkedOn: CEK
	},
	{
		kode: 'V29',
		id: 'tAkx_jkw5vw',
		title: 'BERANGKAT KONDANGAN || KOMEDI SUNDA NYAI & AKANG @akangenday.official',
		channel: 'Akang Enday Official',
		duration: '24:24',
		kategori: 'film-komedi',
		format: 'komedi',
		tingkat: 'menengah',
		ragam: 'belum-dicek',
		isi: 'Nyai dan Akang; ragam gaul',
		hasText: 'belum-dicek',
		lessons: ['D15'],
		note: 'Komedi percakapan dua tokoh; mungkin tanpa teks.',
		checkedOn: CEK
	},
	{
		kode: 'V30',
		id: '_CsvVINq-R0',
		title: 'KISAH SITU BAGENDIT | JUARA 1 FILM PENDEK BAHASA SUNDA OLEH BALAI BAHASA JAWA BARAT',
		channel: 'Simpul Project',
		duration: '5:49',
		kategori: 'film-komedi',
		format: 'film pendek',
		tingkat: 'menengah',
		ragam: 'belum-dicek',
		isi: 'juara 1 lomba film pendek Balai Bahasa Jawa Barat',
		hasText: 'belum-dicek',
		lessons: ['D12'],
		note: 'Judul menyebut penghargaan dari Balai Bahasa: indikasi kualitas bahasa, tetap perlu ditonton.',
		checkedOn: CEK
	},
	{
		kode: 'V31',
		id: 'LYv3J-PwcFk',
		title: 'Dongeng Bahasa Sunda "Sangkuriang" - Sasakala Tangkuban Parahu',
		channel: 'Nopi Krisnawati',
		duration: '7:49',
		kategori: 'dongeng-wayang',
		format: 'dongéng',
		tingkat: 'menengah',
		ragam: 'belum-dicek',
		isi: 'Sangkuriang, sasakala Tangkuban Parahu',
		hasText: 'belum-dicek',
		lessons: ['S07', 'M04'],
		note: 'Tuturan dongéng, satu penutur. Cocok untuk telinga, bukan percakapan.',
		checkedOn: CEK
	},
	{
		kode: 'V32',
		id: 'h8Lh0fZXxBA',
		title: 'Pemenang I Mendongeng Kategori Putri Jenjang SMP, FTBI Jawa Barat  2024',
		channel: 'Balai Bahasa Provinsi Jawa Barat',
		duration: '7:39',
		kategori: 'dongeng-wayang',
		format: 'dongéng lomba',
		tingkat: 'menengah',
		ragam: 'belum-dicek',
		isi: 'pemenang FTBI Jawa Barat 2024, tingkat SMP',
		hasText: 'belum-dicek',
		lessons: ['M04'],
		note: 'Unggah resmi Balai Bahasa; pembawaan lomba biasanya jelas.',
		checkedOn: CEK
	},
	{
		kode: 'V33',
		id: 'OJc-Q0kaxDw',
		title: 'Basa Sunda 7 || Materi Paguneman',
		titleSunda: true,
		channel: 'Ruang Belajar',
		duration: '7:02',
		kategori: 'video-ajar',
		format: 'video ajar SMP',
		tingkat: 'pemula-menengah',
		ragam: 'belum-dicek',
		isi: 'materi paguneman kelas 7',
		hasText: 'belum-dicek',
		lessons: ['D12', 'M01'],
		note: 'Pembahasan *paguneman*; ada contoh dialog menurut judul.',
		checkedOn: CEK
	},
	{
		kode: 'V34',
		id: 'bF3NeY6gM78',
		title: 'Paguneman ~ Bahasa Sunda SMP Kelas 7',
		channel: 'TV DISDIKPORA KARAWANG',
		duration: '5:19',
		kategori: 'video-ajar',
		format: 'video ajar SMP',
		tingkat: 'pemula-menengah',
		ragam: 'belum-dicek',
		isi: 'paguneman kelas 7 oleh TV Disdikpora Karawang',
		dialect: 'Karawang (dugaan dari kanal)',
		hasText: 'belum-dicek',
		lessons: ['M01'],
		note: 'Kanal dinas pendidikan; dialek Karawang mungkin berbeda dari Priangan.',
		checkedOn: CEK
	},
	{
		kode: 'V35',
		id: 'ROnBk88o4Mg',
		title: 'Ngenyang Rega Barang (Menawar Harga Barang)',
		channel: 'KARYA KREATIF',
		duration: '5:47',
		kategori: 'percakapan',
		format: 'dialog dengan teks',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'ngenyang rega barang: menawar harga',
		hasText: 'belum-dicek',
		lessons: ['D06'],
		note: 'Dialog menawar; tepat untuk pelajaran harga.',
		checkedOn: CEK
	},
	{
		kode: 'V36',
		id: 'K6xVWtPVL20',
		title: 'Contoh Negosiasi dalam Bahasa Sunda Kelas X IPA',
		channel: 'SMAN1 Pasirkuda',
		duration: '2:43',
		kategori: 'video-ajar',
		format: 'tugas SMA',
		tingkat: 'menengah',
		ragam: 'belum-dicek',
		isi: 'contoh negosiasi kelas X',
		hasText: 'belum-dicek',
		lessons: ['A02'],
		note: 'Tugas siswa: kualitas ucapan tidak pasti.',
		checkedOn: CEK
	},
	{
		kode: 'V37',
		id: '1n81O7LySWk',
		title: 'ANIMASI BASA SUNDA EPS. 1 - PAGUNEMAN: HASNA UDUR',
		titleSunda: true,
		channel: 'NaNaNa Kids Channel',
		duration: '2:52',
		kategori: 'percakapan',
		format: 'animasi',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'paguneman bertema Hasna udur (sakit)',
		hasText: 'belum-dicek',
		lessons: ['D14'],
		note: 'Animasi pendek berdialog; sakit sesuai D14.',
		checkedOn: CEK
	},
	{
		kode: 'V38',
		id: 'CNEkvlC_SF8',
		title: 'Pelajaran Bahasa Sunda Kelas 1 SD Tema 4 Kulawarga/Keluarga',
		channel: 'Joe Sunda',
		duration: '1:07',
		kategori: 'video-ajar',
		format: 'video ajar SD',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'tema kulawarga kelas 1',
		hasText: 'belum-dicek',
		lessons: ['D07', 'S02'],
		note: 'Sangat pendek; ucapan kosakata keluarga.',
		checkedOn: CEK
	},
	{
		kode: 'V39',
		id: 'pHaY-A2-GQI',
		title: 'Ngapalkeun Babarengan - Dialog bahasa Sunda kelas III',
		channel: 'Rena Melina',
		duration: '3:14',
		kategori: 'video-ajar',
		format: 'video ajar SD',
		tingkat: 'pemula',
		ragam: 'belum-dicek',
		isi: 'dialog bahasa Sunda kelas III',
		hasText: 'belum-dicek',
		lessons: ['S07'],
		note: 'Judul: dialog kelas III; baru diunggah.',
		checkedOn: CEK
	},
	{
		kode: 'V40',
		id: 'l5rirfYaDpQ',
		title: 'KALAWARTA  03 JANUARY 2023',
		titleSunda: true,
		channel: 'TVRI Jawa Barat',
		duration: '30:01',
		kategori: 'warta',
		format: 'warta TV',
		tingkat: 'lanjut',
		ragam: 'lemes',
		isi: 'Kalawarta TVRI Jawa Barat',
		hasText: 'belum-dicek',
		lessons: ['A03'],
		note: 'Judul Kalawarta kemungkinan buletin berbahasa Sunda dari TVRI Jawa Barat; belum dipastikan seluruhnya bahasa Sunda. Ragam lemes resmi.',
		checkedOn: CEK
	},
	{
		kode: 'V41',
		id: 'cntyM53yNE0',
		title: 'Contoh Warta Sunda || bahasasunda.id || Pasanggiri Tingkat Provinsi Jawa Barat',
		channel: 'bahasasunda id - Gemanakarnalle',
		duration: '4:05',
		kategori: 'warta',
		format: 'contoh warta',
		tingkat: 'menengah-lanjut',
		ragam: 'belum-dicek',
		isi: 'contoh warta untuk Pasanggiri tingkat provinsi',
		hasText: 'belum-dicek',
		lessons: ['A03'],
		note: 'Contoh dari bahasasunda.id untuk lomba; ragam resmi.',
		checkedOn: CEK
	}
];

/**
 * Channels worth following. Names and example titles come from oEmbed on `checkedOn`. The notes
 * come from the channel name and the example title only; nobody has watched them.
 */
export const kanal: Kanal[] = [
	{
		name: 'RIFIRDUS',
		catatan: 'Kartun berdubbing Sunda. Ragam gaul (dugaan dari judul).',
		contoh: { id: 'Bhvi9_LDl7U', title: 'Kumpulan perjurigan (dubbing sunda)' },
		checkedOn: CEK
	},
	{
		name: 'FIKSI AUNUROFIK',
		catatan:
			'Sketsa Sunda. Muncul dalam studi UPI tentang ragam basa (dari hasil pencarian, belum dibaca).',
		contoh: { id: 'Qjoy5RVuXZ0', title: 'URANG SUNDA NGOMONG B INDONESIA PART IV' },
		checkedOn: CEK
	},
	{
		name: 'Rais Nada',
		catatan: 'Film pendek Sunda berseri.',
		contoh: { id: 'MQ_xqlKD-io', title: 'PAPASAKAN || FILM PENDEK SUNDA ' },
		checkedOn: CEK
	},
	{
		name: 'Ridwan Remin',
		catatan: 'Guzman Sige dan Kamal Ocon, podcast komedi Sunda.',
		contoh: {
			id: 'OuLilsQy0mo',
			title: 'SALING SEMPROT EPS 42 - GUZMAN SIGE & KAMAL OCON SIAP MENGHIBUR ANDA DI SHOW MEREKA'
		},
		checkedOn: CEK
	}
];

/**
 * Which videos go with which lesson, in the order shown (shortest and clearest first where the
 * research says so). Copied from "Peta ke pelajaran" in the research note. A lesson without an
 * entry has no video yet (D05, D09, D10, D11, D16).
 */
export const PETA_PELAJARAN: Record<KodePelajaran, string[]> = {
	D01: ['V01', 'V03', 'V04', 'V12'],
	D02: ['V06', 'V07', 'V16'],
	D03: ['V01', 'V08'],
	D04: ['V05', 'V25', 'V21'],
	D06: ['V09', 'V10', 'V35'],
	D07: ['V23', 'V38', 'V28'],
	D08: ['V14', 'V15', 'V23'],
	D12: ['V11', 'V26', 'V30', 'V33'],
	D13: ['V10'],
	D14: ['V37'],
	D15: ['V13', 'V29', 'V27', 'V28'],
	D17: ['V22'],
	D18: ['V22'],
	D19: ['V18', 'V19'],
	D20: ['V12', 'V24', 'V20'],
	D21: ['V27'],
	D22: ['V14', 'V15', 'V16', 'V17'],
	S02: ['V38'],
	S07: ['V39', 'V31'],
	M01: ['V33', 'V34'],
	M04: ['V32', 'V31'],
	A02: ['V36'],
	A03: ['V40', 'V41']
};

/**
 * The user's verdicts, the one place to edit after watching. Key is the video code, for example:
 *
 *   V03: { status: 'dipakai', catatan: 'ucapan jelas', tanggal: '2026-12-20' },
 *   V25: { status: 'dibuang', catatan: 'terlalu cepat', tanggal: '2026-12-20' }
 *
 * `dipakai` drops the "Belum ditinjau" label; `dibuang` hides the video from lessons and `/video/`.
 * Videos without an entry stay `belum-ditinjau`.
 */
export const TINJAUAN: Record<string, Tinjauan> = {};

/** Merge verdicts into the data. Pure, so the three states can be tested with sample verdicts. */
export function terapkanTinjauan(
	daftar: readonly Omit<Video, 'review'>[],
	tinjauan: Readonly<Record<string, Tinjauan>>
): Video[] {
	return daftar.map((v) => {
		const t = tinjauan[v.kode];
		return { ...v, review: t ? { ...t } : { status: 'belum-ditinjau' } };
	});
}

/** Every researched video, including dropped ones. Only the checks and the link script need this. */
export const semuaVideo: Video[] = terapkanTinjauan(daftarMentah, TINJAUAN);

/** Videos that may be shown anywhere: everything except `dibuang`. */
export function yangTampil(daftar: readonly Video[]): Video[] {
	return daftar.filter((v) => v.review.status !== 'dibuang');
}

export const videos: Video[] = yangTampil(semuaVideo);

const byKode = new Map(videos.map((v) => [v.kode, v]));

export function videoByKode(kode: string): Video | undefined {
	return byKode.get(kode);
}

/** Lesson page id (`d04`, `s02`) to the code used in the map (`D04`, `S02`). */
export function kodeDariId(lessonId: string): KodePelajaran {
	return lessonId.toUpperCase();
}

/** Videos for one lesson in map order. Empty when the lesson has none. */
export function videoUntukPelajaran(kode: KodePelajaran): Video[] {
	return (PETA_PELAJARAN[kode] ?? []).flatMap((k) => {
		const v = byKode.get(k);
		return v ? [v] : [];
	});
}

export function watchUrl(video: Pick<Video, 'id' | 'startSeconds'>): string {
	const t = video.startSeconds ? `&t=${video.startSeconds}s` : '';
	return `https://www.youtube.com/watch?v=${video.id}${t}`;
}

/** The only address ever put in an iframe, and only after the reader asks to play. */
export function embedUrl(video: Pick<Video, 'id' | 'startSeconds' | 'endSeconds'>): string {
	const query = new URLSearchParams({ rel: '0', autoplay: '1' });
	if (video.startSeconds) query.set('start', String(video.startSeconds));
	if (video.endSeconds) query.set('end', String(video.endSeconds));
	return `https://www.youtube-nocookie.com/embed/${video.id}?${query}`;
}

/** Foundations for listening and shadowing, with what the sources do and do not show. */
export const LANDASAN = {
	sumber: [
		{
			title:
				'Foote dan McDonough (2017), Using shadowing with mobile technology to improve L2 pronunciation',
			url: 'https://www.benjamins.com/catalog/jslp.3.1.02foo',
			catatan:
				'Menurut abstraknya: 16 peserta menirukan dialog pendek selama delapan minggu dan membaik pada keterpahaman dan kelancaran, kecuali logat. Sampelnya kecil dan studinya tentang bahasa Inggris.'
		},
		{
			title: 'Wikipédia: Input hypothesis (Krashen)',
			url: 'https://en.wikipedia.org/wiki/Input_hypothesis',
			catatan:
				'Gagasan umum: bahasa kedua berkembang dari masukan yang dipahami. Halaman itu mencatat kritik: sulit diuji, dan peran interaksi serta keluaran dianggap kurang.'
		}
	],
	batas: [
		'Shadowing diteliti terutama pada bahasa Inggris sebagai bahasa kedua. Belum ada penelitian tentang bahasa Sunda yang ditemukan, jadi ini asumsi kerja, bukan hasil penelitian untuk Sunda.',
		'Mendengar saja tidak cukup untuk berbicara. Karena itu langkah "balas" penting, dan video bukan pengganti berbicara dengan keluarga.',
		'Meniru penutur yang belum dikenal bisa membawa kebiasaan yang salah: ragam kasar, dialek lain, atau bahasa tugas murid. Itu alasan setiap video diberi label "Belum ditinjau".'
	]
} as const;

/** Steps for one round, from the research note ("Cara memakai satu video"). */
export const LANGKAH_TIRU: readonly { judul: string; isi: string }[] = [
	{
		judul: 'Dengar tanpa teks',
		isi: 'Satu kali, hanya untuk menangkap suasana: siapa berbicara kepada siapa, loma atau lemes.'
	},
	{
		judul: 'Dengar dengan teks',
		isi: 'Pakai subtitle bila ada, atau teks dialog di pelajaran. Catat kata yang sudah kamu kenal.'
	},
	{
		judul: 'Tirukan per kalimat',
		isi: 'Jeda, ucapkan keras dengan tempo yang sama, ulangi tiga kali.'
	},
	{
		judul: 'Balas',
		isi: 'Pilih satu kalimat dan jawab dengan kalimat sendiri, dengan arah hormat yang benar.'
	},
	{
		judul: 'Ulangi besok',
		isi: 'Tanpa teks. Hanya dua sampai tiga kalimat yang perlu dimasukkan ke kotak ulangan.'
	}
];
