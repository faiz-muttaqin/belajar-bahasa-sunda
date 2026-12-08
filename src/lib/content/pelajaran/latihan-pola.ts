/**
 * Pattern drills (design section 5.1, gaps G4 and G8). Every word comes from the site material
 * or from the sources cited on the drill; `why` gives the rule or the exception from design
 * table 1.3. Drills are mapped to lessons here, so `dasar.ts` is never touched. Lesson codes
 * from D13 on are planned lessons that do not exist yet; their drills wait until those lessons
 * are built (see `PLANNED_LESSONS`).
 */
import { idioms } from '../index.js';
import type { PatternDrill } from './types.js';

/** Codes of lessons planned in the design but not built yet (D13 to D22, S, M, A, K). */
export const PLANNED_LESSONS: readonly string[] = [
	...Array.from({ length: 10 }, (_, i) => `d${String(i + 13)}`),
	...Array.from({ length: 10 }, (_, i) => `s${String(i + 1).padStart(2, '0')}`),
	...Array.from({ length: 6 }, (_, i) => `m${String(i + 1).padStart(2, '0')}`),
	...Array.from({ length: 8 }, (_, i) => `a${String(i + 1).padStart(2, '0')}`),
	...Array.from({ length: 7 }, (_, i) => `k${String(i + 1).padStart(2, '0')}`)
];

type Dasar = Omit<PatternDrill, 'answers' | 'choices'> & { benar: string; salah: string[] };

/** Rotate so the correct choice is not always first; stable, so the HTML never changes. */
function rotate<T>(list: T[], by: number): T[] {
	const n = by % list.length;
	return [...list.slice(n), ...list.slice(0, n)];
}

let nomor = 0;
/** A multiple-choice drill. The correct choice moves around by order of definition. */
function pilih(d: Dasar): PatternDrill {
	const { benar, salah, ...rest } = d;
	return { ...rest, answers: [benar], choices: rotate([benar, ...salah], nomor++) };
}

/** A typed drill: any of `jawaban` is accepted (accents and capitals are ignored when checking). */
function ketik(d: Omit<PatternDrill, 'answers' | 'choices'> & { jawaban: string[] }): PatternDrill {
	const { jawaban, ...rest } = d;
	return { ...rest, answers: jawaban };
}

const NEGASI = ['wikipedia-sundanese', 'mamikos-kalimat', 'mojok-partikel', 'haibunda-110'];
const ASPEK = ['arifin-2016-undak-usuk', 'mamikos-kalimat', 'haibunda-110'];
const ANGKA = ['wikivoyage-sunda', 'alam-coolsma-1913'];
const NASAL = ['wikipedia-sundanese', 'denafri-2019-afiks', 'mamikos-kalimat', 'kuliah-wiki-rk-n'];
const DI_KA = ['wikipedia-sundanese', 'denafri-2019-afiks', 'mamikos-kalimat'];
const PERINTAH = ['mamikos-kalimat', 'detik-lemes-30'];
const KEUN = ['denafri-2019-afiks', 'mamikos-kalimat', 'kuliah-wiki-rk-keun'];
const BANDING = ['mamikos-kalimat', 'wisatajabar-mah-teh-tea', 'denafri-2019-afiks'];
const KA_AN = ['kuliah-wiki-rk-ka-an', 'denafri-2019-afiks'];
const TOPIK = ['wisatajabar-mah-teh-tea', 'haibunda-110', 'wikipedia-sundanese'];
const HUBUNG = ['arifin-2016-undak-usuk', 'wikipedia-sundanese', 'mamikos-kalimat'];
const AR = ['wikipedia-sundanese', 'denafri-2019-afiks', 'wahya-2021-fatis', 'kuliah-wiki-rk-ar'];
const RAJEKAN = [
	'kuliah-sudaryat-2005',
	'kuliah-ardiwinata-1984',
	'kuliah-wiki-rajekan',
	'kuliah-wikt-dwipurwa'
];

// Textbook-style drills (meaning of fixed expressions, synonyms and antonyms). The idiom drills are
// built from the idiom data itself, so meaning and sources always match the babasan file, which was
// checked against the Pamekar textbooks and other sources.
const D21_IDIOMS = [
	'bp-amis-budi',
	'bp-gede-hulu',
	'bp-beurat-birit',
	'bp-ateul-biwir',
	'bp-apal-cangkem',
	'bp-sapapait-samamanis',
	'bp-cikaracak-ninggang-batu',
	'bp-ulah-kumeok-memeh-dipacok'
];

const idiomDrills: PatternDrill[] = D21_IDIOMS.flatMap((id, i) => {
	const self = idioms.find((x) => x.id === id);
	const others = [3, 5]
		.map((step) => idioms.find((x) => x.id === D21_IDIOMS[(i + step) % D21_IDIOMS.length]))
		.filter((x) => x !== undefined);
	if (!self || others.length < 2) return [];
	return [
		pilih({
			id: `arti-${id.replace(/^bp-/, '')}`,
			grammarId: 'kuliah-harti',
			lessons: ['d21'],
			kind: 'arti-ungkapan',
			prompt: `Apa arti ${self.kind === 'babasan' ? 'babasan' : 'paribasa'} *${self.su}*?`,
			choiceLang: 'id',
			benar: self.meaning,
			salah: others.map((x) => x.meaning),
			why: `*${self.su}* berarti: ${self.meaning}.`,
			sources: self.sources
		})
	];
});

const PAMEKAR_III = ['sapopoe-pamekar-3'];
const HARTI = ['kuliah-sudaryat-2005', 'kuliah-wiki-kekecapan'];
const KATA_GANTI = ['kuliah-wiki-kecap', 'kuliah-sudaryat-2005', 'wikipedia-sundanese'];
const KALIMAH_PASIF = ['kuliah-wiki-kalimah', 'kuliah-sudaryat-2005'];

