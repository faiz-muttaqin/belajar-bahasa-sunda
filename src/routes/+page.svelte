<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import Su from '#lib/components/learning/Su.svelte';
	import { sectionIcons } from '#lib/components/layout/section-icons.js';
	import { sections } from '#lib/navigation.js';
	import { jumlahJatuhTempo, lanjutan } from '#lib/pelajaran/progres.js';
	import { progres } from '#lib/pelajaran/progres.svelte.js';
	import { SITE_NAME } from '#lib/site.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const path = sections.filter((s) => s.id !== 'beranda' && s.id !== 'tentang');

	// Prerendered HTML always offers "Mulai dari D01"; saved progress is read after mount.
	onMount(() => progres.start());
	// "Mulai" and "Lanjutkan" follow the Dasar path; the school stages are enrichment.
	const dasar = $derived(data.dasar);
	const first = $derived(dasar[0]);
	let next = $derived(
		lanjutan(
			progres.data,
			dasar.map((l) => l.id)
		)
	);
	let target = $derived(next.mode === 'selesai' ? undefined : dasar.find((l) => l.id === next.id));
	let jatuhTempo = $derived(progres.siap ? jumlahJatuhTempo(progres.data, new Date()) : 0);
	let lanjut = $derived(progres.siap && next.mode === 'lanjut');
</script>

<PageIntro
	title={SITE_NAME}
	description="Belajar bahasa Sunda untuk penutur bahasa Indonesia: partikel ekspresi, tata basa, undak-usuk, kosakata dan percakapan sehari-hari."
>
	{#snippet lead()}
		<p>
			Tujuannya sederhana: paham percakapan sehari-hari dan bisa membalas. Susunan kalimat Sunda
			mirip bahasa Indonesia, jadi yang paling banyak dipelajari adalah kosakata, tingkatan bahasa
			dan kata-kata ekspresi.
		</p>
	{/snippet}
</PageIntro>

{#if first}
	<section class="mt-8 max-w-[60ch]" aria-labelledby="mulai-h">
		<h2 id="mulai-h" class="sr-only">Mulai belajar</h2>
		{#if progres.siap && next.mode === 'selesai'}
			<p class="font-semibold">Semua pelajaran Dasar sudah selesai.</p>
			<a
				href={resolve('pelajaran/')}
				class="mt-3 inline-flex min-h-11 items-center rounded-lg bg-primary px-5 font-semibold text-primary-foreground"
				>Lihat semua pelajaran</a
			>
		{:else}
			{@const t = target ?? first}
			<a
				href={resolve(`pelajaran/${t.id}/`)}
				class="inline-flex min-h-11 items-center rounded-lg bg-primary px-5 font-semibold text-primary-foreground"
			>
				{lanjut ? 'Lanjutkan' : 'Mulai dari'}
				{t.id.toUpperCase()}
			</a>
			<p class="mt-2 text-muted-foreground">{t.id.toUpperCase()} {t.title}</p>
		{/if}
		{#if jatuhTempo > 0}
			<p class="mt-3">
				<a
					href={resolve('pelajaran/ulasan/')}
					class="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
					>Ulasan hafalan: {jatuhTempo} butir jatuh tempo</a
				>
			</p>
		{/if}
	</section>
{/if}

<section class="mt-10 max-w-[60ch] rounded-2xl bg-secondary/70 p-6">
	<h2 class="text-xl font-semibold">Contoh: <Su gaya="polos">téh</Su> bukan teh</h2>
	<p class="mt-3">
		<Su>Ieu téh kopi.</Su> artinya “Ini tuh kopi.” Kata
		<Su>téh</Su> menandai pokok kalimat, mirip “tuh” atau “itu” dalam bahasa Indonesia lisan. Jadi <Su
			>Ieu téh susu.</Su
		> berarti “Ini tuh susu”, bukan teh susu.
	</p>
	<a
		href={resolve('partikel/')}
		class="mt-4 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
	>
		Lihat semua partikel
	</a>
</section>

<section class="mt-10" aria-labelledby="urutan">
	<h2 id="urutan" class="text-2xl font-semibold">Urutan belajar yang disarankan</h2>
	<ol class="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
		{#each path as s, i (s.id)}
			{@const Icon = sectionIcons[s.id]}
			<li>
				<a
					href={resolve(s.path)}
					class="flex h-full gap-4 rounded-xl border bg-card p-5 transition-colors hover:border-primary"
				>
					<span
						class="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary"
					>
						<Icon class="size-5" aria-hidden="true" />
					</span>
					<span>
						<span class="block font-semibold">{i + 1}. {s.label}</span>
						<span class="block text-sm text-pretty text-muted-foreground">{s.summary}</span>
					</span>
				</a>
			</li>
		{/each}
	</ol>
</section>
