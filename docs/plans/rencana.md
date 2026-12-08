# Rencana kerja

Diperbarui 8 Desember 2026. Tujuan: paham percakapan sehari-hari bahasa Sunda dan bisa membalas, lalu memperdalam lewat jalur sekolah (SD, SMP, SMA, kuliah). Undak-usuk (lemes, loma, kasar) adalah prioritas karena dipakai saat berbicara dengan keluarga dan orang yang dihormati.

## Status

| Bagian                                                            | Status                                                   |
| ----------------------------------------------------------------- | -------------------------------------------------------- |
| Kerangka situs (UI dari project Arab, SvelteKit 3, statis)        | Selesai                                                  |
| Materi dasar: partikel, tata basa, undak-usuk, kosakata, dialog   | Selesai, draf (riset internet, belum dicek penutur asli) |
| Halaman jenjang, babasan, kosakata per tema, undak-usuk diperluas | Selesai (UI)                                             |
| Draf materi jenjang dan undak-usuk dari agen riset                | Sebagian, belum diverifikasi (lihat bawah)               |
| Impor kamus Indonesia-Sunda                                       | Dijeda, rencana dan sumber siap                          |

### Draf dari agen riset

Lihat bagian "Progres workflow riset" di bawah.

`src/lib/content/index.ts` memuat kedua folder itu lewat `import.meta.glob`, jadi file yang belum ada tidak merusak situs. Setelah semua file lengkap, kembalikan ke import statis supaya tipe diperiksa penuh.

## Impor kamus (dijeda)

Dijeda pada 8 Desember atas permintaan. Belum ada berkas kamus yang diunduh; baru ukuran dan contoh isi yang dibaca. Tautan lengkap, endpoint API, bentuk data dan cara impor per sumber ada di [docs/research/kamus-sumber.md](../research/kamus-sumber.md).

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

## Progres workflow riset (dijeda 8 Desember)

Tiga workflow Claude Code dihentikan karena cakupannya melebar dan agen saling tumpang tindih. Skripnya disalin apa adanya ke [docs/workflows/](../workflows/). Polanya: per topik satu agen penulis, lalu dua agen pemeriksa (arti dan sumber; ejaan dan konsistensi), lalu satu agen perbaikan, dan di akhir satu kritikus kelengkapan.

### `sunda-jenjang-research` (run `wf_c20ce9c7-086`)

| Topik                 | Berkas                | Tulis                                                         | Periksa                    | Perbaiki                                                                                    |
| --------------------- | --------------------- | ------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------- |
| SD                    | `jenjang/sd.ts`       | belum ada berkas                                              | -                          | -                                                                                           |
| SMP                   | `jenjang/smp.ts`      | belum ada berkas                                              | -                          | -                                                                                           |
| SMA                   | `jenjang/sma.ts`      | belum ada berkas                                              | -                          | -                                                                                           |
| Kuliah                | `jenjang/kuliah.ts`   | selesai: 12 unit, 25 tata basa, 5 tema 173 istilah, 61 sumber | terhenti di tengah         | belum                                                                                       |
| Babasan dan paribasa  | `jenjang/babasan.ts`  | selesai: 83 babasan, 107 paribasa, 29 sumber                  | terhenti di tengah         | belum                                                                                       |
| Kecap anteuran        | `jenjang/anteuran.ts` | selesai: 9 tema, 178 kata                                     | selesai (24 dan 22 temuan) | selesai                                                                                     |
| Alam                  | `jenjang/alam.ts`     | berkas ada, agen belum melapor selesai (bisa belum lengkap)   | -                          | -                                                                                           |
| Kehidupan sehari-hari | `jenjang/sapopoe.ts`  | belum ada berkas                                              | -                          | -                                                                                           |
| Bahasa gaul dan chat  | `jenjang/gaul.ts`     | selesai: 6 tema, 137 kata, 37 sumber                          | selesai (17 dan 22 temuan) | belum: temuan di [verifikasi-tertunda/gaul.json](../research/verifikasi-tertunda/gaul.json) |
| Kritikus kelengkapan  | -                     | belum                                                         | -                          | -                                                                                           |

### `sunda-undak-usuk` (run `wf_8a10ab9a-5bb`)

