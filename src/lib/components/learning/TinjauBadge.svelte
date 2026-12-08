<script lang="ts">
	import EyeOff from '@lucide/svelte/icons/eye-off';

	/**
	 * "Belum ditinjau": nobody has watched this video yet. A text label plus an icon shape, so the
	 * meaning never depends on colour alone (WCAG 1.4.1).
	 */
</script>

<span
	class="inline-flex items-center gap-1.5 rounded-full border border-chart-3 bg-chart-3/15 px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap"
>
	<EyeOff class="size-3.5" aria-hidden="true" />
	Belum ditinjau
</span>
