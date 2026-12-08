<script lang="ts">
	import { LANGKAH_TIRU } from '#lib/content/video.js';
</script>

<ol class="list-decimal space-y-1 ps-6">
	{#each LANGKAH_TIRU as langkah (langkah.judul)}
		<li><span class="font-semibold">{langkah.judul}.</span> {langkah.isi}</li>
	{/each}
</ol>
