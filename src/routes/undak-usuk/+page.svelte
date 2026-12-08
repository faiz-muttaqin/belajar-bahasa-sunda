<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import ExampleList from '#lib/components/learning/ExampleList.svelte';
	import FilterInput from '#lib/components/learning/FilterInput.svelte';
	import SourceLinks from '#lib/components/learning/SourceLinks.svelte';
	import VocabTable from '#lib/components/learning/VocabTable.svelte';
	import { allLevels, familyTerms, uuRules } from '#lib/content/index.js';

	let q = $state('');
	let shown = $derived.by(() => {
		const k = q.trim().toLowerCase();
		if (!k) return allLevels;
		return allLevels.filter((l) =>
			[l.meaning, l.loma, l.lemesSorangan, l.lemesBatur, l.kasar].some((t) =>
				t?.toLowerCase().includes(k)
			)
		);
	});
	/** Kasar form of "makan" from the data, so the summary never states an unsourced word. */
	const makanKasar =
		allLevels.find((l) => l.meaning === 'makan' && l.kasar)?.kasar ?? '(lihat tabel kata)';
	const tableSources = [...new Set(allLevels.flatMap((l) => l.sources))];
</script>

<PageIntro
	title="Undak-usuk basa"
	section="undak-usuk"
	description="Tingkatan bahasa Sunda (undak-usuk): lemes untuk orang tua, mertua dan yang dihormati, loma untuk teman, kasar. Aturan, sebutan keluarga dan tabel kata."
