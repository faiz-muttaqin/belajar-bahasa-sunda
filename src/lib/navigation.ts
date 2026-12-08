import type { Path } from '$app/types';

/** Section pages as literals, checked against the real routes below. */
export type SectionPath =
	| 'pelajaran/'
	| 'partikel/'
	| 'tata-basa/'
	| 'undak-usuk/'
	| 'kosakata/'
	| 'kamus/'
	| 'video/'
	| 'percakapan/'
	| 'latihan/'
	| 'babasan/'
	| 'jenjang/'
	| 'tentang/';
export const sectionPathsExist: SectionPath extends Path ? true : never = true;

export type SectionId =
	| 'beranda'
	| 'pelajaran'
	| 'partikel'
	| 'tata-basa'
	| 'undak-usuk'
	| 'kosakata'
	| 'kamus'
	| 'video'
	| 'percakapan'
	| 'latihan'
	| 'babasan'
	| 'jenjang'
	| 'tentang';

export type Section = {
	id: SectionId;
	label: string;
	path: SectionPath | '/';
	/** One plain sentence: used in the menu sheet and on the home page. */
	summary: string;
	/** One of the five mobile tab-bar destinations. */
	inTabBar: boolean;
};

export const sections: readonly Section[] = [
	{
		id: 'beranda',
		label: 'Beranda',
		path: '/',
		summary: 'Halaman awal dan urutan belajar yang disarankan.',
		inTabBar: false
	},
	{
		id: 'pelajaran',
		label: 'Pelajaran',
		path: 'pelajaran/',
		summary:
			'Pelajaran berurutan dari sapaan sampai percakapan utuh, dengan penanda mana yang dihafal dan mana yang berpola.',
		inTabBar: true
	},
	{
		id: 'partikel',
		label: 'Partikel',
		path: 'partikel/',
		summary: 'Téh, mah, atuh, euy dan kata ekspresi lain yang membuat kalimat terasa Sunda.',
		inTabBar: false
	},
	{
		id: 'tata-basa',
		label: 'Tata basa',
		path: 'tata-basa/',
		summary: 'Susunan kalimat, kata tanya, ingkar, imbuhan dan kalimat majemuk.',
		inTabBar: false
	},
	{
		id: 'undak-usuk',
		label: 'Undak-usuk',
		path: 'undak-usuk/',
		summary:
			'Tingkatan bahasa: lemes untuk orang tua, mertua dan yang dihormati, loma untuk teman, dan kasar.',
		inTabBar: true
	},
	{
		id: 'kosakata',
		label: 'Kosakata',
		path: 'kosakata/',
		summary: 'Kata sehari-hari per tema, lengkap dengan bentuk loma dan lemes.',
		inTabBar: true
	},
	{
		id: 'kamus',
		label: 'Kamus',
		path: 'kamus/',
		summary:
			'Cari kata Sunda ke Indonesia dan sebaliknya, lengkap dengan tingkat bahasa dan bentuk lain.',
		inTabBar: false
	},
	{
		id: 'video',
		label: 'Video',
		path: 'video/',
		summary: 'Video YouTube untuk mendengar dan menirukan percakapan, belum ditinjau.',
		inTabBar: false
	},
	{
		id: 'percakapan',
		label: 'Percakapan',
		path: 'percakapan/',
		summary: 'Dialog sehari-hari baris per baris dengan arti dan catatan partikel.',
		inTabBar: true
	},
	{
		id: 'latihan',
		label: 'Latihan',
		path: 'latihan/',
		summary: 'Pahami kalimat, pilih balasan dan tingkat bahasa yang tepat beserta alasannya.',
		inTabBar: true
	},
	{
		id: 'babasan',
		label: 'Babasan & paribasa',
		path: 'babasan/',
		summary: 'Ungkapan dan peribahasa Sunda dengan arti, makna harfiah dan contoh.',
		inTabBar: false
	},
	{
		id: 'jenjang',
		label: 'Jenjang',
		path: 'jenjang/',
		summary: 'Materi mengikuti jalur sekolah: SD, SMP, SMA, lalu tata bahasa tingkat kuliah.',
		inTabBar: false
	},
	{
		id: 'tentang',
		label: 'Tentang',
		path: 'tentang/',
		summary: 'Sumber materi, status tinjauan dan cara data disimpan.',
		inTabBar: false
	}
];

/** Which section a route belongs to, for `aria-current`. Matches whole path segments. */
export function activeSectionId(routeId: string | null | undefined): SectionId | undefined {
	if (routeId == null) return undefined;
	const first = routeId.split('/').filter(Boolean)[0];
	if (first === undefined) return 'beranda';
	return sections.find((s) => s.path !== '/' && s.path.split('/')[0] === first)?.id;
}
