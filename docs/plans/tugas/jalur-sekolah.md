# jalur-sekolah: pelajaran tahap SD, SMP dan SMA

**Status: selesai, PR #21.** Brief di bawah adalah catatan saat tugas dibuat.

Sesi `jalur-bangun` dipakai ulang sesudah `jalur-lanjut` di-merge (Sonnet, effort high). Port: 4187. Aturan bersama: [README.md](./README.md).

## Tujuan

Membangun S01 sampai S10, M01 sampai M06 dan A01 sampai A08 dari bagian 3.5 [jalur-pelajaran.md](../jalur-pelajaran.md) sebagai pengayaan (dibuka sejak awal, berlabel "Pengayaan"), memecah peta video tahap sekolah di `video.ts` per pelajaran, memasang latihan pola S10 yang sudah ada, dan mengaktifkan uji "setiap unit kurikulum SD, SMP, SMA dirujuk". Bahan bacaan Pamekar SMP dari `docs/research/bahan-lokal-olah.md`.

## Lingkup

Dikerjakan tanpa rincian Lingkup dari sesi utama; berikut yang dilakukan:

- `src/lib/content/pelajaran/sekolah.ts` (baru): S01 sampai S10, M01 sampai M06 dan A01 sampai A08 dari bagian 3.5, dengan `unitIds`, `themeIds` dan `kenalThemeIds` persis dari tabel itu (tiap unit SD, SMP dan SMA dicakup tepat satu kali; diuji).
- Tipe `Lesson` mendapat `kenalThemeIds`; `index.ts` mendapat `themesOf`, `unitsOf`, `isEnrichment`.
- Halaman pelajaran: bagian "Unit kurikulum yang dicakup" dan "Kosakata tema" (tiap tema dalam `details`, dapat dihafal per kata lewat "Sudah hafal" atau hanya dikenali), label "Pengayaan". Daftar `/pelajaran/` menampilkan kartu SD, SMP dan SMA; kuliah tetap "segera".
- "Mulai" dan "Lanjutkan" hanya mengikuti jalur Dasar (membuka pelajaran pengayaan tidak menggeser tombol).
- `video.ts`: peta video tahap sekolah dipecah per pelajaran (S02, S07, M01, M04, A02, A03); `kodeDariId` kini memakai kode lengkap.
- `latihan-pola.ts`: latihan yang ada dipasang ke pelajaran sekolah lewat `lessons` (negasi, penanda waktu, penghubung, perintah, di-/ka-; -ar- dan rajékan sudah ke S10), ditambah latihan "dari buku" (lihat Temuan).

## Temuan di luar lingkup

- **Permintaan user 9 Desember (tengah pekerjaan): soal latihan dari buku pelajaran.** Teks buku ada di `data-local/buku/` dan soal ujian di `data-local/soal/sas-sd-kelas-6-semester-1.txt` (pilihan ganda, tanpa kunci jawaban, bercampur soal bacaan yang jawabannya hanya ada di teks soal). Karena repo ini publik dan soal ujian tidak boleh disalin utuh, yang dimasukkan hanya soal yang jawabannya dapat diperiksa terhadap materi situs yang sudah bersumber, ditulis ulang dengan kata sendiri: (a) 8 soal arti babasan dan paribasa untuk D21 (dibangkitkan dari data `babasan.ts`, jadi arti dan sumbernya selalu sama), (b) 2 soal lawan kata (poék dan caang dari Pamekar SD kelas III; beurang dan peuting dari `kuliah-harti`), 1 soal sinonim (beunghar dan sugih), 1 soal kalimat pasif (M03). Soal ujian lain (bacaan Taufik Hidayat dan Wahyu Wibisana, aksara, bilangan bantu, kadaharan khas) belum dimasukkan: perlu teks bacaannya atau kunci dari buku. Bila user mau lebih banyak, langkah berikutnya adalah membaca bagian "Ngajawab Pertanyaan" di tiap bab Pamekar dan menulis ulang soal beserta kuncinya dari teks bab itu.
- **Permintaan user 9 Desember: kata ganti dari lemes sampai kasar.** Yang sudah ada: `levels` memuat saya, kamu, dia dan mereka dengan bentuk loma, lemes dan kasar (aing, sia, si éta; "mereka" tidak punya bentuk kasar di sumber) dan D02 mengajarkan pasangannya, tetapi tidak ada blok pola yang menyusun satu tabel dari lemes sampai kasar. Ditambahkan: blok "Kata ganti dari lemes sampai kasar" di D02 (bersumber `kuliah-kecap-gaganti`, dengan catatan tentatif), blok "Kata ganti menurut tingkat" di A02, dan 3 latihan (kamu lemes, saya lemes, sia kasar) di D02 dan A02. **Usulan untuk `rencana.md` (tidak saya ubah)**: tugas baru "tabel kata ganti": tema kosakata `kata-ganti` di `vocab.ts` (orang pertama sampai ketiga, tunggal dan jamak, kata ganti milik pun dan tuang, bentuk Banten) dari `kuliah-kecap-gaganti`, lalu D02 menunjuk tema itu; periksa bentuk kasar orang ketiga dan jamak ke penutur atau Kamus Balai karena sumber yang dibaca hanya memuat aing dan sia.
- **Tidak ada kutipan teks buku di repo.** Pamekar SMP VII dan VIII (`bahan-lokal-olah.md`) tidak dikutip; bacaan itu belum menjadi pelajaran karena tidak boleh di-commit. Jalan yang aman: tautan ke sumber daring dan daftar kata, bukan teks.
- Pelajaran S10 tidak punya tema kosakata sendiri (hanya pola); S09 memakai tema sapopoé pekerjaan dan uang; tema alam yang panjang (S03 sampai S05) dibuka satu per satu lewat `details`.
- Pola sekolah (`rule`) ditulis dari penjelasan tata basa yang sudah ada dan sumbernya; perlu ditinjau penutur.
- Tahap kuliah (K01 sampai K07) tetap tugas no. 17; `kodeDariId` dan `KODE_PELAJARAN` belum mengenal K.

## Log

- 2026-12-09: brief dirinci sesi utama setelah jeda.
- 2026-12-09 (sub sesi jalur-bangun, dipakai ulang): selesai. 24 pelajaran sekolah, bagian unit dan tema di halaman pelajaran, peta video per pelajaran, 7 latihan dari buku ditambah latihan yang dipasang ulang ke pelajaran sekolah, kata ganti lemes sampai kasar di D02 dan A02. Pemeriksaan lokal: `check`, `lint`, `test:unit` (187 lulus), e2e di port 4187 (96 lulus) dan `cek:tampilan` (127 halaman, 0 masalah); tangkapan layar `/pelajaran/`, `/pelajaran/s03/` dan `/pelajaran/s10/` dilihat sendiri. Tidak ada unduhan baru; `data-local/` hanya dibaca.
