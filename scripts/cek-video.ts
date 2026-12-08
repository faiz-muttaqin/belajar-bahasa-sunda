/**
 * Manual link check for the videos in `src/lib/content/video.ts`. Asks YouTube oEmbed for every
 * video and example video, and compares title and channel with the data. Needs network, so it is
 * not part of `bun run verify`; run it now and then (about once a month):
 *
 *   bun scripts/cek-video.ts
 *
 * Exit code 1 when a video is gone, cannot be embedded (401, 403, 404) or its title or channel
 * changed. Only public video ids are sent to YouTube.
 */
import { kanal, semuaVideo } from '../src/lib/content/video.ts';

type Target = { label: string; id: string; title: string; channel?: string };

const targets: Target[] = [
	...semuaVideo.map((v) => ({ label: v.kode, id: v.id, title: v.title, channel: v.channel })),
	...kanal.map((k) => ({
		label: `kanal ${k.name}`,
		id: k.contoh.id,
		title: k.contoh.title,
		channel: k.name
	}))
];

let masalah = 0;
for (const t of targets) {
	const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${t.id}`)}&format=json`;
	const res = await fetch(url).catch(() => undefined);
	if (!res?.ok) {
		console.log(`${t.label} ${t.id}: HTTP ${res?.status ?? 'tidak terhubung'}`);
		masalah++;
		continue;
	}
	const json = (await res.json()) as { title: string; author_name: string };
	if (json.title !== t.title) {
		console.log(`${t.label} ${t.id}: judul berubah: ${JSON.stringify(json.title)}`);
		masalah++;
	}
	if (t.channel && json.author_name !== t.channel) {
		console.log(`${t.label} ${t.id}: kanal berubah: ${JSON.stringify(json.author_name)}`);
		masalah++;
	}
	await new Promise((r) => setTimeout(r, 150));
}
console.log(`${targets.length} tautan dicek | masalah: ${masalah}`);
process.exit(masalah ? 1 : 0);
