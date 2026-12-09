<script lang="ts">
	import { resolve } from '$app/paths';
	import Su from '#lib/components/learning/Su.svelte';
	import type { KamusSumber, KamusTingkat } from '#lib/content/kamus/types.js';
	import {
		bentrokTingkat,
		keteranganLabel,
		SUMBER_LABELS,
		TINGKAT_LABELS,
		TINGKAT_URUTAN,
		type KamusHasil
	} from '#lib/kamus.js';
	import { situsUntukEntri, sumberBedaDariSitus, type TabelSitus } from '#lib/kamus-situs.js';
	import TingkatKamus from './TingkatKamus.svelte';

	/**
	 * One Sundanese word with all its entries (meanings). Shows each entry's meaning, speech level,
	 * the forms of the same meaning at other levels (`padanan`, each one searchable), examples and
	 * the sources. English-only entries are labelled; sources that disagree about the level are
	 * both named.
	 */
	let {
		hasil,
		situs: tabelSitus,
		onCari
	}: {
		hasil: KamusHasil;
		/** Table level by form (`/kamus/situs.json`). */
		situs: TabelSitus;
		/** Search for a form listed under "bentuk lain". */
		onCari: (kata: string) => void;
	} = $props();

	const uid = $props.id();
	// Words in the site table get the table level, so the sources' disagreement is only reported for
	// entries without one.
	let bentrok = $derived(
		bentrokTingkat(hasil.entri.filter((e) => !situsUntukEntri(e, tabelSitus)))
	);

	const rumpunLabel = { loma: 'Loma', lemes: 'Lemes', kasar: 'Kasar' } as const;
	const sumberLabel = (daftar: readonly KamusSumber[]) =>
		daftar.map((s) => SUMBER_LABELS[s]).join(' dan ');
	const padananLabel = (t: KamusTingkat) => (t === 'lainnya' ? 'Label lain' : TINGKAT_LABELS[t]);
</script>

<article
	class="rounded-xl border bg-card p-4 text-card-foreground sm:p-5"
	aria-labelledby="{uid}-kata"
