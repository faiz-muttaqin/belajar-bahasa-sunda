<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import ProgresCadangan from '#lib/components/learning/ProgresCadangan.svelte';
	import ReviewSession from '#lib/components/learning/ReviewSession.svelte';
</script>

<PageIntro
	title="Ulasan hafalan"
	section="pelajaran"
	description="Ulasan hafalan bahasa Sunda dengan kotak Leitner: butir yang sudah kamu tandai hafal diulang pada selang 1, 3, 7, 14 dan 30 hari."
>
	{#snippet lead()}
		<p>
			Butir yang kamu tandai “Sudah hafal” diulang pada waktunya: ingat berarti naik satu kotak dan
			selang ulangnya makin panjang, belum ingat berarti kembali ke kotak 1.
		</p>
	{/snippet}
</PageIntro>

<div class="mt-8 space-y-2">
	<p class="max-w-[60ch] text-sm text-muted-foreground">
		Selang 1, 3, 7, 14 dan 30 hari adalah pertimbangan sendiri, bukan hasil penelitian.
	</p>
	<p>
		<a
			href={resolve('pelajaran/')}
			class="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary"
			>Kembali ke daftar pelajaran</a
		>
	</p>
</div>

<div class="mt-8">
	<ReviewSession />
</div>

<ProgresCadangan />
