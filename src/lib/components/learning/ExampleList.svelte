<script lang="ts">
	import type { Example } from '#lib/content/index.js';

	/** Sundanese line, optional literal reading, Indonesian meaning and a short note. */
	let { examples }: { examples: readonly Example[] } = $props();
</script>

<ul class="space-y-3">
	{#each examples as ex, i (i)}
		<li class="rounded-lg border-l-4 border-primary/40 bg-muted/50 px-4 py-3">
			<p lang="su" class="text-lg">{ex.su}</p>
			{#if ex.literal}
				<p class="text-sm text-muted-foreground">
					<span class="font-medium">Harfiah:</span>
					{ex.literal}
				</p>
			{/if}
			<p>{ex.id}</p>
			{#if ex.note}
				<p class="mt-1 text-sm text-muted-foreground">{ex.note}</p>
			{/if}
		</li>
	{/each}
</ul>
