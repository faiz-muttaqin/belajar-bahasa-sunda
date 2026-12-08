<script lang="ts">
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import SourceLinks from '#lib/components/learning/SourceLinks.svelte';
	import { replyExercises } from '#lib/content/index.js';

	/** Chosen choice index per exercise id. Kept in memory only. */
	let picked = $state<Record<string, number>>({});
	let answered = $derived(Object.keys(picked).length);
	let correct = $derived(
		replyExercises.filter((ex) => {
			const i = picked[ex.id];
			return i !== undefined && ex.choices[i]?.correct;
		}).length
	);
</script>

<PageIntro
	title="Latihan membalas"
	section="latihan"
	description="Latihan memahami kalimat bahasa Sunda dan memilih balasan yang tepat, dengan penjelasan arti dan tingkatan bahasa."
>
	{#snippet lead()}
		<p>Baca kalimatnya, perhatikan situasinya, lalu pilih balasan yang paling pas.</p>
	{/snippet}
</PageIntro>

<p class="mt-6 font-medium" aria-live="polite">
	Dijawab {answered} dari {replyExercises.length}, benar {correct}.
	{#if answered > 0}
		<button
			type="button"
			class="ms-3 min-h-11 underline underline-offset-4 hover:text-primary"
			onclick={() => (picked = {})}>Ulangi</button
		>
	{/if}
</p>

<ol class="mt-8 max-w-3xl space-y-10">
	{#each replyExercises as ex, n (ex.id)}
		{@const choice = picked[ex.id]}
		<li class="space-y-4 border-t pt-8">
			<p class="text-sm text-muted-foreground">{n + 1}. {ex.context}</p>
			<p lang="su" class="text-xl">{ex.prompt.su}</p>
			{#if choice !== undefined}<p class="text-muted-foreground">Artinya: {ex.prompt.id}</p>{/if}
			<fieldset class="space-y-2">
				<legend class="sr-only">Pilih balasan</legend>
				{#each ex.choices as c, i (i)}
					{@const isPicked = choice === i}
					<button
						type="button"
						disabled={choice !== undefined}
						onclick={() => (picked[ex.id] = i)}
						class={[
							'block w-full rounded-lg border px-4 py-3 text-left disabled:cursor-default',
							choice === undefined && 'hover:border-primary',
							choice !== undefined && c.correct && 'border-primary bg-accent',
							isPicked && !c.correct && 'border-destructive bg-destructive/10'
						]}
					>
						<span lang="su" class="block">{c.su}</span>
						{#if choice !== undefined}
							<span class="block text-sm">{c.id}</span>
							<span class="mt-1 block text-sm text-muted-foreground">
								{c.correct ? 'Tepat.' : 'Kurang tepat.'}
								{c.why}
							</span>
						{/if}
					</button>
				{/each}
			</fieldset>
			<SourceLinks ids={ex.sources} />
		</li>
	{/each}
</ol>
