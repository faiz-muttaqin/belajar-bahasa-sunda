<script lang="ts">
	import Check from '@lucide/svelte/icons/check';
	import { onMount, untrack } from 'svelte';
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import CaraBadge from '#lib/components/learning/CaraBadge.svelte';
	import Catatan from '#lib/components/learning/Catatan.svelte';
	import DengarTiru from '#lib/components/learning/DengarTiru.svelte';
	import DialogPelajaran from '#lib/components/learning/DialogPelajaran.svelte';
	import ExampleList from '#lib/components/learning/ExampleList.svelte';
	import HafalAksi from '#lib/components/learning/HafalAksi.svelte';
	import LatihanPola from '#lib/components/learning/LatihanPola.svelte';
	import LatihanSoal from '#lib/components/learning/LatihanSoal.svelte';
	import Penjelasan from '#lib/components/learning/Penjelasan.svelte';
	import ReviewCards from '#lib/components/learning/ReviewCards.svelte';
	import SourceLinks from '#lib/components/learning/SourceLinks.svelte';
	import Su from '#lib/components/learning/Su.svelte';
	import VocabTable from '#lib/components/learning/VocabTable.svelte';
	import { LEVEL_LABELS } from '#lib/content/index.js';
	import {
		dialoguesOf,
		drillKey,
		drillsForLesson,
		exercisesOf,
		isEnrichment,
		lessonById,
		lessonCode,
		lessonSources,
		nextLesson,
		themesOf,
		unitsOf,
		resolvePola,
		resolveRefs,
		reviewItems,
		type Lesson
	} from '#lib/content/pelajaran/index.js';
	import { kodeDariId, videoUntukPelajaran } from '#lib/content/video.js';
	import { progres } from '#lib/pelajaran/progres.svelte.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let lesson = $derived(lessonById(data.id) as Lesson);
	let kode = $derived(lessonCode(lesson));
	let berikutnya = $derived(nextLesson(lesson));
	let ulasan = $derived(reviewItems(lesson));
	let hafal = $derived(lesson.hafal.filter((b) => b.cara === 'hafal'));
	let pengayaan = $derived(isEnrichment(lesson));
	let temas = $derived(themesOf(lesson));
	let units = $derived(unitsOf(lesson));
	let kenal = $derived(lesson.hafal.filter((b) => b.cara === 'kenal'));
	let pola = $derived(lesson.pola.map(resolvePola));
	let dialog = $derived(dialoguesOf(lesson));
	let soal = $derived(exercisesOf(lesson));
	let latihPola = $derived(drillsForLesson(lesson.id));
	let skorPola = $derived(
		progres.siap
			? latihPola.filter((d) => progres.data.latihan[drillKey(d.id)] === 'benar').length
			: 0
	);
	let dijawabPola = $derived(
		progres.siap ? latihPola.filter((d) => progres.data.latihan[drillKey(d.id)]).length : 0
	);
	let video = $derived(videoUntukPelajaran(kodeDariId(lesson.id)));
	let selesai = $derived(progres.siap && progres.sudahSelesai(lesson.id));
	let belumSelesai = $derived(
		progres.siap ? lesson.requires.filter((id) => !progres.sudahSelesai(id)) : []
	);

	onMount(() => progres.start());

	// Remember this lesson as the last opened one, once storage has been read.
	$effect(() => {
		const id = lesson.id;
		if (progres.siap) untrack(() => progres.buka(id));
	});

	const isi = $derived(
		[
			{ id: 'bisa', label: 'Tujuan', ada: true },
			{ id: 'ulasan', label: 'Ulasan', ada: ulasan.length > 0 },
			{ id: 'hafalkan', label: 'Hafalkan', ada: hafal.length > 0 },
			{ id: 'pola', label: 'Pahami polanya', ada: pola.length > 0 },
			{ id: 'latih-pola', label: 'Latih polanya', ada: latihPola.length > 0 },
			{ id: 'unit', label: 'Unit kurikulum', ada: units.length > 0 },
			{ id: 'tema', label: 'Kosakata tema', ada: temas.length > 0 },
			{ id: 'kenali', label: 'Kenali', ada: kenal.length > 0 },
			{ id: 'dialog', label: 'Dialog', ada: dialog.length > 0 },
			{ id: 'latihan', label: 'Latihan', ada: soal.length > 0 },
			{ id: 'dengar-tiru', label: 'Dengar dan tiru', ada: video.length > 0 }
		].filter((x) => x.ada)
	);
</script>

