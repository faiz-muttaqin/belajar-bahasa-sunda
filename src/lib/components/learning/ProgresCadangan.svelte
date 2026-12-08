<script lang="ts">
	import {
		MAKS_BERKAS,
		eksporProgres,
		imporProgres,
		ringkasan,
		tanggal,
		type Progres
	} from '#lib/pelajaran/progres.js';
	import { progres } from '#lib/pelajaran/progres.svelte.js';

	/**
	 * Save progress to a JSON file and restore it from one (design 5.5). Restoring replaces the
	 * progress in this browser only after the learner confirms, and a file that is not a version 1
	 * progress object is refused without touching anything.
	 */
	let rencana = $state<Progres | undefined>(undefined);
	let pesan = $state<{ jenis: 'ok' | 'galat'; teks: string } | undefined>(undefined);
	let masukan = $state<HTMLInputElement | undefined>(undefined);

	let sekarang = $derived(ringkasan(progres.data));
	let baru = $derived(rencana ? ringkasan(rencana) : undefined);

	function simpan() {
		const blob = new Blob([eksporProgres(progres.data)], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `progres-belajar-sunda-${tanggal(new Date())}.json`;
		a.click();
		URL.revokeObjectURL(url);
		pesan = { jenis: 'ok', teks: 'Berkas progres disimpan ke unduhanmu.' };
	}

	async function pilih(e: Event) {
		rencana = undefined;
		pesan = undefined;
		const file = (e.currentTarget as HTMLInputElement).files?.[0];
		if (!file) return;
		if (file.size > MAKS_BERKAS) {
			pesan = {
				jenis: 'galat',
				teks: 'Berkas terlalu besar untuk berkas progres. Tidak ada yang diubah.'
			};
			return;
		}
		const hasil = imporProgres(await file.text());
		if (hasil.ok) rencana = hasil.progres;
		else pesan = { jenis: 'galat', teks: hasil.alasan };
	}

	function batal() {
		rencana = undefined;
		if (masukan) masukan.value = '';
	}

	function pulihkan() {
		if (!rencana) return;
		progres.ganti(rencana);
		rencana = undefined;
		if (masukan) masukan.value = '';
		pesan = { jenis: 'ok', teks: 'Progres dipulihkan dari berkas.' };
	}
</script>

{#if progres.siap}
	<section aria-labelledby="cadangan-h" class="mt-12 max-w-2xl space-y-4 border-t pt-8">
		<h2 id="cadangan-h" class="text-2xl font-bold">Simpan dan pulihkan progres</h2>
		<p class="text-muted-foreground">
			Progresmu hanya ada di peramban ini dan hilang bila data situs dihapus. Simpan ke berkas untuk
			cadangan atau untuk pindah perangkat.
		</p>
		<p>
			Sekarang: {sekarang.selesai} pelajaran selesai, {sekarang.butir} butir hafalan, {sekarang.latihan}
			hasil latihan.
		</p>
		<div class="flex flex-wrap items-center gap-3">
			<button
				type="button"
				onclick={simpan}
				class="min-h-11 rounded-lg border-2 border-primary px-5 font-semibold text-primary"
				>Simpan progres</button
			>
		</div>
		<div class="space-y-2">
			<label for="pulihkan-berkas" class="block font-semibold">Pulihkan progres dari berkas</label>
			<input
				id="pulihkan-berkas"
				bind:this={masukan}
				type="file"
				accept="application/json,.json"
				onchange={pilih}
				class="block min-h-11 w-full max-w-md text-sm"
			/>
		</div>

		{#if rencana && baru}
			<div class="space-y-3 rounded-lg border-2 border-chart-3/60 bg-chart-3/10 p-4">
				<p class="font-semibold">Ganti progres di peramban ini dengan isi berkas?</p>
				<p>
					Berkas: {baru.selesai} pelajaran selesai, {baru.butir} butir hafalan, {baru.latihan} hasil latihan.
					Progres sekarang akan hilang.
				</p>
				{#if progres.asing}
					<p class="font-semibold">
						Data progres yang ada di peramban ini tidak dikenali dan akan ikut tertimpa.
					</p>
				{/if}
				<div class="flex flex-wrap gap-3">
					<button
						type="button"
						onclick={pulihkan}
						class="min-h-11 rounded-lg bg-primary px-5 font-semibold text-primary-foreground"
						>Ganti progres</button
					>
					<button
						type="button"
						onclick={batal}
						class="min-h-11 rounded-lg border-2 px-5 font-semibold">Batal</button
					>
				</div>
			</div>
		{/if}

		{#if pesan}
			<p
				role={pesan.jenis === 'galat' ? 'alert' : 'status'}
				class={[
					'rounded-lg border-s-4 p-3',
					pesan.jenis === 'galat'
						? 'border-destructive bg-destructive/10'
						: 'border-primary bg-accent/60'
				]}
			>
				{pesan.teks}
			</p>
		{/if}
	</section>
{/if}
