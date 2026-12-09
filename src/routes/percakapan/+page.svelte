<script lang="ts">
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import DialogKartu from '#lib/components/learning/DialogKartu.svelte';
	import { sediakanSumber } from '#lib/content/sumber.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	sediakanSumber(() => data.sumber);

	const groups = $derived([
		{
			id: 'sehari-hari',
			title: 'Sehari-hari',
			summary: 'Tetangga, kenalan, warung, jalan, telepon dan chat.',
			items: data.dialogues
		},
		{
			id: 'keluarga',
			title: 'Dalam keluarga',
			summary:
				'Keluarga yang sama berbicara di tingkat berbeda: lemes ke orang tua dan mertua, loma ke adik dan anak.',
			items: data.uuDialogues
		}
	]);

	/** Hide the Indonesian meaning to test comprehension first. */
	let hideMeaning = $state(false);
</script>

<PageIntro
	title="Percakapan"
	section="percakapan"
	description="Dialog bahasa Sunda dengan arti bahasa Indonesia per baris: sehari-hari (warung, jalan, chat) dan dalam keluarga dengan undak-usuk lemes dan loma."
>
	{#snippet lead()}
		<p>
			Baca baris Sunda dulu, tebak artinya, lalu cocokkan. Perhatikan kapan penutur memakai loma dan
			kapan lemes.
		</p>
	{/snippet}
</PageIntro>

<label class="mt-8 inline-flex min-h-11 items-center gap-3">
	<input type="checkbox" bind:checked={hideMeaning} class="size-5" />
	Sembunyikan arti (klik baris untuk melihat)
</label>

<nav aria-label="Daftar dialog" class="mt-4 grid max-w-4xl gap-6 md:grid-cols-2">
	{#each groups as g (g.id)}
		<div>
			<p class="font-semibold"><a href="#{g.id}" class="hover:text-primary">{g.title}</a></p>
			<ol class="mt-1 list-decimal space-y-1 ps-6">
				{#each g.items as d (d.id)}
					<li>
						<a href="#{d.id}" class="underline underline-offset-4 hover:text-primary">{d.title}</a>
					</li>
				{/each}
			</ol>
		</div>
	{/each}
</nav>

{#each groups as g (g.id)}
	<section id={g.id} class="mt-12 scroll-mt-20" aria-labelledby="{g.id}-h">
		<h2 id="{g.id}-h" class="text-3xl font-bold">{g.title}</h2>
		<p class="mt-2 max-w-3xl text-muted-foreground">{g.summary}</p>
		<div class="mt-8 space-y-12">
			{#each g.items as d (d.id)}
				<DialogKartu dialog={d} sembunyi={hideMeaning} />
			{/each}
		</div>
	</section>
{/each}
