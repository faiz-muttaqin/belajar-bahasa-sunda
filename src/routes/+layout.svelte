<script lang="ts">
	import './layout.css';
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';
	import { SITE_NAME } from '#lib/site.js';
	import SiteFooter from '#lib/components/layout/SiteFooter.svelte';
	import DesktopSidebar from '#lib/components/layout/DesktopSidebar.svelte';
	import SiteHeader from '#lib/components/layout/SiteHeader.svelte';
	import TabBar from '#lib/components/layout/TabBar.svelte';
	import { themeInitScriptTag, themeMode } from '#lib/theme/index.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// Follow saved preference, OS colour-scheme changes and other tabs.
	onMount(() => themeMode.start());
</script>

<svelte:head>
	<link rel="icon" href={asset('favicon.svg')} type="image/svg+xml" />
	<meta name="theme-color" content="#fbfaf7" media="(prefers-color-scheme: light)" />
	<meta name="theme-color" content="#111715" media="(prefers-color-scheme: dark)" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="id_ID" />
	<!-- Saved mode and colours applied before first paint (no flash). Idempotent. -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- static script built from our own source, no user input -->
	{@html themeInitScriptTag}
</svelte:head>

<a
	href="#konten"
	class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-3 focus:font-semibold focus:shadow-md"
>
	Langsung ke konten
</a>

<DesktopSidebar />

<!-- Mobile header and tabs; desktop uses a fixed sidebar. -->
<div class="min-w-0 lg:pl-60">
	<SiteHeader />

	<div class="min-w-0 pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
		<main
			id="konten"
			tabindex="-1"
			class="w-full min-w-0 px-4 pt-8 md:px-6 lg:px-8 lg:pt-10 2xl:px-12"
		>
			{@render children()}
		</main>
		<SiteFooter />
	</div>
</div>

<TabBar />
