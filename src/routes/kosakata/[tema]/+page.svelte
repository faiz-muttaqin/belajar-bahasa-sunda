<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import FilterInput from '#lib/components/learning/FilterInput.svelte';
	import SourceLinks from '#lib/components/learning/SourceLinks.svelte';
	import VocabTable from '#lib/components/learning/VocabTable.svelte';
	import { LEVEL_LABELS, levelOf } from '#lib/content/labels.js';
	import { sediakanSumber } from '#lib/content/sumber.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	sediakanSumber(() => data.sumber);
	let theme = $derived(data.theme);

	let q = $state('');
	let shown = $derived.by(() => {
		const k = q.trim().toLowerCase();
		if (!k) return theme.items;
		return theme.items.filter((i) => [i.su, i.id, i.alt].some((s) => s?.toLowerCase().includes(k)));
	});
</script>

<PageIntro
	title="{theme.title} · Kosakata"
	heading={theme.title}
	section="kosakata"
	description="{theme.items.length} kosakata bahasa Sunda tema {theme.title} ({LEVEL_LABELS[
		levelOf(theme)
	]}), dengan arti, tingkat bahasa dan contoh kalimat."
>
	{#snippet lead()}
		<p>
			{LEVEL_LABELS[levelOf(theme)]} · {theme.items.length} kata.
			{#if theme.description}{theme.description}{/if}
		</p>
	{/snippet}
</PageIntro>

<p class="mt-6">
	<a href={resolve('kosakata/')} class="underline underline-offset-4 hover:text-primary"
		>Semua tema</a
	>
</p>

<div class="mt-6"><FilterInput bind:value={q} label="Saring kata di tema ini" /></div>

<div class="mt-6"><VocabTable items={shown} caption="Kosakata {theme.title}" /></div>

<div class="mt-4"><SourceLinks ids={theme.sources} /></div>

<nav aria-label="Tema lain" class="mt-10 flex flex-wrap justify-between gap-4 border-t pt-6">
	{#if data.previous}
		<a
			href={resolve(`kosakata/${data.previous.id}/`)}
			class="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary"
			>← {data.previous.title}</a
		>
	{:else}<span></span>{/if}
	{#if data.next}
		<a
			href={resolve(`kosakata/${data.next.id}/`)}
			class="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary"
			>{data.next.title} →</a
		>
	{/if}
</nav>
