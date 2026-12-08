<script lang="ts">
	import TeksCampur from './TeksCampur.svelte';

	/**
	 * A side remark (source, nuance, caveat): smaller and muted, always led by a text label so the
	 * meaning never depends on colour alone (WCAG 1.4.1).
	 */
	let {
		teks,
		label = 'Catatan',
		class: className = ''
	}: { teks: string; label?: string; class?: string } = $props();
</script>

<p class={['text-sm text-muted-foreground', className]}>
	<span class="font-semibold">{label}:</span>
	<TeksCampur {teks} />
</p>
