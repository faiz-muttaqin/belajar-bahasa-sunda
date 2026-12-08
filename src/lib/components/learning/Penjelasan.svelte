<script lang="ts">
	import TeksCampur from './TeksCampur.svelte';

	/**
	 * Explanation of a rule: plain body text, full contrast, no box. Examples sit in `ExampleList`
	 * (boxed) and remarks in `Catatan` (small, labelled), so the three never look alike.
	 */
	let { teks, class: className = '' }: { teks: string; class?: string } = $props();
</script>

<p class={['whitespace-pre-line', className]}><TeksCampur {teks} /></p>
