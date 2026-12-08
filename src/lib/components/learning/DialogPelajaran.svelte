<script lang="ts">
	import type { Dialogue } from '#lib/content/index.js';
	import Catatan from './Catatan.svelte';
	import RegisterBadge from './RegisterBadge.svelte';
	import SourceLinks from './SourceLinks.svelte';
	import Su from './Su.svelte';

	/**
	 * A dialogue inside a lesson. The meaning is shown by default (readable without JavaScript);
	 * after load a switch can hide it so each line can be guessed first, as on the dialogue page.
	 */
	let { dialog, bisaSembunyi = false }: { dialog: Dialogue; bisaSembunyi?: boolean } = $props();
	let sembunyi = $state(false);
	let tersembunyi = $derived(bisaSembunyi && sembunyi);
</script>

<article class="max-w-3xl space-y-3">
	<header class="space-y-1">
		<div class="flex flex-wrap items-center gap-3">
			<h3 class="text-xl font-bold">{dialog.title}</h3>
			<RegisterBadge register={dialog.register} />
		</div>
		<p class="text-muted-foreground">{dialog.situation}</p>
		{#if bisaSembunyi}
			<label class="inline-flex min-h-11 items-center gap-3">
				<input type="checkbox" bind:checked={sembunyi} class="size-5" />
				Sembunyikan arti (klik baris untuk melihat)
			</label>
		{/if}
	</header>
	<ol class="space-y-3">
		{#each dialog.lines as line, i (i)}
			<li class="grid grid-cols-[5rem_1fr] gap-3 sm:grid-cols-[6rem_1fr]">
				<span class="pt-0.5 text-sm font-semibold text-muted-foreground">{line.speaker}</span>
				{#if tersembunyi}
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
