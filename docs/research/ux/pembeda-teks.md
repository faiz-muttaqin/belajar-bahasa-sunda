# Membedakan teks Sunda dan Indonesia, penjelasan dan contoh

Dikaji 2026-12-08 untuk tugas `ux-teks`. Keputusan dipakai oleh semua halaman, termasuk halaman pelajaran berjenjang dan kamus yang menyusul.

## Masalah

Sebelum tugas ini:

- `lang="su"` hanya terpasang di sekitar 27 tempat dan tidak ada komponen bersama. Teks Sunda di dalam kalimat penjelasan (misalnya "téh", "mah", "naon = apa") tidak ditandai sama sekali.
- Teks Sunda di `ExampleList` hanya dibesarkan, di `VocabTable` dimiringkan, di halaman lain dibiarkan tebal. Tiga cara berbeda untuk hal yang sama.
- Penjelasan, catatan dan terjemahan memakai abu-abu (`text-muted-foreground`) yang sama, jadi tidak terlihat mana yang penjelasan dan mana yang arti.
- Tabel kosakata di ponsel (375 px) memotong kolom "Tingkat" dan "Bentuk lain"; keduanya hanya terlihat setelah menggeser tabel. Padahal tingkat bahasa (loma, lemes) adalah info yang paling dibutuhkan saat bicara dengan keluarga.

## Temuan dari sumber

Yang dibaca langsung (diambil 2026-12-08):

1. **Atribut `lang` memberi tahu mesin bahasa teksnya.** W3C i18n: "When the page contains content in another language, add a language attribute to an element surrounding that content. This allows you to style or process it differently." Halaman penjelasannya menyebut gunanya: mengubah tampilan, pengucapan oleh pembaca layar, hyphenation, terjemahan mesin. Bahasa Sunda memakai kode `su`. Sumber: <https://www.w3.org/International/questions/qa-html-language-declarations>, <https://www.w3.org/International/questions/qa-lang-why>.
2. **WCAG 3.1.2 (Language of Parts, AA)** meminta bahasa tiap frasa yang berbeda dari bahasa halaman diberi penanda, "even an individual word" bisa terkena. Sumber: <https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html>.
3. **WCAG 1.4.1 (Use of Color, A):** warna tidak boleh menjadi satu-satunya cara membedakan atau menyampaikan informasi; tambahkan bentuk atau teks. Sumber: <https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html>.
4. **WCAG 1.4.3 (Contrast minimum, AA):** teks normal minimal 4.5:1. Sumber: <https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html>.
5. **Panduan modern-web-guidance (skill, versi 2026_11_10):** guide `responsive-table` (ubah tabel menjadi kartu bertumpuk dengan `@container`, sembunyikan `thead`, suntikkan label kolom lewat `::before`), guide `typography` ("Limit emphasis overall", "Support user zoom preferences", jangan `px` untuk ukuran huruf, jangan tinggi tetap pada elemen berisi teks).
6. **Leipzig Glossing Rules** (Max Planck EVA): contoh bahasa dalam linguistik disusun per baris: teks bahasa objek, glosa, lalu terjemahan bebas yang diberi tanda kutip tunggal. Susunan tiga lapis ini sama dengan yang dibutuhkan situs ini (kalimat Sunda, harfiah, arti). Sumber: <https://www.eva.mpg.de/lingua/resources/glossing-rules.php>.
7. **Huruf miring untuk teks panjang.** Panduan web University of Maine: miring boleh untuk penekanan pendek, tetapi "avoid long blocks of italicized text, which can be harder to read, especially for users with dyslexia or other reading challenges"; miring untuk istilah bahasa asing dibolehkan mengikuti konvensi akademik. Sumber: <https://extension.umaine.edu/plugged-in/?p=22255>.

Yang hanya terbaca lewat hasil pencarian (halamannya tidak bisa dibuka langsung atau 404), jadi diperlakukan sebagai petunjuk, bukan bukti kuat:

- British Dyslexia Association dan University of Ulster menyarankan menghindari huruf miring dan garis bawah di teks panjang karena huruf tampak berdempet; untuk penekanan pakai tebal. (Halaman BDA 404, halaman Ulster tidak memuat teks saat diambil.)
- Chicago Manual of Style secara umum memiringkan kata asing yang berdiri sendiri, kecuali sudah masuk kamus. Konvensi ini berasal dari penerbitan teks berbahasa Inggris. Kritik terhadapnya: memiringkan bahasa kedua membuatnya tampak "asing" di teks yang justru ingin menormalkannya. Rangkuman sekunder, bukan dari Chicago langsung.

