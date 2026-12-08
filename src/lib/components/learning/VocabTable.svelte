<script lang="ts">
	import type { VocabItem } from '#lib/content/index.js';
	import RegisterBadge from './RegisterBadge.svelte';

	/** Vocabulary rows: Sundanese, meaning (with example and note), level badge, other form. */
	let { items, caption }: { items: readonly VocabItem[]; caption: string } = $props();
</script>

<div class="overflow-x-auto rounded-xl border">
	<table class="w-full min-w-[36rem] text-left">
		<caption class="sr-only">{caption}</caption>
		<thead class="bg-muted text-sm">
			<tr>
				<th scope="col" class="px-4 py-2">Sunda</th>
				<th scope="col" class="px-4 py-2">Arti dan contoh</th>
				<th scope="col" class="px-4 py-2">Tingkat</th>
				<th scope="col" class="px-4 py-2">Bentuk lain</th>
			</tr>
		</thead>
		<tbody>
			{#each items as i, n (n)}
				<tr class="border-t align-top">
					<td lang="su" class="px-4 py-2">
						{i.su}
						{#if i.class}<span class="block text-xs font-normal text-muted-foreground"
								>kecap {i.class}</span
							>{/if}
					</td>
					<td class="px-4 py-2">
						{i.id}
						{#if i.example}
							<span class="mt-1 block text-sm">
								<span lang="su" class="italic">{i.example.su}</span>
								<span class="text-muted-foreground">{i.example.id}</span>
							</span>
						{/if}
						{#if i.note}<span class="mt-1 block text-sm text-muted-foreground">{i.note}</span>{/if}
					</td>
					<td class="px-4 py-2"><RegisterBadge register={i.register} /></td>
					<td lang="su" class="px-4 py-2">{i.alt ?? ''}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
