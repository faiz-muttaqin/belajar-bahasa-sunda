import {
	PROGRES_KEY,
	bacaProgres,
	batalHafal,
	jawabButir,
	batalSelesai,
	bukaPelajaran,
	catatLatihan,
	progresKosong,
	tandaiHafal,
	tandaiSelesai,
	type Progres
} from './progres.js';

function storage(): Storage | null {
	try {
		return typeof window === 'undefined' ? null : (window.localStorage ?? null);
	} catch {
		return null;
	}
}

/**
 * Reactive lesson progress. Prerendered HTML always shows "no progress"; the real state is read
 * in `start()` (called from `onMount`), so the first client render matches the server HTML and
 * nothing in storage is touched during prerender. Storage errors (private mode, blocked data,
 * full disk) are swallowed: the page keeps working for the current visit.
 */
class ProgresStore {
	data = $state<Progres>(progresKosong());
	/** True after `start()` ran in the browser. Controls that need storage appear only then. */
	siap = $state(false);
	/** True when stored data was not understood; it is left untouched. */
	asing = $state(false);

	/** Read storage once and follow changes from other tabs. Returns the cleanup. */
	start(): () => void {
		this.muat();
		const onStorage = (e: StorageEvent) => {
			if (e.key === PROGRES_KEY || e.key === null) this.muat();
		};
		window.addEventListener('storage', onStorage);
		return () => window.removeEventListener('storage', onStorage);
	}

	private muat() {
		let raw: string | null;
		try {
			raw = storage()?.getItem(PROGRES_KEY) ?? null;
		} catch {
			raw = null;
		}
		const hasil = bacaProgres(raw);
		this.data = hasil.progres;
		this.asing = hasil.status === 'asing';
		this.siap = true;
	}

	private simpan(next: Progres) {
		this.data = next;
		if (this.asing) return; // never overwrite data we could not read
		try {
			storage()?.setItem(PROGRES_KEY, JSON.stringify(next));
		} catch {
			/* storage unavailable: progress lasts until the page is closed */
		}
	}

	sudahSelesai = (id: string) => id in this.data.selesai;
	sudahHafal = (key: string) => key in this.data.butir;

	buka(id: string) {
		if (!this.siap) return;
		const next = bukaPelajaran(this.data, id);
		if (next !== this.data) this.simpan(next);
	}
	ubahSelesai(id: string) {
		this.simpan(
			this.sudahSelesai(id) ? batalSelesai(this.data, id) : tandaiSelesai(this.data, id, new Date())
		);
	}
	ubahHafal(key: string) {
		this.simpan(
			this.sudahHafal(key) ? batalHafal(this.data, key) : tandaiHafal(this.data, key, new Date())
		);
	}
	latihan(id: string, benar: boolean) {
		this.simpan(catatLatihan(this.data, id, benar));
	}
	/** Review answer: right moves the item up one box, wrong sends it back to box 1. */
	jawabButir(key: string, benar: boolean) {
		this.simpan(jawabButir(this.data, key, benar, new Date()));
	}
	/**
	 * Replace all progress, for restoring a backup. Also replaces data that could not be read; the
	 * caller must have asked the learner first.
	 */
	ganti(next: Progres) {
		this.asing = false;
		this.simpan(next);
	}
}

export const progres = new ProgresStore();
