# Kurikulum SD, SMP, SMA (8 Desember 2026)

Dasar unit di `src/lib/content/jenjang/{sd,smp,sma}.ts`.

## Sumber

| Jenjang         | Sumber                                                                             | Yang diambil                                                  |
| --------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| SD I-VI         | KI/KD muatan lokal Bahasa dan Sastra Sunda, K-13 revisi 2017, SD/MI (Disdik Jabar) | Seluruh KD pengetahuan 3.x: I 8, II 8, III 8, IV 8, V 7, VI 6 |
| SMP VII-IX      | KI/KD yang sama, jenjang SMP/MTs                                                   | VII 8, VIII 8, IX 5                                           |
| SMA X-XII       | Buku murid Pamekar Diajar Basa Sunda (Disdik Jabar)                                | Judul bab: X 8, XI 8, XII 6                                   |
| SMA XI (silang) | Modul PKB Kelompok Kompetensi H (PPPPTK, 2017)                                     | Daftar 8 KD cocok dengan bab buku XI                          |

PDF KI/KD dan modul PKB diblokir untuk pengambilan otomatis, jadi diunduh manual ke folder Downloads di komputer pemilik. PDF-nya tidak disimpan di repo (hak cipta, repo publik). Tautan asalnya ada di daftar sumber tiap berkas.

Cara baca: `pdftotext -bbox`, lalu ambil kolom KD 3.x berdasarkan posisi kata. `pdftotext -layout` biasa mencampur kolom 3.x dan 4.x.

## Batasan

- Buku Pamekar terbit 2014, sebelum revisi kurikulum 2017. Tema pelajarannya tidak selalu sama dengan KD 2017; dipakai hanya untuk kecap anteuran, undak-usuk, kalimah pananya, rarangkén, rajékan dan biantara.
- KI/KD resmi SMA belum didapat. Unit SMA mengikuti bab buku.
- Ringkasan unit dan glos tema "istilah" disusun untuk situs ini, perlu dicek.
- Kosakata tematik SD, SMP, SMA di luar istilah belum dikumpulkan.

## Bahan yang sudah ada tetapi belum diolah

- Modul PKB SD Kelompok Kompetensi E (`core.ac.uk/download/227157002.pdf`): adegan kecap (pembentukan kata).
- Modul PKB SMA/SMK Kelompok Kompetensi F (`core.ac.uk/download/227157013.pdf`): frasa, adegan kalimah, carita pantun.
- Modul PKB SMA/SMK Kelompok Kompetensi H: aksara Sunda, sajak, guguritan.

Ketiganya cocok untuk memeriksa `jenjang/kuliah.ts` dan memperdalam tata basa.
