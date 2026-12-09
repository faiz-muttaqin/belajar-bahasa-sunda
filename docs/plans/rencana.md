# Rencana kerja

Diperbarui 9 Desember 2026, setelah kritik kelengkapan (PR #29). Tujuan: paham percakapan sehari-hari bahasa Sunda dan bisa membalas, lalu memperdalam lewat jalur sekolah dan kuliah. Undak-usuk (lemes, loma, kasar) adalah prioritas karena dipakai saat berbicara dengan keluarga dan orang yang dihormati.

## Status

| Bagian                                                                                                                                      | Status                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Situs (SvelteKit 3, statis, di-prerender; terbit otomatis dari `main`)                                                                      | Selesai. JavaScript sekitar 270 sampai 340 kB per halaman (PR #24)                                                                         |
| Materi rujukan: partikel, tata basa, undak-usuk, kosakata (64 tema, termasuk sehari-hari dan kata ganti), dialog, latihan, babasan, jenjang | Selesai, draf. Sumber sudah dicocokkan untuk babasan, alam, kuliah, undak-usuk dan sapopoé; belum ditinjau penutur asli                    |
| Pelajaran berjenjang (rancangan: [jalur-pelajaran.md](./jalur-pelajaran.md))                                                                | Dasar D01 sampai D22, SD, SMP, SMA dan kuliah (31 pelajaran pengayaan), latihan pola, ulasan Leitner, simpan dan pulihkan progres: selesai |
| Kamus dua arah (`/kamus/`)                                                                                                                  | Selesai: 6.919 entri dari hibersunda, Wikikamus dan kaikki; label tingkat mengikuti tabel situs                                            |
| Video "Dengar dan tiru" (`/video/`)                                                                                                         | Terpasang; 41 video berlabel "belum ditinjau" sampai user menontonnya                                                                      |
| Tampilan teks Sunda (`lang="su"`, penanda `*kata*`)                                                                                         | Selesai                                                                                                                                    |
| Kritik kelengkapan ([kritik-kelengkapan.md](../research/kritik-kelengkapan.md))                                                             | Selesai; temuannya menjadi antrean no. 29 dan seterusnya                                                                                   |

## Cara kerja

Pekerjaan dikerjakan per tugas sempit di sub sesi Claude Code (Sonnet, effort per tugas), bukan dengan workflow multi-agen. Brief tiap tugas dan aturan bersamanya ada di [tugas/README.md](./tugas/README.md). Sub sesi bekerja di worktree dan cabangnya sendiri lalu membuka PR; sesi utama meninjau, menguji gabungan beberapa PR di atas `main` terbaru (check, lint, unit, e2e, `cek:tampilan`, `audit:undak-usuk`), me-merge, mengecek situs publik, dan memperbarui dokumen ini. Tugas lanjutan memakai ulang sub sesi yang konteksnya paling dekat; sesi baru hanya bila tidak ada yang cocok. Biasanya dua sampai tiga sub sesi bersamaan dengan berkas yang tidak bertumpuk. User bisa meminta jeda sesudah satu bagian; sesi utama lalu berhenti sampai user bilang "lanjut".

## Antrean berikutnya (dari kritik kelengkapan)

Nomor bagian merujuk [kritik-kelengkapan.md](../research/kritik-kelengkapan.md). Lima teratas menurut kritik: no. 29 sampai 33.

| No  | Tugas                                                                                                                                                                                                                                               | Prioritas | Sesi yang cocok                              | Status                                                        |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | -------------------------------------------- | ------------------------------------------------------------- |
| 29  | `hubungkan-tema` (1.1): sambungkan tema sehari-hari, hari dan bulan, arah dan transportasi ke D08 sampai D11 dan D13, plus tes bahwa setiap tema dirujuk atau diberi alasan                                                                         | P1        | `jalur-bangun`                               | menunggu keputusan user soal `gaul-kasar` dan `gaul-panggero` |
| 30  | `tentang-privasi` (1.2) dan `canDo-jujur` (1.3a): pernyataan data di `/tentang/`, tujuan pelajaran pengayaan yang tidak dilatih                                                                                                                     | P1        | `ux-teks` (Tentang), `jalur-bangun` (tujuan) | antre                                                         |
| 31  | `kamus-pencarian` (2.3): urutan hasil, frasa utuh, tanda baca, entri kembar, tautan Kamus hanya bila ada entri                                                                                                                                      | P2        | `kamus-halaman`                              | antre                                                         |
| 32  | `latihan-arah-hormat` (2.5): soal pola untuk aturan arah di D02, D07, D08; 7 latihan membalas undak-usuk yang belum terpakai; tipe "susun balasan sendiri"                                                                                          | P2        | `verif-undak-usuk`                           | antre                                                         |
| 33  | `ringankan-pelajaran` (2.1) dan `catatan-pembelajar` (2.2): pelengkap menyatu dengan tabel, batas dialog (D20 punya 7), catatan riset dipisahkan dari catatan pembelajar, catatan `heueuh` di baris `ya` `levels.ts`                                | P2        | `jalur-bangun`, `verif-undak-usuk`           | antre                                                         |
| 34  | `teks-bacaan` (1.3b): satu atau dua teks pendek per tahap dengan glosa dan soal pemahaman (celah G11)                                                                                                                                               | P2        | `sapopoe`                                    | antre                                                         |
| 35  | `peta-situs` (2.4): menu dikelompokkan Belajar dan Rujukan, `/jenjang/` dan `/pelajaran/`, tempat Kamus di ponsel                                                                                                                                   | P2        | `ux-teks`                                    | menunggu keputusan user                                       |
| 36  | `lipat-rujukan` (2.6): pola lipat PR #19 untuk percakapan, tata basa, babasan, latihan; daftar sumber ke halaman sendiri                                                                                                                            | P2        | `ux-teks`                                    | antre                                                         |
| 37  | `n-awalan-b` (2.7): b dan w pada awalan N- jadi hafalan, soal 7 D11 diganti                                                                                                                                                                         | P2        | `jalur-bangun`                               | antre                                                         |
| 38  | Rapi-rapi P3 (3.1 sampai 3.10): sumber sekali per kelompok soal, alias kunci progres, `kamus.json` dipecah, celah video dari data, `aria-label` tombol hafal, label "Masukkan ke ulangan", contoh kalimat pemula, cadangan latihan tanpa JavaScript | P3        | dibagi ke sesi terkait                       | antre                                                         |

### Butuh dari user

- **Keputusan:** apakah `gaul-kasar` (makian) dan `gaul-panggero` (panggilan) masuk D15 dan D19 (no. 29); struktur menu dan peran `/jenjang/` (no. 35).
- **Tinjauan video:** sebut kode, misalnya "V03 dipakai, V25 dibuang"; cukup satu baris per video di `TINJAUAN` di `src/lib/content/video.ts`.
- **Opsional:** KI/KD resmi Bahasa Sunda SMA/SMK (taruh di `~/Downloads`); tinjauan penutur asli untuk aturan, dialog dan pengecoh latihan.
- **Izin yang berlaku** (8 Desember): boleh mengunduh atau meng-clone dokumen ajar dan data kamus untuk referensi pribadi; dokumen ajar tetap di `data-local/` dan tidak di-commit.

## Tugas yang sudah selesai

| No  | Tugas                                                                   | Brief                                             | PR                                                                   |
| --- | ----------------------------------------------------------------------- | ------------------------------------------------- | -------------------------------------------------------------------- |
| 1   | Pembeda teks Sunda dan Indonesia; tabel kosakata di ponsel              | [ux-teks](./tugas/ux-teks.md)                     | [#2](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/2)   |
| 2   | Rancangan pelajaran berjenjang, hafalan dan pola                        | [jalur-desain](./tugas/jalur-desain.md)           | [#3](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/3)   |
| 3   | Verifikasi materi kuliah                                                | [verif-kuliah](./tugas/verif-kuliah.md)           | [#5](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/5)   |
| 4   | Impor data kamus                                                        | [kamus-impor](./tugas/kamus-impor.md)             | [#4](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/4)   |
| 5   | Pelajaran D01 sampai D12, progres                                       | [jalur-bangun](./tugas/jalur-bangun.md)           | [#7](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/7)   |
| 6   | Halaman kamus dua arah, menu Video                                      | [kamus-halaman](./tugas/kamus-halaman.md)         | [#12](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/12) |
| 7   | Kosakata kehidupan sehari-hari                                          | [sapopoe](./tugas/sapopoe.md)                     | [#10](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/10) |
| 8   | Verifikasi kamus dan latihan undak-usuk                                 | [verif-undak-usuk](./tugas/verif-undak-usuk.md)   | [#11](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/11) |
| 9   | Olah bahan lokal                                                        | [bahan-lokal](./tugas/bahan-lokal.md)             | [#15](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/15) |
| 10  | Kritik kelengkapan, pemeriksa tautan                                    | [kritikus](./tugas/kritikus.md)                   | [#29](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/29) |
| 11  | Rapikan data bertentangan (angka welas, ka-an, N-, -al-)                | [rapikan-data](./tugas/rapikan-data.md)           | [#8](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/8)   |
| 12  | Penanda kata Sunda `*kata*` di penjelasan                               | [penanda-sunda](./tugas/penanda-sunda.md)         | [#28](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/28) |
| 13  | Kata tanya, penunjuk, kata depan, hari dan bulan                        | [celah-kosakata](./tugas/celah-kosakata.md)       | [#13](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/13) |
| 14  | Sembilan dialog sehari-hari                                             | [celah-dialog](./tugas/celah-dialog.md)           | [#16](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/16) |
| 15  | Latihan pola, angka dan jam                                             | [latihan-pola](./tugas/latihan-pola.md)           | [#17](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/17) |
| 16  | D13 sampai D22, ulasan Leitner, simpan dan pulihkan progres             | [jalur-lanjut](./tugas/jalur-lanjut.md)           | [#20](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/20) |
| 17  | Pelajaran tahap kuliah                                                  | [jalur-kuliah](./tugas/jalur-kuliah.md)           | [#27](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/27) |
| 18  | Riset video YouTube                                                     | [riset-video](./tugas/riset-video.md)             | [#6](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/6)   |
| 19  | Pasang video "Dengar dan tiru"                                          | [video-pasang](./tugas/video-pasang.md)           | [#9](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/9)   |
| 20  | Satukan komponen latihan dan dialog; kata ganti D02 dan A02             | [satukan-komponen](./tugas/satukan-komponen.md)   | [#26](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/26) |
| 21  | Rapikan tampilan video, status tinjauan                                 | [video-rapikan](./tugas/video-rapikan.md)         | [#14](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/14) |
| 22  | Label tingkat kamus mengikuti tabel situs                               | [kamus-label](./tugas/kamus-label.md)             | [#18](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/18) |
| 23  | Undak-usuk di ponsel (78.393 px jadi 11.383 px)                         | [undak-usuk-ponsel](./tugas/undak-usuk-ponsel.md) | [#19](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/19) |
| 24  | Pelajaran SD, SMP, SMA; soal dari buku dan kata ganti (permintaan user) | [jalur-sekolah](./tugas/jalur-sekolah.md)         | [#21](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/21) |
| 25  | Halaman hanya memuat data yang ditampilkan                              | [kinerja-muatan](./tugas/kinerja-muatan.md)       | [#24](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/24) |
| 26  | 27 label kamus yang berbeda dari tabel                                  | [kamus-27](./tugas/kamus-27.md)                   | [#23](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/23) |
| 27  | Tema kata ganti dari lemes sampai kasar                                 | [kata-ganti](./tugas/kata-ganti.md)               | [#22](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/22) |
| 28  | Selaraskan `heueuh` (kasar), tambah `itu`                               | [selaraskan-heueuh](./tugas/selaraskan-heueuh.md) | [#25](https://github.com/faiz-muttaqin/belajar-bahasa-sunda/pull/25) |

## Data dan sumber

- **Kamus:** data mentah di `data/third-party/` (README per sumber), skrip di `scripts/kamus/`, hasil `static/data/kamus.json`. Rincian sumber dan kandidat lain: [kamus-sumber.md](../research/kamus-sumber.md); laporan impor: [kamus-impor.md](../research/kamus-impor.md).
- **Bahan lokal:** buku Pamekar, kurikulum, modul, soal dan kamus Balai Bahasa di `data-local/` (tidak di-commit). Inventaris: [bahan-lokal.md](../research/bahan-lokal.md); hasil olah: [bahan-lokal-olah.md](../research/bahan-lokal-olah.md).

## Cara mengembangkan

### Menjalankan dan memeriksa

```bash
nvm use
bun install
bun run dev -- --port 5180
```

Port 5173 biasanya dipakai project Arab. Sebelum push: `bun run check`, `bun run lint`, `bun run test:unit`, `bun run test:e2e` (butuh `bun run browsers:install` sekali), lalu untuk perubahan tampilan `bun run build && bun run cek:tampilan`. Pemeriksaan lain: `bun run audit:undak-usuk` (arah hormat di kalimat), `bun run ukur:js` (JavaScript per halaman), `bun run cek:tautan` (tautan internal di `build/`).

### Struktur

- Kontrak data: `src/lib/content/types.ts`; pelajaran: `src/lib/content/pelajaran/` (tipe, `dasar.ts`, `sekolah.ts`, `kuliah.ts`, `latihan-pola.ts`).
- `src/lib/content/index.ts` memakai impor statis. Halaman mendapat datanya dari `load` di `+page.server.ts` (helper di `src/lib/server/`), yang hanya berjalan saat build; data yang dibutuhkan peramban (pencarian, ulasan) memakai endpoint JSON yang di-prerender. Jangan impor seluruh materi ke komponen (lihat `AGENTS.md`).
- Kata Sunda di dalam penjelasan ditandai `*kata*` dan ditampilkan lewat `Penjelasan`, `Catatan` atau `TeksCampur`; penanda dibuang hanya di jalur teks polos (pencocokan pencarian, atribut, meta).
- `content.spec.ts`, `pelajaran.spec.ts`, `penanda.spec.ts` dan uji lain memeriksa id unik, sumber yang ada, rujukan pelajaran, penanda dan larangan em dash.

### Aturan materi

- Setiap item menyebut sumber yang benar-benar memuatnya. Kalau dari pengetahuan umum atau sumbernya bertentangan, tulis di `note`.
- Ejaan baku dengan é dan eu. Tandai tingkat (loma, lemes, kasar) dan bentuk pasangannya.
- Contoh kalimat dan dialog yang disusun sendiri diberi catatan.
- Teks berhak cipta tanpa lisensi terbuka tidak di-commit (repo ini publik).

## Riwayat

- **8 Desember:** tiga workflow riset multi-agen dihentikan karena melebar dan saling tumpang tindih; skripnya diarsipkan di [docs/workflows/](../workflows/README.md) dan tidak dijalankan lagi. Sejak itu pekerjaan berjalan lewat sub sesi dan tracker ini.
- **8 sampai 9 Desember:** PR #2 sampai #29, dengan dua jeda atas permintaan user (8 Desember malam, dan 9 Desember setelah PR #18 sampai #20).
