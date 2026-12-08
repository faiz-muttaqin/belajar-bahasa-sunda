<script lang="ts">
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import FilterInput from '#lib/components/learning/FilterInput.svelte';
	import SourceLinks from '#lib/components/learning/SourceLinks.svelte';
	import { levels } from '#lib/content/index.js';

	let q = $state('');
	let shown = $derived.by(() => {
		const k = q.trim().toLowerCase();
		if (!k) return levels;
		return levels.filter((l) =>
			[l.meaning, l.loma, l.lemesSorangan, l.lemesBatur, l.kasar].some((t) =>
				t?.toLowerCase().includes(k)
			)
		);
	});
	let allSources = $derived([...new Set(levels.flatMap((l) => l.sources))]);
</script>

<PageIntro
	title="Undak-usuk basa"
	section="undak-usuk"
	description="Tabel tingkatan bahasa Sunda: kata loma untuk teman sebaya, lemes untuk diri sendiri dan lemes untuk orang yang dihormati."
>
	{#snippet lead()}
		<p>
			Bahasa Sunda punya tingkatan. <strong>Loma</strong> dipakai dengan teman sebaya.
			<strong>Lemes</strong> dipakai dengan orang tua, orang yang baru dikenal atau yang dihormati. Lemes
			dibagi dua: satu untuk membicarakan diri sendiri, satu untuk orang lain. Jangan memakai lemes untuk
			orang lain pada diri sendiri.
		</p>
	{/snippet}
</PageIntro>

<div class="mt-8">
	<FilterInput bind:value={q} label="Cari kata" placeholder="mis. makan, imah" />
</div>

<div class="mt-6 overflow-x-auto rounded-xl border">
	<table class="w-full min-w-[40rem] text-left">
		<caption class="sr-only">Kata dalam tingkatan loma dan lemes</caption>
		<thead class="bg-muted text-sm">
			<tr>
				<th scope="col" class="px-4 py-3">Arti</th>
				<th scope="col" class="px-4 py-3">Loma</th>
				<th scope="col" class="px-4 py-3">Lemes (diri sendiri)</th>
				<th scope="col" class="px-4 py-3">Lemes (orang lain)</th>
				<th scope="col" class="px-4 py-3">Kasar</th>
			</tr>
		</thead>
		<tbody>
			{#each shown as l (l.id)}
				<tr class="border-t align-top">
					<th scope="row" class="px-4 py-3 font-medium">
						{l.meaning}
						{#if l.note}<span class="block text-sm font-normal text-muted-foreground">{l.note}</span
							>{/if}
					</th>
					<td lang="su" class="px-4 py-3">{l.loma}</td>
					<td lang="su" class="px-4 py-3">{l.lemesSorangan ?? '-'}</td>
					<td lang="su" class="px-4 py-3">{l.lemesBatur ?? '-'}</td>
					<td lang="su" class="px-4 py-3 text-muted-foreground">{l.kasar ?? '-'}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
<div class="mt-4"><SourceLinks ids={allSources} /></div>
