<script lang="ts">
	import { sourcesFor } from '#lib/content/index.js';

	let { ids }: { ids: readonly string[] } = $props();
	let list = $derived(sourcesFor(ids));
</script>

{#if list.length > 0}
	<p class="text-sm text-muted-foreground">
		Sumber:
		{#each list as s, i (s.id)}
			<a
				href={s.url}
				rel="noopener noreferrer"
				class="underline underline-offset-4 hover:text-primary">{s.title}</a
			>{i < list.length - 1 ? ', ' : ''}
		{/each}
	</p>
{/if}
