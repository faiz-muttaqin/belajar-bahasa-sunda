<script lang="ts">
	import { resolve } from '$app/paths';
	import type { DrillTampil } from '#lib/content/pelajaran/halaman.js';
	import { drillKey, isCorrect } from '#lib/content/pelajaran/jawab.js';
	import type { DrillKind } from '#lib/content/pelajaran/types.js';
	import { progres } from '#lib/pelajaran/progres.svelte.js';
	import SourceLinks from './SourceLinks.svelte';
	import Su from './Su.svelte';
	import TeksCampur from './TeksCampur.svelte';

	/**
	 * One pattern drill on its own card. Without JavaScript the card shows the question, the
	 * choices as a plain list, and the answer with its reason inside `details`. After load the
	 * choices become buttons (or a text field for typed drills), feedback appears at once, and the
	 * result is saved under `pola:<id>`, apart from the reply exercises.
	 */
	let { drill, nomor }: { drill: DrillTampil; nomor: number } = $props();

	const JENIS: Record<DrillKind, string> = {
		'pilih-bentuk': 'Pilih bentuk',
		'ubah-bentuk': 'Ubah bentuk',
		'tebak-dasar': 'Tebak kata dasar',
		'baca-angka': 'Angka dan jam',
		'arti-ungkapan': 'Arti kata atau ungkapan'
	};

	let jawaban = $state<string | undefined>(undefined);
	let diketik = $state('');
	let benar = $derived(jawaban === undefined ? undefined : isCorrect(drill, jawaban));
	let sebelumnya = $derived(progres.siap ? progres.data.latihan[drillKey(drill.id)] : undefined);
	let bahasa = $derived(drill.choiceLang ?? 'su');
	let kunci = $derived(drill.answers.join(' atau '));

	function jawab(nilai: string) {
		if (jawaban !== undefined) return;
		jawaban = nilai;
		progres.latihan(drillKey(drill.id), isCorrect(drill, nilai));
	}

	function ulangi() {
		jawaban = undefined;
		diketik = '';
	}
</script>

<li class="space-y-3 rounded-xl border bg-card p-4">
	<p class="text-sm text-muted-foreground">
		<span class="font-semibold">{nomor}. {JENIS[drill.kind]}.</span>
		{#if sebelumnya && jawaban === undefined}
			Percobaan terakhir: {sebelumnya === 'benar' ? 'benar' : 'salah'}.
		{/if}
	</p>
	<p class="text-lg"><TeksCampur teks={drill.prompt} /></p>

	{#if progres.siap}
		{#if drill.choices}
			<fieldset class="space-y-2">
				<legend class="sr-only">Pilih jawaban</legend>
				{#each drill.choices as c (c)}
					{@const dipilih = jawaban === c}
					{@const betul = drill.answers.includes(c)}
					<button
						type="button"
						disabled={jawaban !== undefined}
						onclick={() => jawab(c)}
						class={[
							'block min-h-11 w-full rounded-lg border px-4 py-2 text-left disabled:cursor-default',
							jawaban === undefined && 'hover:border-primary',
							jawaban !== undefined && betul && 'border-primary bg-accent',
							dipilih && !betul && 'border-destructive bg-destructive/10'
						]}
					>
						{#if bahasa === 'su'}<Su gaya="polos" class="text-lg">{c}</Su>{:else}{c}{/if}
						{#if jawaban !== undefined && betul}<span class="sr-only">
								(jawaban yang tepat)</span
							>{/if}
						{#if dipilih && !betul}<span class="sr-only"> (pilihanmu, kurang tepat)</span>{/if}
					</button>
				{/each}
			</fieldset>
		{:else}
			<form
				class="flex flex-wrap items-center gap-2"
				onsubmit={(e) => {
					e.preventDefault();
					if (diketik.trim() !== '') jawab(diketik);
				}}
			>
				<label class="sr-only" for="ketik-{drill.id}">Jawabanmu</label>
				<input
					id="ketik-{drill.id}"
					type="text"
					bind:value={diketik}
					disabled={jawaban !== undefined}
					autocomplete="off"
					autocapitalize="off"
					spellcheck="false"
					lang="su"
					class="min-h-11 min-w-0 flex-1 rounded-lg border bg-background px-3 text-lg font-semibold disabled:opacity-70"
				/>
				<button
					type="submit"
					disabled={jawaban !== undefined || diketik.trim() === ''}
					class="min-h-11 rounded-lg border-2 border-primary px-5 font-semibold text-primary disabled:opacity-50"
					>Periksa</button
				>
			</form>
		{/if}

		{#if jawaban !== undefined}
			<div
				class={[
					'space-y-1 rounded-lg border-s-4 p-3',
					benar ? 'border-primary bg-accent/60' : 'border-destructive bg-destructive/10'
				]}
				aria-live="polite"
			>
				<p class="font-semibold">
					{benar ? 'Tepat.' : 'Kurang tepat.'}
					{#if !benar}
						Jawabannya:
						{#if bahasa === 'su'}<Su gaya="polos">{kunci}</Su>{:else}{kunci}{/if}.
					{/if}
				</p>
				<p><TeksCampur teks={drill.why} /></p>
			</div>
			<button
				type="button"
				onclick={ulangi}
				class="min-h-11 text-sm underline underline-offset-4 hover:text-primary">Coba lagi</button
			>
		{/if}
	{:else if drill.choices}
		<ul class="list-disc space-y-1 ps-6">
			{#each drill.choices as c (c)}
				<li>
					{#if bahasa === 'su'}<Su gaya="polos">{c}</Su>{:else}{c}{/if}
				</li>
			{/each}
		</ul>
	{/if}

	<details class="rounded-lg bg-muted/50 px-4 py-2">
		<summary class="min-h-11 cursor-pointer py-2 text-sm font-semibold">
			Lihat jawaban dan alasannya
		</summary>
		<div class="space-y-2 pb-2">
			<p>
				<span class="font-semibold">Jawaban:</span>
				{#if bahasa === 'su'}<Su gaya="polos">{kunci}</Su>{:else}{kunci}{/if}
			</p>
			<p><span class="font-semibold">Alasan:</span> <TeksCampur teks={drill.why} /></p>
			<p class="text-sm">
				<a
					href={resolve(`${drill.href}#${drill.grammarId}`)}
					class="underline underline-offset-4 hover:text-primary">Baca aturannya</a
				>
			</p>
			<SourceLinks ids={drill.sources} />
		</div>
	</details>
</li>
