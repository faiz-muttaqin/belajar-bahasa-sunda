<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { VocabItem } from '#lib/content/index.js';
	import Catatan from './Catatan.svelte';
	import RegisterBadge from './RegisterBadge.svelte';
	import Su from './Su.svelte';

	/**
	 * Vocabulary rows: Sundanese word, meaning (with example and note), speech level, other form.
	 * A table on wide containers; on narrow ones (phones) each row becomes a stacked card so the
	 * speech level is visible without scrolling sideways (CSS: `.tabel-bertumpuk` in layout.css).
	 *
	 * `aksi` (optional) adds a last cell per row, for example a "Sudah hafal" button or a dictionary
	 * link in a lesson. Without it the table is unchanged.
	 */
	let {
		items,
		caption,
		aksi,
		aksiJudul = 'Aksi'
	}: {
		items: readonly VocabItem[];
		caption: string;
		aksi?: Snippet<[VocabItem, number]>;
		aksiJudul?: string;
	} = $props();
</script>

<div class="tabel-bertumpuk rounded-xl border">
	<table class="tabel-kata w-full text-left">
		<caption class="sr-only">{caption}</caption>
		<thead class="bg-muted text-sm">
			<tr>
				<th scope="col" class="px-4 py-2">Sunda</th>
				<th scope="col" class="px-4 py-2">Arti dan contoh</th>
				<th scope="col" class="px-4 py-2">Tingkat</th>
				<th scope="col" class="px-4 py-2">Bentuk lain</th>
				{#if aksi}<th scope="col" class="px-4 py-2">{aksiJudul}</th>{/if}
			</tr>
		</thead>
		<tbody>
			{#each items as i, n (n)}
				<tr class="border-t align-top">
					<th scope="row" class="k-kata px-4 py-2 text-left">
						<Su gaya="polos" class="text-lg">{i.su}</Su>
						{#if i.class}<span class="block text-xs font-normal text-muted-foreground"
								>kecap {i.class}</span
							>{/if}
					</th>
					<td class="k-arti px-4 py-2">
						{i.id}
						{#if i.example}
							<div class="mt-1 border-s-2 border-primary/40 ps-3 text-sm">
								<Su tag="p" gaya="polos">{i.example.su}</Su>
								<p><span class="sr-only">Artinya: </span>{i.example.id}</p>
							</div>
						{/if}
						{#if i.note}<Catatan teks={i.note} class="mt-1" />{/if}
					</td>
					<td class="k-tingkat px-4 py-2" data-label="Tingkat">
						<RegisterBadge register={i.register} />
					</td>
					<td class="k-lain px-4 py-2" data-label="Bentuk lain">
						{#if i.alt}<Su gaya="polos">{i.alt}</Su>{/if}
					</td>
					{#if aksi}
						<td class="k-aksi col-span-full px-4 py-2">{@render aksi(i, n)}</td>
					{/if}
				</tr>
			{/each}
		</tbody>
	</table>
</div>
