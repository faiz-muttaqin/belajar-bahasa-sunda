<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { resolve } from '$app/paths';
	import type { ResolvedItem } from '#lib/content/pelajaran/index.js';
	import {
		INTERVAL_HARI,
		butirJatuhTempo,
		hitungKotak,
		type Kotak
	} from '#lib/pelajaran/progres.js';
	import { progres } from '#lib/pelajaran/progres.svelte.js';
	import Catatan from './Catatan.svelte';
	import Su from './Su.svelte';

	/**
	 * Leitner review: one card at a time. The Sundanese word comes first, "Tampilkan arti" shows the
	 * meaning, and "Ingat" or "Belum ingat" moves the item up a box or back to box 1. The queue is
	 * fixed when the session starts, so cards do not vanish while you answer them.
	 */
	let antrean = $state<{ key: string; r: ResolvedItem }[] | undefined>(undefined);
	/** Every item that can be marked "Sudah hafal", by progress key (a plain file, see `butir.json`). */
	let butir = $state.raw<Record<string, ResolvedItem> | undefined>(undefined);
	let nomor = $state(0);
	let terbuka = $state(false);
	let ingat = $state(0);
	let belum = $state(0);

	function mulai() {
		const now = new Date();
		antrean = butirJatuhTempo(progres.data, now).flatMap((key) => {
			const r = butir?.[key];
			return r ? [{ key, r }] : [];
		});
		nomor = 0;
		terbuka = false;
		ingat = 0;
		belum = 0;
	}

	onMount(() => {
		progres.start();
		fetch(resolve('/pelajaran/ulasan/butir.json'))
			.then((r) => (r.ok ? (r.json() as Promise<Record<string, ResolvedItem>>) : {}))
			.catch(() => ({}))
			.then((peta) => (butir = peta));
	});

	$effect(() => {
		if (progres.siap && butir && antrean === undefined) untrack(mulai);
	});

	let kartu = $derived(antrean?.[nomor]);
	let selesai = $derived(antrean !== undefined && nomor >= antrean.length);
	let kotak = $derived(hitungKotak(progres.data));
	let total = $derived(Object.keys(progres.data.butir).length);
	let kotakKartu = $derived(kartu ? progres.data.butir[kartu.key]?.kotak : undefined);

	function jawab(benar: boolean) {
		if (!kartu) return;
		progres.jawabButir(kartu.key, benar);
		if (benar) ingat++;
		else belum++;
		nomor++;
		terbuka = false;
	}

	/** Earliest due date after today, as a readable date. */
	let berikutnya = $derived.by(() => {
		const dates = Object.values(progres.data.butir)
			.map((b) => b.jatuhTempo)
			.sort();
		const last = dates.find((d) => d > new Date().toISOString().slice(0, 10));
		if (!last) return undefined;
		const [y, m, d] = last.split('-').map(Number);
		return new Date(y ?? 0, (m ?? 1) - 1, d ?? 1).toLocaleDateString('id-ID', {
			weekday: 'long',
			day: 'numeric',
			month: 'long'
		});
	});
</script>

<noscript
	><p class="font-semibold">
		Ulasan memerlukan JavaScript karena kemajuanmu disimpan di peramban.
	</p></noscript
>

{#if !progres.siap || !butir}
	<p class="text-muted-foreground">Memuat progresmu...</p>
{:else}
	<section aria-labelledby="kotak-h" class="space-y-3">
		<h2 id="kotak-h" class="text-2xl font-bold">Kotak ulangan</h2>
		{#if total === 0}
			<p>
				Belum ada butir hafalan. Tekan “Sudah hafal” di bagian Hafalkan pada
				<a href={resolve('pelajaran/')} class="underline underline-offset-4 hover:text-primary"
					>sebuah pelajaran</a
				>; butir itu masuk kotak 1 dan muncul di sini saat jatuh tempo.
			</p>
		{:else}
			<p>
				{total} butir hafalan. Kartu naik satu kotak bila kamu ingat dan kembali ke kotak 1 bila belum.
			</p>
			<table class="w-full max-w-md text-left">
				<caption class="sr-only">Jumlah butir per kotak</caption>
				<thead class="text-sm text-muted-foreground">
					<tr>
						<th scope="col" class="py-1 pe-4">Kotak</th>
						<th scope="col" class="py-1 pe-4">Diulang tiap</th>
						<th scope="col" class="py-1">Butir</th>
					</tr>
				</thead>
				<tbody>
					{#each [1, 2, 3, 4, 5] as k (k)}
						<tr class="border-t">
							<th scope="row" class="py-1 pe-4 font-semibold">Kotak {k}</th>
							<td class="py-1 pe-4">{INTERVAL_HARI[k as Kotak]} hari</td>
							<td class="py-1">{kotak[k as Kotak]}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		{/if}
	</section>

	{#if total > 0}
		<section aria-labelledby="sesi-h" class="mt-10 max-w-2xl space-y-4">
			<h2 id="sesi-h" class="text-2xl font-bold">Ulasan hari ini</h2>
			{#if antrean && antrean.length === 0}
				<p class="font-medium">Tidak ada butir yang jatuh tempo.</p>
				{#if berikutnya}<p class="text-muted-foreground">
						Butir berikutnya jatuh tempo {berikutnya}.
					</p>{/if}
			{:else if selesai}
				<p class="font-semibold" aria-live="polite">
					Ulasan selesai: ingat {ingat}, belum ingat {belum}.
				</p>
				{#if berikutnya}<p class="text-muted-foreground">
						Butir berikutnya jatuh tempo {berikutnya}.
					</p>{/if}
				<button
					type="button"
					onclick={mulai}
					class="min-h-11 rounded-lg border-2 border-primary px-5 font-semibold text-primary"
					>Periksa lagi butir yang jatuh tempo</button
				>
			{:else if kartu}
				<p class="text-sm text-muted-foreground" aria-live="polite">
					Kartu {nomor + 1} dari {antrean?.length}
					{#if kotakKartu}· kotak {kotakKartu}{/if}
				</p>
				<div class="space-y-4 rounded-xl border bg-card p-6">
					<p class="text-sm font-semibold text-muted-foreground">Apa artinya?</p>
					<Su tag="p" gaya="polos" class="text-3xl">{kartu.r.item.su}</Su>
					{#if terbuka}
						<div class="space-y-2 border-t pt-4">
							<p class="text-lg"><span class="sr-only">Artinya: </span>{kartu.r.item.id}</p>
							{#if kartu.r.item.alt}
								<p class="text-sm text-muted-foreground">
									Bentuk lain: <Su gaya="polos">{kartu.r.item.alt}</Su>
								</p>
							{/if}
							{#if kartu.r.item.note}<Catatan teks={kartu.r.item.note} />{/if}
						</div>
						<div class="flex flex-wrap gap-3">
							<button
								type="button"
								onclick={() => jawab(true)}
								class="min-h-11 rounded-lg bg-primary px-5 font-semibold text-primary-foreground"
								>Ingat</button
							>
							<button
								type="button"
								onclick={() => jawab(false)}
								class="min-h-11 rounded-lg border-2 border-destructive px-5 font-semibold"
								>Belum ingat</button
							>
						</div>
					{:else}
						<button
							type="button"
							onclick={() => (terbuka = true)}
							class="min-h-11 rounded-lg border-2 border-primary px-5 font-semibold text-primary"
							>Tampilkan arti</button
						>
					{/if}
				</div>
			{/if}
		</section>
	{/if}
{/if}