>
	{#snippet lead()}
		<p>
			Seperti krama dan ngoko dalam bahasa Jawa, bahasa Sunda membedakan cara bicara menurut lawan
			bicara. Ini paling terasa di dalam keluarga: kepada orang tua, mertua, kakek-nenek dan uwa
			dipakai <strong>lemes</strong>; kepada teman sebaya dan adik dipakai <strong>loma</strong>.
		</p>
	{/snippet}
</PageIntro>

<section class="mt-10 max-w-3xl space-y-4" aria-labelledby="ringkas">
	<h2 id="ringkas" class="text-2xl font-bold">Ringkasnya</h2>
	<div class="overflow-x-auto rounded-xl border">
		<table class="w-full min-w-[34rem] text-left">
			<caption class="sr-only">Tingkatan bahasa Sunda dan pemakaiannya</caption>
			<thead class="bg-muted text-sm">
				<tr>
					<th scope="col" class="px-4 py-2">Tingkat</th>
					<th scope="col" class="px-4 py-2">Untuk siapa</th>
					<th scope="col" class="px-4 py-2">Contoh "makan"</th>
				</tr>
			</thead>
			<tbody>
				<tr class="border-t align-top">
					<th scope="row" class="px-4 py-2">Lemes keur ka batur</th>
					<td class="px-4 py-2">Perbuatan orang yang dihormati (orang tua, mertua, tamu)</td>
					<td lang="su" class="px-4 py-2">Mangga, Bapa, tuang heula.</td>
				</tr>
				<tr class="border-t align-top">
					<th scope="row" class="px-4 py-2">Lemes keur ka sorangan</th>
					<td class="px-4 py-2">Perbuatan diri sendiri saat bicara dengan yang dihormati</td>
					<td lang="su" class="px-4 py-2">Abdi nembé neda.</td>
				</tr>
				<tr class="border-t align-top">
					<th scope="row" class="px-4 py-2">Loma</th>
					<td class="px-4 py-2">Teman sebaya, adik, anak, suasana akrab</td>
					<td lang="su" class="px-4 py-2">Hayu urang dahar.</td>
				</tr>
				<tr class="border-t align-top">
					<th scope="row" class="px-4 py-2">Kasar</th>
					<td class="px-4 py-2"
						>Marah, sangat akrab, atau untuk hewan. Jangan dipakai ke orang tua</td
					>
					<td lang="su" class="px-4 py-2 text-muted-foreground">{makanKasar}</td>
				</tr>
			</tbody>
		</table>
	</div>
	<p class="text-sm text-muted-foreground">
		Kesalahan paling umum: memakai lemes untuk orang lain bagi diri sendiri, misalnya "abdi badé
		tuang". Untuk diri sendiri pakai <span lang="su">neda</span>.
	</p>
	<p class="flex flex-wrap gap-x-6 gap-y-2">
		<a href={resolve('percakapan/')} class="font-semibold text-primary underline underline-offset-4"
			>Dialog dalam keluarga</a
		>
		<a href={resolve('latihan/')} class="font-semibold text-primary underline underline-offset-4"
			>Latihan memilih tingkat bahasa</a
		>
	</p>
</section>

<nav aria-label="Isi halaman" class="mt-10 max-w-3xl rounded-xl bg-secondary/70 p-5">
	<p class="font-semibold">Di halaman ini</p>
	<ol class="mt-2 list-decimal space-y-1 ps-6">
		<li><a href="#aturan" class="underline underline-offset-4">Aturan ({uuRules.length})</a></li>
		<li><a href="#keluarga" class="underline underline-offset-4">Sebutan keluarga</a></li>
		<li>
			<a href="#tabel" class="underline underline-offset-4">Tabel kata ({allLevels.length})</a>
		</li>
	</ol>
</nav>

<section id="aturan" class="mt-12 scroll-mt-20 space-y-8" aria-labelledby="aturan-h">
	<h2 id="aturan-h" class="text-2xl font-bold">Aturan</h2>
	<ol class="max-w-3xl list-decimal space-y-1 ps-6">
		{#each uuRules as r (r.id)}
			<li>
				<a href="#{r.id}" class="underline underline-offset-4 hover:text-primary">{r.title}</a>
			</li>
		{/each}
	</ol>
	{#each uuRules as r (r.id)}
		<article id={r.id} class="max-w-3xl scroll-mt-20 space-y-4 border-t pt-8">
			<h3 class="text-xl font-bold">{r.title}</h3>
			{#if r.pattern}
				<p class="inline-block rounded-md bg-secondary px-3 py-1 font-mono text-sm">{r.pattern}</p>
			{/if}
			<p class="whitespace-pre-line">{r.explanation}</p>
			<ExampleList examples={r.examples} />
			<SourceLinks ids={r.sources} />
		</article>
	{/each}
</section>

<section id="keluarga" class="mt-12 scroll-mt-20 space-y-8" aria-labelledby="keluarga-h">
	<h2 id="keluarga-h" class="text-2xl font-bold">Sebutan keluarga</h2>
	<p class="max-w-3xl">
		Kepada orang yang dihormati, orang Sunda jarang memakai kata "kamu". Yang dipakai adalah sebutan
		kekerabatan: <span lang="su">Bapa badé angkat ka mana?</span> (Bapak mau pergi ke mana?).
	</p>
	{#each familyTerms as t (t.id)}
		<div class="space-y-3">
			<h3 class="text-xl font-semibold">{t.title}</h3>
			{#if t.description}<p class="max-w-3xl text-muted-foreground">{t.description}</p>{/if}
			<VocabTable items={t.items} caption={t.title} />
			<SourceLinks ids={t.sources} />
		</div>
	{/each}
</section>

<section id="tabel" class="mt-12 scroll-mt-20 space-y-4" aria-labelledby="tabel-h">
	<h2 id="tabel-h" class="text-2xl font-bold">Tabel kata</h2>
	<FilterInput bind:value={q} label="Cari kata" placeholder="mis. makan, imah, sirah" />
	<p class="text-sm text-muted-foreground" aria-live="polite">
		{shown.length} kata.
	</p>
	<div class="overflow-x-auto rounded-xl border">
		<table class="w-full min-w-[40rem] text-left">
			<caption class="sr-only">Kata dalam tingkatan loma, lemes dan kasar</caption>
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
							{#if l.note}<span class="block text-sm font-normal text-muted-foreground"
									>{l.note}</span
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
	<SourceLinks ids={tableSources} />
</section>
