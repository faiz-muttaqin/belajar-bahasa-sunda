# bahan-lokal: olah bahan lokal yang belum dipakai

**Status: selesai, PR #15.** Brief di bawah adalah catatan saat tugas dibuat.

Sesi `sapopoe` dipakai ulang (Sonnet, effort medium). Tanpa port (dokumen dan skrip). Aturan bersama: [README.md](./README.md).

## Tujuan

Mengolah bahan di `data-local/` yang belum dipakai (lihat [bahan-lokal.md](../../research/bahan-lokal.md)) menjadi bahan siap pakai untuk tugas berikutnya: `latihan-pola` (contoh pembentukan kata), `jalur-lanjut` (pelajaran D13 ke atas dan tahap sekolah), dan `celah-dialog`.

## Bahan

- Modul PKB adegan kecap (pembentukan kata), modul frasa dan kalimat, modul aksara dan sajak (`data-local/modul/`).
- Soal SAS SD kelas 6, silabus SD kelas II (`data-local/soal/`, `data-local/kurikulum/`).
- Kamus Indonesia-Sunda-Cerbon Balai Bahasa (`data-local/kamus/`, sudah kamu unduh).
- Teks buku Pamekar SMP VII dan VIII: belum diambil. Tambahkan ke `scripts/siapkan-bahan.py` (bagian `BOOKS`) bila halamannya bisa dibaca seperti buku SD dan SMA, lalu jalankan.

## Lingkup

Boleh diubah: berkas baru `docs/research/bahan-lokal-olah.md`, `docs/research/bahan-lokal.md` (inventaris), `scripts/siapkan-bahan.py`, brief ini. Tidak mengubah materi situs; teks buku dan modul tetap di `data-local/` dan tidak di-commit.

## Langkah

1. Untuk setiap bahan: apa isinya, bagian mana yang berguna, untuk tugas mana, dan contoh singkat yang sudah dicek (nomor halaman). Jangan menyalin teks panjang ke repo (repo publik); cukup daftar kata, pola dan rujukan halaman.
2. Daftar contoh pembentukan kata (N-, di-, -keun, -an, -ar-, rajékan, pang-...-keun) dari modul adegan kecap, dengan halaman, untuk `latihan-pola`.
3. Daftar teks bacaan dan dialog di Pamekar SMP VII dan VIII (judul, topik, halaman, ragam loma atau lemes) untuk `jalur-lanjut` dan `celah-dialog`.
4. Perbarui inventaris `bahan-lokal.md`.

## Selesai jika

Catatan lengkap, `bun run lint` lulus, PR dibuka ke `main`.

## Temuan di luar lingkup

- Modul frasa dan kalimat serta modul aksara dan sajak hanya dibaca daftar isinya; kunci jawaban modul adegan kecap belum dibaca. Lihat "Yang masih lemah" di bahan-lokal-olah.md.

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
- 2026-12-08: dirinci sesi utama setelah `jalur-bangun` dan `sapopoe` di-merge.
- 2026-12-08: `pamekar-smp-7` dan `-8` ditambahkan ke `siapkan-bahan.py` dan diambil; `bahan-lokal-olah.md` ditulis; inventaris diperbarui.
