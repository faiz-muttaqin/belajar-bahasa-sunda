<script lang="ts">
	/** Plain text filter. Works without JavaScript too: everything stays visible. */
	let {
		value = $bindable(''),
		label,
		placeholder
	}: { value?: string; label: string; placeholder?: string } = $props();
	const uid = $props.id();
</script>

<div class="max-w-md space-y-1">
	<label for="{uid}-filter" class="text-sm font-medium">{label}</label>
	<input
		id="{uid}-filter"
		type="search"
		bind:value
		{placeholder}
		autocomplete="off"
		class="block min-h-11 w-full rounded-lg border border-input bg-background px-3 text-base"
	/>
</div>
