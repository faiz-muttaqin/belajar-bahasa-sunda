<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import { sectionIcons } from '#lib/components/layout/section-icons.js';
	import { sections } from '#lib/navigation.js';
	import { SITE_NAME } from '#lib/site.js';

	const path = sections.filter((s) => s.id !== 'beranda' && s.id !== 'tentang');
</script>

<PageIntro
	title={SITE_NAME}
	description="Belajar bahasa Sunda untuk penutur bahasa Indonesia: partikel ekspresi, tata basa, undak-usuk, kosakata dan percakapan sehari-hari."
>
	{#snippet lead()}
		<p>
			Tujuannya sederhana: paham percakapan sehari-hari dan bisa membalas. Susunan kalimat Sunda
			mirip bahasa Indonesia, jadi yang paling banyak dipelajari adalah kosakata, tingkatan bahasa
			dan kata-kata ekspresi.
		</p>
	{/snippet}
</PageIntro>

<section class="mt-10 max-w-[60ch] rounded-2xl bg-secondary/70 p-6">
	<h2 class="text-xl font-semibold">Contoh: <span lang="su">téh</span> bukan teh</h2>
	<p class="mt-3">
		<span lang="su">Ieu téh kopi.</span> artinya <em>Ini tuh kopi.</em> Kata
		<span lang="su">téh</span> menandai pokok kalimat, mirip <em>tuh</em> atau <em>itu</em> dalam
		bahasa Indonesia lisan. Jadi <span lang="su">Ieu téh susu.</span> berarti
		<em>Ini tuh susu</em>, bukan teh susu.
	</p>
	<a
		href={resolve('partikel/')}
		class="mt-4 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
	>
		Lihat semua partikel
	</a>
</section>

<section class="mt-10" aria-labelledby="urutan">
	<h2 id="urutan" class="text-2xl font-semibold">Urutan belajar yang disarankan</h2>
	<ol class="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
		{#each path as s, i (s.id)}
			{@const Icon = sectionIcons[s.id]}
			<li>
				<a
					href={resolve(s.path)}
					class="flex h-full gap-4 rounded-xl border bg-card p-5 transition-colors hover:border-primary"
				>
					<span
						class="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary"
					>
						<Icon class="size-5" aria-hidden="true" />
					</span>
					<span>
						<span class="block font-semibold">{i + 1}. {s.label}</span>
						<span class="block text-sm text-pretty text-muted-foreground">{s.summary}</span>
					</span>
				</a>
			</li>
		{/each}
	</ol>
</section>
