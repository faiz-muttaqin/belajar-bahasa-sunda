<script lang="ts">
	import { onMount } from 'svelte';
	import { replaceState } from '$app/navigation';
	import { asset, resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import HasilKamus from '#lib/components/kamus/HasilKamus.svelte';
	import Su from '#lib/components/learning/Su.svelte';
	import {
		cari,
		KETERANGAN_LABEL,
		muatKamus,
		SUMBER_KAMUS,
		type KamusArah,
		type KamusIndeks
	} from '#lib/kamus.js';
	import { muatSitus, type TabelSitus } from '#lib/kamus-situs.js';

	const DATA_URL = asset('data/kamus.json');
	/** Table level of every form in the Undak-usuk tables, written at build time. */
	const SITUS_URL = resolve('/kamus/situs.json');
	const PER_HALAMAN = 40;
	const uid = $props.id();

	const ARAH: readonly { nilai: KamusArah; label: string; contoh: string }[] = [
		{ nilai: 'su', label: 'Sunda ke Indonesia', contoh: 'mis. dahar, nembé, kénca' },
		{ nilai: 'id', label: 'Indonesia ke Sunda', contoh: 'mis. makan, saya, terima kasih' }
	];
	const CONTOH_CARI: readonly { kata: string; arah: KamusArah }[] = [
		{ kata: 'dahar', arah: 'su' },
		{ kata: 'nembé', arah: 'su' },
		{ kata: 'makan', arah: 'id' },
		{ kata: 'terima kasih', arah: 'id' }
	];

	let q = $state('');
	let arah = $state<KamusArah>('su');
	let batas = $state(PER_HALAMAN);
	let status = $state<'memuat' | 'siap' | 'gagal'>('memuat');
	let indeks = $state.raw<KamusIndeks>();
	let situs = $state.raw<TabelSitus>({});
	/** False in the prerendered HTML and until the page is live. */
	let hidup = $state(false);

	const kueri = $derived(q.trim());
	const hasil = $derived(indeks && kueri ? cari(indeks, kueri, arah) : []);
	const lawan = $derived<KamusArah>(arah === 'su' ? 'id' : 'su');
	/** When nothing is found, how many results the other direction would give. */
	const hasilLawan = $derived(
		indeks && kueri && hasil.length === 0 ? cari(indeks, kueri, lawan).length : 0
	);
	const jumlahEntri = $derived(hasil.reduce((n, h) => n + h.entri.length, 0));
	const arahLabel = (a: KamusArah) => ARAH.find((x) => x.nilai === a)?.label ?? '';

	const pesan = $derived.by(() => {
		if (status === 'memuat') return 'Memuat kamus (sekitar 1,1 MB)...';
		if (status === 'gagal') return '';
		if (!indeks) return '';
		if (!kueri) {
			return `Kamus siap: ${indeks.kelompok.length.toLocaleString('id-ID')} kata dalam ${indeks.jumlahEntri.toLocaleString('id-ID')} entri.`;
		}
		if (hasil.length === 0) return `Tidak ada hasil untuk "${kueri}" (${arahLabel(arah)}).`;
		return `${hasil.length.toLocaleString('id-ID')} kata ditemukan untuk "${kueri}" (${arahLabel(arah)}), ${jumlahEntri.toLocaleString('id-ID')} entri.`;
	});

	function muat() {
		status = 'memuat';
		Promise.all([muatKamus(DATA_URL), muatSitus(SITUS_URL)]).then(
			([i, s]) => {
				situs = s;
				indeks = i;
				status = 'siap';
			},
			() => (status = 'gagal')
		);
	}

	/** Keep `?q=` and `&arah=id` in the address bar, so a result can be shared or reloaded. */
	let timer: ReturnType<typeof setTimeout> | undefined;
	function simpanUrl() {
		clearTimeout(timer);
		// Safari allows only about 100 history updates per 30 seconds: wait for typing to pause.
		timer = setTimeout(() => {
			const url = new URL(window.location.href);
			if (kueri) url.searchParams.set('q', kueri);
			else url.searchParams.delete('q');
			if (arah === 'id') url.searchParams.set('arah', 'id');
			else url.searchParams.delete('arah');
			// eslint-disable-next-line svelte/no-navigation-without-resolve -- same page, only the query string changes
			if (url.href !== window.location.href) replaceState(url, {});
		}, 400);
	}

	function ubah() {
		batas = PER_HALAMAN;
		simpanUrl();
	}

	function setCari(kata: string, a: KamusArah) {
		q = kata;
		arah = a;
		ubah();
		document.getElementById(`${uid}-q`)?.focus({ preventScroll: true });
	}

	onMount(() => {
		const params = new URLSearchParams(window.location.search);
		q = params.get('q') ?? '';
		arah = params.get('arah') === 'id' ? 'id' : 'su';
		hidup = true;
		muat();
		return () => clearTimeout(timer);
	});
</script>

<svelte:head>
	<!-- Start the download with the page: the file is read as soon as the script runs. -->
	<link rel="preload" href={DATA_URL} as="fetch" crossorigin="anonymous" />
</svelte:head>

<PageIntro
	title="Kamus"
	section="kamus"
	description="Kamus Sunda ke Indonesia dan Indonesia ke Sunda dengan tingkat bahasa (loma, lemes untuk diri sendiri, lemes untuk orang lain, kasar), bentuk lain dan contoh."
>
	{#snippet lead()}
		<p>Cari kata Sunda atau Indonesia, lengkap dengan tingkat bahasa dan bentuk lain.</p>
	{/snippet}
</PageIntro>

<section class="mt-8 max-w-3xl space-y-4" aria-labelledby="{uid}-cari-h">
	<h2 id="{uid}-cari-h" class="sr-only">Cari kata</h2>

	{#if !hidup}
		<p class="rounded-lg border bg-secondary/70 p-4">
			Pencarian kamus membutuhkan JavaScript. Kalau tulisan ini tidak hilang, aktifkan JavaScript.
			Penjelasan cara pakai, tingkat bahasa dan sumber data di bawah tetap bisa dibaca.
		</p>
	{/if}

	<search>
		<form
			class="space-y-4"
			onsubmit={(e) => {
				e.preventDefault();
				(document.activeElement as HTMLElement | null)?.blur();
			}}
		>
			<fieldset class="space-y-1">
				<legend class="text-sm font-medium">Arah pencarian</legend>
				<div class="inline-grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
					{#each ARAH as a (a.nilai)}
						<label
							class="flex min-h-11 cursor-pointer items-center justify-center rounded-md border border-transparent px-3 text-center text-sm font-semibold has-checked:border-primary has-checked:bg-background has-checked:text-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
						>
							<input
								type="radio"
								name="{uid}-arah"
								value={a.nilai}
								bind:group={arah}
								onchange={ubah}
								class="sr-only"
							/>
							{a.label}
						</label>
					{/each}
				</div>
			</fieldset>

			<div class="max-w-xl space-y-1">
				<label for="{uid}-q" class="text-sm font-medium">Kata yang dicari</label>
				<input
					id="{uid}-q"
					name="q"
					type="search"
					bind:value={q}
					oninput={ubah}
					placeholder={ARAH.find((x) => x.nilai === arah)?.contoh}
					enterkeyhint="search"
					autocomplete="off"
					autocapitalize="none"
					spellcheck="false"
					aria-describedby="{uid}-bantuan"
					class="block min-h-11 w-full rounded-lg border border-input bg-background px-3 text-base"
				/>
				<p id="{uid}-bantuan" class="text-sm text-muted-foreground">
					Tanda é boleh diabaikan: "kenca" juga menemukan <Su>kénca</Su>.
				</p>
			</div>
		</form>
	</search>

	<p role="status" class="min-h-6 text-sm text-muted-foreground">{pesan}</p>

	{#if status === 'gagal'}
		<div role="alert" class="space-y-2 rounded-lg border border-destructive p-4">
			<p>Kamus tidak bisa dimuat. Periksa koneksi, lalu coba lagi.</p>
			<button
				type="button"
				onclick={muat}
				class="inline-flex min-h-11 items-center rounded-lg bg-primary px-5 font-semibold text-primary-foreground"
				>Coba lagi</button
			>
		</div>
	{/if}

	{#if status === 'siap' && !kueri}
		<div class="space-y-2">
			<p class="text-sm font-medium">Coba:</p>
			<ul class="flex flex-wrap gap-2">
				{#each CONTOH_CARI as c (c.kata)}
					<li>
						<button
							type="button"
							onclick={() => setCari(c.kata, c.arah)}
							class="inline-flex min-h-11 items-center rounded-lg border bg-card px-4 hover:border-primary"
						>
							{#if c.arah === 'su'}<Su gaya="polos">{c.kata}</Su>{:else}{c.kata}{/if}
							<span class="ms-2 text-xs text-muted-foreground">{arahLabel(c.arah)}</span>
						</button>
					</li>
				{/each}
			</ul>
		</div>
	{/if}

	{#if status === 'siap' && kueri && hasil.length === 0 && hasilLawan > 0}
		<p>
			Ada {hasilLawan.toLocaleString('id-ID')} hasil di arah {arahLabel(lawan)}.
			<button
				type="button"
				onclick={() => setCari(kueri, lawan)}
				class="min-h-11 font-semibold text-primary underline underline-offset-4"
				>Cari di arah itu</button
			>
		</p>
	{/if}
</section>

{#if hasil.length > 0}
	<section class="mt-6 max-w-3xl space-y-4" aria-labelledby="{uid}-hasil-h">
		<h2 id="{uid}-hasil-h" class="text-2xl font-bold">Hasil</h2>
		<p class="text-sm text-muted-foreground">
			Arti Indonesia dulu; entri yang hanya punya arti Inggris tampil sesudahnya dan diberi label.
		</p>
		<ul class="space-y-4">
			{#each hasil.slice(0, batas) as h (h.kelompok.sunda)}
				<li><HasilKamus hasil={h} {situs} onCari={(kata) => setCari(kata, 'su')} /></li>
			{/each}
		</ul>
		{#if hasil.length > batas}
			<button
				type="button"
				onclick={() => (batas += PER_HALAMAN)}
				class="inline-flex min-h-11 items-center rounded-lg border px-5 font-semibold hover:border-primary"
			>
				Tampilkan {Math.min(PER_HALAMAN, hasil.length - batas)} kata lagi (sisa {hasil.length -
					batas})
			</button>
		{/if}
	</section>
{/if}

<section class="mt-12 max-w-[60ch] space-y-3" aria-labelledby="{uid}-cara-h">
	<h2 id="{uid}-cara-h" class="text-2xl font-bold">Cara memakai</h2>
	<ol class="list-decimal space-y-2 ps-6">
		<li>
			Pilih arah: <strong>Sunda ke Indonesia</strong> untuk mengartikan kata yang kamu dengar atau
			baca, <strong>Indonesia ke Sunda</strong> untuk mencari kata yang mau dipakai.
		</li>
		<li>
			Ketik kata. Hasil muncul sambil mengetik. Kata Sunda yang cocok persis tampil paling atas.
		</li>
		<li>
			Lihat <strong>tingkatnya</strong> dulu. Kepada orang tua, mertua dan yang dihormati pakai lemes;
			kepada teman sebaya dan adik pakai loma. Bagian "Bentuk lain untuk makna ini" menunjukkan kata yang
			sama di tingkat lain, dan bisa diklik untuk dicari.
		</li>
		<li>
			Entri tanpa label tingkat berarti sumbernya tidak menandainya, bukan berarti bebas dipakai
			kepada siapa saja.
		</li>
		<li>
			Kata dalam pelajaran punya tautan "Kamus" yang langsung membuka hasilnya, misalnya <code
				class="rounded bg-muted px-1.5 py-0.5 text-base">/kamus/?q=dahar</code
			>.
		</li>
	</ol>
	<p class="text-pretty">
		Pembahasan aturan pemakaian ada di
		<a href={resolve('undak-usuk/')} class="font-semibold text-primary underline underline-offset-4"
			>Undak-usuk</a
		>.
	</p>
</section>

<section class="mt-12 max-w-[60ch] space-y-3" aria-labelledby="{uid}-tingkat-h">
	<h2 id="{uid}-tingkat-h" class="text-2xl font-bold">Tingkat bahasa di kamus ini</h2>
	<dl class="space-y-3">
		<div>
			<dt class="font-semibold">Loma</dt>
			<dd>Teman sebaya, adik, anak, suasana akrab.</dd>
		</div>
		<div>
			<dt class="font-semibold">Lemes untuk diri sendiri</dt>
			<dd>
				Perbuatan sendiri saat bicara dengan orang yang dihormati, misalnya <Su>neda</Su> "makan".
			</dd>
		</div>
		<div>
			<dt class="font-semibold">Lemes untuk orang lain</dt>
			<dd>Perbuatan orang yang dihormati, misalnya <Su>tuang</Su> "makan".</dd>
		</div>
		<div>
			<dt class="font-semibold">Lemes</dt>
			<dd>Lemes tanpa pembeda sasaran: sumbernya tidak membedakan diri sendiri dan orang lain.</dd>
		</div>
		<div>
			<dt class="font-semibold">Kasar</dt>
			<dd>Marah, sangat akrab, atau untuk hewan. Jangan dipakai kepada orang tua.</dd>
		</div>
	</dl>
	<h3 class="pt-2 text-xl font-semibold">Label lain di Wikikamus</h3>
	<p class="text-pretty">
		Wikikamus memakai label yang lebih rinci. Label itu ditampilkan apa adanya di bawah entrinya,
		tidak dipaksa menjadi loma atau lemes. Penjelasan di bawah mengikuti sumber yang disebut; yang
		sumbernya berbeda soal tingkat sebuah kata, keduanya ditampilkan.
	</p>
	<dl class="space-y-3">
		{#each Object.entries(KETERANGAN_LABEL) as [label, k] (label)}
			<div>
				<dt class="font-semibold">{label.charAt(0).toUpperCase() + label.slice(1)}</dt>
				<dd class="text-pretty">
					{k.teks}
					<!-- eslint-disable svelte/no-navigation-without-resolve -- external source link, not an app route -->
					<a
						href={k.sumber.url}
						rel="noopener noreferrer"
						class="underline underline-offset-4 hover:text-primary">Sumber: {k.sumber.judul}</a
					>
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
				</dd>
			</div>
		{/each}
	</dl>
</section>

<section
	id="sumber-data"
	class="mt-12 max-w-[60ch] scroll-mt-20 space-y-3"
	aria-labelledby="{uid}-sumber-h"
>
	<h2 id="{uid}-sumber-h" class="text-2xl font-bold">Sumber data dan lisensi</h2>
	<p class="text-pretty">
		Data kamus diambil dari tiga sumber terbuka pada 8 Desember 2026, lalu diubah ke satu bentuk dan
		digabung. Belum ada yang ditinjau penutur asli, dan isinya belum dicek ulang ke sumber aslinya.
		Pembuat sumber tidak ikut bertanggung jawab atas halaman ini.
	</p>
	<ul class="list-disc space-y-3 ps-5">
		{#each SUMBER_KAMUS as s (s.id)}
			<li>
				<!-- eslint-disable svelte/no-navigation-without-resolve -- external source link, not an app route -->
				<a
					href={s.url}
					rel="noopener noreferrer"
					class="underline underline-offset-4 hover:text-primary">{s.nama}</a
				>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->. Lisensi:
				<!-- eslint-disable svelte/no-navigation-without-resolve -- external licence link, not an app route -->
				<a
					href={s.lisensiUrl}
					rel="noopener noreferrer"
					class="underline underline-offset-4 hover:text-primary">{s.lisensi}</a
				>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->.
				<span class="block text-sm text-muted-foreground">{s.catatan}</span>
			</li>
		{/each}
	</ul>
	<p class="text-sm text-pretty text-muted-foreground">
		Perubahan yang dilakukan: ejaan disatukan (é dan eu), arti dan label dipetakan ke satu bentuk
		entri, entri dari sumber berbeda digabung hanya bila bentuk Sunda, tingkat dan kelas katanya
		sama, dan label "lemes" dipersempit menjadi diri sendiri atau orang lain hanya bila halaman
		sumber memberi daftar bentuknya. Bagian yang berasal dari Wikikamus dan Wiktionary tetap
		berlisensi CC BY-SA 4.0: kalau dibagikan ulang, pakai lisensi yang sama dan cantumkan sumbernya.
		Rincian dan daftar bentrokan antarsumber ada di catatan riset repositori ini.
	</p>
</section>
