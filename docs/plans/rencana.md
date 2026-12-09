# Rencana kerja

Diperbarui 9 Desember 2026 (dilanjutkan setelah jeda kedua).

## Status

| Bagian                                                            | Status                                                                                                                           |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Kerangka situs (UI dari project Arab, SvelteKit 3, statis)        | Selesai                                                                                                                          |
| Materi dasar: partikel, tata basa, undak-usuk, kosakata, dialog   | Selesai, draf (riset internet, belum dicek penutur asli)                                                                         |
| Halaman jenjang, babasan, kosakata per tema, undak-usuk diperluas | Selesai (UI)                                                                                                                     |
| Materi jenjang dan undak-usuk                                     | SD, SMP, SMA, undak-usuk, gaul, anteuran, alam, babasan terisi; sapopoé belum; kuliah dan sebagian undak-usuk belum diverifikasi |
| Impor kamus Indonesia-Sunda                                       | Dilanjutkan sebagai tugas `kamus-impor`, izin unduh sudah ada                                                                    |
| Pelajaran berjenjang (hafalan dan pola)                           | Baru: tugas `jalur-desain` lalu `jalur-bangun`                                                                                   |
| Tampilan teks Sunda dan Indonesia                                 | Baru: tugas `ux-teks`                                                                                                            |

### Draf dari agen riset

Lihat bagian "Progres workflow riset" di bawah.

`src/lib/content/index.ts` memuat kedua folder itu lewat `import.meta.glob`, jadi file yang belum ada tidak merusak situs. Setelah semua file lengkap, kembalikan ke import statis supaya tipe diperiksa penuh.

## Jeda kedua (9 Desember 2026), sudah dilanjutkan

Dijeda lagi atas permintaan user setelah satu bagian (no. 16, 22, 23) selesai: PR #18, #19 dan #20 di-merge setelah uji gabungan. Tidak ada PR terbuka dan tidak ada sub sesi yang berjalan. Dilanjutkan setelah user bilang "lanjut".

Urutan saat dilanjutkan:

