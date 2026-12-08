<script lang="ts">
	import type { Example } from '#lib/content/index.js';
	import Catatan from './Catatan.svelte';
	import Su from './Su.svelte';

	/**
	 * One example: the Sundanese sentence first (largest, semibold, `lang="su"`), then an optional
	 * literal reading, then the Indonesian meaning in regular weight. The visually hidden "Artinya"
	 * tells a screen reader where the translation starts without cluttering the page.
	 */
	let { contoh, ukuran = 'besar' }: { contoh: Example; ukuran?: 'besar' | 'biasa' } = $props();
</script>

<div class="space-y-0.5">
	<Su tag="p" gaya="polos" class={ukuran === 'besar' ? 'text-lg' : ''}>{contoh.su}</Su>
	{#if contoh.literal}
		<p class="text-sm text-muted-foreground">
			<span class="font-semibold">Harfiah:</span>
			{contoh.literal}
		</p>
	{/if}
	<p><span class="sr-only">Artinya: </span>{contoh.id}</p>
	{#if contoh.note}<Catatan teks={contoh.note} class="mt-1" />{/if}
</div>
