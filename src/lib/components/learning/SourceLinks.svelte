<script lang="ts">
	import { ambilSumber, sumberUntuk } from '#lib/content/sumber.js';

	let { ids }: { ids: readonly string[] } = $props();
	const petaSumber = ambilSumber();
	let list = $derived(sumberUntuk(ids, petaSumber()));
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
