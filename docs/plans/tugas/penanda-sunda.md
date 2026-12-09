# penanda-sunda: tandai kata Sunda di dalam penjelasan

**Status: selesai, PR #28.** Brief di bawah adalah catatan saat tugas dibuat.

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

- **Konvensi untuk penulis materi** belum tercatat di `AGENTS.md` (di luar lingkup tugas ini). Usul satu baris di bagian Content: "Tandai kata dan frasa Sunda di dalam `explanation`, `note`, `pitfalls`, `why` dan `function` dengan `*kata*` (satu rentang tidak berisi `*` atau baris baru); tampilkan lewat `Penjelasan`, `Catatan` atau `TeksCampur`, dan pakai `tanpaPenanda` di setiap jalur teks polos."
- **Catatan sumber** (`note` pada objek yang punya `url`, tampil di /tentang/) sengaja tidak ditandai: itu keterangan publikasi, bukan materi. Satu di antaranya memuat tanda bintang harfiah (`tatakrama_*`, `kamus-pagawean.ts`); tes HTML mengecualikannya.
- **Aturan penanda di data (keputusan sesi utama):** buang penanda hanya di jalur yang benar-benar teks polos (pencocokan pencarian, atribut, meta, `/kamus/situs.json`); pertahankan di data yang dirender lewat `Penjelasan`, `Catatan` atau `TeksCampur` (`/kosakata/semua.json`, `/pelajaran/ulasan/butir.json`). Baris konvensinya sudah ada di `AGENTS.md`.
- **Cakupan penandaan** hanya lima field dalam brief. Kata Sunda di field lain (misalnya `meaning`, `situation`, `summary`, `topics`, `description` tema) belum ditandai.
- **Kualitas penandaan** dikerjakan per teks dengan penilaian satu per satu, bukan daftar kata otomatis (daftar kata hanya mencapai kira-kira 60 persen ketepatan). Yang sengaja tidak ditandai: nama sumber dan penulis, judul karya, label tingkat (loma, lemes, kasar, sedeng, panengah, cohag), notasi imbuhan (ka-...-an), istilah Indonesia yang bentuknya sama dengan Sunda kecuali bila jelas yang dibahas adalah bentuk Sundanya. Akan ada kata yang terlewat atau berlebih; perbaikan cukup menyisipkan atau membuang tanda bintang.

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
- 2026-12-09: sub sesi `ux-teks`: 4.568 penanda ditambahkan di 18 berkas materi (1.573 teks unik); `tanpaPenanda` dan `tanpaPenandaDalam` di `penanda-sunda.ts` dipasang di tiga berkas JSON dan di pencarian partikel; tes unit `penanda.spec.ts` (tidak ada bintang yatim, kosong atau bersarang) dan tes e2e `penanda.e2e.ts` (tanpa `*` di HTML dan tiga JSON); jumlah karakter selain bintang diperiksa sama untuk semua 7.850 isi field sebelum dan sesudah. PR: lihat badan PR.
- 2026-12-09: tindak lanjut tinjauan PR #28: `tanpaPenandaDalam` dilepas dari `semua.json` dan `butir.json` (tetap di `situs.json` dan pencarian partikel); tes e2e diganti: hasil cari kosakata dan kartu ulasan menampilkan catatan tanpa `*` dan dengan `lang="su"`, pencarian partikel mencocokkan teks tanpa penanda; baris konvensi ditambahkan ke `AGENTS.md`.
