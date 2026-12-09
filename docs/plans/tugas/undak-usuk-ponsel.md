# undak-usuk-ponsel: halaman Undak-usuk terlalu panjang di ponsel

**Status: selesai, PR #19.** Brief di bawah adalah catatan saat tugas dibuat.

Sesi `ux-teks` dipakai ulang (Sonnet, effort high). Port: 4191. Aturan bersama: [README.md](./README.md).

## Masalah

Di ponsel (375 px) halaman `/undak-usuk/` setinggi sekitar 78.000 px (temuan PR #12). Tabel kata sudah dipaginasi 30 baris oleh `kamus-halaman`, tetapi bagian Aturan (18 aturan dengan contoh) dan Sebutan keluarga (101 sebutan dalam 4 tema) tetap terbentang penuh. Halaman ini paling penting bagi user (bicara dengan keluarga), jadi harus mudah dijelajah.

## Tujuan

Kaji lalu terapkan pola navigasi untuk halaman panjang (misalnya daftar isi di atas, bagian yang bisa dibuka dan ditutup dengan `details`, atau tab per tema), dengan syarat: semua isi tetap ada di HTML prerender dan terbaca tanpa JavaScript, bisa dicari dengan Ctrl+F di peramban yang mendukung, tautan ke `#id` aturan tetap membuka bagian yang benar (pelajaran dan kamus menautkan ke sini), dan teks Sunda tetap memakai komponen `Su` dan kawan-kawannya. Ukur tinggi halaman di ponsel sebelum dan sesudah, dan tulis keputusannya singkat di `docs/research/ux/undak-usuk-ponsel.md`.

## Lingkup

Boleh diubah: `src/routes/undak-usuk/+page.svelte`, komponen di `src/lib/components/learning/` atau `src/lib/components/` bila perlu komponen baru, `src/routes/layout.css`, tes e2e, catatan riset baru, brief ini. Jangan ubah isi materi, `src/lib/kamus.ts`, rute kamus dan pelajaran.

## Selesai jika

Tinggi halaman di ponsel turun jauh dengan semua isi tetap ada; tautan `#id` aturan diuji e2e; pemeriksaan README lulus termasuk `bun run build && bun run cek:tampilan -- --port 4191 --shot /undak-usuk/` (lihat sendiri tangkapan layar ponsel dan desktop, terang dan gelap). PR dibuka ke `main`.

## Temuan di luar lingkup

- Tanpa JavaScript halaman masih 107.392 px di ponsel karena ke-585 baris tabel kata dikirim penuh (keputusan `kamus-halaman`). Bila itu ingin dikurangi, tabel kata bisa ikut dibungkus `Lipat`.
- `Lipat.svelte` siap dipakai halaman panjang lain (Tata basa punya pola serupa: ratusan baris contoh per bagian).

## Log

- 2026-12-09: brief dirinci sesi utama setelah jeda.
- 2026-12-09: sub sesi `ux-teks`: kajian di `docs/research/ux/undak-usuk-ponsel.md`; `Lipat.svelte` dan `buka-sasaran.ts` dibuat; aturan dan sebutan keluarga dilipat; tinggi ponsel 78.393 px menjadi 11.383 px (desktop 47.127 menjadi 6.063); 6 tes e2e baru. Pemeriksaan dan PR: lihat badan PR.
