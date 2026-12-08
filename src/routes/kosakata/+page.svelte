<script lang="ts">
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import FilterInput from '#lib/components/learning/FilterInput.svelte';
	import RegisterBadge from '#lib/components/learning/RegisterBadge.svelte';
	import SourceLinks from '#lib/components/learning/SourceLinks.svelte';
	import { vocab } from '#lib/content/index.js';

	let q = $state('');
	let shown = $derived.by(() => {
		const k = q.trim().toLowerCase();
		if (!k) return vocab;
		return vocab
			.map((t) => ({
				...t,
				items: t.items.filter((i) => [i.su, i.id, i.alt].some((s) => s?.toLowerCase().includes(k)))
			}))
			.filter((t) => t.items.length > 0);
	});
</script>

<PageIntro
	title="Kosakata"
	section="kosakata"
	description="Kosakata bahasa Sunda sehari-hari per tema: sapaan, angka, waktu, keluarga, makanan, tempat, kata kerja dan kata sifat."
>
	{#snippet lead()}
		<p>Kata sehari-hari per tema. Kolom "bentuk lain" berisi padanan loma atau lemes bila ada.</p>
	{/snippet}
</PageIntro>

<nav aria-label="Tema" class="mt-8 flex flex-wrap gap-2">
	{#each vocab as t (t.id)}
		<a
			href="#{t.id}"
			class="inline-flex min-h-11 items-center rounded-full border px-4 hover:border-primary"
			>{t.title}</a
		>
	{/each}
</nav>

<div class="mt-6"><FilterInput bind:value={q} label="Cari kata (Sunda atau Indonesia)" /></div>

<div class="mt-8 space-y-10">
	{#each shown as t (t.id)}
		<section id={t.id} class="scroll-mt-20 space-y-4" aria-labelledby="{t.id}-h">
			<h2 id="{t.id}-h" class="text-2xl font-bold">{t.title}</h2>
			<div class="overflow-x-auto rounded-xl border">
				<table class="w-full min-w-[36rem] text-left">
					<thead class="bg-muted text-sm">
						<tr>
							<th scope="col" class="px-4 py-2">Sunda</th>
							<th scope="col" class="px-4 py-2">Indonesia</th>
							<th scope="col" class="px-4 py-2">Tingkat</th>
							<th scope="col" class="px-4 py-2">Bentuk lain</th>
						</tr>
					</thead>
					<tbody>
						{#each t.items as i, n (n)}
							<tr class="border-t align-top">
								<td lang="su" class="px-4 py-2">{i.su}</td>
								<td class="px-4 py-2">
									{i.id}
									{#if i.note}<span class="block text-sm text-muted-foreground">{i.note}</span>{/if}
								</td>
								<td class="px-4 py-2"><RegisterBadge register={i.register} /></td>
								<td lang="su" class="px-4 py-2">{i.alt ?? ''}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
			<SourceLinks ids={t.sources} />
		</section>
	{:else}
		<p>Tidak ada kata yang cocok.</p>
	{/each}
</div>