{#snippet tombolSelesai()}
	{#if progres.siap}
		<button
			type="button"
			aria-pressed={selesai}
			onclick={() => progres.ubahSelesai(lesson.id)}
			class="inline-flex min-h-11 items-center gap-2 rounded-lg border-2 border-primary px-5 font-semibold text-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
		>
			{#if selesai}<Check class="size-5" aria-hidden="true" />{/if}
			{selesai ? 'Selesai' : 'Tandai selesai'}
			{#if selesai}<span class="sr-only">(tekan untuk membatalkan)</span>{/if}
		</button>
	{/if}
{/snippet}

<PageIntro
	title="{kode} {lesson.title}"
	section="pelajaran"
	description="Pelajaran {kode} bahasa Sunda: {lesson.canDo.slice(0, 2).join(', ')}."
>
	{#snippet lead()}
		<p>Tahap {LEVEL_LABELS[lesson.stage]}, pelajaran ke-{lesson.seq}.</p>
		{#if pengayaan}
			<p class="mt-2 text-base">
				<span class="font-semibold">Pengayaan.</span> Isinya mengikuti kurikulum sekolah untuk penutur
				asli, jadi tidak menjadi syarat untuk bercakap.
			</p>
		{/if}
	{/snippet}
</PageIntro>

<p class="mt-4 min-h-11">{@render tombolSelesai()}</p>

<nav aria-label="Isi pelajaran" class="mt-4 flex flex-wrap gap-2">
	{#each isi as bagian (bagian.id)}
		<a
			href="#{bagian.id}"
			class="inline-flex min-h-11 items-center rounded-full border px-4 text-sm hover:border-primary"
			>{bagian.label}</a
		>
	{/each}
</nav>

<div class="max-w-3xl space-y-12">
	<section id="bisa" class="mt-10 scroll-mt-20" aria-labelledby="bisa-h">
		<h2 id="bisa-h" class="text-2xl font-bold">Setelah ini kamu bisa</h2>
		<ul class="mt-3 list-disc space-y-1 ps-6">
			{#each lesson.canDo as b (b)}<li>{b}</li>{/each}
		</ul>

		{#if lesson.requires.length > 0}
			<p class="mt-5">
				<span class="font-semibold">Sebaiknya sudah selesai:</span>
				{#each lesson.requires as id, i (id)}
					{@const r = lessonById(id)}
					{#if r}
						<a
							href={resolve(`pelajaran/${r.id}/`)}
							class="underline underline-offset-4 hover:text-primary">{lessonCode(r)} {r.title}</a
						>{#if progres.siap}
							<span class="ms-1 text-muted-foreground"
								>({progres.sudahSelesai(id) ? 'selesai' : 'belum selesai'})</span
							>
						{/if}{i < lesson.requires.length - 1 ? ', ' : ''}
					{/if}
				{/each}
			</p>
			{#if belumSelesai.length > 0}
				<Catatan
					class="mt-2"
					label="Saran"
					teks="Pelajaran ini membangun pelajaran sebelumnya. Kalau terasa sulit, kerjakan yang belum selesai dulu. Kamu tetap bebas membacanya sekarang."
				/>
			{/if}
		{/if}
		{#if lesson.note}<Catatan class="mt-4" label="Catatan pelajaran" teks={lesson.note} />{/if}
	</section>

	{#if ulasan.length > 0}
		<section id="ulasan" class="scroll-mt-20 space-y-3" aria-labelledby="ulasan-h">
			<h2 id="ulasan-h" class="text-2xl font-bold">
				{lesson.review.mixed ? 'Ulangan gabungan' : 'Ulasan'}
			</h2>
			<p class="text-muted-foreground">
				Tebak artinya dulu, lalu tekan kata untuk melihatnya. Butir dari pelajaran
				{lesson.review.from.map((id) => id.toUpperCase()).join(', ')}.
			</p>
			<ReviewCards items={ulasan} />
		</section>
	{/if}

	{#if hafal.length > 0}
		<section id="hafalkan" class="scroll-mt-20 space-y-8" aria-labelledby="hafalkan-h">
			<div class="space-y-2">
				<h2 id="hafalkan-h" class="text-2xl font-bold">Hafalkan</h2>
				<CaraBadge cara="hafal" jelaskan />
				{#if progres.siap}
					<p class="text-sm text-muted-foreground">
						Tekan “Sudah hafal” bila sudah ingat; butir itu masuk kotak ulangan 1.
					</p>
				{/if}
			</div>
			{#each hafal as blok, bi (bi)}
				{@const baris = resolveRefs(blok.items)}
				{@const lengkap = resolveRefs(blok.supplements)}
				<div class="space-y-3">
					<h3 class="text-xl font-semibold">{blok.title}</h3>
					<VocabTable items={baris.map((r) => r.item)} caption={blok.title} aksiJudul="Hafal">
						{#snippet aksi(item, n)}
							<HafalAksi kunci={baris[n]?.key ?? ''} kata={item.su} />
						{/snippet}
					</VocabTable>
					{#if lengkap.length > 0}
						<p class="text-sm font-semibold text-muted-foreground">
							Pelengkap: bentuk loma dan lemes dari butir yang sama
						</p>
						<VocabTable
							items={lengkap.map((r) => r.item)}
							caption="Pelengkap: {blok.title}"
							aksiJudul="Hafal"
						>
							{#snippet aksi(item, n)}
								<HafalAksi kunci={lengkap[n]?.key ?? ''} kata={item.su} />
							{/snippet}
						</VocabTable>
					{/if}
				</div>
			{/each}
		</section>
	{/if}

	{#if pola.length > 0}
		<section id="pola" class="scroll-mt-20 space-y-10" aria-labelledby="pola-h">
			<div class="space-y-2">
				<h2 id="pola-h" class="text-2xl font-bold">Pahami polanya</h2>
				<CaraBadge cara="pola" jelaskan />
			</div>
			{#each pola as p, pi (pi)}
				{@const contoh = [
					...(p.block.examples ?? []),
					...p.points.flatMap((x) => x.examples)
				].slice(0, 3)}
				<div class="space-y-4">
					<h3 class="text-xl font-semibold">{p.block.title}</h3>
					<Penjelasan teks={p.block.rule} />
					<ExampleList examples={contoh} />
					{#if p.examples.length > 0}
						<VocabTable items={p.examples.map((r) => r.item)} caption="Contoh {p.block.title}" />
					{/if}
					{#if p.block.tentative}<Catatan label="Tentatif" teks={p.block.tentative} />{/if}
					{#if p.block.exceptions?.length}
						<div class="space-y-2 rounded-lg border-2 border-chart-3/60 bg-chart-3/10 p-4">
							<p class="flex flex-wrap items-center gap-2 font-semibold">
								<CaraBadge cara="hafal" /> Hafalkan pengecualiannya
							</p>
							<ul class="space-y-2">
								{#each p.block.exceptions as e (e.su)}
									<li>
										<Su gaya="polos">{e.su}</Su>: {e.id}
										{#if e.note}<Catatan teks={e.note} class="mt-1" />{/if}
									</li>
								{/each}
							</ul>
						</div>
					{/if}
					<p class="text-sm">
						Baca penjelasan lengkap:
						{#each p.points as g, i (g.id)}
							<a
								href={resolve(`${g.href}#${g.id}`)}
								class="underline underline-offset-4 hover:text-primary">{g.title}</a
							>{i < p.points.length - 1 || p.particles.length ? ', ' : ''}
						{/each}
						{#each p.particles as pt, i (pt.id)}
							<a
								href={resolve(`partikel/#${pt.id}`)}
								class="underline underline-offset-4 hover:text-primary"
								>Partikel <Su>{pt.word}</Su></a
							>{i < p.particles.length - 1 ? ', ' : ''}
						{/each}
					</p>
					<SourceLinks ids={p.block.sources} />
				</div>
			{/each}
		</section>
	{/if}

	{#if latihPola.length > 0}
		<section id="latih-pola" class="scroll-mt-20 space-y-4" aria-labelledby="latih-pola-h">
			<div class="space-y-2">
				<h2 id="latih-pola-h" class="text-2xl font-bold">Latih polanya</h2>
				<CaraBadge cara="pola" />
				<p class="text-muted-foreground">
					Satu soal per kartu. Alasan tiap jawaban menyebut aturan atau pengecualiannya. Tanpa
					JavaScript, jawabannya ada di balik “Lihat jawaban dan alasannya”.
				</p>
				{#if progres.siap}
					<p class="font-medium" aria-live="polite">
						Percobaan terakhir: benar {skorPola} dari {dijawabPola} yang sudah dijawab ({latihPola.length}
						soal).
					</p>
				{/if}
			</div>
			<ol class="space-y-4">
				{#each latihPola as d, n (d.id)}
					<LatihanPola drill={d} nomor={n + 1} />
				{/each}
			</ol>
		</section>
	{/if}

	{#if units.length > 0}
		<section id="unit" class="scroll-mt-20 space-y-3" aria-labelledby="unit-h">
			<h2 id="unit-h" class="text-2xl font-bold">Unit kurikulum yang dicakup</h2>
			<p class="text-muted-foreground">
				Unit ini adalah topik di buku dan kurikulum sekolah; isinya ada pada kosakata dan pola di
				pelajaran ini.
			</p>
			<ul class="space-y-3">
				{#each units as u (u.id)}
					<li class="rounded-lg border bg-card p-4">
						<p class="text-sm font-semibold text-muted-foreground">{u.grade}</p>
						<p class="font-semibold">{u.title}</p>
						<p>{u.summary}</p>
					</li>
				{/each}
			</ul>
			<p>
				<a
					href={resolve(`jenjang/${lesson.stage}/` as '/')}
					class="underline underline-offset-4 hover:text-primary"
					>Lihat semua unit tahap {LEVEL_LABELS[lesson.stage]}</a
				>
			</p>
		</section>
	{/if}

	{#if temas.length > 0}
		<section id="tema" class="scroll-mt-20 space-y-4" aria-labelledby="tema-h">
			<h2 id="tema-h" class="text-2xl font-bold">Kosakata tema</h2>
			<p class="text-muted-foreground">
				Buka satu tema untuk melihat kata-katanya. Tema bertanda “Hafalkan” boleh dihafal sedikit
				demi sedikit; tema bertanda “Kenali” cukup dikenali saat membaca.
			</p>
			{#each temas as t (t.id)}
				<details class="rounded-xl border bg-card px-4 py-2">
					<summary class="flex min-h-11 cursor-pointer flex-wrap items-center gap-x-3 gap-y-1 py-2">
						<span class="font-semibold">{t.title}</span>
						<span class="text-sm text-muted-foreground">{t.rows.length} kata</span>
						<CaraBadge cara={t.cara} />
					</summary>
					<div class="space-y-3 pb-3">
						{#if t.description}<p class="text-sm text-muted-foreground">{t.description}</p>{/if}
						{#if t.cara === 'hafal'}
							<VocabTable items={t.rows.map((r) => r.item)} caption={t.title} aksiJudul="Hafal">
								{#snippet aksi(item, n)}
									<HafalAksi kunci={t.rows[n]?.key ?? ''} kata={item.su} />
								{/snippet}
							</VocabTable>
						{:else}
							<VocabTable items={t.rows.map((r) => r.item)} caption={t.title} />
						{/if}
					</div>
				</details>
			{/each}
		</section>
	{/if}

	{#if kenal.length > 0}
		<section id="kenali" class="scroll-mt-20 space-y-6" aria-labelledby="kenali-h">
			<div class="space-y-2">
				<h2 id="kenali-h" class="text-2xl font-bold">Kenali</h2>
				<CaraBadge cara="kenal" jelaskan />
			</div>
			{#each kenal as blok, bi (bi)}
				<div class="space-y-3">
					<h3 class="text-xl font-semibold">{blok.title}</h3>
					<VocabTable items={resolveRefs(blok.items).map((r) => r.item)} caption={blok.title} />
				</div>
			{/each}
		</section>
	{/if}

	{#if dialog.length > 0}
		<section id="dialog" class="scroll-mt-20 space-y-8" aria-labelledby="dialog-h">
			<div class="space-y-1">
				<h2 id="dialog-h" class="text-2xl font-bold">Dialog</h2>
				<p class="text-muted-foreground">
					Dibaca dan didengar, tidak dihafal. Perhatikan kapan penutur memakai loma dan kapan lemes.
				</p>
			</div>
			{#each dialog as d (d.id)}
				<DialogPelajaran dialog={d} bisaSembunyi={progres.siap} />
			{/each}
		</section>
	{/if}

	{#if soal.length > 0}
		<section id="latihan" class="scroll-mt-20 space-y-4" aria-labelledby="latihan-h">
			<h2 id="latihan-h" class="text-2xl font-bold">Latihan membalas</h2>
			<p class="text-muted-foreground">
				Pahami kalimatnya, lalu pilih balasan yang paling pas. Hasil percobaan terakhir tersimpan di
				peramban ini.
			</p>
			<noscript><p class="font-semibold">Latihan memerlukan JavaScript.</p></noscript>
			<ol class="space-y-6">
				{#each soal as s, n (s.id)}
					<LatihanSoal soal={s} nomor={n + 1} />
				{/each}
			</ol>
		</section>
	{/if}

	{#if video.length > 0}
		<DengarTiru videos={video} />
	{/if}

	<section class="space-y-4 border-t pt-8" aria-labelledby="penutup-h">
		<h2 id="penutup-h" class="text-2xl font-bold">Penutup</h2>
		<div class="flex flex-wrap items-center gap-4">
			{@render tombolSelesai()}
			{#if berikutnya}
				<a
					href={resolve(`pelajaran/${berikutnya.id}/`)}
					class="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
				>
					Pelajaran berikutnya: {lessonCode(berikutnya)}
					{berikutnya.title}
				</a>
			{/if}
			<a
				href={resolve('pelajaran/')}
				class="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary"
				>Semua pelajaran</a
			>
		</div>
		<SourceLinks ids={lessonSources(lesson)} />
	</section>
</div>
