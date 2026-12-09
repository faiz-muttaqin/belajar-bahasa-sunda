# Kritik kelengkapan (9 Desember 2026)

Tugas `kritikus` (sesi `jalur-desain`, dipakai ulang). Dibaca: seluruh situs hasil `bun run build` pada cabang `main` commit `2ca0c0c` (136 halaman), kode dan data di `src/lib/content/`, rancangan [jalur-pelajaran.md](../plans/jalur-pelajaran.md), dan dokumen di `docs/`. Tidak ada materi, komponen, rute atau `rencana.md` yang diubah. Satu skrip baru: `scripts/cek-tautan.mjs`.

## Ringkasan

Jalur pelajaran dibangun setia pada rancangan: ke-22 pelajaran Dasar, tahap sekolah dan kuliah, ulasan Leitner, soal pola, kamus dan video semuanya ada; tautan internal tidak ada yang mati; pemeriksaan keterbacaan dasar bersih. Kelemahan yang tersisa ada di **sambungan antarbagian** dan di **apa yang dijanjikan kepada pembelajar**:

- Delapan tema kosakata kehidupan sehari-hari yang baru ditulis (hari dan bulan, arah dan transportasi, kegiatan pagi, dapur, dan lain-lain) **tidak dirujuk satu pelajaran pun**; pelajaran D09 dan D10 masih memakai tema lama. (1.1)
- Halaman Tentang masih menyatakan "hanya pilihan mode tampilan yang disimpan di perangkat", padahal situs kini menyimpan progres, kotak ulangan dan hasil latihan. (1.2)
- 12 dari 31 pelajaran pengayaan (SD sampai kuliah) tidak punya pola, dialog atau latihan, tetapi tujuannya berbunyi "bisa memahami teks ..." atau "bisa membaca dan menulis aksara Sunda" padahal tidak ada teks dan tidak ada tabel aksara. (1.3)
- Aturan undak-usuk, prioritas utama user, dilatih hanya lewat soal membalas; **0 dari 15** aturan undak-usuk yang muncul di Dasar punya soal pola, dan seluruh latihan berbentuk memilih, tidak ada yang menyuruh membuat kalimat sendiri. (2.5)
- 17% tautan "Kamus" dari butir hafalan Dasar berujung tanpa hasil atau pada ratusan hasil yang tidak relevan. (2.3)

Lima tugas yang paling bernilai ada di bagian 7.

## Cara memeriksa

| Pemeriksaan                             | Alat dan metode                                                                                                                                                                                                         | Batasan                                                                                        |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Membaca sebagai pembelajar              | Teks halaman dari `build/` (D01, D02, D05, D08, D11, D20, S01, S05, A04, K01, beranda, daftar pelajaran, ulasan, kamus, video, Tentang, Jenjang) dan peramban pada 375 px dan desktop                                   | tidak semua 136 halaman dibaca baris demi baris; sisanya diukur dengan skrip                   |
| Tautan internal                         | `node scripts/cek-tautan.mjs` atas `build/`: setiap `href` dan `src` internal, setiap `#id`, tautan tanpa garis miring akhir, halaman tanpa tautan masuk; tautan yang dibuat di sisi klien dicari di berkas JS dan JSON | tautan luar (3.288 rujukan) hanya dihitung, tidak diperiksa                                    |
| Keterbacaan dasar                       | Playwright, 135 rute, terang dan gelap: urutan heading, nama tombol dan tautan, label isian, `alt`, id ganda, satu `main`, `lang`, kontras teks (AA), cincin fokus pada 45 Tab per halaman                              | kontras hanya untuk teks di atas warna latar polos; tidak diuji dengan pembaca layar           |
| Penanda "pengetahuan umum", "perlu cek" | Skrip yang menelusuri semua string di setiap berkas materi                                                                                                                                                              | menghitung butir yang memuat frasa itu; frasa lain ("tentatif") tidak dihitung kecuali disebut |
| Konsistensi tingkat bahasa              | Skrip: kata yang berperan loma di satu entri dan lemes di entri lain, arti ganda, bentuk lemes yang saling lepas untuk kata loma yang sama (480 pasangan)                                                               | tidak memeriksa kebenaran pasangannya (itu tugas `verif-undak-usuk`)                           |
| Rancangan lawan hasil bangun            | Skrip yang membaca data pelajaran dan mencocokkannya dengan [jalur-pelajaran.md](../plans/jalur-pelajaran.md) bagian 3 sampai 6                                                                                         | -                                                                                              |
| Pemeriksaan bawaan                      | `bun run test:unit -- --run`: 18 berkas, 201 tes lulus. `node scripts/ukur-js.mjs`. `node scripts/cek-tampilan.mjs --base`: lihat bagian 5                                                                              | `check`, `lint`, `test:e2e` tidak dijalankan ulang (tidak ada kode yang berubah)               |

Skrip hitung dan pembanding (di luar repo, ditulis untuk tugas ini) tidak disimpan; metodenya tertulis di sini supaya bisa diulang. Skrip pemeriksa tautan disimpan karena berguna dipakai ulang.

## Yang sudah diketahui (cukup dicatat)

