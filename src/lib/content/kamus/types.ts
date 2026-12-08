/**
 * Bentuk entri kamus hasil impor (data/third-party -> static/data/kamus.json).
 * Dibuat oleh scripts/kamus/impor.ts. Halaman /kamus/ membaca berkas JSON itu.
 */

/** Sumber data kamus. Atribusi dan lisensi: data/third-party/<sumber>/README.md. */
export type KamusSumber = 'hibersunda' | 'kaikki' | 'wikikamus';

/**
 * Tingkat bahasa sebuah bentuk.
 * - loma: akrab, antarteman dan kepada yang lebih muda
 * - lemes: lemes tanpa pembeda sasaran (sumber tidak membedakan)
 * - lemesSorangan: lemes untuk diri sendiri (merendah)
 * - lemesBatur: lemes untuk orang lain (menghormati)
 * - kasar: kasar atau cohag
 * - lainnya: label lain di sumber (sedeng, panengah, lemes dusun)
 * Tanpa tingkat berarti sumber tidak menandainya.
 */
export type KamusTingkat = 'loma' | 'lemes' | 'lemesSorangan' | 'lemesBatur' | 'kasar' | 'lainnya';

export type KamusContoh = {
	sunda: string;
	indonesia?: string;
	inggris?: string;
};

export type KamusEntri = {
	/** Bentuk Sunda, ejaan é dan eu, NFC. */
	sunda: string;
	/** Arti Indonesia (satu entri bisa punya beberapa). */
	indonesia: string[];
	/** Arti Inggris, bila sumber memberikannya. */
	inggris?: string[];
	/** Kelas kata dalam bahasa Indonesia (nomina, verba, adjektiva, ...). */
	kelas?: string;
	tingkat?: KamusTingkat;
	/** Label tingkat asli di sumber, bila lebih rinci (mis. "lemes pisan", "sedeng"). */
	tingkatAsli?: string;
	/** Bentuk lain untuk makna yang sama, per tingkat. */
	padanan?: Partial<Record<KamusTingkat, string[]>>;
	contoh?: KamusContoh[];
	/** Catatan pemakaian (wilayah, ragam, keterangan dalam kurung di sumber). */
	catatan?: string[];
	sumber: KamusSumber[];
};

export type KamusBerkas = {
	dibuat: string;
	/** Jumlah entri per sumber (sebuah entri gabungan dihitung di tiap sumbernya). */
	jumlahPerSumber: Record<KamusSumber, number>;
	entri: KamusEntri[];
};