>
	<Su tag="h3" gaya="polos" class="text-2xl leading-tight break-words">
		<span id="{uid}-kata">{hasil.kelompok.sunda}</span>
	</Su>
	{#if hasil.lewatPadanan}
		<p class="mt-1 text-sm text-muted-foreground">
			Cocok sebagai bentuk lain dari makna kata ini (lihat bagian "Bentuk lain").
		</p>
	{/if}
	{#if hasil.lewatInggris}
		<p class="mt-1 text-sm text-muted-foreground">Cocok lewat arti Inggris.</p>
	{/if}
	{#if bentrok}
		<p class="mt-2 rounded-md bg-muted px-3 py-2 text-sm">
			<span class="font-semibold">Sumber berbeda soal tingkat kata ini:</span>
			{#each bentrok as b, i (b.rumpun)}
				{rumpunLabel[b.rumpun]} menurut {sumberLabel(b.sumber)}{i < bentrok.length - 1 ? '; ' : '.'}
			{/each}
			Keduanya ditampilkan di bawah.
		</p>
	{/if}

	<ol class="mt-3 divide-y">
		{#each hasil.entri as e, n (n)}
			{@const ket = keteranganLabel(e)}
			{@const situs = situsUntukEntri(e, tabelSitus)}
			{@const beda = situs ? sumberBedaDariSitus(e, situs) : undefined}
			<li class="space-y-2 py-3 first:pt-0 last:pb-0">
				<div class="flex flex-wrap items-center gap-x-2 gap-y-1">
					{#if situs}
						{#each situs.kind as k (k)}<TingkatKamus tingkat={k} />{/each}
					{:else if e.tingkat}
						<TingkatKamus tingkat={e.tingkat} labelAsli={e.tingkatAsli} />
					{/if}
					{#if e.kelas}<span class="text-sm text-muted-foreground">{e.kelas}</span>{/if}
				</div>
				{#if situs}
					<p class="text-xs text-muted-foreground">
						Tingkat menurut tabel <a
							href="{resolve('undak-usuk/')}#tabel"
							class="underline underline-offset-4 hover:text-primary">Undak-usuk</a
						>
						situs ini (arti: {situs.arti.slice(0, 3).join(', ')}).
					</p>
				{/if}
				{#if beda && e.tingkat}
					<p class="text-sm text-muted-foreground">
						Label di {sumberLabel(e.sumber)}:
						<span class="font-semibold text-foreground"
							>{e.tingkatAsli ?? TINGKAT_LABELS[e.tingkat]}</span
						>{beda === 'beda'
							? ', berbeda dari tabel situs.'
							: ', lebih rinci dari tabel situs, yang hanya membedakan loma, lemes dan kasar.'}
					</p>
				{/if}

				{#if e.indonesia.length > 0}
					<p class="text-pretty">{e.indonesia.join('; ')}</p>
				{:else if e.inggris && e.inggris.length > 0}
					<p class="text-pretty">
						<span
							class="me-1 inline-flex items-center rounded-full border border-chart-2 bg-chart-2/15 px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap"
							>Arti Inggris</span
						>
						<span lang="en">{e.inggris.join('; ')}</span>
					</p>
				{/if}

				{#if ket}
					<details class="text-sm">
						<summary class="cursor-pointer py-1 text-muted-foreground">
							{#if beda}Apa artinya "{ket.label}"?{:else}Label di sumber:
								<span class="font-semibold text-foreground">{ket.label}</span>. Apa artinya?{/if}
						</summary>
						<p class="mt-1 text-pretty">
							{ket.teks}
							<!-- eslint-disable svelte/no-navigation-without-resolve -- external source link, not an app route -->
							<a
								href={ket.sumber.url}
								rel="noopener noreferrer"
								class="underline underline-offset-4 hover:text-primary"
								>Sumber: {ket.sumber.judul}</a
							>
							<!-- eslint-enable svelte/no-navigation-without-resolve -->
						</p>
					</details>
				{/if}

				{#if e.padanan}
					<div class="space-y-0.5 text-sm">
						<p class="font-semibold text-muted-foreground">Bentuk lain untuk makna ini</p>
						{#each TINGKAT_URUTAN as t (t)}
							{@const bentuk = e.padanan[t]}
							{#if bentuk && bentuk.length > 0}
								<p class="flex flex-wrap items-baseline gap-x-2">
									<span class="text-muted-foreground">{padananLabel(t)}:</span>
									{#each bentuk as f, i (i)}
										{#if f === e.sunda}
											<Su gaya="polos">{f}</Su>
										{:else}
											<button
												type="button"
												lang="su"
												onclick={() => onCari(f)}
												class="min-h-6 rounded-sm px-0.5 underline underline-offset-4 hover:text-primary"
												>{f}</button
											>
										{/if}
									{/each}
								</p>
							{/if}
						{/each}
					</div>
				{/if}

				{#if e.contoh && e.contoh.length > 0}
					<div class="space-y-2 text-sm">
						{#each e.contoh.slice(0, 2) as c, i (i)}
							<div class="border-s-2 border-primary/40 ps-3">
								<Su tag="p" gaya="polos">{c.sunda}</Su>
								{#if c.indonesia}
									<p><span class="sr-only">Artinya: </span>{c.indonesia}</p>
								{:else if c.inggris}
									<p lang="en"><span class="sr-only">Artinya: </span>{c.inggris}</p>
								{/if}
							</div>
						{/each}
					</div>
				{/if}

				{#if e.catatan && e.catatan.length > 0}
					<p
						class="text-sm text-muted-foreground"
						lang={e.sumber.every((s) => s === 'kaikki') ? 'en' : undefined}
					>
						<span class="font-semibold">Catatan:</span>
						{e.catatan.join('; ')}
					</p>
				{/if}

				<p class="text-xs text-muted-foreground">
					Sumber:
					{#each e.sumber as s, i (s)}
						<a href="#sumber-data" class="underline underline-offset-4 hover:text-primary"
							>{SUMBER_LABELS[s]}</a
						>{i < e.sumber.length - 1 ? ', ' : ''}
					{/each}
				</p>
			</li>
		{/each}
	</ol>
</article>
