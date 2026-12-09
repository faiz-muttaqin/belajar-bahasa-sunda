import { allVocab, levelOf } from '#lib/content/index.js';
import type { PageServerLoad } from './$types';

/** Theme list for the grid; the words themselves come from /kosakata/semua.json when searching. */
export const load: PageServerLoad = () => ({
	temas: allVocab.map((t) => ({
		id: t.id,
		title: t.title,
		description: t.description,
		level: levelOf(t),
		jumlah: t.items.length
	}))
});
