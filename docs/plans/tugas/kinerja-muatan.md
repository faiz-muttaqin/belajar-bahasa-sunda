# kinerja-muatan: halaman hanya memuat materi yang dipakainya

**Status: selesai, PR #24.** Brief di bawah adalah catatan saat tugas dibuat.

Sesi `kamus-halaman` dipakai ulang (Sonnet, effort high). Port: 4195. Aturan bersama: [README.md](./README.md).

## Masalah

Diukur 9 Desember 2026 (build lokal, ukuran belum dikompres): setiap halaman memuat satu berkas JavaScript sekitar 793 kB berisi seluruh materi, ditambah sekitar 138 kB tata letak; total sekitar 1,1 MB per halaman, termasuk beranda. Penyebab yang paling mungkin: halaman dan komponen mengimpor agregat `src/lib/content/index.ts` (dan indeks pelajaran yang menyelesaikan rujukan ke semua materi), sehingga semua materi ikut ke bundel klien.

## Tujuan

Setiap halaman hanya mengirim ke peramban data yang ia tampilkan, tanpa mengubah tampilan atau perilaku.

## Arah yang disarankan (kaji dulu, putuskan dengan alasan)

- Semua halaman di-prerender, jadi data bisa disiapkan saat build lewat `load` di `+page.server.ts` (prerender, adapter-static) dan diserialisasi ke HTML atau `__data.json`, alih-alih mengimpor modul materi di komponen. Pastikan hidrasi tetap cocok dan halaman tetap terbaca tanpa JavaScript.
- Bagian yang memang butuh data di klien (pencarian kamus, saringan, latihan, progres) memuat hanya yang perlu, atau memakai berkas data statis yang dimuat saat dibutuhkan seperti `static/data/kamus.json`.
- `src/lib/kamus-situs.ts` (label tabel situs di kamus) sebaiknya tidak menarik semua tabel undak-usuk ke bundel klien.

## Lingkup

Boleh diubah: cara impor dan pemuatan di `src/routes/**`, `src/lib/content/index.ts`, `src/lib/content/pelajaran/index.ts`, `src/lib/kamus*.ts`, komponen yang mengimpor materi, skrip pengukuran baru `scripts/ukur-js.mjs` (ukuran JavaScript per halaman, dipakai sebelum dan sesudah), tes, brief ini.

Jangan diubah: isi berkas materi dan nama atau letak berkasnya (sesi lain sedang mengubah isi `vocab.ts` dan `undak-usuk/*.ts`), `docs/plans/rencana.md`.

## Selesai jika

Tabel ukuran JavaScript per halaman sebelum dan sesudah untuk beranda, `/pelajaran/`, `/pelajaran/d01/`, `/kamus/`, `/kosakata/sapaan/`, `/undak-usuk/` dan `/babasan/` ada di PR (target: beranda dan halaman kecil jauh di bawah 300 kB tanpa kompres); semua pemeriksaan README lulus termasuk `bun run build && bun run cek:tampilan -- --port 4195` dengan 0 masalah dan seluruh tes e2e; tidak ada perubahan tampilan (bandingkan tangkapan layar beberapa halaman sebelum dan sesudah). PR dibuka ke `main`.

## Temuan di luar lingkup

- Lapisan tata letak (`0.*.js`, sekitar 141 kB) dan runtime Svelte (sekitar 96 kB) kini menjadi lantai sekitar 265 kB per halaman. Isi tata letak: `tailwind-variants` (sekitar 110 kB), `cn`, `tabbable` dan `bits-ui` (Dialog untuk menu ponsel). Mengurangi ini butuh mengganti pembuat varian tombol shadcn atau memuat Sheet menu saat dibuka; belum dikerjakan karena mengubah komponen UI bersama.
- `video.ts` (31 kB data) ikut ke halaman pelajaran karena `VideoKartu` mengimpor konstanta dari modul yang sama dengan datanya. Memisahkan konstanta tampilan ke berkas kecil butuh mengubah `video.ts` (berkas materi), jadi tidak dilakukan.
- HTML beberapa halaman membesar karena data untuk hidrasi diserialisasi di dalamnya (Undak-usuk +54 kB gzip, Babasan +25 kB gzip). Pengurangan lanjutan: kirim hanya kolom yang dipakai tampilan.
- `latihan-pola.ts` (berkas materi) hanya diubah di bagian akhir: fungsi `drillKey`, `isCorrect`, `normaliseAnswer` dipindah ke `pelajaran/jawab.ts` dan diekspor ulang dari sana. Isi soal tidak berubah.

## Log

- 2026-12-09: brief dibuat oleh sesi utama.
- 2026-12-09: selesai di cabang `fix/kinerja-muatan`. Penyebab utama: `content/index.ts` memuat berkas materi lewat `import.meta.glob` eager lalu `pick()` dengan nama dinamis, sehingga tidak ada yang bisa dibuang bundler, dan hampir semua komponen mengimpor `index.ts` (label, `sourcesFor`). Perubahan: (1) `index.ts` memakai impor statis dan label dipindah ke `content/labels.ts`; (2) tiap halaman data punya `+page.server.ts` (prerender) dan halaman memakai `data`; (3) sumber yang dikutip halaman dikirim bersama data (`$lib/server/materi.ts` `sumberDari`, konteks `sediakanSumber` di `SourceLinks`); (4) halaman pelajaran memakai `halamanPelajaran()` di server, daftar pelajaran dan beranda memakai ringkasan; (5) pencarian kosakata, ulasan hafalan dan label tabel kamus memuat berkas JSON statis saat dibutuhkan (`/kosakata/semua.json`, `/pelajaran/ulasan/butir.json`, `/kamus/situs.json`, ditulis saat build). Bukti tidak ada perubahan tampilan: HTML 127 halaman identik dengan build `origin/main` (setelah membuang skrip dan komentar), 76 tangkapan layar penuh (19 halaman x ponsel dan desktop x terang dan gelap) identik, `cek:tampilan` 127 halaman 0 masalah, e2e 108 lulus (baru: `tests/e2e/muatan.e2e.ts`, termasuk batas JavaScript per halaman).
