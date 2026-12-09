# Belajar Bahasa Sunda

Situs statis untuk belajar bahasa Sunda bagi penutur bahasa Indonesia. Fokus: memahami percakapan sehari-hari dan bisa membalas. Isi: pelajaran berjenjang (Dasar D01 sampai D22, lalu SD, SMP, SMA dan kuliah) dengan penanda mana yang dihafal dan mana yang berpola, ulasan hafalan, kamus dua arah dengan tingkat bahasa, partikel ekspresi (téh, mah, atuh, euy), tata basa, undak-usuk (loma, lemes, kasar), kosakata per tema, dialog, latihan dan video untuk mendengar dan meniru.

UI dan stack mengikuti [belajar-bahasa-arab](../belajar-bahasa-arab): SvelteKit 3, Svelte 5, TypeScript strict, `adapter-static`, Vite 8, Tailwind CSS v4, sebagian komponen shadcn-svelte. Semua halaman di-prerender.

Rencana, progres dan cara melanjutkan: [docs/plans/rencana.md](./docs/plans/rencana.md).

Materi berasal dari riset internet (bukan dari guru). Setiap item mencantumkan sumber; catatan riset ada di [docs/research/](./docs/research/). Penggunaan pribadi.

Konfigurasi deploy otomatis dan Nginx ada di [deploy/](./deploy/README.md).

## Perintah

```bash
nvm use
bun install
bun run dev
```

| Perintah                   | Fungsi                                                                |
| -------------------------- | --------------------------------------------------------------------- |
| `bun run dev`              | Server pengembangan                                                   |
| `bun run build`            | Prerender ke `build/`                                                 |
| `bun run check`            | `svelte-check`                                                        |
| `bun run lint`             | Prettier dan ESLint                                                   |
| `bun run test:unit`        | Vitest (cek integritas materi dan tema)                               |
| `bun run test:e2e`         | Build lalu Playwright (`browsers:install` dulu)                       |
| `bun run cek:tampilan`     | Semua halaman di ponsel dan desktop, terang dan gelap (sesudah build) |
| `bun run audit:undak-usuk` | Cari kalimat yang memakai kata hormat untuk diri sendiri              |
| `bun run ukur:js`          | JavaScript per halaman (sesudah build)                                |
| `bun run cek:tautan`       | Tautan internal di `build/` (sesudah build)                           |
| `bun run verify`           | Semua di atas                                                         |

## Struktur

```text
src/lib/content/        materi sebagai data TypeScript (types.ts = kontrak)
src/lib/content/pelajaran/  pelajaran berjenjang dan latihan pola
src/lib/server/         penyiapan data halaman saat build (+page.server.ts)
src/routes/             halaman: pelajaran, kamus, partikel, tata-basa, undak-usuk, kosakata,
                        percakapan, latihan, babasan, jenjang, video, tentang
static/data/kamus.json  data kamus hasil scripts/kamus/
docs/plans/             rencana, tracker dan brief tugas
docs/research/          catatan riset dan sumber
```
