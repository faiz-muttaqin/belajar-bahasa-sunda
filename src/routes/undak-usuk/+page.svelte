<script lang="ts">
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import ExampleList from '#lib/components/learning/ExampleList.svelte';
	import Catatan from '#lib/components/learning/Catatan.svelte';
	import FilterInput from '#lib/components/learning/FilterInput.svelte';
	import Lipat from '#lib/components/learning/Lipat.svelte';
	import { bukaSasaran } from '#lib/components/learning/buka-sasaran.js';
	import Penjelasan from '#lib/components/learning/Penjelasan.svelte';
	import SourceLinks from '#lib/components/learning/SourceLinks.svelte';
	import Su from '#lib/components/learning/Su.svelte';
	import VocabTable from '#lib/components/learning/VocabTable.svelte';
	import { sediakanSumber } from '#lib/content/sumber.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	sediakanSumber(() => data.sumber);
	const allLevels = $derived(data.allLevels);
	const familyTerms = $derived(data.familyTerms);
	const uuRules = $derived(data.uuRules);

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
	/**
	 * The table has 585 rows, far too long to scroll on a phone. The prerendered HTML keeps every row
	 * (readable without JavaScript); once the page is live only the first rows are shown, with a
	 * button for more. Searching a word beyond the table goes to the dictionary (`/kamus/`).
	 */
	const HALAMAN = 30;
	let batas = $state(HALAMAN);
	let hidup = $state(false);
	onMount(() => (hidup = true));

	/** Rules and family terms sit in collapsible sections; open the one a `#id` link points to. */
	afterNavigate(bukaSasaran);
	let wadahAturan = $state<HTMLElement>();
	let semuaAturanTerbuka = $state(false);
	function ubahSemuaAturan() {
		const buka = !semuaAturanTerbuka;
		for (const d of wadahAturan?.querySelectorAll('details') ?? []) d.open = buka;
	}
	function sinkronkanAturan() {
		const semua = [...(wadahAturan?.querySelectorAll('details') ?? [])];
		semuaAturanTerbuka = semua.length > 0 && semua.every((d) => d.open);
	}
	/** `toggle` does not bubble, so listen in the capture phase on the wrapper. */
	$effect(() => {
		const wadah = wadahAturan;
		wadah?.addEventListener('toggle', sinkronkanAturan, true);
		return () => wadah?.removeEventListener('toggle', sinkronkanAturan, true);
	});
	const jumlahSebutan = $derived(familyTerms.reduce((n, t) => n + t.items.length, 0));
	$effect(() => {
		void q;
		batas = HALAMAN;
	});
	let terlihat = $derived(hidup ? shown.slice(0, batas) : shown);
	let kueriKamus = $derived(encodeURIComponent(q.trim()));
	/** Kasar form of "makan" from the data, so the summary never states an unsourced word. */
	const makanKasar = $derived(allLevels.find((l) => l.meaning === 'makan' && l.kasar)?.kasar);
	const tableSources = $derived([...new Set(allLevels.flatMap((l) => l.sources))]);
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
	<div class="tabel-bertumpuk rounded-xl border">
		<table class="w-full text-left">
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
					<th scope="row" class="px-4 py-2 text-left">Lemes keur ka batur</th>
					<td class="px-4 py-2" data-label="Untuk siapa"
						>Perbuatan orang yang dihormati (orang tua, mertua, tamu)</td
					>
					<td class="px-4 py-2" data-label="Contoh &quot;makan&quot;"
						><Su gaya="polos">Mangga, Bapa, tuang heula.</Su></td
					>
				</tr>
				<tr class="border-t align-top">
					<th scope="row" class="px-4 py-2 text-left">Lemes keur ka sorangan</th>
					<td class="px-4 py-2" data-label="Untuk siapa"
						>Perbuatan diri sendiri saat bicara dengan yang dihormati</td
					>
					<td class="px-4 py-2" data-label="Contoh &quot;makan&quot;"
						><Su gaya="polos">Abdi nembé neda.</Su></td
					>
				</tr>
				<tr class="border-t align-top">
					<th scope="row" class="px-4 py-2 text-left">Loma</th>
					<td class="px-4 py-2" data-label="Untuk siapa">Teman sebaya, adik, anak, suasana akrab</td
					>
					<td class="px-4 py-2" data-label="Contoh &quot;makan&quot;"
						><Su gaya="polos">Hayu urang dahar.</Su></td
					>
				</tr>
				<tr class="border-t align-top">
					<th scope="row" class="px-4 py-2 text-left">Kasar</th>
					<td class="px-4 py-2" data-label="Untuk siapa"
						>Marah, sangat akrab, atau untuk hewan. Jangan dipakai ke orang tua</td
					>
					<td class="px-4 py-2" data-label="Contoh &quot;makan&quot;"
						>{#if makanKasar}<Su gaya="polos">{makanKasar}</Su>{:else}(lihat tabel kata){/if}</td
					>
				</tr>
			</tbody>
		</table>
	</div>
	<p class="text-sm text-muted-foreground">
		<span class="font-semibold">Catatan:</span> Kesalahan paling umum: memakai lemes untuk orang
		lain bagi diri sendiri, misalnya "abdi badé tuang". Untuk diri sendiri pakai <Su>neda</Su>.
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

<svelte:window onhashchange={bukaSasaran} />

<nav aria-label="Isi halaman" class="mt-10 max-w-3xl rounded-xl bg-secondary/70 p-5">
	<p class="font-semibold">Di halaman ini</p>
	<ol class="mt-2 list-decimal space-y-1 ps-6">
		<li><a href="#aturan" class="underline underline-offset-4">Aturan ({uuRules.length})</a></li>
		<li>
			<a href="#keluarga" class="underline underline-offset-4">Sebutan keluarga ({jumlahSebutan})</a
			>
		</li>
		<li>
			<a href="#tabel" class="underline underline-offset-4">Tabel kata ({allLevels.length})</a>
		</li>
	</ol>
</nav>

<section id="aturan" class="mt-12 scroll-mt-20 space-y-4" aria-labelledby="aturan-h">
	<h2 id="aturan-h" class="text-2xl font-bold">Aturan</h2>
	<p class="max-w-3xl text-muted-foreground">
		{uuRules.length} aturan. Ketuk judul untuk membuka penjelasan, contoh dan sumbernya.
	</p>
	{#if hidup}
		<button
			type="button"
			aria-expanded={semuaAturanTerbuka}
			onclick={ubahSemuaAturan}
			class="inline-flex min-h-11 items-center rounded-lg border px-4 font-semibold hover:border-primary"
		>
			{semuaAturanTerbuka ? 'Tutup semua aturan' : 'Buka semua aturan'}
		</button>
	{/if}
	<div bind:this={wadahAturan} class="max-w-3xl space-y-2">
		{#each uuRules as r, n (r.id)}
			<Lipat id={r.id}>
				{#snippet judul()}{n + 1}. {r.title}{/snippet}
				{#if r.pattern}
					<p class="inline-block rounded-md bg-secondary px-3 py-1 font-mono text-sm">
						{r.pattern}
					</p>
				{/if}
				<Penjelasan teks={r.explanation} />
				<ExampleList examples={r.examples} />
				<SourceLinks ids={r.sources} />
			</Lipat>
		{/each}
	</div>
</section>

<section id="keluarga" class="mt-12 scroll-mt-20 space-y-4" aria-labelledby="keluarga-h">
	<h2 id="keluarga-h" class="text-2xl font-bold">Sebutan keluarga</h2>
	<p class="max-w-3xl">
		Kepada orang yang dihormati, orang Sunda jarang memakai kata "kamu". Yang dipakai adalah sebutan
		kekerabatan: <Su>Bapa badé angkat ka mana?</Su> (Bapak mau pergi ke mana?).
	</p>
	<div class="space-y-2">
		{#each familyTerms as t (t.id)}
			<Lipat id={t.id}>
				{#snippet judul()}{t.title}{/snippet}
				{#snippet ringkas()}{t.items.length} sebutan{/snippet}
				{#if t.description}<p class="max-w-3xl text-muted-foreground">{t.description}</p>{/if}
				<VocabTable items={t.items} caption={t.title} />
				<SourceLinks ids={t.sources} />
			</Lipat>
		{/each}
	</div>
</section>

<section id="tabel" class="mt-12 scroll-mt-20 space-y-4" aria-labelledby="tabel-h">
	<h2 id="tabel-h" class="text-2xl font-bold">Tabel kata</h2>
	<FilterInput bind:value={q} label="Cari kata" placeholder="mis. makan, imah, sirah" />
	<p class="text-sm text-muted-foreground" aria-live="polite">
		{#if terlihat.length < shown.length}Menampilkan {terlihat.length} dari {shown.length} kata.{:else}{shown.length}
			kata.{/if}
	</p>
	<p class="text-sm">
		{#if q.trim()}
			Cari "{q.trim()}" di kamus:
			<a
				href="{resolve('kamus/')}?q={kueriKamus}"
				class="font-semibold text-primary underline underline-offset-4">Sunda ke Indonesia</a
			>,
			<a
				href="{resolve('kamus/')}?q={kueriKamus}&arah=id"
				class="font-semibold text-primary underline underline-offset-4">Indonesia ke Sunda</a
			>.
		{:else}
			Kata yang tidak ada di tabel ini bisa dicari di
			<a href={resolve('kamus/')} class="font-semibold text-primary underline underline-offset-4"
				>kamus</a
			>, yang punya ribuan kata dengan tingkat bahasanya.
		{/if}
	</p>
	<div class="tabel-bertumpuk rounded-xl border">
		<table class="tabel-tingkat w-full text-left">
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
				{#each terlihat as l (l.id)}
					<tr class="border-t align-top">
						<th scope="row" class="px-4 py-3 text-left font-medium">
							{l.meaning}
							{#if l.note}<Catatan teks={l.note} class="font-normal" />{/if}
						</th>
						<td class="px-4 py-3" data-label="Loma"><Su gaya="polos">{l.loma}</Su></td>
						{@render bentuk('Lemes (diri sendiri)', l.lemesSorangan)}
						{@render bentuk('Lemes (orang lain)', l.lemesBatur)}
						{@render bentuk('Kasar', l.kasar)}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	{#if terlihat.length < shown.length}
		<div class="flex flex-wrap gap-3">
			<button
				type="button"
				onclick={() => (batas += HALAMAN)}
				class="inline-flex min-h-11 items-center rounded-lg border px-5 font-semibold hover:border-primary"
			>
				Tampilkan {Math.min(HALAMAN, shown.length - terlihat.length)} kata lagi
			</button>
			<button
				type="button"
				onclick={() => (batas = shown.length)}
				class="inline-flex min-h-11 items-center rounded-lg px-3 underline underline-offset-4 hover:text-primary"
			>
				Tampilkan semua ({shown.length})
			</button>
		</div>
	{/if}
	<SourceLinks ids={tableSources} />
</section>

{#snippet bentuk(label: string, nilai: string | undefined)}
	<td class={['px-4 py-3', !nilai && 'kosong']} data-label={label}>
		{#if nilai}<Su gaya="polos">{nilai}</Su>{:else}-{/if}
	</td>
{/snippet}
