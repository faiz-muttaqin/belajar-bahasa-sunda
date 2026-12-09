<script lang="ts">
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import Catatan from '#lib/components/learning/Catatan.svelte';
	import RegisterBadge from '#lib/components/learning/RegisterBadge.svelte';
	import SourceLinks from '#lib/components/learning/SourceLinks.svelte';
	import Su from '#lib/components/learning/Su.svelte';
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
				<article id={d.id} class="max-w-3xl scroll-mt-20 space-y-4 border-t pt-8">
					<header class="space-y-2">
						<div class="flex flex-wrap items-center gap-3">
							<h3 class="text-2xl font-bold">{d.title}</h3>
							<RegisterBadge register={d.register} />
						</div>
						<p class="text-muted-foreground">{d.situation}</p>
					</header>
					<ol class="space-y-3">
						{#each d.lines as line, i (i)}
							<li class="grid grid-cols-[6rem_1fr] gap-3">
								<span class="pt-0.5 text-sm font-semibold text-muted-foreground"
									>{line.speaker}</span
								>
								{#if hideMeaning}
									<details class="rounded-lg bg-muted/50 px-4 py-2">
										<Su tag="summary" gaya="polos" class="cursor-pointer text-lg">{line.su}</Su>
										<p><span class="sr-only">Artinya: </span>{line.id}</p>
										{#if line.note}<Catatan teks={line.note} />{/if}
									</details>
								{:else}
									<div class="rounded-lg bg-muted/50 px-4 py-2">
										<Su tag="p" gaya="polos" class="text-lg">{line.su}</Su>
										<p><span class="sr-only">Artinya: </span>{line.id}</p>
										{#if line.note}<Catatan teks={line.note} />{/if}
									</div>
								{/if}
							</li>
						{/each}
					</ol>
					<SourceLinks ids={d.sources} />
				</article>
			{/each}
		</div>
	</section>
{/each}
