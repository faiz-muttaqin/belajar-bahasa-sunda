<script lang="ts">
	import type { ReplyExercise } from '#lib/content/index.js';
	import { progres } from '#lib/pelajaran/progres.svelte.js';
	import SourceLinks from './SourceLinks.svelte';
	import Su from './Su.svelte';
	import TeksCampur from './TeksCampur.svelte';

	/**
	 * A "pahami dan balas" exercise inside a lesson. Choosing a reply shows feedback and saves the
	 * result of this attempt (benar or salah) in the lesson progress. Needs JavaScript; the lesson
	 * page says so for readers without it.
	 */
	let { soal, nomor }: { soal: ReplyExercise; nomor: number } = $props();
	let pilihan = $state<number | undefined>(undefined);
	let sebelumnya = $derived(progres.siap ? progres.data.latihan[soal.id] : undefined);

	function pilih(i: number) {
		pilihan = i;
		progres.latihan(soal.id, soal.choices[i]?.correct === true);
	}
</script>

<li class="space-y-3 border-t pt-6">
	<p class="text-sm text-muted-foreground">
		{nomor}. {soal.context}
		{#if sebelumnya && pilihan === undefined}
			<span class="font-semibold">
				Percobaan terakhir: {sebelumnya === 'benar' ? 'benar' : 'salah'}.</span
			>
		{/if}
	</p>
	<Su tag="p" gaya="polos" class="text-xl">{soal.prompt.su}</Su>
	{#if pilihan !== undefined}<p class="text-muted-foreground">Artinya: {soal.prompt.id}</p>{/if}
	<fieldset class="space-y-2">
		<legend class="sr-only">Pilih jawaban</legend>
		{#each soal.choices as c, i (i)}
			{@const dipilih = pilihan === i}
			<button
				type="button"
				disabled={pilihan !== undefined}
				onclick={() => pilih(i)}
				class={[
					'block w-full rounded-lg border px-4 py-3 text-left disabled:cursor-default',
					pilihan === undefined && 'hover:border-primary',
					pilihan !== undefined && c.correct && 'border-primary bg-accent',
					dipilih && !c.correct && 'border-destructive bg-destructive/10'
				]}
			>
				<Su gaya="polos" class="block">{c.su}</Su>
				{#if pilihan !== undefined}
					<span class="block text-sm">{c.id}</span>
					<span class="mt-1 block text-sm text-muted-foreground">
						{c.correct ? 'Tepat.' : 'Kurang tepat.'}
						<TeksCampur teks={c.why} />
					</span>
				{/if}
			</button>
		{/each}
	</fieldset>
	<SourceLinks ids={soal.sources} />
</li>
