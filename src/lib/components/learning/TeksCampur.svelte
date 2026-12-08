<script lang="ts">
	import Su from './Su.svelte';
	import { uraiPenanda } from './penanda-sunda.js';

	/** Indonesian text where `*kata*` marks Sundanese words (see penanda-sunda.ts). Inline only. */
	let { teks }: { teks: string } = $props();
</script>

{#each uraiPenanda(teks) as p, n (n)}{#if p.sunda}<Su>{p.teks}</Su>{:else}{p.teks}{/if}{/each}
