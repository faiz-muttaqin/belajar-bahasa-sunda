<script lang="ts">
	import { REGISTER_LABELS, type Register } from '#lib/content/index.js';

	let { register }: { register: Register } = $props();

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
	{REGISTER_LABELS[register]}
</span>
