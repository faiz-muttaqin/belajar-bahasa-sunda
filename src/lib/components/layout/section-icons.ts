import type { Component } from 'svelte';
import BookA from '@lucide/svelte/icons/book-a';
import BookOpenText from '@lucide/svelte/icons/book-open-text';
import Headphones from '@lucide/svelte/icons/headphones';
import House from '@lucide/svelte/icons/house';
import Info from '@lucide/svelte/icons/info';
import ListChecks from '@lucide/svelte/icons/list-checks';
import MessagesSquare from '@lucide/svelte/icons/messages-square';
import Layers from '@lucide/svelte/icons/layers';
import Sparkles from '@lucide/svelte/icons/sparkles';
import Waypoints from '@lucide/svelte/icons/waypoints';
import GraduationCap from '@lucide/svelte/icons/graduation-cap';
import Route from '@lucide/svelte/icons/route';
import Quote from '@lucide/svelte/icons/quote';
import type { SectionId } from '#lib/navigation.js';

/** One icon per section, reused in the tab bar, menu, sidebar and page intros. */
export const sectionIcons: Record<SectionId, Component> = {
	beranda: House,
	pelajaran: Route,
	partikel: Sparkles,
	'tata-basa': Waypoints,
	'undak-usuk': Layers,
	kosakata: BookA,
	kamus: BookOpenText,
	video: Headphones,
	percakapan: MessagesSquare,
	latihan: ListChecks,
	babasan: Quote,
	jenjang: GraduationCap,
	tentang: Info
};
