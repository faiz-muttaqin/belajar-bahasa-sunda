<script lang="ts">
	import type { Snippet } from 'svelte';

	/**
	 * The one way to show Sundanese text. Always sets `lang="su"`, so screen readers, translation
	 * tools and hyphenation know the language. Weight (semibold) comes from `:lang(su)` in
	 * layout.css; the default `sebaris` style adds a faint tint so a word inside Indonesian prose
	 * stands out from <strong> emphasis. Use `polos` inside a block that already sets Sundanese
	 * apart (example box, table cell, heading).
	 *
	 * Research and decision: docs/research/ux/pembeda-teks.md.
	 */
	let {
		children,
		tag = 'span',
		gaya = 'sebaris',
		class: className = ''
	}: {
		children: Snippet;
		tag?: 'span' | 'p' | 'div' | 'h2' | 'h3' | 'summary';
		gaya?: 'sebaris' | 'polos';
		class?: string;
	} = $props();
</script>

<svelte:element this={tag} lang="su" class={[gaya === 'sebaris' && 'teks-su', className]}>
	{@render children()}
</svelte:element>
