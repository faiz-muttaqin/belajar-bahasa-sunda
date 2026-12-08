<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Video } from '#lib/content/video.js';
	import LangkahTiru from './LangkahTiru.svelte';
	import TinjauBadge from './TinjauBadge.svelte';
	import VideoKartu from './VideoKartu.svelte';

	/** "Dengar dan tiru" at the end of a lesson: a few matching videos and how to use them. */
	let { videos }: { videos: Video[] } = $props();
</script>

<section id="dengar-tiru" class="scroll-mt-20 space-y-4" aria-labelledby="dengar-tiru-h">
	<h2 id="dengar-tiru-h" class="text-2xl font-bold">Dengar dan tiru</h2>
	<p class="text-muted-foreground">
		Biasakan telinga dengan penutur asli, lalu tirukan. Video ini pelengkap, bukan pengganti
		berbicara dengan keluarga.
	</p>
	{#if videos.some((v) => v.review.status === 'belum-ditinjau')}
		<div class="space-y-2 rounded-lg border-2 border-chart-3/60 bg-chart-3/10 p-4">
			<p class="flex flex-wrap items-center gap-2 font-semibold"><TinjauBadge /> Tonton dulu</p>
			<p class="text-sm text-pretty">
				Video berlabel ini dipilih dari judul, kanal dan durasi. Belum ada yang ditonton. Ucapan,
				dialek atau ragamnya bisa berbeda dari yang diajarkan di sini, jadi nilai sendiri sebelum
				menirukan.
			</p>
		</div>
	{/if}
	<p class="text-sm text-pretty text-muted-foreground">
		<span class="font-semibold">Privasi:</span> halaman ini tidak menghubungi YouTube. Tautan “Buka di
		YouTube” membuka situs YouTube. Bila JavaScript aktif, tombol “Putar di sini” memuat pemutar dari
		youtube-nocookie.com saat ditekan, dan sejak itu YouTube dan Google menerima data perangkatmu.
	</p>
	<h3 class="text-xl font-semibold">Satu putaran, 10 sampai 15 menit</h3>
	<LangkahTiru />
	<h3 class="text-xl font-semibold">Video untuk pelajaran ini</h3>
	<ul class="space-y-4">
		{#each videos as v (v.kode)}
			<li><VideoKartu video={v} /></li>
		{/each}
	</ul>
	<p>
		<a
			href={resolve('video/')}
			class="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary"
			>Lihat semua video dan kanal</a
		>
	</p>
</section>