Belum terverifikasi:

- Apakah pembaca layar umum (VoiceOver, NVDA, TalkBack) punya suara Sunda. Jika tidak ada, mereka memakai suara bawaan dan `lang="su"` tidak mengubah ucapan. Penanda tetap benar dan tetap berguna untuk terjemahan mesin, pemilihan font dan hyphenation, tetapi jangan dijanjikan sebagai perbaikan pengucapan.
- Kebiasaan kamus dwibahasa cetak (kata utama tebal, contoh miring) dari sumber primer. Konvensi ini umum diketahui, tetapi tidak dikutip langsung di sini.

## Kontras (dihitung dari token warna di `layout.css`)

| Pasangan                                                   | Terang | Gelap |
| ---------------------------------------------------------- | ------ | ----- |
| teks utama di latar halaman                                | 15.6   | 15.2  |
| teks redup (`muted-foreground`) di latar halaman           | 6.1    | 7.9   |
| teks redup di kotak contoh (`muted` 60 persen)             | 5.8    | 7.2   |
| teks utama di tint kata Sunda sebaris (`accent` 60 persen) | 14.3   | 12.2  |

Semua di atas 4.5:1, termasuk teks kecil. Tint sebaris sengaja dibuat samar: ia penanda kedua, bukan pembawa informasi.

## Opsi yang dibandingkan

**A. Sunda miring, terjemahan biasa.** Cocok dengan konvensi penerbitan untuk kata asing dan sudah dipakai sebagian di situs. Kelemahannya: huruf miring tidak enak dibaca pada kalimat panjang (dialog, babasan, contoh), diakritik é dan eu lebih sulit dibedakan pada font miring kecil, dan `<em>` sudah dipakai untuk penekanan di teks Indonesia, sehingga satu gaya membawa dua arti.

**B. Sunda tebal (semibold) dengan aksen warna, terjemahan biasa.** Tebal terbaca baik di teks panjang. Jika warna dipakai sebagai penanda utama, ia melanggar semangat WCAG 1.4.1 dan bentrok dengan tautan yang berwarna `primary`.

**C. Blok contoh berlatar, label tetap.** Kotak dengan latar dan garis kiri memisahkan contoh dari penjelasan. Tidak cukup untuk kata Sunda di tengah kalimat Indonesia, yang tidak punya kotak.

## Keputusan

Gabungan, dengan satu aturan per tingkat:

1. **Teks Sunda: semibold (600), tanpa miring, selalu `lang="su"`.** Berat huruf adalah penanda utama, bukan warna. Aturan global `:lang(su) { font-weight: 600 }` menjamin semua teks ber-`lang="su"` konsisten, apa pun komponennya. Miring tidak dipakai (opsi A ditolak) karena alasan keterbacaan dan karena miring tetap tersedia untuk penekanan di teks Indonesia.
2. **Kata Sunda di tengah kalimat Indonesia** (`Su`, gaya `sebaris`): semibold ditambah tint latar yang samar. Tint membedakannya dari `<strong>` (penekanan) tanpa mengandalkan warna teks. Tidak diberi warna `primary` supaya tidak terbaca seperti tautan.
3. **Kalimat Sunda sebagai baris sendiri** (`Su`, gaya `polos`): semibold dan lebih besar. Tanpa tint, karena sudah berada di blok.
4. **Contoh = blok** (`ExampleList` dan `Contoh`): latar `muted`, garis kiri `primary`, label "Contoh" terlihat di atas daftar. Urutan di dalam blok mengikuti Leipzig: kalimat Sunda, "Harfiah:" (kecil, redup, berlabel), arti (berat biasa). Kata "Artinya:" ada untuk pembaca layar (`sr-only`) supaya titik mulai terjemahan jelas tanpa menambah keramaian.
5. **Penjelasan = teks isi biasa**, kontras penuh, tanpa kotak (`Penjelasan`). Contoh ada di kotak, jadi penjelasan tidak perlu dihiasi.
6. **Catatan = kecil, redup, selalu didahului label teks "Catatan:"** (`Catatan`). Arti tidak bergantung pada warna redup (WCAG 1.4.1).
7. **Terjemahan tidak redup.** Dulu terjemahan di tabel diredupkan; sekarang hanya harfiah dan catatan yang redup, karena arti adalah isi belajar.
8. **Kata Sunda di dalam penjelasan** memakai penanda `*kata*` (lihat `penanda-sunda.ts`), yang `Penjelasan`, `Catatan` dan `TeksCampur` ubah menjadi `Su`. Isi di `src/lib/content/**` belum memakai penanda ini (di luar lingkup tugas, lihat "Tindak lanjut"), jadi untuk sementara kata Sunda di dalam kalimat penjelasan dari data masih berupa teks biasa.

