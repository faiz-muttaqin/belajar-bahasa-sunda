import { error } from '@sveltejs/kit';
import { allVocab } from '#lib/content/index.js';
import { sumberDari } from '#lib/server/materi.js';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => allVocab.map((t) => ({ tema: t.id }));

export const load: PageServerLoad = ({ params }) => {
	const index = allVocab.findIndex((t) => t.id === params.tema);
	const theme = allVocab[index];
	if (!theme) error(404, 'Tema tidak ditemukan');
	// The page links to the neighbouring themes by id and title only.
	const tetangga = (t: (typeof allVocab)[number] | undefined) =>
		t ? { id: t.id, title: t.title } : undefined;
	return {
		theme,
		previous: tetangga(allVocab[index - 1]),
		next: tetangga(allVocab[index + 1]),
		sumber: sumberDari(theme)
	};
};
