<script lang="ts">
	import { resolve } from '$app/paths';
	import PageIntro from '#lib/components/layout/PageIntro.svelte';
	import type { PageProps } from './$types';
	import { SUMBER_KAMUS } from '#lib/kamus.js';

	let { data }: PageProps = $props();
	const sources = $derived(data.sumber);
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
		<p>
			Situs ini tidak memuat apa pun dari YouTube saat halaman dibuka. Halaman Video dan bagian
			Dengar dan tiru hanya berisi teks dan tautan biasa. Pemutar dari youtube-nocookie.com baru
			dibuat saat kamu menekan Putar di sini; sejak itu YouTube dan Google menerima data
			perangkatmu. Daftar video belum ditinjau: semua dipilih dari judul, kanal dan durasi, dan
			belum ada yang ditonton.
		</p>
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
	<section class="space-y-3">
		<h2 class="text-xl font-semibold">Sumber kamus</h2>
		<p>
			<a href={resolve('kamus/')} class="underline underline-offset-4 hover:text-primary">Kamus</a>
			memakai data dari tiga sumber terbuka. Rincian perubahan ada di
			<a
				href="{resolve('kamus/')}#sumber-data"
				class="underline underline-offset-4 hover:text-primary">bagian sumber halaman kamus</a
			>.
		</p>
		<ul class="list-disc space-y-2 ps-5">
			{#each SUMBER_KAMUS as s (s.id)}
				<li>
					<a
						href={s.url}
						rel="noopener noreferrer"
						class="underline underline-offset-4 hover:text-primary">{s.nama}</a
					>. Lisensi:
					<a
						href={s.lisensiUrl}
						rel="noopener noreferrer"
						class="underline underline-offset-4 hover:text-primary">{s.lisensi}</a
					>.
					<span class="block text-sm text-muted-foreground">{s.catatan}</span>
				</li>
			{/each}
		</ul>
	</section>
</div>