const bukuDrills: PatternDrill[] = [
	pilih({
		id: 'harti-antonim-poek',
		grammarId: 'kuliah-harti',
		lessons: ['s09'],
		kind: 'arti-ungkapan',
		prompt: 'Pilih lawan kata (kecap sabalikna) dari *poék* (gelap).',
		benar: 'caang',
		salah: ['peuting', 'tiis'],
		why: 'Buku Pamekar SD kelas III memberi contoh kecap sabalikna: lawan *poék* adalah *caang*.',
		sources: PAMEKAR_III
	}),
	pilih({
		id: 'harti-antonim-beurang',
		grammarId: 'kuliah-harti',
		lessons: ['s09', 'a07'],
		kind: 'arti-ungkapan',
		prompt: 'Pilih lawan kata (kecap sabalikna) dari *beurang* (siang).',
		benar: 'peuting',
		salah: ['soré', 'caang'],
		why: 'Kecap sabalikna (antonim): *beurang* lawannya *peuting*.',
		sources: HARTI
	}),
	pilih({
		id: 'harti-sinonim-beunghar',
		grammarId: 'kuliah-harti',
		lessons: ['a07'],
		kind: 'arti-ungkapan',
		prompt: 'Pilih persamaan kata (kecap saharti) dari *beunghar* (kaya).',
		benar: 'sugih',
		salah: ['pinter', 'kolot'],
		why: 'Kecap saharti (sinonim): *beunghar* sama artinya dengan *jegud* dan *sugih*.',
		sources: HARTI
	}),
	pilih({
		id: 'pasif-dibeuli-ku',
		grammarId: 'kuliah-kalimah-pasif',
		lessons: ['m03'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih bentuk pasif: *Daging ___ ku Titi.* (Daging dibeli oleh Titi.)',
		benar: 'dibeuli',
		salah: ['meuli', 'kabeuli'],
		why: 'Kalimat pasif memakai *di-* dengan pelaku *ku*: *Daging dibeuli ku Titi*.',
		sources: KALIMAH_PASIF
	}),
	pilih({
		id: 'gaganti-kamu-lemes',
		grammarId: 'kuliah-kecap-gaganti',
		lessons: ['d02', 'a02'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih kata ganti lemes untuk "kamu" (kepada yang sebaya atau yang dihormati).',
		benar: 'anjeun',
		salah: ['manéh', 'sia'],
		why: 'Untuk "kamu": *anjeun* (lemes), *manéh* (loma), *sia* (kasar). Kepada orang tua lebih sopan memakai sebutan (Bapa, Ibu).',
		sources: KATA_GANTI
	}),
	pilih({
		id: 'gaganti-saya-lemes',
		grammarId: 'kuliah-kecap-gaganti',
		lessons: ['d02', 'a02'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih kata ganti lemes untuk "saya" (untuk dirimu sendiri).',
		benar: 'abdi',
		salah: ['kuring', 'aing'],
		why: 'Untuk "saya": *abdi* atau *sim kuring* (lemes), *kuring* atau *urang* (loma), *aing* (kasar).',
		sources: KATA_GANTI
	}),
	pilih({
		id: 'gaganti-kasar-sia',
		grammarId: 'kuliah-kecap-gaganti',
		lessons: ['d02', 'a02'],
		kind: 'pilih-bentuk',
		prompt:
			'Mana kata ganti kasar untuk "kamu", yang dikenali tetapi tidak dipakai kepada orang yang dihormati?',
		benar: 'sia',
		salah: ['anjeun', 'manéh'],
		why: '*sia* adalah kasar; *manéh* loma dan *anjeun* lemes.',
		sources: KATA_GANTI
	})
];

export const patternDrills: PatternDrill[] = [
	...idiomDrills,
	...bukuDrills,
	// ---------------------------------------------------------------- D05 ingkar dan waktu
	pilih({
		id: 'ingkar-teu-tiasa',
		grammarId: 'negasi',
		lessons: ['d05', 's07', 'm03'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih kata ingkar: *Abdi ___ tiasa dongkap.* (Saya tidak bisa datang.)',
		benar: 'teu',
		salah: ['lain', 'ulah'],
		why: '*teu* (atau *henteu*) menyangkal kata kerja dan sifat; *tiasa* adalah kata kerja.',
		sources: NEGASI
	}),
	pilih({
		id: 'ingkar-lain-benda',
		grammarId: 'negasi',
		lessons: ['d05', 's07', 'm03'],
		kind: 'pilih-bentuk',
		prompt:
			'Pilih kata ingkar: *Asep mah kuliah di UGM, ___ di UNY.* (Asep kuliah di UGM, bukan di UNY.)',
		benar: 'lain',
		salah: ['teu', 'moal'],
		why: '*lain* (lemes *sanés*) berarti "bukan" dan menyangkal kata benda atau keterangan yang disebut.',
		sources: NEGASI
	}),
	pilih({
		id: 'ingkar-ulah-poho',
		grammarId: 'negasi',
		lessons: ['d05', 's07', 'm03'],
		kind: 'pilih-bentuk',
		prompt:
			'Pilih kata larangan: *___ poho mawa payung, bisi hujan.* (Jangan lupa bawa payung, takut hujan.)',
		benar: 'ulah',
		salah: ['moal', 'lain'],
		why: '*ulah* atau *tong* berarti "jangan"; *moal* berarti "tidak akan".',
		sources: NEGASI
	}),
	pilih({
		id: 'ingkar-teu-acan',
		grammarId: 'negasi',
		lessons: ['d05', 's07', 'm03'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih bentuk lemes untuk "belum": *Naha Ibu téh ___ tuang?* (Kenapa Ibu belum makan?)',
		benar: 'teu acan',
		salah: ['teu', 'sanés'],
		why: '*can* (atau *tacan*) berarti "belum", lemesnya *teu acan*; kalimat ini lemes (*tuang*).',
		sources: NEGASI
	}),
	pilih({
		id: 'ingkar-pengecualian-lain-dahar',
		grammarId: 'negasi',
		lessons: ['d05', 's07', 'm03'],
		kind: 'pilih-bentuk',
		prompt: 'Bagaimana mengatakan "tidak makan"?',
		benar: 'teu dahar',
		salah: ['lain dahar', 'ulah dahar'],
		why: 'Pengecualian untuk dihafal: *lain* tidak dipakai untuk kata kerja, kecuali mengoreksi ("*lain dahar, tapi nginum*").',
		sources: NEGASI
	}),
	pilih({
		id: 'ingkar-lemes-lain',
		grammarId: 'negasi',
		lessons: ['d05', 's07', 'm03'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih bentuk lemes dari *lain* (bukan).',
		benar: 'sanés',
		salah: ['teu acan', 'alim'],
		why: 'Pasangan lemes dihafal: *lain* menjadi *sanés*, *can* menjadi *teu acan*, *embung* menjadi *alim*.',
		sources: NEGASI
	}),
	pilih({
		id: 'waktu-geus-konci',
		grammarId: 'aspek',
		lessons: ['d05', 's06', 'm02'],
		kind: 'pilih-bentuk',
		prompt:
			'Pilih kata bantu: *Manéh ___ manggihan konci motor?* (Kamu sudah menemukan kunci motor?)',
		benar: 'geus',
		salah: ['keur', 'rék'],
		why: 'Kata kerja Sunda tidak berubah menurut waktu; "sudah" ditandai kata bantu *geus* (lemes *parantos*).',
		sources: ASPEK
	}),
	pilih({
		id: 'waktu-bade-wangsul',
		grammarId: 'aspek',
		lessons: ['d05', 's06', 'm02'],
		kind: 'pilih-bentuk',
		prompt:
			'Pilih kata bantu: *Abdi ___ wangsul tabuh opat sonten.* (Saya akan pulang pukul empat sore.)',
		benar: 'badé',
		salah: ['parantos', 'nuju'],
		why: '*rék* (mau, akan) menjadi *badé* dalam lemes; kalimat ini lemes (*abdi*, *wangsul*).',
		sources: ASPEK
	}),
	pilih({
		id: 'waktu-nuju-keur',
		grammarId: 'aspek',
		lessons: ['d05', 's06', 'm02'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih pasangan loma dari *nuju* dalam "*Nuju naon?*" (Sedang apa?).',
		benar: 'keur',
		salah: ['geus', 'rék'],
		why: '*keur* (lemes *nuju*) berarti "sedang"; versi loma kalimat itu "*Keur naon?*".',
		sources: ASPEK
	}),

	// ---------------------------------------------------------------- D06 angka dan harga
	pilih({
		id: 'angka-dua-puluh-ribu',
		grammarId: 'sa-pang-banding',
		lessons: ['d06'],
		kind: 'baca-angka',
		prompt: 'Pedagang bilang *Dua puluh rébu, Néng.* Berapa rupiah?',
		choiceLang: 'id',
		benar: '20.000',
		salah: ['2.000', '200.000'],
		why: '*dua puluh* = 20 dan *rébu* = ribu; puluhan disebut angka, *puluh*, lalu satuan.',
		sources: ANGKA
	}),
	pilih({
		id: 'angka-sarebu',
		grammarId: 'sa-pang-banding',
		lessons: ['d06'],
		kind: 'baca-angka',
		prompt: 'Berapa nilai *sarébu*?',
		choiceLang: 'id',
		benar: '1.000',
		salah: ['100', '10.000'],
		why: '*sa-* berarti "satu" pada kelipatan: *sapuluh* (10), *saratus* (100), *sarébu* (1.000).',
		sources: ANGKA
	}),
	pilih({
		id: 'angka-dua-ratus',
		grammarId: 'sa-pang-banding',
		lessons: ['d06'],
		kind: 'baca-angka',
		prompt: 'Berapa nilai *dua ratus*?',
		choiceLang: 'id',
		benar: '200',
		salah: ['2.000', '20'],
		why: 'Ratusan disebut angka lalu *ratus* (*saratus*, *dua ratus*); ribuan memakai *rébu* (*dua rébu* = 2.000).',
		sources: ANGKA
	}),
	pilih({
		id: 'angka-belasan-tilu-welas',
		grammarId: 'sa-pang-banding',
		lessons: ['d06'],
		kind: 'baca-angka',
		prompt: 'Berapa nilai *tilu welas*?',
		choiceLang: 'id',
		benar: '13',
		salah: ['30', '3'],
		why: '*welas* membentuk angka 11 sampai 19 (Coolsma 1913); *belas* adalah varian, jadi *tilu welas* sama dengan *tilu belas*.',
		sources: ANGKA
	}),
	pilih({
		id: 'angka-belasan-dalapan-welas',
		grammarId: 'sa-pang-banding',
		lessons: ['d06'],
		kind: 'baca-angka',
		prompt: 'Pedagang bilang *Dalapan welas wé.* Berapa angkanya?',
		choiceLang: 'id',
		benar: '18',
		salah: ['8', '80'],
		why: '*dalapan welas* = 18 (belasan: satuan lalu *welas*); *wé* berarti "saja".',
		sources: ANGKA
	}),
	pilih({
		id: 'angka-tawar-lima-welas-ribu',
		grammarId: 'sa-pang-banding',
		lessons: ['d06'],
		kind: 'baca-angka',
		prompt: 'Kamu menawar dengan *Lima welas rébu nya?* Berapa rupiah tawaranmu?',
		choiceLang: 'id',
		benar: '15.000',
		salah: ['5.000', '50.000'],
		why: '*lima welas* = 15 dan *rébu* = ribu, jadi 15.000.',
		sources: ANGKA
	}),
	ketik({
		id: 'angka-tulis-tilu-puluh-lima',
		grammarId: 'sa-pang-banding',
		lessons: ['d06'],
		kind: 'baca-angka',
		prompt: 'Tulis angka 35 dalam bahasa Sunda.',
		jawaban: ['tilu puluh lima'],
		why: 'Puluhan: angka, *puluh*, satuan (*tilu* + *puluh* + *lima*), seperti "tilu puluh lima" di dialog pasar.',
		sources: ANGKA
	}),
	pilih({
		id: 'angka-salikur',
		grammarId: 'sa-pang-banding',
		lessons: ['d06'],
		kind: 'baca-angka',
		prompt: 'Berapa nilai *salikur*?',
		choiceLang: 'id',
		benar: '21',
		salah: ['11', '20'],
		why: '*likur* membentuk 21 sampai 29 (Coolsma 1913; Wikivoyage): *salikur* = 21, *dua likur* = 22.',
		sources: ANGKA
	}),

	// ---------------------------------------------------------------- D10 jam dan waktu
	pilih({
		id: 'jam-tabuh-opat-sonten',
		grammarId: 'aspek',
		lessons: ['d10'],
		kind: 'baca-angka',
		prompt: '*Abdi badé wangsul tabuh opat sonten.* Pulang pukul berapa?',
		choiceLang: 'id',
		benar: 'pukul empat sore',
		salah: ['pukul empat pagi', 'pukul lima sore'],
		why: 'Jam disebut *tabuh*, angka, lalu bagian hari: *tabuh opat sonten* = pukul empat sore (*sonten* adalah lemes dari *soré*).',
		sources: ['mamikos-kalimat', 'wikivoyage-sunda']
	}),
	ketik({
		id: 'jam-tulis-lima-sore',
		grammarId: 'aspek',
		lessons: ['d10'],
		kind: 'ubah-bentuk',
		prompt: 'Tulis "pukul lima sore" dengan pola *tabuh* + angka + bagian hari (bentuk lemes).',
		jawaban: ['tabuh lima sonten', 'tabuh lima soré'],
		why: 'Pola *tabuh* + angka + bagian hari, seperti *tabuh opat sonten*; *sonten* adalah lemes dari *soré*.',
		sources: ['mamikos-kalimat', 'wikivoyage-sunda']
	}),
	pilih({
		id: 'waktu-pageto',
		grammarId: 'aspek',
		lessons: ['d10'],
		kind: 'pilih-bentuk',
		prompt: 'Teman menulis *Isukan kuring ka dinya. Eh, pagéto kétang.* Kapan dia datang?',
		choiceLang: 'id',
		benar: 'lusa',
		salah: ['besok', 'kemarin'],
		why: '*kétang* menarik ucapan sebelumnya, jadi yang berlaku *pagéto* (lusa), bukan *isukan* (besok).',
		sources: ['haibunda-110', 'wikivoyage-sunda']
	}),
	pilih({
		id: 'waktu-kamari',
		grammarId: 'aspek',
		lessons: ['d10'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih kata untuk "kemarin".',
		benar: 'kamari',
		salah: ['isukan', 'pagéto'],
		why: '*kamari* = kemarin, *isukan* = besok, *pagéto* = lusa; kata waktu ini berdiri sendiri, kata kerjanya tidak berubah.',
		sources: ['wikivoyage-sunda', 'haibunda-110']
	}),
	pilih({
		id: 'waktu-engke-nanti',
		grammarId: 'aspek',
		lessons: ['d10'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih kata untuk "nanti" (belum terjadi).',
		benar: 'engké',
		salah: ['tadi', 'kamari'],
		why: '*engké* = nanti, *tadi* = tadi, *kamari* = kemarin; letak kejadian ditandai kata waktu, bukan bentuk kata kerja.',
		sources: ['wikivoyage-sunda', 'haibunda-110']
	}),
	pilih({
		id: 'waktu-engke-heula',
		grammarId: 'aspek',
		lessons: ['d10'],
		kind: 'pilih-bentuk',
		prompt: 'Apa arti *Engké heula, kuring keur digawé.*?',
		choiceLang: 'id',
		benar: 'Nanti dulu, aku sedang kerja.',
		salah: ['Tadi dulu, aku sudah kerja.', 'Besok dulu, aku mau kerja.'],
		why: '*engké* = nanti, *heula* = dulu, *keur* = sedang.',
		sources: ['mamikos-kalimat', 'wikivoyage-sunda']
	}),

	// ---------------------------------------------------------------- D11 N- dan di-
	pilih({
		id: 'nasal-nyokot-dasar',
		grammarId: 'prefiks-nasal',
		lessons: ['d11'],
		kind: 'tebak-dasar',
		prompt: 'Kata dasar apa di balik *nyokot*?',
		benar: 'cokot',
		salah: ['sokot', 'tokot'],
		why: 'Awal *c* menjadi *ny*: *cokot* menjadi *nyokot* (mengambil).',
		sources: NASAL
	}),
	pilih({
		id: 'nasal-maca-dasar',
		grammarId: 'kuliah-nasal-alomorf',
		lessons: ['d11'],
		kind: 'tebak-dasar',
		prompt: 'Kata dasar apa di balik *maca*?',
		benar: 'baca',
		salah: ['kaca', 'taca'],
		why: 'Di depan *b* dan *p* awalannya *m-*: *baca* menjadi *maca*.',
		sources: NASAL
	}),
	ketik({
		id: 'nasal-nyapu',
		grammarId: 'kuliah-nasal-alomorf',
		lessons: ['d11'],
		kind: 'ubah-bentuk',
		prompt: 'Beri awalan N- pada *sapu* (ketik jawabannya).',
		jawaban: ['nyapu'],
		why: 'Awal *c* dan *s* menjadi *ny*: *sapu* menjadi *nyapu*.',
		sources: NASAL
	}),
	pilih({
		id: 'nasal-ngaca',
		grammarId: 'kuliah-nasal-alomorf',
		lessons: ['d11'],
		kind: 'ubah-bentuk',
		prompt: 'Beri awalan N- pada *kaca*.',
		benar: 'ngaca',
		salah: ['maca', 'nyaca'],
		why: 'Awal *k* dan vokal menjadi *ng*: *kaca* menjadi *ngaca*.',
		sources: NASAL
	}),
	ketik({
		id: 'nasal-nginum',
		grammarId: 'prefiks-nasal',
		lessons: ['d11'],
		kind: 'ubah-bentuk',
		prompt: 'Beri awalan N- pada *inum* (kata berawalan vokal; ketik jawabannya).',
		jawaban: ['nginum'],
		why: 'Kata dasar berawalan vokal mendapat *ng-*: *inum* menjadi *nginum*.',
		sources: NASAL
	}),
	ketik({
		id: 'nasal-ngetik',
		grammarId: 'kuliah-nasal-alomorf',
		lessons: ['d11'],
		kind: 'ubah-bentuk',
		prompt: 'Beri awalan N- pada *tik* (kata satu suku kata; ketik jawabannya).',
		jawaban: ['ngetik'],
		why: 'Pada kata satu suku kata awalannya *nge-*: *tik* menjadi *ngetik*, *bor* menjadi *ngebor*.',
		sources: NASAL
	}),
	pilih({
		id: 'nasal-pengecualian-b',
		grammarId: 'prefiks-nasal',
		lessons: ['d11'],
		kind: 'ubah-bentuk',
		prompt: 'Bentuk mana yang dicatat Wikipédia Sunda untuk *balik* dengan N-?',
		benar: 'ngabalik',
		salah: ['nyalik', 'nalik'],
		why: 'Pengecualian untuk dihafal: awalan *b* lebih sering menjadi *ngab-* (*balik*, *ngabalik*), padahal *baca* menjadi *maca*; pahami lewat contoh.',
		sources: NASAL
	}),
	pilih({
		id: 'nasal-pengecualian-dahar',
		grammarId: 'prefiks-nasal',
		lessons: ['d11'],
		kind: 'pilih-bentuk',
		prompt: 'Kata kerja *dahar* (makan) dipakai dalam bentuk apa?',
		benar: 'dahar',
		salah: ['nahar', 'nyahar'],
		why: 'Pengecualian untuk dihafal: beberapa kata kerja umum tidak memakai awalan N- (*dahar*, *diuk*).',
		sources: NASAL
	}),
	pilih({
		id: 'di-dileueut',
		grammarId: 'di-ka',
		lessons: ['d11', 'm03', 's10'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih bentuk pasif: *Mangga ___ heula cikopina.* (Silakan diminum dulu kopinya.)',
		benar: 'dileueut',
		salah: ['ngaleueut', 'kaleueut'],
		why: '*di-* membentuk pasif seperti bahasa Indonesia; pasif dengan *di-* sering dipakai untuk perintah halus.',
		sources: DI_KA
	}),
	pilih({
		id: 'ka-katincak',
		grammarId: 'di-ka',
		lessons: ['d11', 'm03', 's10'],
		kind: 'ubah-bentuk',
		prompt: 'Pilih bentuk "terinjak" (tidak sengaja) dari *tincak*.',
		benar: 'katincak',
		salah: ['ditincak', 'nincak'],
		why: '*ka-* membentuk pasif tidak sengaja, mirip "ter-": *katincak* = terinjak; *ditincak* = diinjak.',
		sources: DI_KA
	}),
	pilih({
		id: 'di-pengecualian-digawe',
		grammarId: 'di-ka',
		lessons: ['d11', 'm03', 's10'],
		kind: 'pilih-bentuk',
		prompt: 'Mana yang berawalan *di-* tetapi artinya aktif?',
		benar: 'digawé (bekerja)',
		salah: ['dibantun (dibawa)', 'dileueut (diminum)'],
		why: 'Pengecualian untuk dihafal: *di-* juga membentuk kata kerja aktif seperti *digawé* dan *diajar*.',
		sources: [...DI_KA, 'kuliah-wiki-rk-di']
	}),

	// ---------------------------------------------------------------- D12 perintah, ajakan, -keun
	pilih({
		id: 'perintah-geura-panto',
		grammarId: 'perintah-ajakan',
		lessons: ['d12', 'm01', 's07'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih pembuka: *___ tutup panto, loba nyamuk!* (Cepat tutup pintu, banyak nyamuk!)',
		benar: 'Geura',
		salah: ['Mangga', 'Atuh'],
		why: '*geura* berarti "cepat, segera" dan membuka perintah; *mangga* berarti "silakan".',
		sources: PERINTAH
	}),
	pilih({
		id: 'perintah-heula-calik',
		grammarId: 'perintah-ajakan',
		lessons: ['d12', 'm01', 's07'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih penutup: *Mangga calik ___ di dieu.* (Silakan duduk dulu di sini.)',
		benar: 'heula',
		salah: ['geura', 'cing'],
		why: '*heula* berarti "dulu" dan menutup perintah; pembukanya *geura*, *cing*, *hayu* atau *mangga*.',
		sources: PERINTAH
	}),
	pilih({
		id: 'perintah-atuh-hayu',
		grammarId: 'perintah-ajakan',
		lessons: ['d12', 'm01', 's07'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih kata pelunak: *Hayu ___ urang dahar bareng!* (Ayo dong kita makan bareng!)',
		benar: 'atuh',
		salah: ['geura', 'cing'],
		why: '*atuh* berarti "dong" dan melunakkan ajakan atau perintah di akhir.',
		sources: PERINTAH
	}),
	pilih({
		id: 'perintah-cing-coba',
		grammarId: 'perintah-ajakan',
		lessons: ['d12', 'm01', 's07'],
		kind: 'pilih-bentuk',
		prompt: 'Pembuka mana yang berarti "coba"?',
		benar: 'cing',
		salah: ['hayu', 'geura'],
		why: 'Pembuka dihafal: *cing* (atau *cik*) = coba, *hayu* = ayo, *geura* = cepat, *mangga* = silakan.',
		sources: PERINTAH
	}),
	pilih({
		id: 'keun-candakkeun',
		grammarId: 'keun-an-pang',
		lessons: ['d12'],
		kind: 'pilih-bentuk',
		prompt:
			'Pilih bentuk perintah: *Cing atuh ___ baskom anu di dapur.* (Coba tolong ambilkan baskom yang di dapur.)',
		benar: 'candakkeun',
		salah: ['nyandak', 'dicandak'],
		why: '*-keun* seperti "-kan" Indonesia dan membentuk perintah: *candak* menjadi *candakkeun* (ambilkan).',
		sources: KEUN
	}),
	ketik({
		id: 'keun-alungkeun',
		grammarId: 'keun-an-pang',
		lessons: ['d12'],
		kind: 'ubah-bentuk',
		prompt: 'Tambahkan akhiran perintah *-keun* pada *alung* (lempar; ketik jawabannya).',
		jawaban: ['alungkeun'],
		why: '*-keun* membentuk perintah pasif seperti "-kan": *alung* menjadi *alungkeun* (lemparkan).',
		sources: KEUN
	}),
	ketik({
		id: 'keun-pangmeserkeun',
		grammarId: 'keun-an-pang',
		lessons: ['d12'],
		kind: 'ubah-bentuk',
		prompt:
			'Bentuk "tolong belikan" dari *meser* (beli) dengan *pang-* dan *-keun* (ketik jawabannya).',
		jawaban: ['pangmeserkeun', 'pang meserkeun'],
		why: '*pang-* + kata kerja + *-keun* berarti "tolong lakukan untuk saya": *pangmeserkeun* (biasanya ditulis sambung).',
		sources: KEUN
	}),

	// ---------------------------------------------------------------- D13 dan D16: paling, lebih, sama
	pilih({
		id: 'banding-panggedena',
		grammarId: 'sa-pang-banding',
		lessons: ['d13'],
		kind: 'pilih-bentuk',
		prompt:
			'Pilih bentuk "paling besar": *Di mana toko buku anu ___?* (Di mana toko buku yang paling besar?)',
		benar: 'panggedéna',
		salah: ['gedéna', 'leuwih gedé'],
		why: '*pang-* + kata sifat + *-na* berarti "paling": *gedé* menjadi *panggedéna*.',
		sources: BANDING
	}),
	ketik({
		id: 'banding-pangjagona',
		grammarId: 'sa-pang-banding',
		lessons: ['d13'],
		kind: 'ubah-bentuk',
		prompt: 'Bentuk "paling jago" dari *jago* dengan *pang-* dan *-na* (ketik jawabannya).',
		jawaban: ['pangjagona'],
		why: '*pang-* + kata sifat + *-na* berarti "paling": *jago* menjadi *pangjagona*.',
		sources: BANDING
	}),
	pilih({
		id: 'banding-sapoe',
		grammarId: 'sa-pang-banding',
		lessons: ['d13'],
		kind: 'pilih-bentuk',
		prompt: 'Apa arti *sapoé*?',
		choiceLang: 'id',
		benar: 'sehari',
		salah: ['seminggu', 'sebulan'],
		why: '*sa-* berarti "satu" atau "se-": *sapoé* = sehari, *saimah* = serumah, *sarawu* = segenggam.',
		sources: BANDING
	}),
	pilih({
		id: 'banding-leuwih',
		grammarId: 'sa-pang-banding',
		lessons: ['d16'],
		kind: 'pilih-bentuk',
		prompt:
			'Pilih kata: *Bandung ___ tiis ti batan Jakarta.* (Bandung lebih sejuk daripada Jakarta.)',
		benar: 'leuwih',
		salah: ['sarua', 'pang'],
		why: '*leuwih* + kata sifat + *ti* + pembanding berarti "lebih ... dari ..."; lemesnya *langkung*.',
		sources: ['arifin-2016-undak-usuk', 'mamikos-kalimat']
	}),
	pilih({
		id: 'banding-langkung',
		grammarId: 'sa-pang-banding',
		lessons: ['d16'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih bentuk lemes dari *leuwih* (lebih).',
		benar: 'langkung',
		salah: ['sakedik', 'kedah'],
		why: 'Pasangan lemes dihafal: *leuwih* menjadi *langkung*.',
		sources: ['arifin-2016-undak-usuk']
	}),
	pilih({
		id: 'banding-sarua',
		grammarId: 'sa-pang-banding',
		lessons: ['d16'],
		kind: 'pilih-bentuk',
		prompt: 'Kata mana yang berarti "sama"?',
		benar: 'sarua',
		salah: ['leuwih', 'panggedéna'],
		why: '*sarua* berarti "sama"; *leuwih* berarti "lebih", dan *pang-...-na* berarti "paling".',
		sources: ['arifin-2016-undak-usuk', 'mamikos-kalimat']
	}),
	pilih({
		id: 'banding-ti',
		grammarId: 'sa-pang-banding',
		lessons: ['d16'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih kata pembanding: *Bandung leuwih tiis ___ batan Jakarta.*',
		benar: 'ti',
		salah: ['ka', 'di'],
		why: 'Pola *leuwih* + sifat + *ti* + pembanding; *ti* berarti "dari".',
		sources: ['arifin-2016-undak-usuk', 'mamikos-kalimat']
	}),

	// ---------------------------------------------------------------- D14: ka-...-an
	pilih({
		id: 'kaan-kahujanan',
		grammarId: 'ka-an',
		lessons: ['d14'],
		kind: 'ubah-bentuk',
		prompt: 'Pilih bentuk "terkena hujan" dari *hujan*.',
		benar: 'kahujanan',
		salah: ['hujanan', 'ngahujan'],
		why: '*ka-...-an* sering berarti "terkena tanpa sengaja": *hujan* menjadi *kahujanan* (kehujanan).',
		sources: KA_AN
	}),
	pilih({
		id: 'kaan-kabeurangan',
		grammarId: 'ka-an',
		lessons: ['d14'],
		kind: 'tebak-dasar',
		prompt: 'Apa arti *kabeurangan* (dari *beurang*, siang)?',
		choiceLang: 'id',
		benar: 'kesiangan',
		salah: ['kemalaman', 'kehujanan'],
		why: '*ka-...-an* berarti "kelewat" atau "terkena": *beurang* menjadi *kabeurangan* (kesiangan).',
		sources: KA_AN
	}),
	pilih({
		id: 'kaan-katiisan',
		grammarId: 'ka-an',
		lessons: ['d14'],
		kind: 'tebak-dasar',
		prompt: 'Apa arti *katiisan*?',
		choiceLang: 'id',
		benar: 'kedinginan',
		salah: ['kesiangan', 'kehujanan'],
		why: '*katiisan* (dari *tiis*, dingin) berarti kedinginan; bentuk lazim ka-...-an dihafal.',
		sources: KA_AN
	}),

	// ---------------------------------------------------------------- D17: topik, ari, téa
	pilih({
		id: 'topik-tea',
		grammarId: 'topik-komentar',
		lessons: ['d17'],
		kind: 'pilih-bentuk',
		prompt:
			'Pilih partikel: *Éta ___ geuning, nu kamari diobrolkeun.* (Itu tuh, yang kemarin diobrolin.)',
		benar: 'téa',
		salah: ['mah', 'atuh'],
		why: '*téa* memanggil kembali hal yang sudah pernah dibicarakan atau dianggap pengetahuan bersama.',
		sources: TOPIK
	}),
	pilih({
		id: 'topik-ari',
		grammarId: 'topik-komentar',
		lessons: ['d17'],
		kind: 'pilih-bentuk',
		prompt: 'Apa arti *Ari éta téh naon?*',
		choiceLang: 'id',
		benar: 'Kalau itu apaan?',
		salah: ['Siapa itu?', 'Kapan itu?'],
		why: '*ari* membuka topik atau pertanyaan ("kalau ..."); *éta téh* menandai topik "itu".',
		sources: TOPIK
	}),
	pilih({
		id: 'topik-dinya',
		grammarId: 'topik-komentar',
		lessons: ['d17'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih kata untuk "situ" (dekat lawan bicara).',
		benar: 'dinya',
		salah: ['dieu', 'ditu'],
		why: '*dieu* = sini, *dinya* = situ (dekat lawan bicara), *ditu* = sana (jauh dari keduanya).',
		sources: ['wikipedia-sundanese']
	}),

	// ---------------------------------------------------------------- D18: kata hubung
	pilih({
		id: 'hubung-bisi',
		grammarId: 'penghubung',
		lessons: ['d18', 's06', 's09', 'm02', 'a03'],
		kind: 'pilih-bentuk',
		prompt:
			'Pilih kata hubung: *Ulah poho mawa payung, ___ hujan.* (Jangan lupa bawa payung, takut hujan.)',
		benar: 'bisi',
		salah: ['atawa', 'tapi'],
		why: '*bisi* (lemes *bilih*) berarti "kalau-kalau" atau "takut"; *atawa* = atau, *tapi* = tetapi.',
		sources: HUBUNG
	}),
	pilih({
		id: 'hubung-upami',
		grammarId: 'penghubung',
		lessons: ['d18', 's06', 's09', 'm02', 'a03'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih bentuk lemes dari *lamun* (kalau).',
		benar: 'upami',
		salah: ['nanging', 'sateuacan'],
		why: 'Pasangan lemes dihafal: *lamun* menjadi *upami*, *tapi* menjadi *nanging*, *saméméh* menjadi *sateuacan*.',
		sources: HUBUNG
	}),
	pilih({
		id: 'hubung-nanging',
		grammarId: 'penghubung',
		lessons: ['d18', 's06', 's09', 'm02', 'a03'],
		kind: 'pilih-bentuk',
		prompt: 'Pilih bentuk lemes dari *tapi* (tetapi).',
		benar: 'nanging',
		salah: ['sareng', 'upami'],
		why: 'Pasangan lemes dihafal: *tapi* menjadi *nanging*, *jeung* menjadi *sareng*.',
		sources: HUBUNG
	}),
	pilih({
		id: 'hubung-mah',
		grammarId: 'penghubung',
		lessons: ['d18', 's06', 's09', 'm02', 'a03'],
		kind: 'pilih-bentuk',
		prompt: 'Klausa syarat sering ditutup partikel apa? *Lamun hujan ___, urang henteu indit.*',
		benar: 'mah',
		salah: ['atuh', 'heula'],
		why: 'Klausa syarat dengan *lamun* sering ditutup *mah* ("*Lamun hujan mah, ...*").',
		sources: HUBUNG
	}),

	// ---------------------------------------------------------------- D14 dan S10: -ar-
	pilih({
		id: 'ar-barudak',
		grammarId: 'jamak-ar',
		lessons: ['d14', 's10'],
		kind: 'ubah-bentuk',
		prompt: 'Bentuk jamak "anak-anak" dari *budak* dengan sisipan -ar-.',
		benar: 'barudak',
		salah: ['burudak', 'badurak'],
		why: 'Sisipan *-ar-* disisipkan setelah konsonan pertama dan berarti "banyak": *budak* menjadi *barudak*.',
		sources: AR
	}),
	pilih({
		id: 'ar-balageur',
		grammarId: 'jamak-ar',
		lessons: ['d14', 's10'],
		kind: 'ubah-bentuk',
		prompt: 'Bentuk jamak dari *bageur* (baik).',
		benar: 'balageur',
		salah: ['barageur', 'bargeur'],
		why: 'Bila kata dasar berakhir *r*, sisipannya menjadi *-al-*: *bageur* menjadi *balageur*.',
		sources: AR
	}),
	pilih({
		id: 'ar-lalieur',
		grammarId: 'jamak-ar',
		lessons: ['d14', 's10'],
		kind: 'ubah-bentuk',
		prompt: 'Bentuk jamak dari *lieur* (pusing).',
		benar: 'lalieur',
		salah: ['larieur', 'liarieur'],
		why: 'Bila kata dasar berawalan *l*, sisipannya menjadi *-al-*: *lieur* menjadi *lalieur*.',
		sources: AR
	}),
	pilih({
		id: 'ar-arasup',
		grammarId: 'jamak-ar',
		lessons: ['d14', 's10'],
		kind: 'ubah-bentuk',
		prompt: 'Bentuk jamak dari *asup* (masuk).',
		benar: 'arasup',
		salah: ['asarup', 'asuprar'],
		why: 'Pada kata berawalan vokal, *ar-* menjadi awalan: *asup* menjadi *arasup*, *alus* menjadi *aralus*.',
		sources: AR
	}),
	pilih({
		id: 'ar-pengecualian-karuru',
		grammarId: 'jamak-ar',
		lessons: ['d14', 's10'],
		kind: 'ubah-bentuk',
		prompt: 'Bentuk jamak dari *kuru* (kurus), seperti dalam "Jalma-jalma di dieu ___ kabéh."',
		benar: 'karuru',
		salah: ['kaluru', 'kuraru'],
		why: 'Pengecualian untuk dihafal: bila *r* berada di awal suku kata berikutnya, sisipannya tetap *-ar-* (*kuru*, *karuru*; *curiga*, *caruriga*).',
		sources: AR
	}),
	pilih({
		id: 'ar-dalahar',
		grammarId: 'jamak-ar',
		lessons: ['d14', 's10'],
		kind: 'ubah-bentuk',
		prompt: 'Bentuk "banyak orang makan" dari *dahar*.',
		benar: 'dalahar',
		salah: ['darahar', 'dadahar'],
		why: '*dahar* berakhir *r*, jadi sisipannya *-al-*: *dalahar* (makan, banyak orang).',
		sources: AR
	}),

	// ---------------------------------------------------------------- S10: rajékan
	pilih({
		id: 'rajekan-tatajong',
		grammarId: 'kuliah-rajekan',
		lessons: ['s10', 'k02'],
		kind: 'ubah-bentuk',
		prompt: 'Ulang suku pertama (dwipurwa) dari *tajong* (tendang).',
		benar: 'tatajong',
		salah: ['tajongtajong', 'tajotajong'],
		why: 'Dwipurwa mengulang suku awal: *tajong* menjadi *tatajong*.',
		sources: RAJEKAN
	}),
	pilih({
		id: 'rajekan-sababaraha',
		grammarId: 'kuliah-rajekan',
		lessons: ['s10', 'k02'],
		kind: 'ubah-bentuk',
		prompt: 'Ulang suku tengah (dwimadya) dari *sabaraha* (berapa).',
		benar: 'sababaraha',
		salah: ['sasabaraha', 'sabarabaraha'],
		why: 'Dwimadya mengulang suku tengah: *sabaraha* menjadi *sababaraha* (beberapa).',
		sources: RAJEKAN
	}),
	pilih({
		id: 'rajekan-imah-imah',
		grammarId: 'kuliah-rajekan',
		lessons: ['s10', 'k02'],
		kind: 'ubah-bentuk',
		prompt: 'Ulang seluruh kata tanpa perubahan bunyi (dwimurni) dari *imah* (rumah).',
		benar: 'imah-imah',
		salah: ['iimah', 'imahimah-imah'],
		why: 'Dwimurni mengulang seluruh kata tanpa perubahan bunyi: *imah* menjadi *imah-imah*.',
		sources: RAJEKAN
	}),
	pilih({
		id: 'rajekan-dwireka',
		grammarId: 'kuliah-rajekan',
		lessons: ['s10', 'k02'],
		kind: 'pilih-bentuk',
		prompt: 'Mana yang dwiréka (ulang penuh dengan perubahan vokal)?',
		benar: 'tulas-tulis',
		salah: ['imah-imah', 'tatajong'],
		why: 'Dwiréka mengulang seluruh kata dengan perubahan vokal (*tulas-tulis*, *tujang-tajong*); perubahannya tidak bisa ditebak, jadi dihafal per kata.',
		sources: RAJEKAN
	}),
	pilih({
		id: 'rajekan-pengecualian-tatangga',
		grammarId: 'kuliah-rajekan',
		lessons: ['s10', 'k02'],
		kind: 'pilih-bentuk',
		prompt: 'Apa arti *tatangga*, dwipurwa dari *tangga*?',
		choiceLang: 'id',
		benar: 'tetangga',
		salah: ['banyak tangga', 'menangga'],
		why: 'Pengecualian untuk dihafal: dwipurwa bisa mengubah arti, bukan hanya mengulang (*langit* menjadi *lalangit*, *tangga* menjadi *tatangga*).',
		sources: RAJEKAN
	}),
	pilih({
		id: 'rajekan-trilingga',
		grammarId: 'kuliah-rajekan',
		lessons: ['s10', 'k02'],
		kind: 'pilih-bentuk',
		prompt: 'Mana yang trilingga (diulang tiga kali dengan perubahan vokal)?',
		benar: 'dar-dér-dor',
		salah: ['imah-imah', 'tatajong'],
		why: 'Trilingga diulang tiga kali dengan perubahan vokal: *dar-dér-dor*.',
		sources: RAJEKAN
	})
];

const byId = new Map(patternDrills.map((d) => [d.id, d]));

export function drillById(id: string): PatternDrill | undefined {
	return byId.get(id);
}

/** Drills shown in a lesson, in the order they are written here. */
export function drillsForLesson(lessonId: string): PatternDrill[] {
	return patternDrills.filter((d) => d.lessons.includes(lessonId));
}

/** Progress key of a drill (kept apart from reply exercises, which use their own ids). */
export const drillKey = (id: string) => `pola:${id}`;

/** Compare a typed answer: accents, capitals and extra spaces are ignored. */
export function normaliseAnswer(text: string): string {
	return text
		.normalize('NFD')
		.replace(/\p{Diacritic}/gu, '')
		.toLowerCase()
		.trim()
		.replace(/[.!?]+$/u, '')
		.replace(/\s+/gu, ' ');
}

export function isCorrect(drill: PatternDrill, given: string): boolean {
	const g = normaliseAnswer(given);
	return g !== '' && drill.answers.some((a) => normaliseAnswer(a) === g);
}
