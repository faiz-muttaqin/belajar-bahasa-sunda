<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import FilterInput from '#lib/components/learning/FilterInput.svelte';
	import VocabTable from '#lib/components/learning/VocabTable.svelte';
	import { allVocab, LEVEL_LABELS, LEVELS, levelOf } from '#lib/content/index.js';

	const MAX_RESULTS = 150;
	const total = allVocab.reduce((n, t) => n + t.items.length, 0);
	const groups = LEVELS.map((level) => ({
		level,
		themes: allVocab.filter((t) => levelOf(t) === level)
	})).filter((g) => g.themes.length > 0);

	let q = $state('');
	let matches = $derived.by(() => {
		const k = q.trim().toLowerCase();
		if (k.length < 2) return [];
		return allVocab.flatMap((t) =>
			t.items.filter((i) => [i.su, i.id, i.alt].some((s) => s?.toLowerCase().includes(k)))
		);
	});
</script>

<PageIntro
	title="Kosakata"
	section="kosakata"
	description="Kosakata bahasa Sunda per tema dan jenjang: sehari-hari, alam, keluarga, bahasa chat, kecap anteuran, serta kosakata SD, SMP, SMA dan kuliah."
>
	{#snippet lead()}
		<p>
			{total} kata dalam {allVocab.length} tema. Mulai dari tema sehari-hari, lalu ikuti jenjang sekolah
			untuk memperdalam.
		</p>
	{/snippet}
</PageIntro>

<div class="mt-8 space-y-4">
	<FilterInput
		bind:value={q}
		label="Cari di semua tema (Sunda atau Indonesia)"
		placeholder="mis. dahar, makan, hideung"
	/>
	{#if q.trim().length >= 2}
		<p aria-live="polite" class="text-sm text-muted-foreground">
			{matches.length} hasil{matches.length > MAX_RESULTS
				? `, ${MAX_RESULTS} pertama ditampilkan`
				: ''}.
		</p>
		{#if matches.length > 0}
			<VocabTable items={matches.slice(0, MAX_RESULTS)} caption="Hasil pencarian kosakata" />
		{/if}
	{/if}
</div>

<div class="mt-10 space-y-10">
	{#each groups as g (g.level)}
		<section aria-labelledby="lv-{g.level}" class="space-y-4">
			<h2 id="lv-{g.level}" class="text-2xl font-bold">{LEVEL_LABELS[g.level]}</h2>
			<ul class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
				{#each g.themes as t (t.id)}
					<li>
						<a
							href={resolve(`kosakata/${t.id}/`)}
							class="flex h-full flex-col rounded-xl border bg-card p-4 transition-colors hover:border-primary"
						>
							<span class="font-semibold">{t.title}</span>
							<span class="text-sm text-muted-foreground">{t.items.length} kata</span>
							{#if t.description}
								<span class="mt-1 text-sm text-pretty text-muted-foreground">{t.description}</span>
							{/if}
						</a>
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</div>
