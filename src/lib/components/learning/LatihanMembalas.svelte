<script lang="ts">
	import type { ReplyExercise } from '#lib/content/index.js';
	import SourceLinks from './SourceLinks.svelte';
	import Su from './Su.svelte';
	import TeksCampur from './TeksCampur.svelte';

	/**
	 * One "pahami dan balas" exercise: context, the Sundanese prompt, reply choices, feedback with the
	 * reason of every choice, and sources. Shared by the exercise page and by lessons.
	 *
	 * - `varian` sets only the spacing: `halaman` on `/latihan/`, `pelajaran` inside a lesson.
	 * - `pilihan` is the chosen index. Bind it when the parent needs it (the exercise page counts the
	 *   score and resets); leave it unbound and the card keeps its own state.
	 * - `onpilih` runs once when a choice is made (a lesson saves the result in its progress).
	 * - `sebelumnya` is the result of the last attempt, shown until a new choice is made.
	 */
	let {
		soal,
		nomor,
		varian = 'halaman',
		pilihan = $bindable(undefined),
		sebelumnya,
		onpilih
	}: {
		soal: ReplyExercise;
		nomor: number;
		varian?: 'halaman' | 'pelajaran';
		pilihan?: number | undefined;
		sebelumnya?: 'benar' | 'salah';
		onpilih?: (index: number, benar: boolean) => void;
	} = $props();

	function pilih(i: number) {
		pilihan = i;
		onpilih?.(i, soal.choices[i]?.correct === true);
	}
</script>

<li class={varian === 'halaman' ? 'space-y-4 border-t pt-8' : 'space-y-3 border-t pt-6'}>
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