| Topik                       | Berkas                         | Tulis                                  | Periksa                    | Perbaiki                                                                                                |
| --------------------------- | ------------------------------ | -------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------- |
| Kamus kata kerja            | `undak-usuk/kamus-pagawean.ts` | berkas ada, agen belum melapor selesai | -                          | -                                                                                                       |
| Kamus kelas kata lain       | `undak-usuk/kamus-lain.ts`     | selesai: 220 entri, 18 sumber          | selesai (16 dan 22 temuan) | belum: temuan di [verifikasi-tertunda/kamus-lain.json](../research/verifikasi-tertunda/kamus-lain.json) |
| Aturan dan sebutan keluarga | `undak-usuk/aturan.ts`         | berkas ada, agen belum melapor selesai | -                          | -                                                                                                       |
| Dialog keluarga dan latihan | `undak-usuk/latihan.ts`        | selesai: 13 dialog, 48 latihan         | terhenti di tengah         | belum                                                                                                   |
| Kritikus kelengkapan        | -                              | belum                                  | -                          | -                                                                                                       |

### `sunda-dictionary-search` (run `wf_106aaabb-0f1`)

Pencarian dari empat sudut selesai (dataset NLP 32, leksikon terbuka 23, kamus resmi dan daring 16, data undak-usuk 28 kandidat). Pencarian GitHub dan tahap baca mendalam per kandidat belum. Hasilnya di [docs/research/kamus-sumber.md](../research/kamus-sumber.md).

### Cara melanjutkan

- Melanjutkan dari cache (`resumeFromRunId`) hanya bisa di sesi Claude Code yang sama. Di sesi baru, menjalankan skrip berarti mengulang semuanya, jadi jangan jalankan skrip utuh lagi.
- Lanjutkan per topik dan sempit. Contoh: "terapkan temuan di `docs/research/verifikasi-tertunda/gaul.json` ke `jenjang/gaul.ts`", atau "tulis `jenjang/sd.ts` memakai brief SD di `docs/workflows/sunda-jenjang-research.js`".
- Berkas yang statusnya "agen belum melapor selesai" diperiksa dulu kelengkapannya (jumlah entri, sumber, type-check) sebelum dianggap jadi.
- Brief bersama (aturan riset, ejaan, gaya kode) ada di konstanta `COMMON` dalam skrip. Brief per topik ada di `TASKS`. `ROOT` di skrip menunjuk ke path lokal dan perlu disesuaikan di mesin lain.

## Sesudah kamus

1. Halaman `/kamus/` dengan pencarian dua arah (Sunda-Indonesia, Indonesia-Sunda) dan kolom tingkat bahasa.
2. Verifikasi draf undak-usuk terhadap kamus yang diimpor (bukan dengan agen baru): cari kata yang kolomnya bertentangan.
3. Lanjutkan jenjang SD, SMP, SMA satu per satu dan sempit cakupannya, dengan kamus sebagai rujukan kosakata.
4. Tinjauan penutur asli untuk dialog, latihan dan pasangan lemes yang diperdebatkan (lihat `docs/research/`).

## Kandidat kamus lain yang sudah dicek (ringkas)

- Ukuran besar tetapi tanpa ekspor data: SundaDigi (103.370 entri, situs), Glosbe, kamus-sunda.com.
- Domain publik, belum terbaca mesin: Rigg 1862 (Sunda-Inggris, Wikisource), Coolsma 1913 dan Oosting 1879 (Sunda-Belanda, archive.org).
- Kecil atau tanpa lisensi: ilman01/Indonesian-Sunda-Translator (6.000 sampai 15.000 pasangan, tanpa lisensi, mutu belum dicek), dataset Hugging Face kecil (100 sampai 800 baris).
- Korpus kalimat (untuk contoh, bukan kamus): Tatoeba (492 kalimat Sunda dengan terjemahan Indonesia), NusaX-MT, korpus paralel Telkom University (3.616 pasangan, CC0).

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

### Bekerja dengan agen

- Satu topik sempit, satu berkas, satu agen penulis. Periksa hasilnya sebelum menambah topik lain.
- Pemeriksaan cukup dua sudut (arti dan sumber; ejaan dan konsistensi). Agen pemeriksa tidak mengedit; perbaikan dilakukan satu agen atau langsung.
- Hindari menjalankan banyak topik sekaligus: kosakata antartopik mudah tumpang tindih dan biaya membengkak.
