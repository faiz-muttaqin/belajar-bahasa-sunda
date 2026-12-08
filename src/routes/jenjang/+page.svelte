<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import { curriculum, LEVEL_LABELS, LEVEL_SUMMARIES } from '#lib/content/index.js';

	const levels = (['sd', 'smp', 'sma', 'kuliah'] as const).map((level) => {
		const units = curriculum.filter((u) => u.level === level);
		return { level, units: units.length, grades: [...new Set(units.map((u) => u.grade))].length };
	});
</script>

<PageIntro
	title="Jenjang"
	section="jenjang"
	description="Materi bahasa Sunda mengikuti jalur sekolah muatan lokal Jawa Barat: SD, SMP, SMA, lalu linguistik Sunda tingkat kuliah."
>
	{#snippet lead()}
		<p>
			Setelah bisa bercakap sehari-hari, perdalam dengan mengikuti urutan pelajaran bahasa Sunda di
			sekolah. Tiap unit menautkan kosakata, tata basa dan babasan yang terkait.
		</p>
	{/snippet}
</PageIntro>

<ol class="mt-10 grid gap-4 md:grid-cols-2">
	{#each levels as l (l.level)}
		<li>
			<a
				href={resolve(`jenjang/${l.level}/`)}
				class="flex h-full flex-col gap-1 rounded-xl border bg-card p-5 transition-colors hover:border-primary"
			>
				<span class="text-xl font-semibold">{LEVEL_LABELS[l.level]}</span>
				<span class="text-sm text-muted-foreground"
					>{l.units} unit · {l.grades} kelas/mata kuliah</span
				>
				<span class="mt-1 text-pretty">{LEVEL_SUMMARIES[l.level]}</span>
			</a>
		</li>
	{/each}
</ol>
