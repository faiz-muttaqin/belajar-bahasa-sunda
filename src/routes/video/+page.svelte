<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import LangkahTiru from '#lib/components/learning/LangkahTiru.svelte';
	import TinjauBadge from '#lib/components/learning/TinjauBadge.svelte';
	import VideoKartu from '#lib/components/learning/VideoKartu.svelte';
	import { LEVEL_LABELS } from '#lib/content/labels.js';
	import {
		KATEGORI,
		KATEGORI_LABELS,
		KATEGORI_PENJELASAN,
		LANDASAN,
		PETA_PELAJARAN,
		kanal,
		videoUntukPelajaran,
		videos,
		watchUrl,
		type Kategori
	} from '#lib/content/video.js';

	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const TAHAP = { S: 'sd', M: 'smp', A: 'sma' } as const;

	/** Lesson codes that have videos, in path order, with a label and (for built lessons) a link. */
	const pelajaran = $derived(
		Object.keys(PETA_PELAJARAN)
			.filter((kode) => videoUntukPelajaran(kode).length > 0)
			.sort((a, b) => (a.length === b.length ? a.localeCompare(b) : b.length - a.length))
			.map((kode) => {
				const id = kode.startsWith('D') ? kode.toLowerCase() : undefined;
				const judul = id === undefined ? undefined : data.judul[id];
				const tahap = TAHAP[kode as keyof typeof TAHAP];
				return {
					kode,
					id: judul === undefined ? undefined : id,
					label:
						judul !== undefined
							? `${kode} ${judul}`
							: tahap
								? `Tahap ${LEVEL_LABELS[tahap]} (${kode})`
								: `${kode} (pelajaran belum dibuat)`,
					jumlah: videoUntukPelajaran(kode).length
				};
			})
	);

	const sering = Object.entries(Object.groupBy(videos, (v) => v.channel))
		.map(([nama, daftar]) => ({ nama, jumlah: daftar?.length ?? 0 }))
		.filter((k) => k.jumlah >= 3)
		.sort((a, b) => b.jumlah - a.jumlah);

	const belumDitinjau = videos.filter((v) => v.review.status === 'belum-ditinjau').length;
	const dipakai = videos.length - belumDitinjau;

	let siap = $state(false);
	onMount(() => {
		siap = true;
	});

	let pilihPelajaran = $state('');
	let pilihJenis = $state<'' | Kategori>('');

	let tampil = $derived(
		videos.filter(
			(v) =>
				(!pilihPelajaran || v.lessons.includes(pilihPelajaran)) &&
				(!pilihJenis || v.kategori === pilihJenis)
		)
	);
	let kelompok = $derived(
		KATEGORI.map((k) => ({ kategori: k, daftar: tampil.filter((v) => v.kategori === k) })).filter(
			(g) => g.daftar.length > 0
		)
	);
	const selectClass =
		'block min-h-11 w-full rounded-lg border border-input bg-background px-3 text-base';
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- every href here is an absolute https URL to an outside site (YouTube, a publisher), never an app route -->
<PageIntro
	title="Video"
	section="video"
	description="Video YouTube untuk membiasakan telinga dan meniru percakapan bahasa Sunda: tutorial, dialog, podcast, film, dongéng, video ajar dan warta. Tiap video diberi status tinjauan."
