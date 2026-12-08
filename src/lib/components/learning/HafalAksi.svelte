<script lang="ts">
	import Check from '@lucide/svelte/icons/check';
	import { KAMUS_AKTIF, kamusHref } from '#lib/kamus.js';
	import { progres } from '#lib/pelajaran/progres.svelte.js';

	/**
	 * Per-row actions of a memorise table: "Sudah hafal" (sends the item to Leitner box 1) and a
	 * dictionary link. Both appear only when they can work: the button after the page has read
	 * storage, the link once the dictionary page exists (`KAMUS_AKTIF`).
	 */
	let { kunci, kata }: { kunci: string; kata: string } = $props();

	let hafal = $derived(progres.sudahHafal(kunci));
</script>

<div class="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2">
	{#if progres.siap}
		<button
			type="button"
			aria-pressed={hafal}
			onclick={() => progres.ubahHafal(kunci)}
			class="inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-3 text-sm font-medium whitespace-nowrap hover:border-primary aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:text-accent-foreground"
		>
			{#if hafal}<Check class="size-4" aria-hidden="true" />{/if}
			Sudah hafal
			{#if hafal}<span class="sr-only">(masuk kotak ulangan 1; tekan untuk membatalkan)</span>{/if}
		</button>
	{/if}
	{#if KAMUS_AKTIF}
		<!-- eslint-disable svelte/no-navigation-without-resolve -- /kamus/ is not a route yet (task kamus-halaman); kamusHref builds the URL and KAMUS_AKTIF keeps it hidden -->
		<a
			href={kamusHref(kata)}
			class="inline-flex min-h-11 items-center text-sm underline underline-offset-4 hover:text-primary"
			>Kamus</a
		>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
	{/if}
</div>
