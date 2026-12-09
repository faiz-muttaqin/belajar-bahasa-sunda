# penanda-sunda: tandai kata Sunda di dalam penjelasan

Sesi `ux-teks` dipakai ulang (Sonnet). Port: 4188 (cek tampilan dan e2e). Dijalankan sendirian, karena menyentuh hampir semua berkas materi; tidak ada sesi lain yang berjalan bersamaan. Aturan bersama: [README.md](./README.md).

## Tujuan

Komponen dari `ux-teks` sudah mendukung penanda `*kata*` di dalam teks Indonesia (`src/lib/components/learning/penanda-sunda.ts`): kata yang diapit bintang ditampilkan sebagai teks Sunda dengan `lang="su"`. Tandai kata dan frasa Sunda di dalam `explanation`, `note`, `pitfalls`, `why` dan `function` di `src/lib/content/**`.

## Latar teknis (sejak PR #24)

Halaman mendapat data dari `load` di `+page.server.ts` (helper di `src/lib/server/`); lihat `AGENTS.md`. Beberapa data juga dipakai sebagai teks polos: indeks pencarian `/kosakata/semua.json`, `/kamus/situs.json`, `/pelajaran/ulasan/butir.json`, atribut `title` atau `aria-label`, dan `<meta name="description">`. Di tempat seperti itu penanda `*` harus dibuang (buat satu fungsi `tanpaPenanda` dan pakai di semua jalur teks polos), supaya pencarian dan pembaca layar tidak menemukan bintang. Uji: tidak ada `*` di HTML hasil build maupun di ketiga berkas JSON.

## Lingkup

Boleh diubah: `src/lib/content/**` (hanya menambah penanda, tidak mengubah isi), halaman yang menampilkan field itu bila belum memakai `Penjelasan` atau `Catatan`, tes, brief ini.

## Langkah

1. Pastikan setiap field yang ditandai memang dirender lewat `Penjelasan`, `Catatan` atau `TeksCampur`; kalau ada yang tidak, perbaiki halamannya dulu.
2. Tandai hanya kata Sunda, bukan istilah antarmuka atau nama sumber. Jangan mengubah kata lain.
3. Tes unit: tidak ada bintang yang tidak berpasangan; jumlah karakter selain bintang tidak berubah dibanding sebelum tugas.

## Selesai jika

Pemeriksaan README lulus termasuk `cek:tampilan`, PR dibuka.

## Temuan di luar lingkup

(isi oleh sub sesi)

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
