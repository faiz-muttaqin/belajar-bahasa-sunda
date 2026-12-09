import { dialogues, uuDialogues } from '#lib/content/index.js';
import type { PageServerLoad } from './$types';
import { sumberDari } from '#lib/server/materi.js';

export const load: PageServerLoad = () => ({
	dialogues,
	uuDialogues,
	sumber: sumberDari([dialogues, uuDialogues])
});
