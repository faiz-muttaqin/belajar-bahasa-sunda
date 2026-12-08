<script lang="ts">
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import RegisterBadge from '#lib/components/learning/RegisterBadge.svelte';
	import SourceLinks from '#lib/components/learning/SourceLinks.svelte';
	import { dialogues } from '#lib/content/index.js';

	/** Hide the Indonesian meaning to test comprehension first. */
	let hideMeaning = $state(false);
</script>

<PageIntro
	title="Percakapan"
	section="percakapan"
	description="Dialog bahasa Sunda sehari-hari dengan arti bahasa Indonesia per baris: sapaan, kenalan, di warung, tanya jalan, bertamu dan chat santai."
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

<nav aria-label="Daftar dialog" class="mt-4 max-w-3xl">
	<ol class="list-decimal space-y-1 ps-6">
		{#each dialogues as d (d.id)}
			<li>
				<a href="#{d.id}" class="underline underline-offset-4 hover:text-primary">{d.title}</a>
			</li>
		{/each}
	</ol>
</nav>

<div class="mt-8 space-y-12">
	{#each dialogues as d (d.id)}
		<article id={d.id} class="max-w-3xl scroll-mt-20 space-y-4 border-t pt-8">
			<header class="space-y-2">
				<div class="flex flex-wrap items-center gap-3">
					<h2 class="text-2xl font-bold">{d.title}</h2>
					<RegisterBadge register={d.register} />
				</div>
				<p class="text-muted-foreground">{d.situation}</p>
			</header>
			<ol class="space-y-3">
				{#each d.lines as line, i (i)}
					<li class="grid grid-cols-[6rem_1fr] gap-3">
						<span class="pt-0.5 text-sm font-semibold text-muted-foreground">{line.speaker}</span>
						{#if hideMeaning}
							<details class="rounded-lg bg-muted/50 px-4 py-2">
								<summary lang="su" class="cursor-pointer text-lg">{line.su}</summary>
								<p>{line.id}</p>
								{#if line.note}<p class="text-sm text-muted-foreground">{line.note}</p>{/if}
							</details>
						{:else}
							<div class="rounded-lg bg-muted/50 px-4 py-2">
								<p lang="su" class="text-lg">{line.su}</p>
								<p>{line.id}</p>
								{#if line.note}<p class="text-sm text-muted-foreground">{line.note}</p>{/if}
							</div>
						{/if}
					</li>
				{/each}
			</ol>
			<SourceLinks ids={d.sources} />
		</article>
	{/each}
</div>
