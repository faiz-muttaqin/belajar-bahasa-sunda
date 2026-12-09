<script lang="ts">
	import type { Dialogue } from '#lib/content/index.js';
	import Catatan from './Catatan.svelte';
	import RegisterBadge from './RegisterBadge.svelte';
	import SourceLinks from './SourceLinks.svelte';
	import Su from './Su.svelte';

	/**
	 * One dialogue, line by line with the meaning, the speech level and sources. Shared by the dialogue
	 * page and by lessons. The meaning is shown by default, so it reads without JavaScript.
	 *
	 * - `varian` sets only sizes and spacing: `halaman` on `/percakapan/` (heading level 3 with an
	 *   anchor `id`), `pelajaran` inside a lesson.
	 * - `sembunyi` hides each meaning behind its line (click to open). Bind it to share one switch.
	 * - `saklar` shows a checkbox in the header that controls `sembunyi` for this dialogue alone.
	 */
	let {
		dialog,
		varian = 'halaman',
		sembunyi = $bindable(false),
		saklar = false
	}: {
		dialog: Dialogue;
		varian?: 'halaman' | 'pelajaran';
		sembunyi?: boolean;
		saklar?: boolean;
	} = $props();

	const halaman = $derived(varian === 'halaman');
</script>

<article
	id={halaman ? dialog.id : undefined}
	class={halaman ? 'max-w-3xl scroll-mt-20 space-y-4 border-t pt-8' : 'max-w-3xl space-y-3'}
>
	<header class={halaman ? 'space-y-2' : 'space-y-1'}>
		<div class="flex flex-wrap items-center gap-3">
			<h3 class={halaman ? 'text-2xl font-bold' : 'text-xl font-bold'}>{dialog.title}</h3>
			<RegisterBadge register={dialog.register} />
		</div>
		<p class="text-muted-foreground">{dialog.situation}</p>
		{#if saklar}
			<label class="inline-flex min-h-11 items-center gap-3">
				<input type="checkbox" bind:checked={sembunyi} class="size-5" />
				Sembunyikan arti (klik baris untuk melihat)
			</label>
		{/if}
	</header>
	<ol class="space-y-3">
		{#each dialog.lines as line, i (i)}
			<li
				class={halaman
					? 'grid grid-cols-[6rem_1fr] gap-3'
					: 'grid grid-cols-[5rem_1fr] gap-3 sm:grid-cols-[6rem_1fr]'}
			>
				<span class="pt-0.5 text-sm font-semibold text-muted-foreground">{line.speaker}</span>
				{#if sembunyi}
					<details class="rounded-lg bg-muted/50 px-4 py-2">
						<Su tag="summary" gaya="polos" class="cursor-pointer text-lg">{line.su}</Su>
						<p><span class="sr-only">Artinya: </span>{line.id}</p>
						{#if line.note}<Catatan teks={line.note} />{/if}
					</details>
				{:else}
					<div class="rounded-lg bg-muted/50 px-4 py-2">
						<Su tag="p" gaya="polos" class="text-lg">{line.su}</Su>
						<p><span class="sr-only">Artinya: </span>{line.id}</p>
						{#if line.note}<Catatan teks={line.note} />{/if}
					</div>
				{/if}
			</li>
		{/each}
	</ol>
	<SourceLinks ids={dialog.sources} />
</article>
