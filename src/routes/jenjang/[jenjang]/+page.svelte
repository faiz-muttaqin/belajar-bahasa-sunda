<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import SourceLinks from '#lib/components/learning/SourceLinks.svelte';
	import Su from '#lib/components/learning/Su.svelte';
	import {
		allGrammar,
		allVocab,
		idioms,
		LEVEL_LABELS,
		LEVEL_SUMMARIES
	} from '#lib/content/index.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const themeTitle = new Map(allVocab.map((t) => [t.id, t.title]));
	const grammarTitle = new Map(allGrammar.map((g) => [g.id, g.title]));
	const idiomText = new Map(idioms.map((i) => [i.id, i.su]));

	let label = $derived(LEVEL_LABELS[data.level]);
</script>

<PageIntro
	title="{label} · Jenjang"
	heading="Bahasa Sunda {label}"
	section="jenjang"
	description="Unit pelajaran bahasa Sunda tingkat {label} per kelas, dengan topik dan tautan ke kosakata, tata basa dan babasan terkait."
>
	{#snippet lead()}
		<p>{LEVEL_SUMMARIES[data.level]}</p>
	{/snippet}
</PageIntro>

<p class="mt-6">
	<a href={resolve('jenjang/')} class="underline underline-offset-4 hover:text-primary"
		>Semua jenjang</a
	>
</p>

<nav aria-label="Kelas" class="mt-6 flex flex-wrap gap-2">
	{#each data.grades as g, i (g.grade)}
		<a
			href="#kelas-{i}"
			class="inline-flex min-h-11 items-center rounded-full border px-4 hover:border-primary"
			>{g.grade}</a
		>
	{/each}
</nav>

<div class="mt-8 space-y-12">
	{#each data.grades as g, i (g.grade)}
		<section id="kelas-{i}" class="scroll-mt-20 space-y-6" aria-labelledby="kelas-{i}-h">
			<h2 id="kelas-{i}-h" class="text-2xl font-bold">{g.grade}</h2>
			{#each g.units as u (u.id)}
				<article id={u.id} class="max-w-3xl scroll-mt-20 space-y-3 rounded-xl border bg-card p-5">
					<h3 class="text-xl font-semibold">{u.title}</h3>
					<p>{u.summary}</p>
					{#if u.topics.length}
						<ul class="list-disc space-y-1 ps-5 text-sm">
							{#each u.topics as t, n (n)}<li>{t}</li>{/each}
						</ul>
					{/if}
					{#if u.vocabThemeIds?.length || u.grammarIds?.length || u.idiomIds?.length}
						<div class="flex flex-wrap gap-2 pt-1 text-sm">
							{#each u.vocabThemeIds ?? [] as id (id)}
								<a
									href={resolve(`kosakata/${id}/`)}
									class="inline-flex min-h-9 items-center rounded-full bg-secondary px-3 hover:text-primary"
									>Kosakata: {themeTitle.get(id) ?? id}</a
								>
							{/each}
							{#each u.grammarIds ?? [] as id (id)}
								<a
									href={resolve(`tata-basa/#${id}`)}
									class="inline-flex min-h-9 items-center rounded-full bg-secondary px-3 hover:text-primary"
									>Tata basa: {grammarTitle.get(id) ?? id}</a
								>
							{/each}
							{#each u.idiomIds ?? [] as id (id)}
								<a
									href={resolve(`babasan/#${id}`)}
									class="inline-flex min-h-9 items-center rounded-full bg-secondary px-3 hover:text-primary"
									>Babasan: <Su gaya="polos">{idiomText.get(id) ?? id}</Su></a
								>
							{/each}
						</div>
					{/if}
					<SourceLinks ids={u.sources} />
				</article>
			{/each}
		</section>
	{/each}
</div>
