<script lang="ts">
	import RegisterBadge from '#lib/components/learning/RegisterBadge.svelte';
	import type { Register } from '#lib/content/index.js';
	import type { KamusTingkat } from '#lib/content/kamus/types.js';
	import { TINGKAT_LABELS } from '#lib/kamus.js';
	import type { SitusKind } from '#lib/kamus-situs.js';

	/**
	 * Speech level of a dictionary entry, shown with the same badge as vocabulary (`RegisterBadge`).
	 * The label says who the form is for: "Lemes untuk diri sendiri" or "Lemes untuk orang lain"
	 * when the source tells them apart. `lainnya` shows the source's own word (sedeng, panengah,
	 * lemes dusun) and never a loma or lemes of our own. `sama` comes from the site table: the same
	 * word at loma and lemes.
	 */
	let { tingkat, labelAsli }: { tingkat: KamusTingkat | SitusKind; labelAsli?: string } = $props();

	const register: Record<KamusTingkat | SitusKind, Register> = {
		sama: 'netral',
		loma: 'loma',
		lemes: 'lemes',
		lemesSorangan: 'lemes',
		lemesBatur: 'lemes',
		kasar: 'kasar',
		lainnya: 'netral'
	};
	let label = $derived(
		tingkat === 'lainnya' && labelAsli
			? labelAsli.charAt(0).toUpperCase() + labelAsli.slice(1)
			: tingkat === 'sama'
				? 'Loma dan lemes (bentuk sama)'
				: TINGKAT_LABELS[tingkat]
	);
</script>

<RegisterBadge register={register[tingkat]} {label} />
