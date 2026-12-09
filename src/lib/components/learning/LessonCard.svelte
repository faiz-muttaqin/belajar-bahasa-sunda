<script lang="ts">
	import Check from '@lucide/svelte/icons/check';
	import { resolve } from '$app/paths';
	import type { RingkasPelajaran } from '#lib/content/pelajaran/halaman.js';
	import { progres } from '#lib/pelajaran/progres.svelte.js';

	/** One lesson in the list: code, title, three "bisa" lines, counts and (after mount) status. */
	let { lesson }: { lesson: RingkasPelajaran } = $props();

	let selesai = $derived(progres.siap && progres.sudahSelesai(lesson.id));
	let terakhir = $derived(progres.siap && progres.data.terakhir === lesson.id && !selesai);
</script>

<a
	href={resolve(`pelajaran/${lesson.id}/`)}
	class="flex h-full flex-col gap-2 rounded-xl border bg-card p-5 transition-colors hover:border-primary"
>
	<span class="flex flex-wrap items-center gap-x-3 gap-y-1">
		<span class="rounded-md bg-secondary px-2 py-0.5 text-sm font-bold text-secondary-foreground"
			>{lesson.kode}</span
		>
		{#if selesai}
			<span class="inline-flex items-center gap-1 text-sm font-semibold text-primary">
				<Check class="size-4" aria-hidden="true" /> Selesai
			</span>
		{:else if terakhir}
			<span class="text-sm font-semibold text-primary">Terakhir dibuka</span>
		{/if}
	</span>
	<span class="text-lg leading-snug font-semibold text-balance">{lesson.title}</span>
	<span class="text-sm text-muted-foreground">Setelah ini kamu bisa:</span>
	<ul class="list-disc space-y-0.5 ps-5 text-sm text-pretty">
		{#each lesson.canDo as bisa (bisa)}
			<li>{bisa}</li>
		{/each}
	</ul>
	<span class="mt-auto pt-2 text-sm text-muted-foreground">
		{#if lesson.pengayaan}
			{lesson.jumlahUnit} unit · {lesson.jumlahTema} tema kosakata · {lesson.jumlahPola} pola
		{:else}
			{lesson.jumlahHafal} butir hafalan · {lesson.jumlahPola} pola
		{/if}
	</span>
</a>
