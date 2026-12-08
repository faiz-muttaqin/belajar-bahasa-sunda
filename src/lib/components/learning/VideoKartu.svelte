<script lang="ts">
	import ExternalLink from '@lucide/svelte/icons/external-link';
	import Play from '@lucide/svelte/icons/play';
	import X from '@lucide/svelte/icons/x';
	import { onMount, tick } from 'svelte';
	import {
		RAGAM_LABELS,
		TEKS_LABELS,
		TINGKAT_LABELS,
		embedUrl,
		watchUrl,
		type Video
	} from '#lib/content/video.js';
	import Catatan from './Catatan.svelte';
	import Su from './Su.svelte';
	import TinjauBadge from './TinjauBadge.svelte';

	/**
	 * One video. Without JavaScript, and until the reader asks, it is only text and a plain link to
	 * YouTube: no thumbnail, no embed, no request to YouTube when the page loads. The "Putar di
	 * sini" button appears after load; only when it is pressed does an iframe from
	 * youtube-nocookie.com get created.
	 */
	let { video }: { video: Video } = $props();

	let siap = $state(false);
	let main = $state(false);
	let pemutar = $state<HTMLIFrameElement>();

	onMount(() => {
		siap = true;
	});

	async function putar() {
		main = true;
		await tick();
		pemutar?.focus();
	}

	const tombol =
		'inline-flex min-h-11 items-center gap-2 rounded-lg border-2 px-4 font-semibold hover:border-primary';
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- every href here is an absolute https URL to an outside site (YouTube, a publisher), never an app route -->
<article id="video-{video.kode.toLowerCase()}" class="space-y-3 rounded-xl border bg-card p-4">
	<h3 class="text-lg leading-snug font-semibold text-balance">
		{#if video.titleSunda}<Su gaya="polos">{video.title}</Su>{:else}{video.title}{/if}
	</h3>
	<p class="text-sm text-muted-foreground">
		{video.channel} · {video.duration} · {video.format}
	</p>
	<ul class="flex flex-wrap gap-2 text-xs font-semibold" aria-label="Keterangan video">
		<li><TinjauBadge /></li>
		<li class="rounded-full border px-2.5 py-0.5">{TINGKAT_LABELS[video.tingkat]}</li>
		<li class="rounded-full border px-2.5 py-0.5">
			Ragam: {RAGAM_LABELS[video.ragam]}{video.ragam === 'belum-dicek' ? '' : ' (dugaan)'}
		</li>
		<li class="rounded-full border px-2.5 py-0.5">{TEKS_LABELS[video.hasText]}</li>
	</ul>
	<Catatan teks={video.note} />

	<div class="flex flex-wrap gap-3">
		<a
			href={watchUrl(video)}
			target="_blank"
			rel="noopener noreferrer"
			class="{tombol} border-border"
		>
			Buka di YouTube
			<ExternalLink class="size-4" aria-hidden="true" />
			<span class="sr-only">(tab baru)</span>
		</a>
		{#if siap && !main}
			<button type="button" onclick={putar} class="{tombol} border-primary text-primary">
				<Play class="size-4" aria-hidden="true" />
				Putar di sini
				<span class="sr-only">: {video.title}</span>
			</button>
		{/if}
	</div>

	{#if siap && !main}
		<p class="text-xs text-pretty text-muted-foreground">
			Tombol ini memuat pemutar dari youtube-nocookie.com. YouTube dan Google menerima data
			perangkatmu sejak video diputar. Sebelum itu situs ini tidak menghubungi YouTube.
		</p>
	{/if}

	{#if main}
		<iframe
			bind:this={pemutar}
			src={embedUrl(video)}
			title="Pemutar YouTube: {video.title}"
			class="aspect-video w-full rounded-lg border bg-muted"
			allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
			allowfullscreen
			referrerpolicy="strict-origin-when-cross-origin"
		></iframe>
		<button
			type="button"
			onclick={() => (main = false)}
			class="inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 hover:border-primary"
		>
			<X class="size-4" aria-hidden="true" />
			Tutup pemutar
		</button>
	{/if}
</article>