1. No. 24 `jalur-sekolah`: tahap SD, SMP, SMA (sesi `jalur-bangun`).
2. No. 25 `kinerja-muatan`: setiap halaman memuat satu berkas JavaScript sekitar 793 kB berisi seluruh materi (diukur 9 Desember, sudah ada sebelum PR #18 sampai #20). Pecah supaya halaman hanya memuat materi yang dipakainya (sesi baru atau `kamus-halaman`).
3. No. 20 satukan komponen latihan dan dialog yang dobel (`jalur-bangun`), no. 17 pelajaran kuliah (`verif-kuliah`), no. 12 `penanda-sunda`, no. 10 `kritikus`.
4. Temuan dari PR #18: 27 entri kamus berlabel sumber yang berbeda dari tabel situs (mis. `bantal`, `cageur`, `jalma`, `kakara`, `mastaka`) bisa diperiksa ulang oleh sesi `verif-undak-usuk`.

## Jeda (8 Desember 2026, malam) dan lanjutan (9 Desember)

Pekerjaan sempat dijeda atas permintaan user dan dilanjutkan pada 9 Desember setelah user bilang "lanjut". Saat dijeda: semua PR (#2 sampai #17) sudah di-merge setelah uji gabungan, tidak ada PR terbuka, dan tidak ada sub sesi yang berjalan. Situs publik sudah memuat pelajaran D01 sampai D12 dengan latihan pola, kamus dua arah, video "Dengar dan tiru", kosakata sehari-hari dan dialog tambahan.

Urutan saat dilanjutkan (sesi yang disarankan untuk dipakai ulang di kurung):

1. No. 16 `jalur-lanjut`: D13 sampai D22, tahap sekolah, ulasan Leitner (`jalur-bangun`). Semua ketergantungannya sudah selesai. Sekalian hapus varian rujukan `{ type: 'grammar' }` yang tak lagi dipakai (temuan PR #13) dan pakai dialog baru dari PR #16 (saran pemetaan ada di `docs/research/dialog-tambahan.md`).
2. No. 22 `kamus-label`: selaraskan label tingkat di kamus dengan tabel undak-usuk situs (contoh: `dahar` tampil "Panengah" dari Wikikamus, padahal tabel situs menyebut loma) (`kamus-halaman`).
3. No. 23 `undak-usuk-ponsel`: halaman `/undak-usuk/` masih sekitar 78.000 px di ponsel karena bagian Aturan dan Sebutan keluarga (temuan PR #12) (`ux-teks` atau `kamus-halaman`).
4. No. 20 satukan komponen latihan dan dialog yang dobel (`jalur-bangun`, sesudah no. 16).
5. No. 17 pelajaran tahap kuliah (`verif-kuliah`), no. 12 `penanda-sunda`, lalu no. 10 `kritikus`.

Dari user: tinjauan video (sebut kode, misalnya "V03 dipakai, V25 dibuang"; cukup satu baris per video di `TINJAUAN` di `src/lib/content/video.ts`), KI/KD SMA bila ada, tinjauan penutur asli.

## Antrean tugas (sub sesi)

Sejak 8 Desember sisa pekerjaan dikerjakan per tugas sempit di sub sesi Claude Code (Sonnet, effort per tugas), bukan dengan workflow. Brief tiap tugas dan aturan bersamanya ada di [docs/plans/tugas/](./tugas/README.md). Sesi utama meninjau PR, menjalankan pemeriksaan (termasuk `bun run cek:tampilan`), me-merge, lalu memperbarui tabel ini. Biasanya dua sampai tiga sub sesi berjalan bersamaan, dengan berkas yang tidak bertumpuk; tugas riset yang hanya menulis dokumen boleh menambah satu. Tugas lanjutan memakai ulang sub sesi yang konteksnya paling dekat (dikirimi brief baru setelah PR-nya di-merge, lalu membuat cabang baru dari `origin/main`); sesi baru hanya bila tidak ada yang cocok. Kolom status menyebut sesi yang mengerjakan.

| No  | Tugas                                                                                                  | Brief                                             | Effort | Bergantung pada                                                                      | Status                                                                 | PR                                                                   |
| --- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------- | ------ | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 1   | Pembeda teks Sunda dan Indonesia, penjelasan dan contoh; tabel kosakata di ponsel                      | [ux-teks](./tugas/ux-teks.md)                     | high   | -                                                                                    | selesai                                                                | [#2](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/2)   |
| 2   | Rancangan pelajaran berjenjang, hafalan dan pola ([jalur-pelajaran.md](./jalur-pelajaran.md))          | [jalur-desain](./tugas/jalur-desain.md)           | high   | -                                                                                    | selesai; rancangan disetujui user 8 Desember                           | [#3](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/3)   |
| 3   | Verifikasi materi kuliah                                                                               | [verif-kuliah](./tugas/verif-kuliah.md)           | medium | -                                                                                    | selesai                                                                | [#5](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/5)   |
| 4   | Impor data kamus                                                                                       | [kamus-impor](./tugas/kamus-impor.md)             | medium | - (izin unduh ada)                                                                   | selesai                                                                | [#4](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/4)   |
| 5   | Halaman pelajaran berjenjang, tahap 1 (D01 sampai D12, progres)                                        | [jalur-bangun](./tugas/jalur-bangun.md)           | high   | -                                                                                    | selesai                                                                | [#7](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/7)   |
| 6   | Halaman kamus dua arah (plus menu Video dan catatan privasi video di `/tentang/`)                      | [kamus-halaman](./tugas/kamus-halaman.md)         | high   | -                                                                                    | selesai                                                                | [#12](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/12) |
| 7   | Kosakata kehidupan sehari-hari                                                                         | [sapopoe](./tugas/sapopoe.md)                     | medium | - (daftar celah G3, G6 ada)                                                          | selesai                                                                | [#10](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/10) |
| 8   | Verifikasi kamus dan latihan undak-usuk                                                                | [verif-undak-usuk](./tugas/verif-undak-usuk.md)   | medium | -                                                                                    | selesai                                                                | [#11](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/11) |
| 9   | Olah bahan lokal yang belum dipakai                                                                    | [bahan-lokal](./tugas/bahan-lokal.md)             | medium | -                                                                                    | selesai                                                                | [#15](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/15) |
| 10  | Pemeriksa kelengkapan                                                                                  | [kritikus](./tugas/kritikus.md)                   | high   | 12; catatan kecil tersisa: `heueuh` di `note` baris `ya` `levels.ts` (temuan PR #25) | antre                                                                  | -                                                                    |
| 11  | Rapikan data bertentangan dari rancangan (angka welas, contoh ka-an, N-, -al-, catatan dialog disusun) | [rapikan-data](./tugas/rapikan-data.md)           | medium | -                                                                                    | selesai                                                                | [#8](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/8)   |
| 12  | Tandai kata Sunda di dalam penjelasan dan catatan (`*kata*`)                                           | [penanda-sunda](./tugas/penanda-sunda.md)         | low    | - (dijalankan sendirian)                                                             | berjalan (sesi `ux-teks`)                                              | -                                                                    |
| 13  | Kosakata kata tanya, penunjuk, kata depan, hari dan bulan (G1, G9, G10)                                | [celah-kosakata](./tugas/celah-kosakata.md)       | medium | -                                                                                    | selesai                                                                | [#13](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/13) |
| 14  | Dialog sehari-hari tambahan (G7)                                                                       | [celah-dialog](./tugas/celah-dialog.md)           | medium | -                                                                                    | selesai                                                                | [#16](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/16) |
| 15  | Latihan pola, angka dan jam (G4, G8)                                                                   | [latihan-pola](./tugas/latihan-pola.md)           | high   | -                                                                                    | selesai                                                                | [#17](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/17) |
| 16  | Pelajaran D13 sampai D22, halaman ulasan Leitner, ekspor progres                                       | [jalur-lanjut](./tugas/jalur-lanjut.md)           | high   | - (sesi `jalur-bangun`)                                                              | selesai                                                                | [#20](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/20) |
| 17  | Pelajaran tahap kuliah                                                                                 | [jalur-kuliah](./tugas/jalur-kuliah.md)           | high   | -                                                                                    | selesai                                                                | [#27](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/27) |
| 18  | Riset video YouTube untuk mendengar dan meniru percakapan                                              | [riset-video](./tugas/riset-video.md)             | medium | -                                                                                    | selesai; semua video perlu ditonton user                               | [#6](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/6)   |
| 19  | Pasang "Dengar dan tiru" (video) per pelajaran dan halaman `/video/`, berlabel belum ditinjau          | [video-pasang](./tugas/video-pasang.md)           | high   | -                                                                                    | selesai; semua video berlabel belum ditinjau                           | [#9](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/9)   |
| 20  | Satukan komponen latihan dan dialog yang dobel; kata ganti D02 dan A02 merujuk tema baru               | [satukan-komponen](./tugas/satukan-komponen.md)   | medium | -                                                                                    | selesai                                                                | [#26](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/26) |
| 21  | Rapikan tampilan video, siapkan status tinjauan user                                                   | [video-rapikan](./tugas/video-rapikan.md)         | medium | -                                                                                    | selesai                                                                | [#14](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/14) |
| 22  | Selaraskan label tingkat kamus dengan tabel undak-usuk situs                                           | [kamus-label](./tugas/kamus-label.md)             | medium | - (sesi `kamus-halaman`)                                                             | selesai                                                                | [#18](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/18) |
| 23  | Halaman `/undak-usuk/` terlalu panjang di ponsel (bagian Aturan dan Sebutan keluarga)                  | [undak-usuk-ponsel](./tugas/undak-usuk-ponsel.md) | high   | -                                                                                    | selesai                                                                | [#19](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/19) |
| 24  | Pelajaran tahap SD, SMP, SMA (pengayaan)                                                               | [jalur-sekolah](./tugas/jalur-sekolah.md)         | high   | - (sesi `jalur-bangun`)                                                              | selesai (termasuk soal dari buku dan kata ganti, atas permintaan user) | [#21](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/21) |
| 25  | Halaman hanya memuat materi yang dipakainya (JavaScript 793 kB di setiap halaman)                      | [kinerja-muatan](./tugas/kinerja-muatan.md)       | high   | -                                                                                    | selesai                                                                | [#24](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/24) |
| 26  | Periksa 27 entri kamus yang labelnya berbeda dari tabel situs                                          | [kamus-27](./tugas/kamus-27.md)                   | medium | -                                                                                    | selesai                                                                | [#23](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/23) |
| 27  | Tema kata ganti dari lemes sampai kasar                                                                | [kata-ganti](./tugas/kata-ganti.md)               | medium | -                                                                                    | selesai                                                                | [#22](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/22) |
| 28  | Selaraskan heueuh (kasar) dan tambah itu di berkas materi lain                                         | [selaraskan-heueuh](./tugas/selaraskan-heueuh.md) | medium | -                                                                                    | selesai                                                                | [#25](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/25) |

Izin dari user (8 Desember): boleh mengunduh atau meng-clone dokumen ajar dan data kamus untuk referensi pribadi; dokumen ajar tetap di `data-local/` dan tidak di-commit. Masih butuh dari user: KI/KD resmi Bahasa Sunda SMA/SMK bila ada (opsional, taruh di `~/Downloads`); tinjauan penutur asli di akhir.

## Impor kamus

Sempat dijeda pada 8 Desember; dilanjutkan sebagai tugas `kamus-impor` (antrean no. 4). Belum ada berkas kamus yang diunduh; baru ukuran dan contoh isi yang dibaca. Tautan lengkap, endpoint API, bentuk data dan cara impor per sumber ada di [docs/research/kamus-sumber.md](../research/kamus-sumber.md).

Saat dilanjutkan: kerjakan langsung (tanpa workflow), satu sumber per langkah. Sebelum mengunduh berkas, sebutkan nama, sumber dan ukurannya, lalu minta persetujuan.

Urutan:

1. **hibersunda `undakUsukBasa.json`** ([repo](https://github.com/hiberin/hibersunda), MIT, 54,6 KB, 412 entri). Kolom `loma`, `sorangan`, `batur`, `bindo`, `english`. Sumber aslinya sundapedia.com. Dipetakan ke `LevelEntry`, digabung dengan `levels.ts` dan draf `undak-usuk/kamus-*.ts`, duplikat diselesaikan per arti.
2. **Wikikamus bahasa Indonesia, lema Sunda** ([kategori](https://id.wiktionary.org/wiki/Kategori:su:Lema), CC BY-SA 4.0, 2.822 lema). Diambil lewat MediaWiki API (wikitext per halaman), arti Indonesia dan contoh kalimat. Tingkat bahasa dari kategori `Kata lemes`, `Kata loma`, `Kata lemes pisan`, `Kata sedeng`, `Kata panengah`, `Kata cohag`, `Kata lemes dusun`.
3. **Kamus Indonesia-Sunda-Cerbon, Balai Bahasa Jawa Barat 2022** ([repositori](https://repositori.kemendikdasmen.go.id/34665/)). Sekitar 4.400 kata dasar dan 10.000 baris turunan, PDF berteks. Hak cipta pemerintah; hanya untuk pemakaian pribadi, jadi teksnya disimpan lokal dan tidak di-commit ke repo publik.
4. Pelengkap bila perlu: [kaikki.org Sundanese](https://kaikki.org/dictionary/Sundanese/index.html) (Wiktionary Inggris, sekitar 3.200 kata, JSONL, ada set tingkat bahasa), [su.wikipedia Tatakrama basa Sunda](https://su.wikipedia.org/wiki/Tatakrama_basa_Sunda) (sekitar 290 baris loma dan hormat), [NusaX lexicon](https://github.com/IndoNLP/nusax/tree/main/datasets/lexicon) (sekitar 995 pasangan, CC BY-SA 4.0).

Aturan data:

- Data mentah pihak ketiga disimpan di `data/third-party/<sumber>/` dengan README (sumber, lisensi, tanggal ambil). Teks berhak cipta tanpa lisensi terbuka disimpan di folder yang di-gitignore.
- Skrip konversi di `scripts/`, keluarannya JSON di `static/data/` atau modul TypeScript, dimuat halaman kamus dengan pencarian.
- Setiap entri tetap menyebut sumbernya.

## Riwayat: progres workflow riset (dihentikan 8 Desember)

Tiga workflow Claude Code dihentikan karena cakupannya melebar dan agen saling tumpang tindih. Skripnya disalin apa adanya ke [docs/workflows/](../workflows/). Polanya: per topik satu agen penulis, lalu dua agen pemeriksa (arti dan sumber; ejaan dan konsistensi), lalu satu agen perbaikan, dan di akhir satu kritikus kelengkapan.

### `sunda-jenjang-research` (run `wf_c20ce9c7-086`)

| Topik                 | Berkas                | Tulis                                                         | Periksa                             | Perbaiki                                            |
| --------------------- | --------------------- | ------------------------------------------------------------- | ----------------------------------- | --------------------------------------------------- |
| SD                    | `jenjang/sd.ts`       | selesai: 45 unit dari KI/KD resmi, 19 istilah                 | -                                   | -                                                   |
| SMP                   | `jenjang/smp.ts`      | selesai: 21 unit dari KI/KD resmi, 16 istilah                 | -                                   | -                                                   |
| SMA                   | `jenjang/sma.ts`      | selesai: 22 unit dari buku Pamekar, 12 istilah                | -                                   | -                                                   |
| Kuliah                | `jenjang/kuliah.ts`   | selesai: 12 unit, 25 tata basa, 5 tema 173 istilah, 61 sumber | terhenti di tengah                  | belum                                               |
| Babasan dan paribasa  | `jenjang/babasan.ts`  | selesai: 83 babasan, 107 paribasa, 32 sumber                  | selesai (dicocokkan ke teks sumber) | selesai ([catatan](../research/jenjang/babasan.md)) |
| Kecap anteuran        | `jenjang/anteuran.ts` | selesai: 9 tema, 178 kata                                     | selesai (24 dan 22 temuan)          | selesai                                             |
| Alam                  | `jenjang/alam.ts`     | selesai: 13 tema, 359 kata, 30 sumber                         | selesai (dicocokkan ke teks sumber) | selesai ([catatan](../research/jenjang/alam.md))    |
| Kehidupan sehari-hari | `jenjang/sapopoe.ts`  | belum ada berkas                                              | -                                   | -                                                   |
| Bahasa gaul dan chat  | `jenjang/gaul.ts`     | selesai: 6 tema, 136 kata                                     | selesai                             | selesai ([catatan](../research/jenjang/gaul.md))    |
| Kritikus kelengkapan  | -                     | belum                                                         | -                                   | -                                                   |

### `sunda-undak-usuk` (run `wf_8a10ab9a-5bb`)

| Topik                       | Berkas                         | Tulis                                      | Periksa         | Perbaiki                                                  |
| --------------------------- | ------------------------------ | ------------------------------------------ | --------------- | --------------------------------------------------------- |
| Kamus kata kerja            | `undak-usuk/kamus-pagawean.ts` | selesai: 194 entri, 21 sumber              | audit arah saja | -                                                         |
| Kamus kelas kata lain       | `undak-usuk/kamus-lain.ts`     | selesai: 218 entri                         | selesai         | selesai ([catatan](../research/undak-usuk/kamus-lain.md)) |
| Aturan dan sebutan keluarga | `undak-usuk/aturan.ts`         | selesai: 18 aturan, 101 sebutan, 29 sumber | audit arah saja | 2 contoh diperbaiki                                       |
| Dialog keluarga dan latihan | `undak-usuk/latihan.ts`        | selesai: 13 dialog, 48 latihan             | audit arah saja | `ameng` diperbaiki                                        |
| Kritikus kelengkapan        | -                              | belum                                      | -               | -                                                         |

### `sunda-dictionary-search` (run `wf_106aaabb-0f1`)

Pencarian dari empat sudut selesai (dataset NLP 32, leksikon terbuka 23, kamus resmi dan daring 16, data undak-usuk 28 kandidat). Pencarian GitHub dan tahap baca mendalam per kandidat belum. Hasilnya di [docs/research/kamus-sumber.md](../research/kamus-sumber.md).

### Cara melanjutkan

- Melanjutkan dari cache (`resumeFromRunId`) hanya bisa di sesi Claude Code yang sama. Di sesi baru, menjalankan skrip berarti mengulang semuanya, jadi jangan jalankan skrip utuh lagi.
- Lanjutkan per topik dan sempit. Contoh: "terapkan temuan di `docs/research/verifikasi-tertunda/gaul.json` ke `jenjang/gaul.ts`", atau "tulis `jenjang/sd.ts` memakai brief SD di `docs/workflows/sunda-jenjang-research.js`".
- Berkas yang statusnya "agen belum melapor selesai" diperiksa dulu kelengkapannya (jumlah entri, sumber, type-check) sebelum dianggap jadi.
- Audit arah hormat: `bun run audit:undak-usuk` ([catatan](../research/undak-usuk/arah-hormat.md)). Jalankan setiap kali menambah dialog, latihan atau contoh.
- Brief bersama (aturan riset, ejaan, gaya kode) ada di konstanta `COMMON` dalam skrip. Brief per topik ada di `TASKS`. `ROOT` di skrip menunjuk ke path lokal dan perlu disesuaikan di mesin lain.

## Sesudah kamus

1. Halaman `/kamus/` dengan pencarian dua arah (Sunda-Indonesia, Indonesia-Sunda) dan kolom tingkat bahasa.
2. Verifikasi draf undak-usuk terhadap kamus yang diimpor (bukan dengan agen baru): cari kata yang kolomnya bertentangan.
3. Tambah kosakata tematik SD, SMP, SMA (unit kurikulumnya sudah ada, lihat [catatan](../research/jenjang/sekolah.md)).
4. Tinjauan penutur asli untuk dialog, latihan dan pasangan lemes yang diperdebatkan (lihat `docs/research/`).

## Kandidat kamus lain yang sudah dicek (ringkas)

- Ukuran besar tetapi tanpa ekspor data: SundaDigi (103.370 entri, situs), Glosbe, kamus-sunda.com.
- Domain publik, belum terbaca mesin: Rigg 1862 (Sunda-Inggris, Wikisource), Coolsma 1913 dan Oosting 1879 (Sunda-Belanda, archive.org).
- Kecil atau tanpa lisensi: ilman01/Indonesian-Sunda-Translator (6.000 sampai 15.000 pasangan, tanpa lisensi, mutu belum dicek), dataset Hugging Face kecil (100 sampai 800 baris).
- Korpus kalimat (untuk contoh, bukan kamus): Tatoeba (492 kalimat Sunda dengan terjemahan Indonesia), NusaX-MT, korpus paralel Telkom University (3.616 pasangan, CC0).

## Bahan lokal

Bahan yang belum diolah disimpan di `data-local/` (tidak di-commit). Daftar isinya, sumbernya dan apa yang bisa dikerjakan darinya: [docs/research/bahan-lokal.md](../research/bahan-lokal.md).

## Cara mengembangkan

### Menjalankan

```bash
nvm use
bun install
bun run dev -- --port 5180
```

Port 5173 biasanya dipakai project Arab. Sebelum commit: `bun run check`, `bun run lint`, `bun run test:unit`, `bun run build`. `bun run test:e2e` butuh `bun run browsers:install` sekali.

### Struktur materi

- Kontrak data: `src/lib/content/types.ts` (`VocabTheme`, `LevelEntry`, `GrammarPoint`, `Idiom`, `CurriculumUnit`, `Dialogue`, `ReplyExercise`, `Source`). Field `level` (`dasar`, `sd`, `smp`, `sma`, `kuliah`) menentukan pengelompokan di halaman.
- Berkas dasar di `src/lib/content/*.ts` diimpor statis. Berkas di `jenjang/` dan `undak-usuk/` dimuat lewat `import.meta.glob` di `index.ts`.
- Menambah berkas baru di folder itu: tambahkan nama ekspornya ke `EXPECTED_EXPORTS` dan panggil `pick()` di `index.ts`. Setiap berkas mengekspor daftar sumbernya sendiri (`<nama>Sources`) dengan awalan id yang unik.
- Halaman membaca gabungan dari `index.ts`: `allVocab`, `allLevels`, `allGrammar`, `curriculum`, `idioms`, `allDialogues`, `allExercises`, `allSources`.
- `content.spec.ts` memeriksa: id unik, setiap item punya sumber yang ada, tautan kurikulum ke tema/tata basa/babasan valid, tidak ada kata ganda dalam satu tema, tidak ada em dash.

### Aturan materi

- Setiap item menyebut sumber. Kalau diisi dari pengetahuan umum atau sumbernya bertentangan, tulis di `note`.
- Ejaan baku dengan é dan eu. Tandai tingkat (loma, lemes, kasar) dan bentuk pasangannya.
- Contoh kalimat yang disusun sendiri diberi catatan "contoh disusun".
- Teks berhak cipta tanpa lisensi terbuka tidak di-commit (repo ini publik).

### Bekerja dengan sub sesi

- Jangan memakai workflow multi-agen. Satu tugas sempit, satu brief, satu sub sesi (lihat [tugas/README.md](./tugas/README.md)).
- Sub sesi bekerja di worktree sendiri dan berakhir dengan PR; sesi utama meninjau dan me-merge. Push ke `main` menerbitkan situs.
- Progres ditulis di Log brief masing-masing dan di tabel "Antrean tugas", supaya bisa dilanjutkan dari sesi mana pun.
