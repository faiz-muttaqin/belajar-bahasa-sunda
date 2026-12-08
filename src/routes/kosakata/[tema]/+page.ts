import { error } from '@sveltejs/kit';
import { allVocab } from '#lib/content/index.js';

export function entries() {
	return allVocab.map((t) => ({ tema: t.id }));
}

export function load({ params }: { params: { tema: string } }) {
	const index = allVocab.findIndex((t) => t.id === params.tema);
	const theme = allVocab[index];
	if (!theme) error(404, 'Tema tidak ditemukan');
	return { theme, previous: allVocab[index - 1], next: allVocab[index + 1] };
}
