# kritikus: pemeriksa kelengkapan

**Status: selesai, PR #29.** Brief di bawah adalah catatan saat tugas dibuat.

Sesi `jalur-desain` dipakai ulang (Sonnet, effort high). Port: 4196 (cek tampilan bila perlu). Aturan bersama: [README.md](./README.md). Dijalankan setelah semua tugas lain di antrean selesai.

## Tujuan

Membaca seluruh situs dan dokumen dengan dua kacamata, lalu menulis daftar temuan berprioritas di `docs/research/kritik-kelengkapan.md` sebagai bahan tugas baru. Tugas ini **tidak mengubah materi atau kode**.

1. **Sebagai pembelajar** (penutur bahasa Indonesia yang ingin paham percakapan sehari-hari dan bisa membalas, termasuk dengan keluarga): ikuti jalur dari beranda, D01 sampai D22, ulasan, lalu tahap sekolah dan kuliah, kamus, video, kosakata dan undak-usuk. Apa yang membingungkan, hilang, terlalu berat, atau tidak saling tersambung?
2. **Sebagai pemeriksa**: bandingkan rancangan [jalur-pelajaran.md](../jalur-pelajaran.md) (termasuk keputusan user di bagian 6) dengan yang dibangun; cari rujukan antarhalaman yang mati (jalankan pemeriksa tautan internal atas `build/`), materi yang masih bertanda "pengetahuan umum" atau "perlu cek" (hitung per berkas), dokumen yang sudah basi (`rencana.md`, `AGENTS.md`, `README.md`, brief), konsistensi tingkat bahasa antar berkas, dan aksesibilitas dasar (heading, label, kontras, fokus).

## Yang sudah diketahui (cukup dicatat, jangan diulang)

- Catatan lama `heueuh` di `note` baris `ya` `levels.ts` (temuan PR #25).
- Semua video berlabel "belum ditinjau" sampai user menontonnya.
- Isi pelajaran, aturan dan pengecoh latihan belum ditinjau penutur asli.
- Lantai JavaScript sekitar 265 kB per halaman berasal dari tata letak bersama (`tailwind-variants`, `bits-ui`) dan runtime Svelte (PR #24).

## Bentuk hasil

Untuk setiap temuan: prioritas (P1 mengganggu belajar, P2 mengurangi mutu, P3 rapi-rapi), bukti (halaman, berkas dan baris, atau langkah mengulang), dan usulan tugas sempit beserta sesi yang cocok dipakai ulang. Di akhir: lima tugas yang paling bernilai untuk dikerjakan berikutnya.

## Lingkup

Boleh diubah: berkas baru `docs/research/kritik-kelengkapan.md`, skrip pemeriksa tautan baru `scripts/cek-tautan.mjs` bila berguna untuk dipakai ulang, brief ini. Tidak mengubah materi, komponen, rute atau `docs/plans/rencana.md`.

## Selesai jika

Catatan lengkap dengan bukti, `bun run lint` lulus, PR dibuka ke `main`.

## Temuan di luar lingkup

Seluruh temuan dan usulan tugasnya ada di [kritik-kelengkapan.md](../../research/kritik-kelengkapan.md). Yang di luar lingkup tugas ini (mengubah materi, kode, `rencana.md`) tidak dikerjakan; daftar dokumen basi ada di bagian 4 catatan itu.

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
- 2026-12-09: dirinci sesi utama sebelum dijalankan.
- 2026-12-09: sesi `jalur-desain` memulai dari `origin/main` (commit `2ca0c0c`), cabang `fix/kritikus`. Membaca 136 halaman hasil `bun run build`, data pelajaran dan rancangan; menulis `scripts/cek-tautan.mjs` (0 rujukan rusak di 9.479 rujukan internal); pemeriksaan keterbacaan dasar (135 rute, terang dan gelap), penanda "pengetahuan umum" per berkas, konsistensi tingkat bahasa, tautan Kamus dari 282 butir hafalan, tinggi halaman pada 375 px.
- 2026-12-09: `docs/research/kritik-kelengkapan.md` selesai: tiga temuan P1, delapan P2, sepuluh P3, tabel dokumen basi, rancangan lawan hasil bangun dan lima tugas teratas. Tidak ada unduhan.
- 2026-12-09: tersisa: ditinjau sesi utama; sesi utama memperbarui `rencana.md` dan membuat tugas dari bagian 7 catatan.
