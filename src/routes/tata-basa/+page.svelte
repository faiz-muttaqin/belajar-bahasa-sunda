<script lang="ts">
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import ExampleList from '#lib/components/learning/ExampleList.svelte';
	import Penjelasan from '#lib/components/learning/Penjelasan.svelte';
	import SourceLinks from '#lib/components/learning/SourceLinks.svelte';
	import { sediakanSumber } from '#lib/content/sumber.js';
	import type { PageProps } from './$types';
	import { LEVEL_LABELS, LEVELS, levelOf } from '#lib/content/labels.js';

	let { data }: PageProps = $props();
	sediakanSumber(() => data.sumber);

	const groups = $derived(
		LEVELS.map((level) => ({
			level,
			items: data.allGrammar.filter((g) => levelOf(g) === level)
		})).filter((g) => g.items.length > 0)
	);
</script>

<PageIntro
	title="Tata basa"
	section="tata-basa"
	description="Tata bahasa Sunda untuk penutur bahasa Indonesia: pola kalimat, kata tanya, kata ingkar, penanda waktu, imbuhan dan kalimat majemuk."
>
	{#snippet lead()}
		<p>
			Susunan dasarnya sama dengan bahasa Indonesia: subjek, predikat, objek, keterangan. Halaman
			ini fokus pada bagian yang berbeda.
		</p>
	{/snippet}
</PageIntro>

<nav aria-label="Daftar isi" class="mt-8 grid max-w-4xl gap-6 md:grid-cols-2">
	{#each groups as grp (grp.level)}
		<div>
			<p class="font-semibold">
				<a href="#tingkat-{grp.level}" class="hover:text-primary">{LEVEL_LABELS[grp.level]}</a>
			</p>
			<ol class="mt-1 list-decimal space-y-1 ps-6">
				{#each grp.items as g (g.id)}
					<li>
						<a href="#{g.id}" class="underline underline-offset-4 hover:text-primary">{g.title}</a>
					</li>
				{/each}
			</ol>
		</div>
	{/each}
</nav>

{#each groups as grp (grp.level)}
	<section
		id="tingkat-{grp.level}"
		class="mt-12 scroll-mt-20"
		aria-labelledby="tingkat-{grp.level}-h"
	>
		<h2 id="tingkat-{grp.level}-h" class="text-3xl font-bold">{LEVEL_LABELS[grp.level]}</h2>
		<div class="mt-8 space-y-10">
			{#each grp.items as g (g.id)}
				<article id={g.id} class="max-w-3xl scroll-mt-20 space-y-4 border-t pt-8">
					<h3 class="text-2xl font-bold">{g.title}</h3>
					{#if g.pattern}
						<p class="inline-block rounded-md bg-secondary px-3 py-1 font-mono text-sm">
							{g.pattern}
						</p>
					{/if}
					<Penjelasan teks={g.explanation} />
					<ExampleList examples={g.examples} />
					<SourceLinks ids={g.sources} />
				</article>
			{/each}
		</div>
	</section>
{/each}
