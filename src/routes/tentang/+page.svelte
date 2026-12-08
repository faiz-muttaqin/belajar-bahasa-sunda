<script lang="ts">
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import { uniqueSources as sources } from '#lib/content/index.js';
</script>

<PageIntro
	title="Tentang"
	section="tentang"
	description="Sumber materi, status tinjauan dan cara situs Belajar Bahasa Sunda menyimpan data."
/>

<div class="mt-8 max-w-[60ch] space-y-6">
	<section class="space-y-2">
		<h2 class="text-xl font-semibold">Status materi</h2>
		<p>
			Semua materi disusun dari riset internet: kamus, artikel jurnal, Wikipedia dan situs belajar.
			Belum ada yang ditinjau penutur asli. Kalau menemukan yang janggal, anggap sumber aslinya yang
			benar dan catat untuk diperbaiki.
		</p>
	</section>
	<section class="space-y-2">
		<h2 class="text-xl font-semibold">Data</h2>
		<p>Tidak ada akun. Hanya pilihan mode tampilan yang disimpan di perangkat.</p>
	</section>
	<section class="space-y-3">
		<h2 class="text-xl font-semibold">Sumber</h2>
		<ul class="list-disc space-y-2 ps-5">
			{#each sources as s (s.url)}
				<li>
					<a
						href={s.url}
						rel="noopener noreferrer"
						class="underline underline-offset-4 hover:text-primary">{s.title}</a
					>{#if s.author}, {s.author}{/if}
					{#if s.note}<span class="block text-sm text-muted-foreground">{s.note}</span>{/if}
				</li>
			{/each}
		</ul>
	</section>
</div>
