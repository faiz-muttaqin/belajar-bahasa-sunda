import { error } from '@sveltejs/kit';
import { lessons } from '#lib/content/pelajaran/index.js';
import { halamanPelajaran } from '#lib/server/pelajaran.js';
import { sumberDari } from '#lib/server/materi.js';
import type { EntryGenerator, PageServerLoad } from './$types';

/** Every lesson is prerendered, so each one is readable as static HTML. */
export const entries: EntryGenerator = () => lessons.map((l) => ({ id: l.id }));

export const load: PageServerLoad = ({ params }) => {
	const halaman = halamanPelajaran(params.id);
	if (!halaman) error(404, 'Pelajaran tidak ditemukan');
	return { ...halaman, sumber: sumberDari(halaman, halaman.sumberPelajaran) };
};
