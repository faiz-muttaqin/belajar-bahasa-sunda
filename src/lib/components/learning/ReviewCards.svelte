<script lang="ts">
	import type { ResolvedItem } from '#lib/content/pelajaran/index.js';
	import Su from './Su.svelte';

	/**
	 * Review cards at the top of a lesson: the Sundanese word is the summary, the meaning opens
	 * under it. Plain `details`, so it works without JavaScript and "Find in page" still finds the
	 * hidden meaning. No headings inside `summary` (some screen readers drop them).
	 */
	let { items }: { items: readonly ResolvedItem[] } = $props();
</script>

<ul class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
	{#each items as r (r.key)}
		<li>
			<details class="ulasan rounded-lg border bg-card px-4 py-2">
				<Su tag="summary" gaya="polos" class="min-h-11 cursor-pointer py-2 text-lg">{r.item.su}</Su>
				<p class="pb-1"><span class="sr-only">Artinya: </span>{r.item.id}</p>
				{#if r.item.alt}
					<p class="pb-1 text-sm text-muted-foreground">
						Lemes: <Su gaya="polos">{r.item.alt}</Su>
					</p>
				{/if}
			</details>
		</li>
	{/each}
</ul>