### Tabel kosakata di ponsel

Dipakai pola guide `responsive-table`: kontainer tabel menjadi `container-type: inline-size`, dan pada lebar kontainer di bawah 36 rem (bukan lebar viewport) baris tabel menjadi kartu.

- `VocabTable`: baris pertama kartu berisi kata Sunda (di `th scope="row"`) dan lencana tingkat di kanan; di bawahnya arti dan contoh; terakhir "Bentuk lain:" bila ada. Tidak ada gesekan ke samping.
- Tabel kata di Undak-usuk (loma, dua lemes, kasar): kartu dengan arti di atas, lalu bentuk-bentuknya dalam dua kolom; bentuk yang kosong tidak ditampilkan di ponsel.
- Tabel "Ringkasnya" di Undak-usuk: tiap sel bertumpuk dengan label di depan.
- Label kolom disuntik lewat `td[data-label]::before`, sehingga tetap terbaca setelah `thead` disembunyikan. Di desktop tabel tetap tabel.
- Kompromi: tampilan bertumpuk lebih panjang daripada tabel yang digeser (tabel kata Undak-usuk 585 baris). Dua kolom pada kartu menekan tambahannya; kalau terlalu panjang, jalan keluarnya adalah paginasi, bukan tabel yang digeser.
- Kompromi aksesibilitas: dengan `display: block` pada elemen tabel, browser dapat melepas semantik tabel sehingga pembaca layar membaca kartu sebagai teks biasa. Karena label disuntik, isi tetap berurutan dan berlabel. Role ARIA tidak ditambahkan.

## Komponen (satu pintu)

`src/lib/components/learning/`: `Su.svelte` (satu-satunya cara menampilkan teks Sunda, selalu `lang="su"`), `TeksCampur.svelte` (teks Indonesia dengan penanda `*kata*`), `Penjelasan.svelte`, `Catatan.svelte`, `Contoh.svelte`, `ExampleList.svelte`, `VocabTable.svelte`. Halaman pelajaran berjenjang dan kamus sebaiknya memakai ini dan tidak menulis `lang="su"` atau kelas miring sendiri.

## Pemeriksaan

- Audit otomatis sekali jalan: setiap `su`, `alt`, `example.su` dan `word` dari konten ditemukan di HTML hasil build di dalam elemen `lang="su"` (0 yang terlewat) untuk kosakata, percakapan, babasan, partikel, tata basa, undak-usuk dan latihan.
- Tes e2e baru: teks Sunda ber-`lang="su"`, tidak ada yang miring, lencana tingkat di ponsel berada di dalam viewport 375 px dan tabel tidak menggeser ke samping.
- `bun run cek:tampilan`: 0 masalah (64 halaman x ponsel dan desktop x terang dan gelap).

## Tindak lanjut (di luar lingkup tugas ini)

- Tandai kata Sunda di dalam `explanation`, `note`, `pitfalls`, `why` dan `function` di `src/lib/content/**` dengan `*kata*` (misalnya `*téh*`). Komponen sudah siap, jadi halaman langsung ikut. Perlu tugas konten tersendiri karena memeriksa ratusan kalimat.
- Istilah Sunda yang dipakai sebagai nama menu atau judul ("Tata basa", "Undak-usuk", "Babasan") sengaja tidak ditandai: itu label antarmuka, bukan materi belajar.
- Verifikasi dukungan suara Sunda di pembaca layar yang dipakai pembaca situs ini bila ada pengguna pembaca layar.
