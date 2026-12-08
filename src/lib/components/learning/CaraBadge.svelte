<script lang="ts">
	import Brain from '@lucide/svelte/icons/brain';
	import Eye from '@lucide/svelte/icons/eye';
	import Puzzle from '@lucide/svelte/icons/puzzle';
	import { CARA_LABELS, CARA_PENJELASAN, type Cara } from '#lib/content/pelajaran/types.js';

	/**
	 * Marks how a part of a lesson is learnt: hafal, pola or kenal. The marker is always a text
	 * label plus an icon shape, so the meaning never depends on colour alone (WCAG 1.4.1). With
	 * `jelaskan` the plain-language reading is spelled out next to it.
	 */
	let { cara, jelaskan = false }: { cara: Cara; jelaskan?: boolean } = $props();

	const icons = { hafal: Brain, pola: Puzzle, kenal: Eye };
	const tone: Record<Cara, string> = {
		hafal: 'border-chart-3 bg-chart-3/15',
		pola: 'border-chart-2 bg-chart-2/15',
		kenal: 'border-chart-4 bg-chart-4/15'
	};
	let Icon = $derived(icons[cara]);
</script>

<span class="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
	<span
		class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap {tone[
			cara
		]}"
	>
		<Icon class="size-3.5" aria-hidden="true" />
		{CARA_LABELS[cara]}
	</span>
	{#if jelaskan}
		<span class="text-sm text-muted-foreground">{CARA_PENJELASAN[cara]}</span>
	{/if}
</span>
