<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Su from '#lib/components/learning/Su.svelte';
</script>

<svelte:head><title>Halaman tidak ditemukan · Belajar Bahasa Sunda</title></svelte:head>

<div class="max-w-[60ch] space-y-4">
	<h1 class="text-3xl font-bold">
		{page.status === 404 ? 'Halaman tidak ditemukan' : 'Ada masalah'}
	</h1>
	<Su tag="p" gaya="polos">Punten, kaca ieu teu kapendak.</Su>
	<p class="text-muted-foreground">Maaf, halaman ini tidak ditemukan.</p>
	<a href={resolve('/')} class="font-semibold text-primary underline underline-offset-4"
		>Ke beranda</a
	>
</div>