- Catatan lama `heueuh` di `note` baris `ya` `levels.ts` (temuan PR #25).
- Semua video berlabel "belum ditinjau" sampai user menontonnya.
- Isi pelajaran, aturan dan pengecoh latihan belum ditinjau penutur asli.
- Lantai JavaScript sekitar 265 kB per halaman berasal dari tata letak bersama dan runtime Svelte (PR #24). Hasil ukur ulang: 272 sampai 340 kB mentah per halaman contoh, 98 sampai 123 kB gzip.

## 1. Prioritas 1: mengganggu belajar atau menyesatkan

### 1.1 Tema kosakata baru tidak tersambung ke pelajaran

- **Bukti.** Dari 64 tema kosakata, 18 tidak dirujuk satu pelajaran pun (`hafal`, `kenal`, `themeIds`, `kenalThemeIds` atau `exampleRefs`): `hari-bulan`, `kegiatan-pagi`, `kerja-rumah`, `dapur-masak`, `ibadah-harian`, `barang-imah`, `pakaian`, `arah-transportasi`, `gaul-kasar`, `gaul-panggero` dan delapan tema `ant-*` (anteuran). Hanya `kerja-harian` dan `balanja-duit` dipakai, itu pun di satu pelajaran sekolah ([sekolah.ts:298](../../src/lib/content/pelajaran/sekolah.ts)). Rancangan [jalur-pelajaran.md](../plans/jalur-pelajaran.md) bagian 4 memetakan G3 ke D08, D11, S02; G6 (arah dan transportasi) ke D09; G9 (hari dan bulan) ke D10. D09 masih memuat `v:tempat` dan D10 `v:waktu` ([dasar.ts:503](../../src/lib/content/pelajaran/dasar.ts) dan [dasar.ts:556](../../src/lib/content/pelajaran/dasar.ts)); D10 menjanjikan "hari ini, kemarin, besok" tetapi nama hari ada di `/kosakata/hari-bulan/`, tidak di pelajaran.
- **Dampak.** Pembelajar yang mengikuti jalur tidak pernah bertemu kata `Senén`, `Salasa`, `lempeng`, `mengkol`, `sarapan`, `nyuci`; kerja `sapopoe` dan `celah-kosakata` tidak sampai ke yang membutuhkannya.
- **Usulan.** Tugas `hubungkan-tema` (sesi `jalur-bangun`): hubungkan tiap tema ke pelajaran yang disebut rancangan, sebagai blok "Tambahan" yang tidak menambah batas 16 butir hafalan (atau ganti butir yang paling jarang); tambahkan tes di `pelajaran.spec.ts` bahwa setiap tema dirujuk pelajaran atau didaftar eksplisit sebagai referensi saja. Tema `ant-*` boleh tetap referensi (alasan tertulis). `gaul-kasar` dan `gaul-panggero` dibutuhkan pembelajar yang ingin memahami percakapan nyata (panggilan dan makian) tetapi hanya D02 yang menyebut lima kata kasar; perlu keputusan user apakah keduanya masuk D15 dan D19.

### 1.2 Halaman Tentang menyebut data yang disimpan secara keliru

- **Bukti.** [tentang/+page.svelte:28](../../src/routes/tentang/+page.svelte): "Tidak ada akun. Hanya pilihan mode tampilan yang disimpan di perangkat." Kenyataannya kunci `sunda:progres:v1` di `localStorage` menyimpan pelajaran selesai, butir "sudah hafal" dengan jadwal ulang, dan hasil latihan ([progres.ts](../../src/lib/pelajaran/progres.ts)); progres bisa diunduh dan dipulihkan. Catatan kaki situs sudah benar ("Data belajar disimpan di perangkat").
- **Dampak.** Pernyataan privasi tidak cocok dengan perilaku situs; pembelajar tidak tahu bahwa membersihkan data situs menghapus kemajuannya.
- **Usulan.** Tugas kecil `tentang-privasi` (sesi `ux-teks` atau `jalur-bangun`): tulis ulang bagian Data (apa yang disimpan, di mana, cara mencadangkan, apa yang hilang bila data dihapus) dan sebut `Unduh progres`. Sekalian ringkas bagian Sumber (lihat 2.6).

### 1.3 Pelajaran pengayaan menjanjikan kemampuan yang tidak dilatih

- **Bukti.** Tabel jumlah dari data: S01, S02, S03, S04, S08, M04, M05, A01, A05, A06, A08 dan K07 (12 dari 31 pelajaran sekolah dan kuliah) tidak punya pola, dialog atau latihan; isinya daftar unit dan tema kosakata. Namun tujuan "Setelah ini kamu bisa" berbunyi, misalnya:
  - S01: "memahami teks dan percakapan tentang hidup bersih dan sehat" (tidak ada teks atau percakapan);
  - A04: "membaca dan menulis aksara Sunda" ([sekolah.ts:548](../../src/lib/content/pelajaran/sekolah.ts)), sementara catatan di baris 574 menulis "Halaman ini membahas istilah dan bunyi, bukan tabel aksara";
  - A03: "menganalisis unsur biografi, artikel dan berita" ([sekolah.ts:520](../../src/lib/content/pelajaran/sekolah.ts)); A07: "menerjemahkan teks ke dalam bahasa Sunda dengan wajar".
    Celah G11 (teks bacaan) dari rancangan belum dikerjakan; tugas `bahan-lokal` menghasilkan daftar kata, pola dan rujukan halaman ([bahan-lokal-olah.md](./bahan-lokal-olah.md)), bukan teks bacaan.
- **Dampak.** Janji yang tidak terpenuhi merusak kepercayaan pada penanda "Setelah ini kamu bisa" di seluruh situs, termasuk di Dasar.
- **Usulan.** Dua langkah. (a) Segera, tugas `canDo-jujur` (sesi `jalur-sekolah`): ubah tujuan pelajaran pengayaan menjadi apa yang benar-benar ada ("mengenal kosakata ...", "melihat unit kurikulum ..."), dan buang janji membaca dan menulis aksara. (b) Kemudian, tugas `teks-bacaan` (sesi `bahan-lokal`): satu atau dua teks pendek per tahap dari buku Pamekar yang sudah di `data-local/` dengan glosa baris demi baris dan satu atau dua soal pemahaman; hanya kutipan pendek, repo publik.

## 2. Prioritas 2: mengurangi mutu

### 2.1 Beban pelajaran jauh di atas "20 sampai 30 menit"

- **Bukti** (tinggi halaman pada lebar 375 px setelah dimuat penuh): D01 14.405 px, D02 20.173 px, D08 19.947 px, D20 33.849 px; daftar `/pelajaran/` 17.592 px. Dialog per pelajaran Dasar umumnya 14 sampai 16 baris (D09 6, D21 0), tetapi **D20 memuat 7 dialog dengan 74 baris** (D22 37 baris, D19 33 baris), padahal rancangan memberi 1 sampai 2 dialog. Butir hafalan sudah dalam batas (8 sampai 16), tetapi tabel "Pelengkap" menggandakan baris: D01 menampilkan 14 butir + 4 pelengkap = 18 tombol "Sudah hafal"; D02 10 butir + 9 pelengkap + 5 kenali.
- **Dampak.** Beban nyata satu pelajaran melampaui anggaran; user berkata akan menyesuaikan bila terasa berat, dan di D20 jelas berat.
- **Usulan.** Tugas `ringankan-pelajaran` (sesi `jalur-bangun`): (a) pelengkap tidak lagi tabel penuh tetapi satu kolom "bentuk lain" di tabel utama; (b) batasi dialog per pelajaran (misalnya 3) dan pindahkan sisanya ke bagian "Bacaan tambahan" yang terlipat, atau pecah D20 menjadi dua pelajaran; (c) tunjukkan estimasi menit dari jumlah baris, bukan angka tetap.

### 2.2 Catatan proses internal muncul di tabel pembelajar

- **Bukti.** 22 entri pasangan (`levels.ts` 7, `kamus-pagawean.ts` 5, `kamus-lain.ts` 10) memuat "Diperiksa 9 Desember 2026 (kamus-27)" dengan rangkuman pemeriksaan sumber; tampil di D01 (`cageur`, `enya`), D02 (`kuring`) dan seterusnya, panjangnya beberapa baris per butir. Contoh [D01](../../build/pelajaran/d01/index.html): catatan `enya` memuat perbandingan Coolsma, Wikikamus dan kaikki. Pola D01 memuat catatan "Dari Wikipédia Aksara Sunda Baku: ka dengan panéléng, pamepet, paneuleung" dan contoh `métode jadi métodeu`: istilah yang belum dijelaskan untuk pelajaran pertama.
- **Dampak.** Pelajar pemula membaca catatan peneliti; pelajaran pertama terasa sulit karena kata yang tidak pernah diajarkan (`panéléng`, `pamepet`).
- **Usulan.** Tugas `catatan-pembelajar` (sesi `verif-undak-usuk`): pisahkan `note` (untuk pembelajar, satu kalimat) dari `riset` (jejak pemeriksaan) di `LevelEntry`; kamus dan halaman undak-usuk boleh menampilkan `riset` di lipatan. Untuk D01, pindahkan contoh `métode` dan istilah aksara ke K01.

### 2.3 Tautan "Kamus" sering berujung buntu atau banjir hasil

- **Bukti.** Dari 282 butir hafalan Dasar yang punya tautan, 48 (17%) tidak punya entri dengan kata pertama itu: `diajar`, `bageur`, `pancakaki`, `Sami-sami`, `Edun!`, `dahuan`, `sasarap`, `nyimpang`, `mayar`, dan lainnya (daftar di bagian 7). Dari 19 kata yang saya buka di peramban: "Sami-sami", "diajar", "bageur", "pancakaki", "Edun" menghasilkan "Tidak ada hasil"; "da" menghasilkan 370 kata dan "ti" 241 kata, berurut `dago, dahar, dangu` dan `tiis, tilu, tiup`, bukan kata yang dicari; "euy" menghasilkan `hageuy, heureuy, peuyeuh`. [kamus.ts:20](../../src/lib/kamus.ts) hanya mencari kata pertama sebuah frasa ("Hatur nuhun" jadi "Hatur", "ti mana" jadi "ti"). Hasil untuk `dahar` memuat entri ganda (dua baris `dahar`, dua `neda`) dari sumber berbeda dan label "panengah" dengan penjelasan di setiap baris.
- **Dampak.** Tautan yang gagal membuat pembelajar berhenti memakai kamus.
- **Usulan.** Tugas `kamus-pencarian` (sesi `kamus-halaman`): urutkan kecocokan persis dan awalan sebelum kecocokan di tengah kata; cari frasa utuh dulu; abaikan tanda baca dan tanda hubung; gabungkan entri kembar dari sumber berbeda; sembunyikan tautan Kamus di baris yang tidak punya entri (data ada di `kamus.json`). Tambah entri butir pelajaran yang hilang dari kamus lewat data situs sendiri.

### 2.4 Dua jalur untuk SD sampai kuliah, dan menu yang rata

- **Bukti.** `/jenjang/` (daftar unit kurikulum, 1.444 px) dan `/pelajaran/` (tab SD, SMP, SMA, Kuliah, 31 pelajaran) membahas materi yang sama. Beranda memuat "Urutan belajar yang disarankan" dengan 11 butir setara (Pelajaran, Partikel, Tata basa, Undak-usuk, Kosakata, Kamus, Video, Percakapan, Latihan, Babasan, Jenjang); menu desktop 13 tautan. Kamus hanya terjangkau lewat Menu di ponsel (tab bar: Pelajaran, Undak-usuk, Kosakata, Percakapan, Latihan).
- **Usulan.** Tugas `peta-situs` (sesi `ux-teks`): kelompokkan menu menjadi "Belajar" (Pelajaran, Ulasan) dan "Rujukan" (Partikel, Tata basa, Undak-usuk, Kosakata, Kamus, Babasan, Percakapan, Latihan, Video); jadikan `/jenjang/` bagian dari `/pelajaran/` (unit kurikulum sudah ada di tiap pelajaran) atau beri satu kalimat pembeda; beri Kamus tempat di tab bar atau di kotak cari beranda. Keputusan struktur menunggu user.

### 2.5 Latihan: tidak ada produksi, soal pola tidak menyentuh undak-usuk

- **Bukti** (dari data pelajaran dan 85 soal pola): dari 32 id pola yang muncul di Dasar, 13 punya soal pola; **15 aturan undak-usuk (`uu-r-*`) dari Dasar: 0 punya soal pola**; D01, D03, D04, D07, D08, D09, D15, D19, D20 dan D22 tidak punya soal pola; D16 dan D21 tidak punya latihan membalas, D21 tidak punya dialog (hanya 8 soal arti). Semua 85 soal pola dan 68 latihan membalas berbentuk memilih atau mengetik satu bentuk; tidak ada yang meminta pembelajar menyusun balasan sendiri. Tujuan situs ("bisa membalas") dilatih hanya lewat memilih balasan. Ada 7 latihan membalas undak-usuk (`uu-x-rorompok`, `uu-x-ameng`, `uu-x-mondok-bumina`, `uu-x-ka-mamah-kulem`, `uu-x-ka-mamah-mandi`, `uu-x-ka-mamah-hilap`, `uu-x-tamu-bapa`) yang belum dipakai pelajaran mana pun.
- **Usulan.** Tugas `latihan-arah-hormat` (sesi `latihan-pola`): soal pola untuk aturan arah (pilih kata untuk diri sendiri atau orang lain, ganti kalimat loma ke lemes) di D02, D07, D08; tambah 7 latihan yang belum terpakai ke D08 dan D22. Tugas `latihan-menyusun` (sesi `latihan-pola`): tipe baru "susun balasan sendiri" dengan penilaian mandiri (tampilkan balasan contoh dan daftar periksa: arah hormat benar, partikel dipakai), tanpa menilai otomatis.

### 2.6 Halaman rujukan panjang di ponsel dan terlalu berat tanpa JavaScript

- **Bukti** (tinggi pada 375 px setelah dimuat penuh): `/babasan/` 82.569 px, `/percakapan/` 76.596 px, `/tata-basa/` 64.412 px, `/tentang/` 41.645 px, `/latihan/` 32.533 px, `/partikel/` 29.523 px, `/undak-usuk/` 11.843 px (sudah dilipat oleh PR #19). Sebelum hidrasi (`waitUntil: load`), `/undak-usuk/` setinggi 110.528 px dan teks HTML-nya 24.255 kata; halaman bisa dibaca tanpa JavaScript tetapi sangat panjang. `/tentang/` 7.754 kata, hampir semuanya daftar sumber.
- **Usulan.** Tugas `lipat-rujukan` (sesi `ux-teks`): terapkan pola lipat PR #19 ke `/percakapan/` (32 dialog), `/tata-basa/` (39 butir), `/babasan/` dan `/latihan/`; pindahkan daftar sumber `/tentang/` ke halaman `/sumber/` terpisah.

### 2.7 Pola yang tidak bisa dipolakan disajikan sebagai pola

- **Bukti.** D11, "Awalan N-": contoh pertama memperlihatkan `bawa` jadi `mawa` dan soal 2 `baca` jadi `maca`, sedangkan kotak pengecualian menulis "awalan b tidak selalu m-, lebih sering ngab-"; soal 7 menanyakan "Bentuk mana yang dicatat Wikipédia Sunda untuk balik dengan N-?", yang tidak bisa dijawab dengan aturan. Sumber (Wikipédia Sunda "Rarangkén N-", catatan kaki 2) memang menyebut keduanya.
- **Dampak.** Pembelajar yang menerapkan aturan "b jadi m" dihukum, dan yang menghafal "ngab-" dihukum di contoh.
- **Usulan.** Tugas `n-awalan-b` (sesi `latihan-pola`): ubah blok `pola` untuk b dan w menjadi blok `hafal` berisi kata-kata terkait (`baca/maca`, `bawa/mawa`, `balik/ngabalik`) dengan satu kalimat jujur ("tidak bisa ditebak dari huruf awal"); soal 7 diubah menjadi soal pilih kata.

### 2.8 Dokumen basi

Daftar di bagian 4. Dampak: sesi baru yang membaca `rencana.md` atau `README.md` mendapat gambaran yang salah tentang situs.

## 3. Prioritas 3: rapi-rapi

| No   | Temuan                                                                                                                                                                                                                                                                      | Bukti                                                                                                                            | Usulan                                                                                         |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 3.1  | Baris sumber yang sama diulang di setiap kartu soal pola (D11: sembilan kali "Sundanese language, Affixation process in Sundanese, 55 contoh kalimat, Rarangkén N-")                                                                                                        | [D11](../../build/pelajaran/d11/index.html) bagian "Latih polanya"                                                               | tampilkan sumber sekali per kelompok soal; `ux-teks`                                           |
| 3.2  | Kunci progres memakai tulisan kata (`v:sapaan/Hatur nuhun`). Bila ejaan sebuah kata diperbaiki di data, butirnya hilang diam-diam dari kotak ulangan pembelajar                                                                                                             | `localStorage` `sunda:progres:v1`; `resolveKey` mengembalikan `undefined` untuk kunci tak dikenal dan butir dilewati             | tabel alias kunci lama ke baru + tes bahwa tiap kunci lama masih terselesaikan; `jalur-bangun` |
| 3.3  | `/kamus/` memuat `kamus.json` 1,1 MB mentah (1.195 kB) selain 291 kB JavaScript                                                                                                                                                                                             | `node scripts/ukur-js.mjs`                                                                                                       | pecah per huruf awal atau muat saat mengetik; `kinerja-muatan`                                 |
| 3.4  | Halaman Video menyebut celah untuk D05, D09, D10, D11, tetapi D16 juga tanpa video; semua pelajaran kuliah dan sebagian pelajaran SD, SMP dan SMA tanpa video                                                                                                               | `build/video/index.html`; hitungan "Buka di YouTube" per pelajaran                                                               | hitung celah dari data, bukan teks tetap; `video-pasang`                                       |
| 3.5  | Sebagian materi tidak punya jalan masuk dari pelajaran: 84 dari 480 pasangan loma-lemes, 17 dari 190 babasan, 5 butir tata basa kuliah (`kuliah-morfem-rundayan`, `kuliah-kecap-pagawean`, `kuliah-pangantet-panyambung`, `kuliah-kecap-panambah`, `kuliah-kecap-bilangan`) | skrip penggunaan; ini rencana D22 untuk pasangan, tetapi 396 pasangan lain dan 173 babasan hanya lewat kamus dan halaman rujukan | `prioritas-pasangan` (celah G2) bila user ingin lebih banyak pasangan; babasan tetap rujukan   |
| 3.6  | Tautan "Kamus" hanya untuk bentuk loma dan kata pertama; rancangan menulis bentuk lemes ditautkan terpisah                                                                                                                                                                  | [HafalAksi.svelte](../../src/lib/components/learning/HafalAksi.svelte)                                                           | bagian dari 2.3                                                                                |
| 3.7  | 18 tombol "Sudah hafal" dan 18 tautan "Kamus" di D01 memiliki nama aksesibel yang sama, tanpa kata yang dimaksud; pembaca layar tidak bisa membedakannya di daftar tombol                                                                                                   | [HafalAksi.svelte](../../src/lib/components/learning/HafalAksi.svelte): hanya teks "Sudah hafal" dan "Kamus"                     | tambahkan `aria-label` berisi katanya; `ux-teks`                                               |
| 3.8  | Tombol "Sudah hafal" langsung memasukkan butir ke kotak 1 (jatuh tempo besok) tanpa menguji dulu; kata "sudah hafal" untuk butir yang baru dilihat menyesatkan                                                                                                              | uji di peramban: dua klik membuat dua kunci `kotak: 1` dengan `jatuhTempo` esok                                                  | ganti label menjadi "Masukkan ke ulangan"; `jalur-bangun`                                      |
| 3.9  | Contoh kalimat sulit dibaca pemula karena penuh kata yang belum diajarkan, tanpa glosa per kata (D02: "Anjeun téh pinter, ngan hanjakal mun di kelas tara nyarita")                                                                                                         | [D02](../../build/pelajaran/d02/index.html) tabel kata ganti                                                                     | pakai contoh dari dialog pelajaran sendiri atau beri glosa; `verif-undak-usuk`                 |
| 3.10 | Latihan membalas memerlukan JavaScript ("Latihan memerlukan JavaScript."), padahal soal pola punya cadangan tanpa JavaScript (jawaban di balik "Lihat jawaban")                                                                                                             | D01 dan seterusnya                                                                                                               | beri cadangan yang sama; `jalur-bangun`                                                        |

## 4. Dokumen basi

| Dokumen                                                                                                 | Yang basi                                                                                                                                                                                                                                                                                                                                                     | Usulan                                                                                      |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [rencana.md](../plans/rencana.md) baris 5 sampai 15 (tabel Status)                                      | "Pelajaran berjenjang: Baru: tugas jalur-desain lalu jalur-bangun", "Tampilan teks: Baru", "sapopoé belum; kuliah ... belum diverifikasi", "Impor kamus: Dilanjutkan"; semua sudah selesai                                                                                                                                                                    | ganti dengan status nyata dan satu baris per bagian (sesi utama; di luar lingkup tugas ini) |
| [rencana.md](../plans/rencana.md) baris 17 sampai 21 ("Draf dari agen riset")                           | menyebut `import.meta.glob` dan "kembalikan ke import statis"; `index.ts` sudah memakai impor statis                                                                                                                                                                                                                                                          | hapus bagian                                                                                |
| [rencana.md](../plans/rencana.md) baris 23 sampai 46 (dua bagian "Jeda")                                | riwayat jeda 8 dan 9 Desember yang sudah dilanjutkan; urutan "saat dilanjutkan" sudah selesai semua                                                                                                                                                                                                                                                           | pindahkan ke akhir sebagai riwayat atau hapus                                               |
| [rencana.md](../plans/rencana.md) baris 85 sampai 102 ("Impor kamus")                                   | "Belum ada berkas kamus yang diunduh", "Sebelum mengunduh berkas ... minta persetujuan"; kamus sudah diimpor (#4) dan izin unduh berlaku                                                                                                                                                                                                                      | ringkas jadi satu paragraf dengan tautan ke `docs/research/kamus-impor.md`                  |
| [rencana.md](../plans/rencana.md) baris 145 sampai 150 ("Sesudah kamus")                                | empat langkah, semuanya selesai (#12, #11, #10 dan seterusnya)                                                                                                                                                                                                                                                                                                | hapus; sisakan "tinjauan penutur asli" di bagian Butuh dari user                            |
| [rencana.md](../plans/rencana.md) baris 63 (tugas 10)                                                   | status "berjalan (sesi jalur-desain)"                                                                                                                                                                                                                                                                                                                         | selesai sesudah PR ini                                                                      |
| [README.md](../../README.md) baris 32 sampai 38 ("Struktur")                                            | menulis "halaman: partikel, tata-basa, undak-usuk, kosakata, percakapan, latihan, tentang"; kini ada juga `pelajaran`, `kamus`, `video`, `babasan`, `jenjang`; tabel perintah tidak memuat `audit:undak-usuk`, `scripts/ukur-js.mjs` dan `scripts/cek-tautan.mjs` (skrip baru ini belum punya entri `package.json`; menambahkannya di luar lingkup tugas ini) | perbarui daftar rute dan perintah                                                           |
| [jalur-pelajaran.md](../plans/jalur-pelajaran.md) bagian 4 ("Celah materi") dan 6a                      | G1 sampai G11 ditulis seolah terbuka; hanya G2 (sebagian), G5 (sebagian) dan G11 yang benar-benar terbuka; bagian 6a duplikat bagian 6                                                                                                                                                                                                                        | tambah kolom Status di tabel celah, hapus 6a                                                |
| [docs/plans/tugas/](../plans/tugas/) `jalur-bangun.md` dan brief lain                                   | brief yang selesai masih bertuliskan "Mulai setelah ada slot kosong" dan lingkup lama                                                                                                                                                                                                                                                                         | tambah satu baris "Selesai, PR #n" di tiap brief (sesi utama)                               |
| [halaman Video](../../src/routes/video/+page.svelte) teks "belum ada video untuk D05, D09, D10 dan D11" | tidak menyebut D16 dan semua tahap pengayaan                                                                                                                                                                                                                                                                                                                  | hitung dari data (3.4)                                                                      |
| `docs/workflows/` (tiga skrip)                                                                          | skrip workflow yang dihentikan; [AGENTS.md](../../AGENTS.md) melarang workflow; direferensikan hanya dari `rencana.md`                                                                                                                                                                                                                                        | beri satu baris "arsip, jangan dijalankan" di berkas README folder itu                      |

[AGENTS.md](../../AGENTS.md) masih sesuai: aturan muatan, penanda `*kata*` dan perintah pemeriksaan cocok dengan kode; `latihan/+page.svelte` dan `kosakata/+page.svelte` mengimpor `sumber.js` dan `labels.js` (kecil) dan tipe, bukan seluruh materi.

## 5. Hasil pemeriksaan otomatis

### 5.1 Tautan internal (`node scripts/cek-tautan.mjs`)

```text
Halaman: 136, rujukan internal: 9479, ke id: 902, luar situs: 3288
Rujukan rusak: 0
Tautan tanpa garis miring akhir (trailingSlash 'always'): 0
Halaman tanpa tautan masuk: 0
```

Tautan yang dibangun di sisi klien (satu-satunya literal rute di berkas JS dan JSON adalah `/pelajaran/ulasan/`) tidak ada yang mati. Tautan "Undak-usuk" dari hasil kamus menunjuk `/undak-usuk/#tabel` dan `id="tabel"` ada. Skrip bisa dipakai ulang setelah `bun run build`; keluar dengan kode 1 bila ada rujukan rusak.

### 5.2 Keterbacaan dasar (135 rute, terang dan gelap, 1280 px)

Tidak ditemukan masalah pada: loncatan heading (0), tombol atau tautan tanpa nama (0), isian tanpa label (0), gambar tanpa `alt` (0), id ganda (0), halaman tanpa tepat satu `main` (0), `tabindex` positif (0), tabel tanpa `th` (0), `lang` halaman (`id` di semua), kontras teks di bawah AA (0 pada contoh warna yang dihitung), cincin fokus: 0 dari 45 perhentian Tab per halaman tanpa penanda terlihat di empat halaman contoh; tautan "Langsung ke konten" menjadi fokus pertama. Temuan 3.7 (nama aksesibel yang sama) tetap berlaku.

### 5.3 Tampilan (`node scripts/cek-tampilan.mjs --base`)

```text
135 halaman x 2 ukuran x 2 tema | masalah: 0
```

Ponsel 375 px dan desktop 1280 px, terang dan gelap, tanpa galat halaman, galat konsol, geser samping, halaman tanpa satu `h1` atau halaman nyaris kosong. Kamus (`/kamus/`) dan halaman tanpa JavaScript tidak diuji lebih jauh oleh skrip ini.

### 5.4 Pemeriksaan bawaan

`bun run test:unit -- --run`: 18 berkas, 201 tes lulus. `node scripts/ukur-js.mjs`: 272 sampai 340 kB mentah per halaman contoh (lantai yang sudah diketahui), `/kamus/` memuat tambahan `kamus.json` 1,1 MB.

## 6. Rancangan lawan hasil bangun

| Butir rancangan                                                                                          | Hasil                                                                                                                                                                                                       |
| -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tiga penanda (`hafal`, `pola`, `kenal`), kotak "Hafalkan pengecualiannya"                                | sesuai, dengan teks penanda (bukan warna saja)                                                                                                                                                              |
| D01 sampai D12: hafalan 14, 10, 15, 8, 12, 16, 14, 10, 15, 14, 14, 13; dialog dan latihan per bagian 3.3 | sesuai persis (jumlah hafalan, dialog, latihan sama dengan rancangan)                                                                                                                                       |
| D13 sampai D22 dengan 10 sampai 16 butir; D15 tanpa pola; D21 16 babasan; D22 16 pasangan                | sesuai (11 sampai 16 butir)                                                                                                                                                                                 |
| Ulasan: lima butir dari pelajaran lalu, ulangan gabungan D04, D08, D12 (dan D22)                         | sesuai; D12 mengulas 11 pelajaran                                                                                                                                                                           |
| Tahap sekolah dan kuliah (10 + 6 + 8 + 7 pelajaran, 100 unit tepat sekali)                               | sesuai; isinya tipis (1.3)                                                                                                                                                                                  |
| Keputusan 1 sampai 10 (bagian 6 rancangan)                                                               | 1, 2, 3, 5, 7, 8, 9 dan 10 terpenuhi; 4 (pengayaan dibuka sejak awal) terpenuhi dengan label "Pengayaan" dan "Sebaiknya sudah selesai: D12"; 6 (welas) dipakai di D06 dengan `sawelas` sebagai bentuk utama |
| Celah G1, G3, G4, G6, G7, G8, G9, G10                                                                    | ditulis; G3, G6, G9 **tidak tersambung ke pelajaran** (1.1)                                                                                                                                                 |
| Celah G2 (urutan kegunaan 412 pasangan)                                                                  | sebagian (D22: 16 pasangan); 396 lainnya tanpa urutan                                                                                                                                                       |
| Celah G5 (kartu ejaan é, e, eu)                                                                          | hanya pola `g:kuliah-vokal` di D01, A04 dan K01 (contoh yang sama tiga kali); tidak ada soal membedakan é, e, eu                                                                                            |
| Celah G11 (teks bacaan tahap SD sampai SMA)                                                              | **belum**                                                                                                                                                                                                   |
| Audio                                                                                                    | sesuai keputusan: tidak dijanjikan                                                                                                                                                                          |
| Bagian 5.5: kotak Leitner 1, 3, 7, 14, 30 hari, `localStorage`, ekspor dan impor                         | sesuai; halaman `/pelajaran/ulasan/` ditambahkan                                                                                                                                                            |
| Bagian 5.3: tautan kamus untuk bentuk loma dan lemes                                                     | hanya satu tautan per butir (3.6)                                                                                                                                                                           |
| Tambahan di luar rancangan                                                                               | "Latih polanya" (85 soal), "Dengar dan tiru" (video), tema kata ganti, sebutan bentuk kasar, soal dari buku                                                                                                 |

### 6.1 Penanda "pengetahuan umum" dan "perlu cek" per berkas

Butir yang memuat frasa "pengetahuan umum", "perlu cek", "tentatif", "belum dicek" atau sejenis di teksnya, dari seluruh butir di berkas itu:

| Berkas                         | Butir bertanda | Dari | Persen |
| ------------------------------ | -------------- | ---- | ------ |
| `undak-usuk/kamus-pagawean.ts` | 35             | 194  | 18     |
| `vocab.ts`                     | 27             | 299  | 9      |
| `jenjang/anteuran.ts`          | 24             | 178  | 13     |
| `jenjang/babasan.ts`           | 23             | 190  | 12     |
| `jenjang/alam.ts`              | 14             | 359  | 4      |
| `jenjang/gaul.ts`              | 14             | 136  | 10     |
| `particles.ts`                 | 10             | 27   | 37     |
| `undak-usuk/kamus-lain.ts`     | 9              | 218  | 4      |
| `levels.ts`                    | 7              | 68   | 10     |
| `undak-usuk/latihan.ts`        | 7              | 61   | 11     |
| `dialogues.ts`                 | 6              | 19   | 32     |
| `jenjang/kuliah.ts`            | 6              | 210  | 3      |
| `undak-usuk/aturan.ts`         | 4              | 119  | 3      |
| `pelajaran/dasar.ts`           | 3              | 22   | 14     |
| `grammar.ts`                   | 2              | 14   | 14     |
| `jenjang/sapopoe.ts`           | 2              | 135  | 1      |
| `video.ts`                     | 2              | 98   | 2      |

Tidak ada butir bertanda di `sd.ts`, `smp.ts`, `sma.ts`, `exercises.ts` dan `latihan-pola.ts`. Berkas dengan proporsi tertinggi dan paling dekat dengan pelajaran: `particles.ts` (37%, dipakai D04, D12, D15, D17), `dialogues.ts` (32%), `kamus-pagawean.ts` (18%, dipakai D22). Usulan: `verif-partikel` (sesi `verif-undak-usuk`): periksa 10 partikel dan 6 dialog bertanda terhadap sumber, buang tanda yang sudah dijawab.

### 6.2 Konsistensi tingkat bahasa antar berkas

Dari 480 pasangan di `levels.ts`, `kamus-pagawean.ts` dan `kamus-lain.ts`: tidak ada arti yang tercatat di lebih dari satu entri; hanya dua kata yang berperan loma di satu entri dan lemes di entri lain (`cunduk`: loma untuk "datang" tetapi lemes untuk "sampai"; `waktu`: loma untuk "waktu" tetapi lemes untuk "ketika"); tiga kata loma yang sama punya bentuk lemes yang saling lepas pada arti berbeda (`urang`, `keur`, `nurut`), semuanya wajar (kata berarti ganda). Label tingkat di tema kosakata dan di tabel pasangan hanya berbeda untuk `bapa` dan `hidep`, keduanya sudah dijelaskan di `note`. Kesimpulan: konsisten; yang tersisa adalah kebenaran pasangan (belum ditinjau penutur asli), bukan keselarasan antar berkas.

## 7. Lima tugas yang paling bernilai

| No  | Tugas                                                                                                                                                      | Prioritas | Sesi yang cocok                       | Alasan                                                                                                          |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 1   | `hubungkan-tema` (1.1): sambungkan delapan tema sehari-hari ke D08 sampai D11 dan D13, dengan tes bahwa tiap tema dirujuk atau diberi alasan               | P1        | `jalur-bangun`                        | pekerjaan yang sudah jadi (sapopoe, hari dan bulan, arah) belum sampai ke pembelajar; murah dan langsung terasa |
| 2   | `tentang-privasi` (1.2) dan `canDo-jujur` (1.3a) digabung: perbaiki pernyataan data di Tentang dan tujuan pelajaran pengayaan yang tidak dipenuhi          | P1        | `ux-teks`                             | dua kalimat yang salah paling merugikan kepercayaan; satu PR kecil                                              |
| 3   | `kamus-pencarian` (2.3): urutan hasil, frasa, tanda baca, entri kembar, tautan hanya bila ada entri                                                        | P2        | `kamus-halaman`                       | kamus adalah kebutuhan user yang dinyatakan; 17% tautan hafalan buntu                                           |
| 4   | `latihan-arah-hormat` (2.5): soal pola untuk aturan arah di D02, D07, D08 dan 7 latihan membalas yang belum dipakai                                        | P2        | `latihan-pola`                        | undak-usuk dengan keluarga adalah prioritas utama dan satu-satunya bagian yang tidak punya soal pola            |
| 5   | `ringankan-pelajaran` (2.1) dan `catatan-pembelajar` (2.2): pelengkap menyatu dengan tabel, batas dialog, catatan riset dipisahkan dari catatan pembelajar | P2        | `jalur-bangun` dan `verif-undak-usuk` | beban nyata satu pelajaran jauh di atas anggaran; pelajar pemula membaca catatan peneliti                       |

Berikutnya (bukan lima teratas): `teks-bacaan` (1.3b, sesi `bahan-lokal`), `peta-situs` (2.4, memerlukan keputusan user), `lipat-rujukan` (2.6), `n-awalan-b` (2.7), pembaruan dokumen (bagian 4, sesi utama), lalu butir bagian 3.

## 8. Lampiran

### 8.1 Butir hafalan Dasar yang tautan Kamusnya tidak menemukan kata pertama (48)

D01: Hatur nuhun, Sami-sami. D02: ujang / jang. D03: ti mana, mana. D04: wé / waé, nya (akhir kalimat), euy. D06: saratus. D07: paman / emang. D09: pasar. D10: tadi, jam / tabuh. D11: nénjo, diajar, nyieun. D12: cing / cik, da. D13: sambel, cikopi, asin, ngajual. D14: mandi. D15: Edun!, Adeuh!, "ah, ih, beu, is, euh, leuh, duh", kétang. D16: bageur. D17: lah. D18: ti, saméméh. D19: Ti mana waé?, Gaskeun, Wayahna, Mugia, males, ngomén, etpis, hanupis, asbun, karhud. D20: dahuan, pancakaki, sesepuh, bibit buit. D22: sasarap, nyimpang, mayar.

Pencocokan persis pada kata pertama, huruf kecil, tanpa tanda aksen. Pencarian di peramban lebih longgar (cocok sebagian kata), sehingga sebagian kata di atas tetap menghasilkan hasil (misalnya `pasar`, `tadi`, `nénjo`, `mandi`, `asin`, `saratus`, `lah`, `cing`, `da`), tetapi bukan entri kata itu sendiri di urutan pertama untuk kata yang pendek. Tanpa hasil sama sekali di peramban: `Sami-sami`, `diajar`, `bageur`, `pancakaki`, `Edun!`.

### 8.2 Beban per pelajaran Dasar (dari data)

| Pelajaran | Hafal | Kenal | Pelengkap | Pola | Baris dialog | Latihan membalas | Soal pola |
| --------- | ----- | ----- | --------- | ---- | ------------ | ---------------- | --------- |
| D01       | 14    | 0     | 4         | 1    | 15           | 4                | 0         |
| D02       | 10    | 5     | 9         | 2    | 14           | 4                | 3         |
| D03       | 15    | 0     | 0         | 2    | 14           | 4                | 0         |
| D04       | 8     | 0     | 0         | 1    | 15           | 3                | 0         |
| D05       | 12    | 0     | 0         | 2    | 14           | 3                | 9         |
| D06       | 16    | 0     | 0         | 1    | 16           | 3                | 8         |
| D07       | 14    | 0     | 4         | 1    | 21           | 5                | 0         |
| D08       | 10    | 0     | 0         | 1    | 22           | 9                | 0         |
| D09       | 15    | 0     | 0         | 2    | 6            | 3                | 0         |
| D10       | 14    | 0     | 0         | 1    | 15           | 3                | 6         |
| D11       | 14    | 0     | 0         | 2    | 15           | 2                | 11        |
| D12       | 13    | 0     | 0         | 1    | 16           | 4                | 7         |
| D13       | 14    | 0     | 0         | 1    | 8            | 1                | 3         |
| D14       | 15    | 0     | 0         | 2    | 8            | 1                | 9         |
| D15       | 15    | 0     | 0         | 0    | 7            | 2                | 0         |
| D16       | 15    | 0     | 0         | 1    | 16           | 0                | 4         |
| D17       | 11    | 0     | 0         | 1    | 7            | 1                | 3         |
| D18       | 13    | 0     | 0         | 1    | 15           | 1                | 4         |
| D19       | 14    | 4     | 0         | 1    | 33           | 1                | 0         |
| D20       | 13    | 0     | 0         | 2    | 74           | 5                | 0         |
| D21       | 16    | 0     | 0         | 0    | 0            | 0                | 8         |
| D22       | 16    | 0     | 0         | 2    | 37           | 6                | 0         |

### 8.3 Cara mengulang

```bash
bun run build
node scripts/cek-tautan.mjs
node scripts/cek-tampilan.mjs --base http://localhost:4196   # setelah `npx vite preview --port 4196`
```
