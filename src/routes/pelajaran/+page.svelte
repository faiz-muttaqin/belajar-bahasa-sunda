<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import CaraBadge from '#lib/components/learning/CaraBadge.svelte';
	import LessonCard from '#lib/components/learning/LessonCard.svelte';
	import { LEVEL_LABELS, LEVEL_SUMMARIES } from '#lib/content/labels.js';
	import { jumlahJatuhTempo, lanjutan } from '#lib/pelajaran/progres.js';
	import { progres } from '#lib/pelajaran/progres.svelte.js';
	import type { PageProps } from './$types';

	onMount(() => progres.start());

	let { data }: PageProps = $props();
	const stages = $derived(data.stages);
	// "Lanjutkan" follows the Dasar path only; the school stages are enrichment.
	const urutan = $derived((stages.find((s) => s.stage === 'dasar')?.items ?? []).map((l) => l.id));
	let next = $derived(lanjutan(progres.data, urutan));
	let jatuhTempo = $derived(progres.siap ? jumlahJatuhTempo(progres.data, new Date()) : 0);
	let nextLesson = $derived(
		next.mode === 'selesai'
			? undefined
			: stages.flatMap((s) => s.items).find((l) => l.id === next.id)
	);
</script>

<PageIntro
	title="Pelajaran"
	section="pelajaran"
	description="Pelajaran bahasa Sunda berurutan untuk penutur bahasa Indonesia: dari sapaan sampai percakapan utuh, dengan penanda mana yang dihafal dan mana yang berpola."
>
	{#snippet lead()}
		<p>
			Dua puluh dua pelajaran Dasar membawamu dari sapaan sampai bisa mengikuti percakapan keluarga
			besar. Tiap pelajaran memisahkan apa yang harus dihafal dari apa yang cukup dipahami sebagai
			pola.
		</p>
	{/snippet}
</PageIntro>

{#if progres.siap && nextLesson}
	<p class="mt-6">
		<a
			href={resolve(`pelajaran/${nextLesson.id}/`)}
			class="inline-flex min-h-11 items-center rounded-lg bg-primary px-5 font-semibold text-primary-foreground"
		>
			{next.mode === 'mulai' ? 'Mulai dari' : 'Lanjutkan'}
			{nextLesson.id.toUpperCase()}
		</a>
	</p>
{/if}

<p class="mt-4">
	<a
		href={resolve('pelajaran/ulasan/')}
		class="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
		>Ulasan hafalan{#if jatuhTempo > 0}: {jatuhTempo} butir jatuh tempo{/if}</a
	>
</p>

{#if progres.asing}
	<p
		class="mt-4 max-w-[60ch] rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm"
	>
		<span class="font-semibold">Progres tidak dibaca.</span> Data progres di peramban ini memakai format
		yang tidak dikenal, jadi tidak ditimpa. Pelajaran tetap bisa dibaca, tetapi tanda selesai dan hafal
		tidak disimpan.
	</p>
{/if}

<section class="mt-10 max-w-3xl" aria-labelledby="cara-h">
	<h2 id="cara-h" class="text-2xl font-semibold">Tiga cara belajar</h2>
	<p class="mt-2 text-muted-foreground">
		Setiap bagian pelajaran diberi satu penanda, tertulis jelas di judul bagiannya.
	</p>
	<ul class="mt-4 space-y-2">
		{#each ['hafal', 'pola', 'kenal'] as const as cara (cara)}
			<li><CaraBadge {cara} jelaskan /></li>
		{/each}
	</ul>
</section>

<nav aria-label="Tahap" class="mt-10 flex flex-wrap gap-2">
	{#each stages as s (s.stage)}
		<a
			href="#tahap-{s.stage}"
			class="inline-flex min-h-11 items-center rounded-full border px-4 hover:border-primary"
		>
			{s.stage === 'dasar' ? 'Dasar' : LEVEL_LABELS[s.stage]}
		</a>
	{/each}
</nav>

{#each stages as s (s.stage)}
	<section id="tahap-{s.stage}" class="mt-12 scroll-mt-20" aria-labelledby="tahap-{s.stage}-h">
		{#if s.stage === 'dasar'}
			<h2 id="tahap-{s.stage}-h" class="text-3xl font-bold">Dasar</h2>
			<p class="mt-2 max-w-3xl text-muted-foreground">
				{LEVEL_SUMMARIES.dasar} Dua puluh dua pelajaran, D01 sampai D22.
			</p>
			<ol class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
				{#each s.items as lesson (lesson.id)}
					<li><LessonCard {lesson} /></li>
				{/each}
			</ol>
		{:else}
			<h2 id="tahap-{s.stage}-h" class="text-3xl font-bold">{LEVEL_LABELS[s.stage]}</h2>
			<p class="mt-2 max-w-3xl text-muted-foreground">
				<span class="font-semibold">Pengayaan.</span>
				{LEVEL_SUMMARIES[s.stage]} Tahap ini tidak menjadi syarat untuk bercakap.
				{#if s.items.length > 0}
					{s.items.length} pelajaran, dibuka sejak awal.
				{:else}
					Pelajaran berjenjangnya segera hadir.
				{/if}
			</p>
			{#if s.items.length > 0}
				<ol class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
					{#each s.items as lesson (lesson.id)}
						<li><LessonCard {lesson} /></li>
					{/each}
				</ol>
			{/if}
			<p class="mt-3">
				<a
					href={resolve(`jenjang/${s.stage}/`)}
					class="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
				>
					Lihat unit kurikulum {LEVEL_LABELS[s.stage]} di halaman Jenjang
				</a>
			</p>
		{/if}
	</section>
{/each}
