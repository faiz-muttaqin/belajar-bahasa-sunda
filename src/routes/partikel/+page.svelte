<script lang="ts">
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import ExampleList from '#lib/components/learning/ExampleList.svelte';
	import FilterInput from '#lib/components/learning/FilterInput.svelte';
	import Penjelasan from '#lib/components/learning/Penjelasan.svelte';
	import { tanpaPenanda } from '#lib/components/learning/penanda-sunda.js';
	import RegisterBadge from '#lib/components/learning/RegisterBadge.svelte';
	import SourceLinks from '#lib/components/learning/SourceLinks.svelte';
	import Su from '#lib/components/learning/Su.svelte';
	import TeksCampur from '#lib/components/learning/TeksCampur.svelte';
	import { sediakanSumber } from '#lib/content/sumber.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	sediakanSumber(() => data.sumber);
	const particles = $derived(data.particles);

	let q = $state('');
	let shown = $derived.by(() => {
		const k = q.trim().toLowerCase();
		if (!k) return particles;
		return particles.filter((p) =>
			[p.word, p.idEquivalent, tanpaPenanda(p.function)].some((t) => t.toLowerCase().includes(k))
		);
	});
</script>

<PageIntro
	title="Partikel ekspresi"
	section="partikel"
	description="Arti dan pemakaian partikel bahasa Sunda seperti téh, mah, atuh, euy, wé dan geuning, dibandingkan dengan bahasa Indonesia lisan."
>
	{#snippet lead()}
		<p>
			Kata-kata kecil ini tidak punya arti kamus yang tegas, tapi menentukan nada kalimat.
			Padanannya paling dekat dengan <em>tuh, sih, dong, kok, deh</em> dalam bahasa Indonesia lisan.
		</p>
	{/snippet}
</PageIntro>

<nav aria-label="Daftar partikel" class="mt-8 flex flex-wrap gap-2">
	{#each particles as p (p.id)}
		<a
			href="#{p.id}"
			class="inline-flex min-h-11 items-center rounded-full border px-4 hover:border-primary"
			><Su gaya="polos">{p.word}</Su></a
		>
	{/each}
</nav>

<div class="mt-6">
	<FilterInput bind:value={q} label="Saring partikel" placeholder="mis. tuh, dong, ternyata" />
</div>

<div class="mt-8 space-y-10">
	{#each shown as p (p.id)}
		<article id={p.id} class="max-w-3xl scroll-mt-20 space-y-4 border-t pt-8">
			<header class="flex flex-wrap items-baseline gap-x-4 gap-y-2">
				<Su tag="h2" gaya="polos" class="text-3xl font-bold">{p.word}</Su>
				<span class="text-muted-foreground">≈ {p.idEquivalent}</span>
				<RegisterBadge register={p.register} />
			</header>
			<Penjelasan teks={p.function} />
			<ExampleList examples={p.examples} />
			{#if p.pitfalls?.length}
				<div class="rounded-lg bg-chart-3/10 px-4 py-3">
					<p class="font-semibold">Awas keliru</p>
					<ul class="mt-1 list-disc space-y-1 ps-5">
						{#each p.pitfalls as t, i (i)}<li><TeksCampur teks={t} /></li>{/each}
					</ul>
				</div>
			{/if}
			<SourceLinks ids={p.sources} />
		</article>
	{:else}
		<p>Tidak ada partikel yang cocok.</p>
	{/each}
</div>
