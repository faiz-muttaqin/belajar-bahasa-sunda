<script lang="ts">
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import type { Snippet } from 'svelte';

	/**
	 * One collapsible section for long reference pages: a native `details`, so the whole content is
	 * in the prerendered HTML, works without JavaScript and is found by "Find in page". The `id`
	 * sits on the content wrapper, not on the `details`: a browser that follows `#id` into a closed
	 * `details` opens it by itself only when the target is inside (`bukaSasaran` covers the rest).
	 * No heading inside `summary`, because some screen readers drop it.
	 *
	 * Decision and measurements: docs/research/ux/undak-usuk-ponsel.md.
	 */
	let {
		id,
		judul,
		ringkas,
		children,
		terbuka = false
	}: {
		id: string;
		/** Text of the summary line. */
		judul: Snippet;
		/** Optional smaller line under the title (e.g. a count). */
		ringkas?: Snippet;
		children: Snippet;
		terbuka?: boolean;
	} = $props();
</script>

<details class="lipat group rounded-xl border bg-card" open={terbuka}>
	<summary
		class="flex min-h-12 cursor-pointer items-start gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden"
	>
		<ChevronRight
			aria-hidden="true"
			class="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-90"
		/>
		<span class="min-w-0">
			<span class="block text-lg leading-snug font-semibold">{@render judul()}</span>
			{#if ringkas}<span class="block text-sm text-muted-foreground">{@render ringkas()}</span>{/if}
		</span>
	</summary>
	<div {id} class="lipat-isi scroll-mt-36 space-y-4 border-t px-4 py-4">
		{@render children()}
	</div>
</details>