>
	{#snippet lead()}
		<p>
			{videos.length} video dan {kanal.length} kanal untuk mendengar dan menirukan bahasa Sunda, dengan
			penanda pelajaran yang cocok.
		</p>
	{/snippet}
</PageIntro>

<div class="mt-8 max-w-3xl space-y-10">
	<section class="space-y-3" aria-labelledby="belum-h">
		<h2 id="belum-h" class="flex flex-wrap items-center gap-3 text-2xl font-bold">
			Baca dulu <TinjauBadge />
		</h2>
		<p>
			Daftar ini dikurasi dari judul, kanal dan durasi, lalu tautannya dicek lewat oEmbed YouTube
			pada 8 Desember 2026. Tingkat, ragam dan keterangan teks di kartu hanyalah dugaan dari judul.
			{#if dipakai === 0}
				<strong>Belum ada video yang ditonton.</strong> Karena itu setiap video berlabel “Belum ditinjau”.
			{:else}
				<strong>{dipakai} dari {videos.length} video sudah ditonton dan dipakai</strong>; sisanya
				{belumDitinjau} video berlabel “Belum ditinjau”. Video yang dibuang tidak ditampilkan.
			{/if}
		</p>
		<p>
			Pemilik situs menonton dan menandai mana yang dipakai atau dibuang. Untuk video berlabel
			“Belum ditinjau”, tonton dulu sebelum menirukan: ucapan murid, dialek daerah lain atau ragam
			kasar bisa terbawa ke ucapanmu. Sudah diketahui ada celah: belum ada video untuk D05, D09, D10
			dan D11, dan belum ada yang khusus tentang berbicara dengan mertua atau orang tua dengan
			bahasa lemes.
		</p>
		<h3 class="text-xl font-semibold">Privasi</h3>
		<p>
			Halaman ini tidak memuat apa pun dari YouTube saat dibuka: tidak ada gambar mini dan tidak ada
			pemutar. Tiap video adalah teks dan tautan biasa “Buka di YouTube”. Tombol “Putar di sini”
			(perlu JavaScript) baru membuat pemutar dari youtube-nocookie.com saat kamu menekannya, dan
			sejak itu YouTube dan Google menerima data perangkatmu. Tautan video bisa mati sewaktu-waktu
			kalau pemiliknya menghapus atau menyembunyikannya.
		</p>
	</section>

	<section class="space-y-3" aria-labelledby="cara-h">
		<h2 id="cara-h" class="text-2xl font-bold">Cara memakai satu video</h2>
		<p class="text-muted-foreground">
			Untuk video pendek (di bawah 8 menit) atau potongan 1 sampai 3 menit dari video panjang. Untuk
			podcast, film dan wayang: jangan menonton penuh sekaligus. Dengar sebagai latihan telinga, dan
			jangan tirukan kalimat demi kalimat bila temponya terlalu cepat.
		</p>
		<LangkahTiru />
	</section>

	<section class="space-y-3" aria-labelledby="landasan-h">
		<h2 id="landasan-h" class="text-2xl font-bold">Dasar mendengar dan meniru</h2>
		<p>
			Meniru ucapan yang baru didengar disebut <em>shadowing</em>. Ini asumsi kerja yang masuk akal,
			bukan hasil penelitian tentang bahasa Sunda. Sumber yang sudah dibaca:
		</p>
		<ul class="list-disc space-y-2 ps-6">
			{#each LANDASAN.sumber as s (s.url)}
				<li>
					<a
						href={s.url}
						rel="noopener noreferrer"
						class="underline underline-offset-4 hover:text-primary">{s.title}</a
					>
					<span class="block text-sm text-muted-foreground">{s.catatan}</span>
				</li>
			{/each}
		</ul>
		<p class="font-semibold">Batasnya:</p>
		<ul class="list-disc space-y-1 ps-6">
			{#each LANDASAN.batas as b (b)}<li>{b}</li>{/each}
		</ul>
	</section>
</div>

<section class="mt-12 space-y-4" aria-labelledby="daftar-h">
	<h2 id="daftar-h" class="text-2xl font-bold">Daftar video</h2>

	<nav aria-label="Jenis video" class="flex flex-wrap gap-2">
		{#each KATEGORI as k (k)}
			<a
				href="#jenis-{k}"
				class="inline-flex min-h-11 items-center rounded-full border px-4 text-sm hover:border-primary"
				>{KATEGORI_LABELS[k]}</a
			>
		{/each}
	</nav>

	<p class="text-sm text-muted-foreground">
		Pelajaran yang punya video:
		{#each pelajaran as p, i (p.kode)}
			{#if p.id}
				<a
					href={resolve(`pelajaran/${p.id}/#dengar-tiru`)}
					class="underline underline-offset-4 hover:text-primary">{p.kode}</a
				>{:else}{p.kode}{/if}
			({p.jumlah}){i < pelajaran.length - 1 ? ', ' : '.'}
		{/each}
	</p>

	{#if siap}
		<form class="grid max-w-2xl gap-4 sm:grid-cols-2" onsubmit={(e) => e.preventDefault()}>
			<div class="space-y-1">
				<label for="saring-pelajaran" class="text-sm font-medium">Saring menurut pelajaran</label>
				<select id="saring-pelajaran" bind:value={pilihPelajaran} class={selectClass}>
					<option value="">Semua pelajaran</option>
					{#each pelajaran as p (p.kode)}<option value={p.kode}>{p.label}</option>{/each}
				</select>
			</div>
			<div class="space-y-1">
				<label for="saring-jenis" class="text-sm font-medium">Saring menurut jenis</label>
				<select id="saring-jenis" bind:value={pilihJenis} class={selectClass}>
					<option value="">Semua jenis</option>
					{#each KATEGORI as k (k)}<option value={k}>{KATEGORI_LABELS[k]}</option>{/each}
				</select>
			</div>
		</form>
		<p aria-live="polite" class="text-sm text-muted-foreground">
			{tampil.length} dari {videos.length} video ditampilkan.
		</p>
	{/if}

	<div class="space-y-10">
		{#each kelompok as g (g.kategori)}
			<section
				id="jenis-{g.kategori}"
				class="scroll-mt-20 space-y-4"
				aria-labelledby="jenis-{g.kategori}-h"
			>
				<div class="max-w-3xl space-y-1">
					<h3 id="jenis-{g.kategori}-h" class="text-xl font-bold">
						{KATEGORI_LABELS[g.kategori]} ({g.daftar.length})
					</h3>
					<p class="text-muted-foreground">{KATEGORI_PENJELASAN[g.kategori]}</p>
				</div>
				<ul class="grid items-start gap-4 xl:grid-cols-2">
					{#each g.daftar as v (v.kode)}
						<li><VideoKartu video={v} /></li>
					{/each}
				</ul>
			</section>
		{/each}
		{#if kelompok.length === 0}
			<p>Tidak ada video untuk saringan ini. Pilih “Semua” pada salah satu saringan.</p>
		{/if}
	</div>
</section>

<section class="mt-12 max-w-3xl space-y-4" aria-labelledby="kanal-h">
	<h2 id="kanal-h" class="text-2xl font-bold">Kanal unggulan</h2>
	<p class="text-muted-foreground">
		Kanal yang banyak memuat video bahasa Sunda. Satu video contoh tiap kanal dicek lewat oEmbed;
		isi kanalnya belum ditonton.
	</p>
	<ul class="space-y-3">
		{#each kanal as k (k.name)}
			<li class="space-y-1 rounded-xl border bg-card p-4">
				<p class="flex flex-wrap items-center gap-2 text-lg font-semibold">
					{k.name}
					<TinjauBadge />
				</p>
				<p class="text-sm text-muted-foreground">{k.catatan}</p>
				<p class="text-sm">
					Contoh:
					<a
						href={watchUrl(k.contoh)}
						target="_blank"
						rel="noopener noreferrer"
						class="underline underline-offset-4 hover:text-primary"
						>{k.contoh.title}<span class="sr-only"> (tab baru)</span></a
					>
				</p>
			</li>
		{/each}
	</ul>
	{#if sering.length > 0}
		<p class="text-sm text-muted-foreground">
			Kanal yang paling sering muncul di daftar video di atas:
			{sering.map((k) => `${k.nama} (${k.jumlah} video)`).join(', ')}.
		</p>
	{/if}
</section>
