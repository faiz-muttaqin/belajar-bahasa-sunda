<script lang="ts">
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import ExampleList from '#lib/components/learning/ExampleList.svelte';
	import SourceLinks from '#lib/components/learning/SourceLinks.svelte';
	import { grammar } from '#lib/content/index.js';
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

<nav aria-label="Daftar isi" class="mt-8 max-w-3xl">
	<ol class="list-decimal space-y-1 ps-6">
		{#each grammar as g (g.id)}
			<li>
				<a href="#{g.id}" class="underline underline-offset-4 hover:text-primary">{g.title}</a>
			</li>
		{/each}
	</ol>
</nav>

<div class="mt-8 space-y-10">
	{#each grammar as g (g.id)}
		<article id={g.id} class="max-w-3xl scroll-mt-20 space-y-4 border-t pt-8">
			<h2 class="text-2xl font-bold">{g.title}</h2>
			{#if g.pattern}
				<p class="inline-block rounded-md bg-secondary px-3 py-1 font-mono text-sm">{g.pattern}</p>
			{/if}
			<p class="whitespace-pre-line">{g.explanation}</p>
			<ExampleList examples={g.examples} />
			<SourceLinks ids={g.sources} />
		</article>
	{/each}
</div>
