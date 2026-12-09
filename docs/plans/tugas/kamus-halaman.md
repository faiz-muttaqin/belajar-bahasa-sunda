# kamus-halaman: halaman kamus dua arah

**Status: selesai, PR #12.** Brief di bawah adalah catatan saat tugas dibuat.

Sub sesi: Sonnet, effort high. Port: 4195 (cek tampilan dan e2e). `kamus-impor` dan `ux-teks` sudah di-merge. Aturan bersama: [README.md](./README.md).

## Tujuan

Halaman `/kamus/` dengan pencarian Sunda ke Indonesia dan Indonesia ke Sunda, kolom tingkat bahasa, dan tautan dari kata di halaman lain (`/kamus/?q=<kata>`).

## Lingkup

Boleh diubah: `src/routes/kamus/**`, komponen baru di `src/lib/components/`, `src/lib/navigation.ts` dan ikon seksi, `src/lib/kamus.ts`, halaman `/undak-usuk/` (hanya tautan atau paginasi tabel kata), halaman `/tentang/` (atribusi sumber kamus), tes e2e, brief ini.

## Langkah

1. Kerangka halaman di-prerender dan terbaca tanpa JavaScript (keterangan dan cara pakai); data dimuat saat dibuka.
2. Pencarian cepat untuk sekitar beberapa ribu entri, aman untuk huruf é dan eu (cari "eu" juga cocok tanpa diakritik).
3. Tampilkan tingkat (loma, lemes sorangan, lemes batur) dengan primitif dari `ux-teks`, dan sumber tiap entri.
4. Tabel kata di halaman Undak-usuk (585 baris) sangat panjang di ponsel sejak bertumpuk (temuan `ux-teks`). Pindahkan pencarian kata ke kamus dan pertimbangkan paginasi atau tautan "cari di kamus" di Undak-usuk.
5. Atribusi lisensi di halaman kamus dan `/tentang/`.

## Keputusan dan temuan dari tugas sebelumnya

- Data: `static/data/kamus.json` (6.919 entri, 1,1 MB; tipe di `src/lib/content/kamus/types.ts`, laporan di `docs/research/kamus-impor.md`). Muat saat halaman dibuka, jangan di-prerender ke HTML.
- **Urutan hasil:** dahulukan entri yang punya arti Indonesia (hibersunda, Wikikamus); entri kaikki yang hanya berglosa Inggris tampil sesudahnya dengan label "arti Inggris". Contoh masalah: `kuring` dari kaikki berarti "slave; servant" (arti lama) dan tidak boleh muncul di atas arti "saya".
- **Label tingkat:** tampilkan `padanan` (loma, lemes untuk diri sendiri, lemes untuk orang lain, kasar) dengan primitif `ux-teks`. Label Wikikamus yang lebih rinci (`sedeng`, `panengah`, `lemes pisan`, `lemes dusun`, `cohag`) ditampilkan apa adanya dari `tingkatAsli` dengan penjelasan singkat bersumber, bukan dipaksa ke loma atau lemes. Bila label antarsumber berbeda (laporan bentrokan), tampilkan keduanya dengan sumbernya.
- **Tautan dari pelajaran:** `src/lib/kamus.ts` (`kamusHref`, `KAMUS_AKTIF`) sudah dibuat tugas `jalur-bangun`; ubah `KAMUS_AKTIF` menjadi `true` setelah halaman jadi, dan pastikan `/kamus/?q=<kata>` langsung menampilkan hasil.

## Selesai jika

Pemeriksaan README lulus termasuk `cek:tampilan`, tes e2e untuk pencarian dua arah, PR dibuka.

## Temuan di luar lingkup

- `/undak-usuk/` di ponsel tingginya sekitar 78.000 px. Tabel kata (sekarang 30 baris, bukan 480) hanya sekitar 7.000 px; sisanya bagian "Aturan" (sekitar 49.500 px) dan "Sebutan keluarga" (sekitar 19.900 px). Bagian itu di luar lingkup tugas ini; layak dipertimbangkan lipatan (`<details>`) atau halaman terpisah.
- Tabel Undak-usuk punya 480 baris (bukan 585 seperti di brief).
- Tab bar ponsel tetap lima tujuan; Kamus masuk menu dan sidebar saja (`inTabBar: false`). Mengganti salah satu tab dengan Kamus adalah keputusan sesi utama.
- Hasil impor yang terlihat di halaman: `kuring` dan `sim kuring` memunculkan catatan "sumber berbeda soal tingkat" (hibersunda loma, Wikikamus lemes, kaikki lemes). Itu bentrokan nyata di data (lihat `docs/research/kamus-impor.md`), bukan galat halaman.
- Contoh dari kaikki kadang menaruh teks campur Sunda dan Inggris di kolom `sunda` (mis. imbuhan `-ar-`); tampil apa adanya.

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
- 2026-12-08: sub sesi `kamus-halaman` selesai. `/kamus/` dengan pencarian dua arah (logika di `src/lib/kamus.ts`, komponen di `src/lib/components/kamus/`), `?q=` dan `&arah=id`, label tingkat dengan `RegisterBadge` (prop `label` baru), label Wikikamus (sedeng, panengah, lemes pisan, lemes dusun, cohag) dengan penjelasan dari sumber yang sudah dikutip situs, catatan bila sumber berbeda soal tingkat, atribusi di halaman kamus dan `/tentang/`, `KAMUS_AKTIF = true`, menu dan sidebar, Undak-usuk dipaginasi 30 baris (HTML prerender tetap memuat semua baris) dengan tautan ke kamus. Pemeriksaan: check, lint, test:unit (140 lulus), test:e2e port 4195 (48 lulus), cek:tampilan 78 halaman, 0 masalah. Tangkapan layar ponsel dan desktop, terang dan gelap, dilihat langsung.
- 2026-12-08: atas permintaan sesi utama, cabang digabung dengan `origin/main` (rute `/video/`), lalu menambah menu Video di `navigation.ts` (ikon `headphones`, bukan di tab bar), `section="video"` di `src/routes/video/+page.svelte`, dan paragraf YouTube di bagian Data `/tentang/`. Ulang: check, lint, test:unit (149 lulus), test:e2e port 4195 (52 lulus), cek:tampilan 79 halaman, 0 masalah.
