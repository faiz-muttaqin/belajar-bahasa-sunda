<script lang="ts">
	import type { Example } from '#lib/content/index.js';
	import Contoh from './Contoh.svelte';

	/**
	 * Boxed examples under a visible "Contoh" label. The box (tint plus a left bar) is what marks
	 * "this is an example, not the explanation"; inside it each item is built by `Contoh`.
	 */
	let { examples, label = 'Contoh' }: { examples: readonly Example[]; label?: string } = $props();
</script>

{#if examples.length}
	<div class="space-y-2">
		<p class="text-sm font-semibold text-muted-foreground">{label}</p>
		<ul class="space-y-3">
			{#each examples as ex, i (i)}
				<li class="rounded-lg border-l-4 border-primary/50 bg-muted/60 px-4 py-3">
					<Contoh contoh={ex} />
				</li>
			{/each}
		</ul>
	</div>
{/if}
