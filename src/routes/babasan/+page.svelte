<script lang="ts">
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import Catatan from '#lib/components/learning/Catatan.svelte';
	import Contoh from '#lib/components/learning/Contoh.svelte';
	import FilterInput from '#lib/components/learning/FilterInput.svelte';
	import Penjelasan from '#lib/components/learning/Penjelasan.svelte';
	import SourceLinks from '#lib/components/learning/SourceLinks.svelte';
	import Su from '#lib/components/learning/Su.svelte';
	import { sediakanSumber } from '#lib/content/sumber.js';
	import type { PageProps } from './$types';
	import { LEVEL_LABELS } from '#lib/content/labels.js';

	let { data }: PageProps = $props();
	sediakanSumber(() => data.sumber);
	const idioms = $derived(data.idioms);

	type Kind = 'semua' | 'babasan' | 'paribasa';
	const kinds: { value: Kind; label: string }[] = [
		{ value: 'semua', label: 'Semua' },
		{ value: 'babasan', label: 'Babasan' },
		{ value: 'paribasa', label: 'Paribasa' }
	];

	let kind = $state<Kind>('semua');
	let q = $state('');
	let shown = $derived.by(() => {
		const k = q.trim().toLowerCase();
		return idioms.filter(
			(i) =>
				(kind === 'semua' || i.kind === kind) &&
				(!k || [i.su, i.meaning, i.literal].some((s) => s?.toLowerCase().includes(k)))
		);
	});
	const counts = $derived({
		babasan: idioms.filter((i) => i.kind === 'babasan').length,
		paribasa: idioms.filter((i) => i.kind === 'paribasa').length
	});
</script>

<PageIntro
	title="Babasan & paribasa"
	section="babasan"
	description="Babasan (ungkapan) dan paribasa (peribahasa) bahasa Sunda dengan arti, makna harfiah, contoh kalimat dan jenjang tempat diajarkan."
>
	{#snippet lead()}
		<p>
			<strong>Babasan</strong> adalah ungkapan pendek bermakna kiasan ({counts.babasan} entri).
			<strong>Paribasa</strong> adalah peribahasa berbentuk kalimat yang berisi nasihat atau
			perbandingan ({counts.paribasa} entri). Keduanya sering muncul dalam obrolan orang tua.
		</p>
	{/snippet}
</PageIntro>

<div class="mt-8 flex flex-wrap items-end gap-6">
	<fieldset class="flex flex-wrap gap-2">
		<legend class="mb-1 text-sm font-medium">Jenis</legend>
		{#each kinds as k (k.value)}
			<label
				class="inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 has-checked:border-primary has-checked:bg-accent"
			>
				<input type="radio" name="kind" value={k.value} bind:group={kind} class="sr-only" />
				{k.label}
			</label>
		{/each}
	</fieldset>
	<FilterInput bind:value={q} label="Cari" placeholder="mis. cai, hayam, amis" />
</div>

<p class="mt-4 text-sm text-muted-foreground" aria-live="polite">{shown.length} ditampilkan.</p>

<ul class="mt-6 grid gap-4 lg:grid-cols-2">
	{#each shown as i (i.id)}
		<li id={i.id} class="scroll-mt-20 space-y-2 rounded-xl border bg-card p-5">
			<div class="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted-foreground">
				<span class="rounded-full bg-secondary px-2.5 py-0.5"
					>{i.kind === 'babasan' ? 'Babasan' : 'Paribasa'}</span
				>
				{#if i.level}<span class="rounded-full bg-muted px-2.5 py-0.5">{LEVEL_LABELS[i.level]}</span
					>{/if}
			</div>
			<Su tag="p" gaya="polos" class="text-lg">{i.su}</Su>
			{#if i.literal}
				<p class="text-sm text-muted-foreground">
					<span class="font-semibold">Harfiah:</span>
					{i.literal}
				</p>
			{/if}
			<Penjelasan teks={i.meaning} />
			{#if i.example}
				<div class="rounded-lg border-l-4 border-primary/50 bg-muted/60 px-3 py-2 text-sm">
					<Contoh contoh={i.example} ukuran="biasa" />
				</div>
			{/if}
			{#if i.note}<Catatan teks={i.note} />{/if}
			<SourceLinks ids={i.sources} />
		</li>
	{:else}
		<li>Tidak ada yang cocok.</li>
	{/each}
</ul>
