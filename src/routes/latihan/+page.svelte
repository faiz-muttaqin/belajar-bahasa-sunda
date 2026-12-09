<script lang="ts">
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import SourceLinks from '#lib/components/learning/SourceLinks.svelte';
	import Su from '#lib/components/learning/Su.svelte';
	import TeksCampur from '#lib/components/learning/TeksCampur.svelte';
	import { sediakanSumber } from '#lib/content/sumber.js';
	import type { PageProps } from './$types';
	import type { ReplyExercise } from '#lib/content/index.js';

	let { data }: PageProps = $props();
	sediakanSumber(() => data.sumber);

	const sets = $derived([
		{
			id: 'membalas',
			title: 'Membalas percakapan',
			summary: 'Pahami kalimatnya, lalu pilih balasan yang paling pas.',
			items: data.replyExercises
		},
		{
			id: 'undak-usuk',
			title: 'Tingkat bahasa',
			summary:
				'Pilih kata yang sopan untuk orang tua, mertua dan yang dihormati. Awas lemes untuk orang lain yang dipakai untuk diri sendiri.',
			items: data.uuExercises
		}
	]);

	/** Chosen choice index per exercise id. Kept in memory only. */
	let picked = $state<Record<string, number>>({});

	function score(items: ReplyExercise[]) {
		let answered = 0;
		let correct = 0;
		for (const ex of items) {
			const i = picked[ex.id];
			if (i === undefined) continue;
			answered++;
			if (ex.choices[i]?.correct) correct++;
		}
		return { answered, correct };
	}

	function reset(items: ReplyExercise[]) {
		for (const ex of items) delete picked[ex.id];
	}
</script>

<PageIntro
	title="Latihan"
	section="latihan"
	description="Latihan bahasa Sunda: memahami kalimat dan memilih balasan yang tepat, serta memilih tingkat bahasa (lemes, loma) untuk keluarga dan orang yang dihormati."
>
	{#snippet lead()}
		<p>Dua set latihan. Setiap pilihan punya penjelasan, termasuk pilihan yang salah.</p>
	{/snippet}
</PageIntro>

<nav aria-label="Set latihan" class="mt-8 flex flex-wrap gap-2">
	{#each sets as s (s.id)}
		<a
			href="#{s.id}"
			class="inline-flex min-h-11 items-center rounded-full border px-4 hover:border-primary"
			>{s.title} ({s.items.length})</a
		>
	{/each}
</nav>

{#each sets as s (s.id)}
	{@const sc = score(s.items)}
	<section id={s.id} class="mt-12 scroll-mt-20" aria-labelledby="{s.id}-h">
		<h2 id="{s.id}-h" class="text-3xl font-bold">{s.title}</h2>
		<p class="mt-2 max-w-3xl text-muted-foreground">{s.summary}</p>
		<p class="mt-4 font-medium" aria-live="polite">
			Dijawab {sc.answered} dari {s.items.length}, benar {sc.correct}.
			{#if sc.answered > 0}
				<button
					type="button"
					class="ms-3 min-h-11 underline underline-offset-4 hover:text-primary"
					onclick={() => reset(s.items)}>Ulangi</button
				>
			{/if}
		</p>

		<ol class="mt-6 max-w-3xl space-y-10">
			{#each s.items as ex, n (ex.id)}
				{@const choice = picked[ex.id]}
				<li class="space-y-4 border-t pt-8">
					<p class="text-sm text-muted-foreground">{n + 1}. {ex.context}</p>
					<Su tag="p" gaya="polos" class="text-xl">{ex.prompt.su}</Su>
					{#if choice !== undefined}<p class="text-muted-foreground">
							Artinya: {ex.prompt.id}
						</p>{/if}
					<fieldset class="space-y-2">
						<legend class="sr-only">Pilih jawaban</legend>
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
								<Su gaya="polos" class="block">{c.su}</Su>
								{#if choice !== undefined}
									<span class="block text-sm">{c.id}</span>
									<span class="mt-1 block text-sm text-muted-foreground">
										{c.correct ? 'Tepat.' : 'Kurang tepat.'}
										<TeksCampur teks={c.why} />
									</span>
								{/if}
							</button>
						{/each}
					</fieldset>
					<SourceLinks ids={ex.sources} />
				</li>
			{/each}
		</ol>
	</section>
{/each}
