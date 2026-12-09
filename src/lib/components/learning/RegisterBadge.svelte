<script lang="ts">
	import { type Register } from '#lib/content/index.js';
	import { REGISTER_LABELS } from '#lib/content/labels.js';

	/** `label` replaces the default text, e.g. "Lemes untuk diri sendiri" in the dictionary. */
	let { register, label }: { register: Register; label?: string } = $props();

	const tone: Record<Register, string> = {
		loma: 'bg-accent text-accent-foreground',
		lemes: 'bg-chart-4/15 text-foreground',
		kasar: 'bg-destructive/15 text-foreground',
		netral: 'bg-muted text-muted-foreground'
	};
</script>

<span
	class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap {tone[
		register
	]}"
>
	{label ?? REGISTER_LABELS[register]}
</span>
