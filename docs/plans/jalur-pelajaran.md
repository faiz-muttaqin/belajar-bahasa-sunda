# Jalur pelajaran berjenjang: hafalan dan pola

Rancangan (tugas `jalur-desain`, 8 Desember 2026). Hanya dokumen: tidak ada kode yang berubah. Pembangunannya tugas `jalur-bangun`, setelah rancangan ini ditinjau. Gaya visual bukan bagian dokumen ini (tugas `ux-teks`).

## Ringkasan keputusan

1. **Tiga cara belajar, bukan dua.** Setiap bagian pelajaran diberi satu penanda: `hafal` (harus diingat, tidak bisa ditebak), `pola` (aturan produktif, cukup dipahami sekali) atau `kenal` (cukup dikenali saat membaca atau mendengar, tidak perlu diproduksi). Pola yang masih punya pengecualian ditampilkan sebagai satu blok `pola` dengan kotak "Hafalkan pengecualiannya", bukan dipecah.
2. **Undak-usuk dibelah dua.** Aturan arahnya (kata lemes untuk diri sendiri atau untuk orang lain, siapa mendapat tingkat apa) adalah `pola`. Pasangan katanya (loma dan lemes, 480 pasangan di data) adalah `hafal`, diajarkan sedikit demi sedikit sesuai kegunaan.
3. **Urutan mengikuti kegunaan dalam percakapan**, dengan satu pengecualian disengaja: arah hormat diajarkan di pelajaran kedua, sebelum kosakata lain, karena salah arah ("abdi badé tuang") tercatat sebagai kesalahan klasik pemula di `u:uu-r-tuang-neda` dan `u:uu-r-kasalahan`. Menempatkannya di depan adalah pertimbangan sendiri.
4. **Tahap Dasar punya 22 pelajaran** (12 dirinci di sini). Tahap SD, SMP, SMA dan kuliah mengikuti unit kurikulum yang sudah ada dan dipakai sebagai pengayaan sesudah Dasar, bukan sebagai prasyarat: kurikulumnya untuk penutur asli (membaca, menulis, sastra), bukan untuk percakapan.
5. **Pelajaran hanya menunjuk, tidak menyalin.** Setiap butir menunjuk ke id materi yang sudah ada. Teks baru hanya tujuan "bisa ...", urutan, dan pengecualian yang bersumber.
6. **Hafalan diulang dengan kotak Leitner di `localStorage`** (lima kotak). Intervalnya pertimbangan sendiri, bukan hasil penelitian yang saya baca.
7. **Tautan ke kamus** lewat `/kamus/?q=<kata>`, dimatikan sampai tugas `kamus-halaman` selesai.
8. **Sebelas celah materi** (bagian 4) menjadi bahan tugas baru. Yang paling menentukan: kata tanya dan kata ganti belum punya tema kosakata, belum ada latihan untuk pola, dan data frekuensi kata tidak ditemukan.

## Notasi rujukan

Semua id di dokumen ini diperiksa otomatis ke berkas materi (lihat bagian "Cara id diperiksa"). Satu rujukan ditulis dalam tanda kutip balik:

| Notasi                | Menunjuk ke                                                                                    |
| --------------------- | ---------------------------------------------------------------------------------------------- |
| `v:tema/kata \| kata` | butir `VocabItem.su` di tema `tema` (butir kosakata tidak punya id sendiri, jadi `su` dipakai) |
| `v:tema`              | seluruh tema kosakata (`allVocab`, termasuk `familyTerms`)                                     |
| `l:id,id`             | `LevelEntry.id` (pasangan loma dan lemes, `allLevels`)                                         |
| `p:id,id`             | `Particle.id`                                                                                  |
| `g:id,id`             | `GrammarPoint.id` dari `allGrammar` (grammar.ts dan kuliah.ts)                                 |
| `u:id,id`             | aturan undak-usuk `uuRules` (aturan.ts)                                                        |
| `d:id,id`             | `Dialogue.id` (`allDialogues`)                                                                 |
| `x:id,id`             | `ReplyExercise.id` (`allExercises`)                                                            |
| `b:id`                | `Idiom.id` (babasan atau paribasa)                                                             |
| `k:id,id`             | `CurriculumUnit.id` (unit SD, SMP, SMA, kuliah)                                                |

Kode pelajaran: `D01` sampai `D22` (Dasar), `S01` sampai `S10` (SD), `M01` sampai `M06` (SMP), `A01` sampai `A08` (SMA), `K01` sampai `K07` (kuliah).

## 1. Prinsip hafalan dan pola

### 1.1 Kriteria

Tiga pertanyaan, dijawab berurutan untuk setiap butir:

1. **Bisakah bentuknya diturunkan dari aturan yang sudah kamu tahu?** Kalau ya (`cokot` jadi `nyokot` karena c di depan jadi ny-), itu `pola`. Kalau tidak (`dahar` jadi `neda` atau `tuang`), itu `hafal`.
2. **Apakah anggotanya himpunan tertutup dan kecil, dengan arti yang tidak datang dari bagian-bagiannya?** Partikel, sapaan, angka, sebutan keluarga, babasan: `hafal`.
3. **Kalau pengecualiannya lebih banyak daripada kasus yang teratur, atau kamu tidak bisa memprediksi pengecualiannya,** perlakukan sebagai `hafal` (daftar), dan jangan memaksa aturan.

Butir yang lolos pertanyaan 1 tetapi punya pengecualian yang bisa disebutkan diberi `pola` plus daftar pengecualian yang `hafal`. `kenal` dipakai untuk istilah dan materi yang perlu dipahami saat membaca tetapi tidak dipakai berbicara: istilah linguistik, nama bentuk sastra, kata kasar, kata bantu bilangan kuno.

### 1.2 Penggolongan jenis materi

| Materi di situs                                               | Jumlah         | Cara belajar                                    | Alasan                                                                                                 |
| ------------------------------------------------------------- | -------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `particles.ts` (partikel)                                     | 27             | `hafal` (arti dan contoh)                       | himpunan tertutup, arti dipelajari lewat pemakaian; hanya posisi dan pasangan `téh`/`mah` yang berpola |
| `grammar.ts`, 14 tata basa                                    | 14             | campuran, lihat tabel berikut                   | tiga murni `pola`, satu murni `hafal`, sepuluh `pola` dengan pengecualian atau daftar hafalan          |
| `levels.ts` dan `undak-usuk/kamus-*.ts` (pasangan)            | 68 + 194 + 218 | `hafal`                                         | pasangan loma dan lemes tidak diturunkan dari aturan                                                   |
| `undak-usuk/aturan.ts` (`uuRules`, 18 aturan)                 | 18             | `pola`                                          | aturan arah, siapa dapat tingkat apa, kata ganti, kesalahan umum: bisa dipakai pada kata baru          |
| `familyTerms` (4 tema, 101 sebutan)                           | 101            | `hafal`                                         | leksikal; hanya aturan `pun` dan `tuang` yang berpola                                                  |
| `vocab.ts` (10 tema) dan tema sehari-hari lain                | 10             | `hafal`                                         | leksikal; pengecualian: belasan dan puluhan pada angka berpola                                         |
| `dialogues.ts`, `uuDialogues`                                 | 10 + 13        | tidak dihafal                                   | konteks pemakaian; dibaca dan didengar, kalimat kuncinya dihafal lewat butir                           |
| `exercises.ts`, `uuExercises`                                 | 20 + 48        | latihan                                         | semua jenis "pahami dan balas"; belum ada latihan pola (celah G4)                                      |
| `jenjang/alam.ts` (13 tema), `anteuran.ts` (9), `gaul.ts` (6) | 28 tema        | `hafal` (`kenal` untuk anteuran dan gaul kasar) | leksikal dan ekspresif; anteuran dan bunyi tiruan cukup dikenali                                       |
| `jenjang/babasan.ts`                                          | 190            | `hafal` (`kenal` dulu)                          | ungkapan tetap, artinya tidak dari bagian-bagiannya                                                    |
| `jenjang/sd.ts`, `smp.ts`, `sma.ts` (istilah)                 | 3 tema         | `kenal`                                         | istilah pelajaran, dibutuhkan untuk membaca buku, tidak untuk berbicara                                |
| `jenjang/kuliah.ts` (25 tata basa, 5 tema istilah)            | 25 + 5         | `pola` atau `kenal`                             | metabahasa; isi aturannya `pola`, istilahnya `kenal`; sedang diverifikasi (tugas `verif-kuliah`)       |
| Unit kurikulum (`curriculum`, 100 unit)                       | 100            | peta, bukan materi                              | unit adalah label topik; isinya tema dan tata basa yang ditunjuknya                                    |

Klasifikasi per tata basa dasar:

| id                  | Cara belajar        | Yang berpola                                           | Yang dihafal                                              |
| ------------------- | ------------------- | ------------------------------------------------------ | --------------------------------------------------------- |
| `g:pola-dasar`      | `pola`              | urutan S-P-O-K, kalimat nominal tanpa "adalah"         | tidak ada                                                 |
| `g:topik-komentar`  | `pola` plus `hafal` | posisi `téh` dan `mah` setelah frasa topik             | makna per partikel (lihat `p:teh,mah,teh-vs-mah`)         |
| `g:kalimat-tanya`   | `hafal` plus `pola` | kata tanya di awal atau akhir                          | sepuluh kata tanya                                        |
| `g:negasi`          | `pola` plus `hafal` | `teu` untuk kata kerja dan sifat, `lain` untuk benda   | tujuh kata ingkar dan pasangan lemesnya                   |
| `g:aspek`           | `pola` plus `hafal` | kata bantu di depan kata kerja, kata kerja tak berubah | pasangan lemes `nuju`, `parantos`, `badé`, `teu acan`     |
| `g:prefiks-nasal`   | `pola` plus `hafal` | perubahan awal kata menurut huruf pertama              | pengecualian `b`, `w`; kata kerja tanpa N-; arti per kata |
| `g:di-ka`           | `pola` plus `hafal` | `di-` pasif, `ka-` tak sengaja                         | `di-` pada kata kerja aktif (`digawé`, `diajar`)          |
| `g:keun-an-pang`    | `pola` plus `hafal` | `-keun` seperti `-kan`, `pang-...-keun` "tolong"       | arti `-an` per kata                                       |
| `g:ka-an`           | `pola` plus `hafal` | `ka-...-an` "terkena" atau "kelewat"                   | bentuk yang lazim                                         |
| `g:sa-pang-banding` | `pola`              | `sa-`, `pang-...-na`, `leuwih ... ti`                  | tidak ada                                                 |
| `g:jamak-ar`        | `pola` plus `hafal` | sisipan `-ar-` dan alomorfnya                          | kata yang lazim memakainya                                |
| `g:na-nu`           | `pola`              | `-na`, `nu`                                            | tidak ada                                                 |
| `g:penghubung`      | `hafal`             | tidak ada                                              | sepuluh kata hubung dan pasangan lemesnya                 |
| `g:perintah-ajakan` | `pola` plus `hafal` | pembuka plus kata kerja plus penutup                   | `geura`, `cing`, `hayu`, `mangga`, `heula`, `atuh`        |

### 1.3 Aturan pola yang bersumber

Kolom "status" jujur soal apa yang diperiksa sesi ini pada 8 Desember 2026. "Dicek" berarti teks sumbernya dibaca ulang dan aturannya ada di sana. "Tidak dicek ulang" berarti hanya mengandalkan catatan di berkas materi (jurnal dalam bentuk PDF tidak diunduh).

| No  | Pola (id)                                                                  | Aturan                                                                                                                                                                                                                      | Contoh                                                                              | Pengecualian yang harus dihafal                                                                                                                                                                                                                       | Sumber dan status                                                                                                                                                                                                    |
| --- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Urutan kalimat (`g:pola-dasar`)                                            | S-P-O-K seperti bahasa Indonesia; kalimat nominal tidak memakai "adalah", dua frasa diletakkan berdampingan.                                                                                                                | Kuring rék indit ka Bandung isukan.                                                 | Tidak ada yang wajib dihafal. Susunan P-S dengan topik di akhir juga ada.                                                                                                                                                                             | `mamikos-kalimat`: contoh dicek. Penggolongan "SVO" hanya dari kategori Wikipedia Inggris. `furihata-2019`: tidak dicek ulang.                                                                                       |
| 2   | Topik dan komentar (`g:topik-komentar`, `p:teh-vs-mah`)                    | `téh` menandai topik yang sudah diketahui, `mah` menandai kontras atau fokus; keduanya menempel di kanan frasa.                                                                                                             | Ieu téh perkara kadua. / Abdi mah ti Bekasi.                                        | Bukan aturan kaku; artinya dipelajari lewat contoh. `téh` juga berarti "kakak" dan "teh" (`x:ex-teh-kakak`). `téa` penanda pasti.                                                                                                                     | `wisatajabar-mah-teh-tea`: contoh `mah` dan `téa` dicek. `kurniawan-2013`, `furihata-2019`: tidak dicek ulang.                                                                                                       |
| 3   | Kata tanya (`g:kalimat-tanya`)                                             | Kata tanya boleh di awal atau akhir kalimat; pertanyaan ya atau tidak cukup dengan intonasi atau `dupi`/`ari`.                                                                                                              | Badé ka mana? / Sabaraha hargana?                                                   | Sepuluh kata tanya dihafal. `kapan` Sunda berarti "kan", bukan "kapan?" (`p:kapan`).                                                                                                                                                                  | Buku Pamekar SD I dan II (teks lokal): `saha`, `naon`, `iraha`, `di mana`, `ka mana`, `sabaraha`, `kumaha` dipakai di soal. Dicek.                                                                                   |
| 4   | Ingkar (`g:negasi`)                                                        | `teu` atau `henteu` untuk kata kerja dan sifat; `lain` (lemes `sanés`) untuk kata benda; `ulah` atau `tong` "jangan"; `can` (lemes `teu acan`) "belum"; `moal` "tidak akan"; `embung` (lemes `alim`) "tidak mau".           | Abdi teu tiasa dongkap. / Buku abdi mah sanés nu ieu.                               | `lain` dipakai juga untuk mengoreksi kata kerja ("lain dahar, tapi nginum"). Pasangan lemes dihafal.                                                                                                                                                  | `wikipedia-sundanese`, bagian Negation: dicek (teu atau henteu, sanés, moal, alim, can, lain, embung).                                                                                                               |
| 5   | Penanda waktu (`g:aspek`)                                                  | Kata kerja tidak berubah menurut waktu; dipasang kata bantu di depannya: `keur`, `geus`, `rék`, `can`.                                                                                                                      | Manéh geus manggihan konci motor? / Abdi badé wangsul tabuh opat sonten.            | Pasangan lemes (`nuju`, `parantos` atau `atos`, `badé`, `teu acan`) dihafal. `kakara`, `kungsi`, `bakal` belum punya entri di `levels`.                                                                                                               | `mamikos-kalimat`: contoh dicek. Pasangan dari `arifin-2016-undak-usuk`: tidak dicek ulang.                                                                                                                          |
| 6   | Awalan nasal N- (`g:prefiks-nasal`, `g:kuliah-nasal-alomorf`)              | Awal kata dasar menentukan bentuk: `m-` di depan b dan p, `n-` di depan t, `ng-` di depan k dan vokal, `ny-` di depan c dan s, `nga-` di depan b, d, g, h, j, l, m, n, w, y, `nge-` pada kata satu suku kata.               | baca jadi maca, takol jadi nakol, kaca jadi ngaca, sapu jadi nyapu, tik jadi ngetik | **Awalan b tidak selalu m-**: lebih sering `ngab-`. **w** lebih sering `ngaw-` daripada `ng-` (wétan jadi ngétan sebagai sempalan). Kata kerja tanpa N- (`dahar`, `diuk`). Arti N- luas dan dihafal per kata (maca, nyawah, ngopi, ngalér, ngagogog). | `kuliah-wiki-rk-n` (Wikipédia Sunda): tabel dan catatan sempalan dicek. `wikipedia-sundanese`: nga- (termasuk r) dan kata tanpa awalan dicek. **Kedua sumber berbeda pada huruf r, m, n, y** (temuan 3 di bagian 7). |
| 7   | Sisipan -ar- (`g:jamak-ar`, `g:kuliah-rarangken-tengah`)                   | Menambah arti "banyak", disisipkan setelah konsonan pertama. Menjadi `-al-` bila kata dasar berawalan l, berakhiran r, atau punya gugus dengan r. Menjadi awalan `ar-` bila berawalan vokal, dan `ra-` bila satu suku kata. | budak jadi barudak, bageur jadi balageur, asup jadi arasup, cleng jadi racleng      | Kata yang lazim memakai -ar- tidak diberi daftar di sumber mana pun, jadi bentuk lazim (barudak, arulin, dalahar, balageur) dihafal. Ada pengecualian untuk r di awal suku berikutnya (curiga jadi caruriga, bukan caluriga).                         | `kuliah-wiki-rk-ar`, `wikipedia-sundanese` (bagian Plural form): dicek. Buku Pamekar SD VI: `-um-`, `-al-`, `-in-` dicek.                                                                                            |
| 8   | Awalan di- dan ka- (`g:di-ka`)                                             | `di-` tidak berubah bunyi; membentuk pasif (dibaca). `ka-` membentuk pasif tak sengaja (katincak, kagéléng), "bisa di-" (kabawa, karasa), kata benda (kanyaho) dan bilangan tingkat (kahiji, kadua).                        | dibantun ku abdi; tincak jadi katincak                                              | `di-` juga membentuk kata kerja aktif ("memakai": dibaju; digawé, diajar). `di` kata depan ditulis terpisah (di tukangeun imah), awalan `di-` disambung (dituar).                                                                                     | `kuliah-wiki-rk-di`, `kuliah-wiki-rk-ka`: dicek. Pamekar SD VI, bagian "Ngabandingkeun wangun /di/, /ka/": dicek.                                                                                                    |
| 9   | Akhiran -keun, -an, -eun, -na (`g:keun-an-pang`, `g:na-nu`)                | `-keun` seperti `-kan` Indonesia (perintah pasif); `pang-...-keun` "tolong lakukan untuk"; `-na` milik orang ketiga ("-nya"); `-na` menjadi `-ana` setelah `-eun`, `-an`, `-keun` dan `-nana` setelah dua dan éta.          | alungkeun, pangmawakeun, imahna, bawaeunana, duanana                                | `-an` dan `-eun` punya belasan arti (tempat, hasil, "yang akan di-", letak, perasaan orang ketiga); arti dihafal per kata (tulisan, dahareun, hareupeun). `pang-` menjadi `pa-` di depan kata kerja ber-ng- (pangagambarkeun).                        | `kuliah-wiki-rk-keun`, `kuliah-wiki-rk-an`, `kuliah-wiki-rk-eun`, `kuliah-wiki-rk-na`, `kuliah-wiki-rk-pang-keun` (Wikipédia Sunda): dicek.                                                                          |
| 10  | Konfiks ka-...-an (`g:ka-an`)                                              | Kata benda abstrak (kaéndahan), wilayah (kacamatan), "kena tanpa sengaja" (kacopétan, kapeutingan, katiisan, kabeurangan).                                                                                                  | kapeutingan, katiisan, kabeurangan                                                  | Bentuk lazim dihafal. Contoh `kasiangan` di `g:ka-an` tidak ada di sumber; yang ada `kabeurangan` (temuan 2 di bagian 7).                                                                                                                             | `kuliah-wiki-rk-ka-an`: dicek.                                                                                                                                                                                       |
| 11  | Rajékan (`g:kuliah-rajekan`)                                               | Dwipurwa (ulang suku awal): tatajong. Dwimadya (suku tengah): sababaraha. Dwilingga: dwimurni (jalma-jalma) dan dwiréka dengan perubahan vokal (luak-lieuk). Trilingga: tang-ting-tung.                                     | tajong jadi tatajong, sabaraha jadi sababaraha                                      | Arti dwipurwa bisa berubah (tangga jadi tatangga, mobil jadi momobilan). Perubahan vokal dwiréka tidak bisa ditebak. Keduanya dihafal per kata.                                                                                                       | `kuliah-wiki-rajekan` (Wikipédia Sunda): dicek. Pamekar SD VI, bagian "Ngalarapkeun kecap rajékan" (baku jadi babakuna, dupak jadi dudupak): dicek.                                                                  |
| 12  | Arah hormat (`u:uu-r-dua-arah`, `u:uu-r-saha`, `g:kuliah-tatakrama-ragam`) | Ragam dipilih menurut yang berbicara, yang diajak bicara dan yang dibicarakan. Lemes dibagi dua arah: untuk diri sendiri (merendah) dan untuk orang lain (meninggikan). Loma dengan yang akrab; kasar hanya saat marah.     | imah (loma), rorompok (rumahku), bumi (rumahmu); Abdi mios, Bapa angkat             | Kata yang sama untuk dua arah (`u:uu-r-sami-dua-arah`, misalnya minum: ngaleueut untuk kedua arah). Kata netral tanpa pasangan. Pasangan itu sendiri (480 buah).                                                                                      | `wikipedia-sundanese` (rorompok dan bumi): dicek. `kuliah-wiki-tatakrama` (Wikipédia Sunda, Kongres 1988, basa kasar): dicek. Pamekar SD II (mios, angkat): dicek.                                                   |
| 13  | Angka (`v:angka`, `g:sa-pang-banding`)                                     | `sa-` untuk "satu" pada kelipatan (sapuluh, saratus, sarébu); puluhan dengan `puluh`; belasan dengan satu akhiran tetap.                                                                                                    | dua puluh rébu sakilo                                                               | Akhiran belasan: situs memakai `welas`, Wikivoyage memakai `belas` (tilu belas). 11 `sabelas`, 12 `dua belas` atau `dua balas`. Bentuk 21 sampai 29 (`salikur`, `dua likur`, `salawe`) hanya ada di satu sumber.                                      | `wikivoyage-sunda`: dicek (belas, likur). `v:angka` mencatat `welas` dari pengetahuan umum. **Status: tentatif sampai ada sumber kedua** (temuan 1).                                                                 |
| 14  | Perintah dan ajakan (`g:perintah-ajakan`)                                  | Pembuka (`geura`, `cing`, `hayu`, `mangga`, `pék`) plus kata kerja plus penutup (`heula`, `atuh`); pasif `di-` terasa lebih sopan.                                                                                          | Geura mandi atuh. / Mangga calik heula. / Hayu atuh urang dahar bareng!             | Set pembuka dihafal.                                                                                                                                                                                                                                  | `mamikos-kalimat`: semua contoh dicek.                                                                                                                                                                               |
| 15  | Ejaan dan bunyi (`g:kuliah-vokal`)                                         | Tujuh vokal: a, i, u, é /ɛ/, e /ə/, eu, o /ɔ/. Huruf é, e dan eu dibedakan dalam tulisan.                                                                                                                                   | é dalam "kasép", eu dalam "teuing"                                                  | Ejaan tiap kata (é atau e) dihafal. Lambang IPA untuk eu berbeda antarsumber (/ɤ/ dan /ɨ/ karena variasi dialek).                                                                                                                                     | `wikipedia-id-bahasa-sunda` dan `wikipedia-sundanese`: dicek.                                                                                                                                                        |

### 1.4 Pola yang tetap punya pengecualian: ringkasan

Tiga golongan, supaya pelajar tahu seberapa berat hafalannya:

- **Hampir teratur** (pengecualian sedikit, cukup satu kotak): `g:prefiks-nasal` (b, w, kata tanpa awalan), `g:di-ka`, `g:jamak-ar`, `g:na-nu`.
- **Aturan membantu mengenali, tetapi bentuk dan arti dihafal per kata**: `-an`, `-eun`, `ka-...-an`, `dwipurwa` yang mengubah arti, `-ar-` pada kata tertentu, N- yang berarti beda-beda.
- **Aturan hanya untuk arah, pasangannya dihafal**: undak-usuk. `u:uu-r-dua-arah` dan kawan-kawannya mengatur kapan memakai kata lemes untuk diri sendiri atau orang lain; kata mana yang menggantikannya datang dari tabel pasangan.

### 1.5 Aturan mengganti kata saat beralih ke lemes

Ini bagian yang paling sering ditanya, jadi dirinci. Empat langkah, dari yang berpola ke yang dihafal:

1. **Tentukan arah** (pola): siapa subjek kata itu? Diri sendiri menjadi lemes untuk diri sendiri, lawan bicara atau orang ketiga yang dihormati menjadi lemes untuk orang lain (`u:uu-r-dua-arah`, `u:uu-r-jalma-katilu`). Kata hormat tidak dipakai untuk diri sendiri (`u:uu-r-tuang-neda`).
2. **Ganti kata ganti dan sebutan** (pola plus hafal): `u:uu-r-kecap-sulur`, `u:uu-r-sesebutan`. Daftar kata ganti dihafal; menggantinya dengan sebutan keluarga adalah pola.
3. **Ganti kata kerja, sifat dan kata benda yang punya pasangan** (hafal): tabel pasangan di `levels.ts` dan `undak-usuk/kamus-*.ts`. Kata netral (banyak kata) tidak berubah.
4. **Ganti kata tugas** (hafal, himpunan kecil): `u:uu-r-pananya-negasi`, `u:uu-r-partikel` (`teu` jadi `teu aya` untuk "tidak ada", `can` jadi `teu acan`, `rék` jadi `badé`).

Satu kalimat latihan: _Kuring geus dahar_ (loma) menjadi _Abdi parantos neda_ (kepada orang yang dihormati) dan _Bapa parantos tuang_ (membicarakan Bapa). Kalimat ini disusun untuk penjelasan, bukan kutipan; pasangan katanya dari `l:saya,sudah,makan`.

## 2. Urutan berdasarkan kegunaan

### 2.1 Dasar pertimbangan

Pencarian data frekuensi kata bahasa Sunda tidak menemukan daftar yang bisa dipakai (Wiktionary tidak punya daftar frekuensi Sunda; korpus lain belum diperiksa). Jadi urutan di bawah **pertimbangan sendiri**, diperiksa silang dengan tiga hal:

1. **Urutan buku ajar.** Pamekar SD Kelas I (teks lokal, daftar isi): merawat diri, kegemaran, kegiatan, keluarga, pengalaman (kata tanya dan tempat), lingkungan, sato dan tatangkalan, kajadian alam. Pamekar SD II memuat "Ngalemeskeun kecap" dan "Ngalarapkeun undak usuk basa". Buku itu untuk anak penutur asli, jadi dipakai sebagai tanda topik mana dianggap pokok, bukan urutan pelajar dewasa.
2. **Urutan buku frasa.** `wikivoyage-sunda` (dibaca ulang 8 Desember 2026) berurutan: panduan bunyi, dasar (salam dan sopan santun), masalah, angka, waktu (jam, hari, bulan), warna, transportasi dan arah, penginapan, uang, makan, belanja.
3. **Hitungan internal.** Saya menghitung token di semua dialog dan latihan situs ini (496 baris, 2.748 token). Hitungan ini **bukan** frekuensi bahasa sebenarnya: dialognya disusun dari sumber web, dan 13 dari 23 dialog adalah dialog undak-usuk (keluarga dan orang tua), jadi condong ke lemes. Dipakai hanya sebagai pemeriksaan kewajaran.

| Pengamatan dari 496 baris dialog dan latihan                                                                                             | Dipakai untuk                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `mah` muncul 105 kali, `téh` 19, `atuh` 19, `wé` dan `waé` 25, `nya` 39, `pisan` 12                                                      | partikel inti di D04, sebelum angka dan keluarga     |
| `abdi` 97, `kuring` 29, `urang` 13; sapaan `Bapa` 41, `Mamah` 34, `Ibu` 28 (dihitung dari `Bu`), `Kang` 24                               | kata ganti dan sapaan di D02                         |
| `teu` 41, `geus` 54, `parantos` 24, `badé` 29, `rék` 27, `nuju` 16, `can` 17, `ulah` 14                                                  | ingkar dan penanda waktu di D05                      |
| Hanya di 10 dialog dasar dan 20 latihan dasar (725 token): `mah` 17, `téh` 15, `nya` 19, `atuh` 10, `mangga` 11, `abdi` 12, `kuring` 11  | tetap partikel inti dulu                             |
| Dari 68 pasangan `levels`, 13 tidak muncul di dialog mana pun; pasangan yang paling sering: saya, sudah, akan, makan, silakan, ya, tidak | `saya`, `sudah`, `akan`, `makan` masuk D02, D05, D08 |

### 2.2 Urutan yang dipilih dan alasannya

1. **D01 sapaan.** Setiap pertemuan dimulai dari sana; semua butirnya paket hafalan, tanpa tata bahasa.
2. **D02 kata ganti dan arah hormat.** Bukan kosakata paling sering, tetapi salah arah adalah kesalahan klasik pemula; pelajar harus tahu aturannya sebelum belajar kata kerja lemes.
3. **D03 kata tanya.** Agar bisa memahami "Badé ka mana?" dan "Nuju naon?", sapaan yang sebenarnya pertanyaan.
4. **D04 partikel inti.** Ada di hampir setiap kalimat dialog; tanpa ini kalimat tampak tidak dikenali meski semua katanya dihafal.
5. **D05 ingkar dan waktu kata kerja.** Menolak dan menyebut sudah atau belum dibutuhkan setiap hari.
6. **D06 angka dan harga**, **D07 keluarga**, **D08 lima pasangan kata kerja** (makan, tidur, pergi, datang, pulang), **D09 tempat dan arah**, **D10 waktu**, **D11 kata kerja harian dan awalan**, **D12 perintah, ajakan, ulangan.**
7. Sesudahnya (D13 ke atas) kosakata tematik, partikel lanjut, kalimat majemuk, telepon, silaturahmi, babasan dan undak-usuk intensif.

Satu pertimbangan yang bisa dibantah: dialog D01 hampir seluruhnya lemes, sedangkan D03 dan D04 memuat dialog loma. Pelajar mendengar keduanya sejak awal agar tidak mengira lemes adalah satu-satunya bentuk.

## 3. Jalur

### 3.1 Struktur

- **Tahap** (`Level`): `dasar`, `sd`, `smp`, `sma`, `kuliah`, sama dengan `LEVELS` yang sudah dipakai di situs.
- **Beban per pelajaran** (asumsi, bukan hasil penelitian; ditanyakan ke user): 10 sampai 16 butir `hafal` baru, 1 sampai 3 blok `pola`, 1 sampai 2 dialog, 3 sampai 8 latihan; kira-kira 20 sampai 30 menit.
- **Ulasan berkala.** Di awal setiap pelajaran ada lima butir dari pelajaran sebelumnya dan tiga dari tiga pelajaran sebelumnya (`reviewFrom`). D04, D08 dan D12 ditutup dengan ulangan gabungan empat pelajaran. Butir hafalan lalu masuk antrean kotak Leitner (bagian 5.5).
- **Prasyarat** satu arah ke pelajaran yang lebih awal; D01 tidak punya.
- Pelajaran tahap sekolah (S, M, A) dan kuliah (K) mensyaratkan D12, kecuali dicatat lain.

### 3.2 Peta ringkas

| Kode                                           | Judul                                          | Bisa ...                                                                                     |
| ---------------------------------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------- |
| D01                                            | Sapaan dan sopan santun                        | menyapa, berterima kasih, meminta maaf dan permisi, menjawab sapaan                          |
| D02                                            | Abdi atau kuring: kata ganti dan arah hormat   | memilih kata ganti dan tidak memakai kata hormat untuk diri sendiri                          |
| D03                                            | Naon, saha, ka mana: kata tanya dan perkenalan | menanyakan dan menjawab nama, asal, tujuan, kegiatan                                         |
| D04                                            | Téh, mah, atuh: partikel inti                  | memahami `téh` dan `mah`, membalas dengan `atuh`, `wé`, `nya`, `pisan`, `euy`                |
| D05                                            | Teu, lain, can, geus: ingkar dan waktu         | menolak, menyangkal, dan menyebut sudah, belum, sedang, akan                                 |
| D06                                            | Angka, harga, dan pasar                        | memahami harga, menanyakan dan menawar                                                       |
| D07                                            | Keluarga dan cara memanggil                    | menyebut dan memanggil anggota keluarga, memakai `pun` dan `tuang` dengan benar              |
| D08                                            | Dahar, saré, indit: pasangan kata kerja        | bercakap dengan orang tua tentang makan, tidur, pergi, datang, pulang dengan arah yang benar |
| D09                                            | Tempat dan arah                                | bertanya dan memahami arah jalan                                                             |
| D10                                            | Waktu                                          | menyebut dan memahami kapan, hari ini, kemarin, besok, jam                                   |
| D11                                            | Kegiatan harian dan awalan                     | mengenali kata dasar di balik `N-` dan `di-`, memakai 14 kata kerja harian                   |
| D12                                            | Perintah, ajakan, ulangan                      | mengajak, menyuruh halus, meminta tolong, dan mengikuti satu percakapan utuh                 |
| D13 sampai D22                                 | lihat 3.4                                      | garis besar                                                                                  |
| S01 sampai S10                                 | lihat 3.5                                      | garis besar                                                                                  |
| M01 sampai M06, A01 sampai A08, K01 sampai K07 | lihat 3.5                                      | garis besar                                                                                  |

### 3.3 Dasar D01 sampai D12 (rinci)

Pada tiap pelajaran: **Hafal** adalah butir baru yang dihafal; **Pelengkap** adalah bentuk lain dari butir yang sama (tidak dihitung butir baru); **Pola** adalah blok `pola`; **Ulasan** menunjuk pelajaran yang diulas.

#### D01 Sapaan dan sopan santun

- **Bisa**: menyapa menurut waktu; menjawab "Kumaha damang?"; berterima kasih dan membalasnya; meminta maaf dan permisi; menjawab `Sampurasun` dengan `Rampés` dan `Punten` dengan `Mangga`; membaca é, e, eu dengan benar.
- **Prasyarat**: tidak ada.
- **Hafal (14)**: `v:sapaan/Sampurasun | Rampés | Wilujeng énjing | Wilujeng siang | Wilujeng sonten | Wilujeng wengi | Kumaha damang? | Pangéstu | Hatur nuhun | Sami-sami | Punten | Mangga | Hapunten | Muhun / Sumuhun`.
- **Pelengkap**: `l:sehat,silakan,maaf,ya` (bentuk loma dan lemes untuk butir yang sama).
- **Pola**: `g:kuliah-vokal` (cara membaca é, e, eu; baris 15 di tabel 1.3). Pola ini ringan dan hanya pengenalan.
- **Dialog**: `d:tetangga,bertamu`.
- **Latihan**: `x:ex-damang,ex-sampurasun,ex-punten,uu-x-sampurasun`.
- **Ulasan**: tidak ada.
- **Catatan**: semua butirnya lemes. Itu disengaja: sapaan kepada orang yang dikenal atau tidak dikenal memakai lemes.

#### D02 Abdi atau kuring: kata ganti dan arah hormat

- **Bisa**: memilih kata ganti diri dan lawan bicara menurut kedekatan; memanggil orang dengan sebutan, bukan "kamu"; tidak memakai kata hormat untuk diri sendiri.
- **Prasyarat**: D01.
- **Hafal (10)**: `l:saya,kamu,dia,mereka` (empat pasang), `v:keluarga/akang / aa | tétéh / téh | ujang / jang | enéng / néng`, `v:uu-k-sapaan/Bapa / Bapak / Pa | Ibu / Bu`.
- **Kenal (2)**: `v:gaul-kasar/aing | sia` (kasar; dikenali, tidak dipakai).
- **Pola**: `u:uu-r-dua-arah,uu-r-kecap-sulur,uu-r-saha` (baris 12 di tabel 1.3).
- **Dialog**: `d:kenalan,tetangga` (dibaca berdampingan: loma dan lemes).
- **Latihan**: `x:ex-teh-kakak,ex-ari,uu-x-hidep,uu-x-lanceuk`.
- **Ulasan**: D01 (lima sapaan).

#### D03 Naon, saha, ka mana: kata tanya dan perkenalan

- **Bisa**: menanyakan dan menjawab nama, asal dan tujuan; memahami "Badé ka mana?", "Nuju naon?", "Ti mana?".
- **Prasyarat**: D01, D02.
- **Hafal (15)**: sepuluh kata tanya dari `g:kalimat-tanya` (naon, saha, iraha, di mana, ka mana, ti mana, kumaha, sabaraha, naha atau kunaon, mana; sampai celah G1 ditutup; `sabaraha` dan `iraha` juga ada di `v:angka/sabaraha` dan `v:waktu/iraha`), `v:sapaan/Badé ka mana? | Aya naon?`, `l:nama,tahu,benar`.
- **Pola**: `g:pola-dasar,kalimat-tanya` (baris 1 dan 3 di tabel 1.3).
- **Dialog**: `d:kenalan,telepon`.
- **Latihan**: `x:ex-angkat,ex-nuju-naon,uu-x-wasta,uu-x-terang`.
- **Ulasan**: D02 (kata ganti), D01.

#### D04 Téh, mah, atuh: partikel inti

- **Bisa**: mengenali `téh` dan `mah` dan tahu bahwa keduanya bukan "teh" atau "mah" Indonesia; membalas dengan `atuh`, `wé`, `nya`, `pisan`, `euy`.
- **Prasyarat**: D02, D03.
- **Hafal (8)**: `p:teh,mah,atuh,we-wae,nya-tag,nya-awal,pisan,euy`.
- **Pola**: `g:topik-komentar` dan `p:teh-vs-mah` (baris 2 di tabel 1.3).
- **Dialog**: `d:makan-teman,ojek`.
- **Latihan**: `x:ex-ieu-teh,ex-mah-koreksi,ex-euy` (hanya tiga; celah G4).
- **Ulasan**: ulangan gabungan D01 sampai D04, lima butir per pelajaran.

#### D05 Teu, lain, can, geus: ingkar dan waktu kata kerja

- **Bisa**: menolak dan menyangkal; membedakan `teu` dan `lain`; menyebut sudah, belum, sedang, akan.
- **Prasyarat**: D02.
- **Hafal (12)**: `l:tidak,bukan,tidak-mau,ada,tidak-ada,sudah,belum,sedang,akan,ingin,bisa,harus`.
- **Pola**: `g:negasi,aspek` dan `u:uu-r-pananya-negasi` (baris 4 dan 5 di tabel 1.3).
- **Dialog**: `d:izin-maaf,makan-teman`.
- **Latihan**: `x:ex-ulah,ex-aya,uu-x-hoyong`.
- **Ulasan**: D04 (partikel), D02.

#### D06 Angka, harga, dan pasar

- **Bisa**: memahami dan menyebut angka sampai ribuan; menanyakan harga; menawar.
- **Prasyarat**: D03, D04.
- **Hafal (16)**: `v:angka/hiji | dua | tilu | opat | lima | genep | tujuh | dalapan | salapan | sapuluh | saratus | sarébu | sabaraha`, `l:mahal,murah,beli`.
- **Pola**: belasan, puluhan, `sa-` (`v:angka/sabelas | dua belas | tilu welas | lima welas | dua puluh | dua puluh rébu` sebagai contoh) dan `g:sa-pang-banding` (baris 13 di tabel 1.3; **tentatif**, lihat temuan 1).
- **Dialog**: `d:pasar,ojek`.
- **Latihan**: `x:ex-sabaraha,uu-x-meser,uu-x-ngagaleuh`.
- **Ulasan**: D05, D03.

#### D07 Keluarga dan cara memanggil

- **Bisa**: menyebut anggota keluarga inti dan keluarga besar; memanggil dengan sapaan yang pantas; memakai `pun` untuk keluarga sendiri dan `tuang` untuk keluarga orang lain.
- **Prasyarat**: D02.
- **Hafal (14)**: `v:keluarga/bapa | indung | aki | nini | lanceuk | adi | salaki | pamajikan | budak | incu`, `v:uu-k-inti/kolot`, `v:uu-k-kulawarga-gede/uwa | paman / emang | bibi`.
- **Pelengkap**: `l:ibu,anak,istri,umur`.
- **Pola**: `u:uu-r-kulawarga,uu-r-sesebutan,uu-r-pun-tuang`.
- **Dialog**: `d:uu-d-tatangga-sepuh,uu-d-adi-lanceuk`.
- **Latihan**: `x:uu-x-pun-anak,uu-x-pun-biang,uu-x-tuang-putra,uu-x-salaki-mitoha,uu-x-sepuh`.
- **Ulasan**: D06, D04.

#### D08 Dahar, saré, indit: pasangan kata kerja untuk keluarga

- **Bisa**: bercakap dengan orang tua dan kerabat tentang makan, minum, tidur, bangun, pergi, datang, pulang dengan arah yang benar; menanyakan hal yang sama kepada orang lain tanpa salah arah.
- **Prasyarat**: D02, D07.
- **Hafal (10)**: `l:makan,minum,tidur,bangun,pergi,datang,pulang,rumah,duduk,masuk`.
- **Pola**: `u:uu-r-tuang-neda,uu-r-sami-dua-arah,uu-r-jalma-katilu` (baris 12 di tabel 1.3).
- **Dialog**: `d:uu-d-anak-mamah-isuk,uu-d-bapa-anak-peuting`.
- **Latihan**: `x:uu-x-neda-ka-mamah,uu-x-tuang-ka-bapa,uu-x-wangsul,uu-x-bapa-mulih,uu-x-mondok-kulem,uu-x-hudang,uu-x-mios,uu-x-dongkap,ex-tuang`.
- **Ulasan**: ulangan gabungan D05 sampai D08.

#### D09 Tempat dan arah

- **Bisa**: bertanya dan memahami arah ("lempeng waé, mengkol ka kénca"); menyebut tempat umum dan jarak.
- **Prasyarat**: D03, D08.
- **Hafal (15)**: `v:tempat/pasar | warung | sakola | jalan | di dieu | di dinya | di ditu | hareup | tukang | kénca | katuhu | deukeut | jauh`, `l:ikut,bawa`.
- **Pola**: `g:na-nu` dan ulang `g:kalimat-tanya` untuk `di mana`, `ka mana`, `ti mana`.
- **Dialog**: `d:tanya-jalan`.
- **Latihan**: `x:ex-tanya-jalan,uu-x-ngiring,uu-x-bantun`.
- **Ulasan**: D08 (lima pasang), D06.
- **Catatan**: `lempeng`, `mengkol`, `parapatan` ada di dialog tetapi belum di tema kosakata (celah G6).

#### D10 Waktu

- **Bisa**: menyebut kapan (tadi, hari ini, besok, lusa), bagian hari dan jam; menunggu dan sebentar; mengingat dan lupa.
- **Prasyarat**: D05, D06.
- **Hafal (14)**: `v:waktu/ayeuna | kamari | isukan | pagéto | beurang | soré | peuting | engké | tadi | jam / tabuh`, `l:sebentar,tunggu,lupa,ingat`.
- **Pola**: `g:aspek` (kembali, ditambah `kakara`, `kungsi`, `bakal`) dan pola "tabuh plus angka plus bagian hari" (contoh: tabuh opat sonten, `mamikos-kalimat`).
- **Dialog**: `d:telepon,whatsapp`.
- **Latihan**: `x:ex-ketang,uu-x-hilap,uu-x-ka-mamah-sambeang`.
- **Ulasan**: D09, D06 (angka).

#### D11 Kegiatan harian dan awalan

- **Bisa**: mengenali kata dasar di balik kata berawalan `N-` (nyokot dari cokot), mengenali `di-` pasif, dan memakai 14 kata kerja harian.
- **Prasyarat**: D08, D10.
- **Hafal (14)**: `l:lihat,dengar,beri,baca,tulis,kerja,minta,punya`, `v:kata-kerja/ulin | diajar | nyieun | lumpat | nangtung | leumpang`.
- **Pola**: `g:prefiks-nasal,di-ka` dan rincian `g:kuliah-nasal-alomorf` (baris 6 dan 8 di tabel 1.3). Kotak "Hafalkan pengecualiannya": awalan b dan w, kata kerja tanpa N-, `di-` pada kata kerja aktif.
- **Dialog**: `d:whatsapp,makan-teman` (cari bentuk aktif dan pasif: ngajemput dan dijemput).
- **Latihan**: `x:uu-x-ka-mamah-gaduh,uu-x-nyuhunkeun-hapunten`. Belum ada latihan yang mengubah bentuk kata (celah G4).
- **Ulasan**: D10, D08.

#### D12 Perintah, ajakan, ulangan

- **Bisa**: mengajak, menyuruh dengan halus, meminta tolong, menerima atau menolak ajakan; mengikuti satu percakapan utuh yang memakai butir D01 sampai D11.
- **Prasyarat**: D04, D11.
- **Hafal (13)**: `p:hayu,sok,heula,cing,deui,oge,geuning,da,kapan`, `l:dengan,tanya,bicara,katanya`.
- **Pola**: `g:perintah-ajakan,keun-an-pang` (baris 9 dan 14 di tabel 1.3).
- **Dialog**: `d:bertamu,whatsapp` (bacaan utuh sebagai ujian: tanpa petunjuk).
- **Latihan**: `x:ex-hayu,ex-sok,ex-geuning,ex-kapan`.
- **Ulasan**: ulangan gabungan D01 sampai D12, 20 butir acak.

### 3.4 Dasar D13 sampai D22 (garis besar)

| Kode | Judul                           | Hafal                                                                                          | Pola                                 | Dialog dan latihan                                                                                                       |
| ---- | ------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| D13  | Makanan, rasa, dan warung makan | `v:makanan`, `v:alam-rasa-bau`, `l:jual,banyak,kecil,besar`                                    | `g:sa-pang-banding`                  | dialog baru (G7)                                                                                                         |
| D14  | Tubuh, sehat dan sakit          | `v:tubuh`, `l:tangan,kepala,mandi,sakit`                                                       | `g:jamak-ar`                         | dialog baru (periksa ke dokter)                                                                                          |
| D15  | Perasaan dan seruan             | `v:perasaan`, `v:gaul-emosi`, `p:seruan,ketang`                                                | tidak ada                            | `x:ex-euy` diulang, latihan baru                                                                                         |
| D16  | Sifat dan perbandingan          | `v:kata-sifat`, `l:susah`, `p:teuing,meureun`                                                  | `g:sa-pang-banding`                  | latihan baru                                                                                                             |
| D17  | Partikel lanjut                 | `p:ari,lah,heg-tuluy,tea`                                                                      | `g:topik-komentar` (`téa`)           | `x:ex-ari` diulang, latihan baru                                                                                         |
| D18  | Alasan dan kalimat majemuk      | `g:penghubung` (daftar)                                                                        | `g:penghubung`                       | latihan baru                                                                                                             |
| D19  | Telepon dan chat                | `v:gaul-chat`, `v:gaul-singkatan` (`kenal`)                                                    | `u:uu-r-wa-telepon`                  | `d:telepon,whatsapp,uu-d-nelepon-mamah`                                                                                  |
| D20  | Silaturahmi, mertua, Lebaran    | `v:uu-k-pancakaki`, `l:meninggal`                                                              | `u:uu-r-pasangan-mitoha,uu-r-campur` | `d:uu-d-minantu-mitoha,uu-d-lebaran-ua,uu-d-tamu-imah-kolot,uu-d-wanohkeun-kabogoh,uu-d-salaki-pamajikan,uu-d-incu-nini` |
| D21  | Babasan dan paribasa harian     | 15 sampai 20 butir dari `babasan.ts` yang dipilih setelah ditinjau (misalnya `b:bp-amis-budi`) | tidak ada                            | latihan baru                                                                                                             |
| D22  | Undak-usuk intensif             | 20 pasangan per blok dari `uuVerbLevels` dan `uuOtherLevels`, urut kegunaan (celah G2)         | `u:uu-r-ragam-kecap,uu-r-kasalahan`  | `d:uu-d-ngabejaan-gering,uu-d-rapat-kulawarga`                                                                           |

Tema utuh di kolom "Hafal" dipecah menjadi 10 sampai 16 butir per pelajaran saat datanya ditulis; tabel hanya menyebut tema sumbernya.

### 3.5 Tahap sekolah dan kuliah (garis besar)

Kurikulum SD, SMP, SMA di situs mengikuti KI/KD dan buku Pamekar untuk penutur asli (`docs/research/jenjang/sekolah.md`): isinya membaca, menulis, sastra, dan tema sekolah. Untuk pelajar kita, nilainya ada di (a) kosakata tematik dan (b) teks yang bisa dibaca. Karena itu tahap ini **tidak dikejar berurutan oleh unit kurikulum**, melainkan dikelompokkan menjadi pelajaran bertema. Setiap unit tetap dikaitkan ke satu pelajaran (45, 21, 22 dan 12 unit; pemeriksaan otomatis memastikan tak ada yang tertinggal).

#### SD

| Kode | Judul                            | Unit                                                                      | Kosakata dan pola                                                         |
| ---- | -------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| S01  | Diri, badan, kesehatan           | `k:sd-u-i-1,sd-u-ii-5,sd-u-v-4,sd-u-vi-6,sd-u-iii-5`                      | `v:tubuh,sd-istilah`                                                      |
| S02  | Keluarga, rumah, kegiatan harian | `k:sd-u-i-2,sd-u-i-3,sd-u-i-4,sd-u-ii-3,sd-u-iv-8,sd-u-i-6`               | `v:kata-kerja,uu-k-inti,tempat`                                           |
| S03  | Hewan                            | `k:sd-u-i-7,sd-u-ii-7,sd-u-iii-1,sd-u-iv-3,sd-u-vi-1`                     | `v:alam-sato,alam-anak-sato,alam-sora-sato,alam-manuk-serangga,alam-lauk` |
| S04  | Tumbuhan, buah, makanan          | `k:sd-u-ii-2,sd-u-v-6,sd-u-v-7`                                           | `v:alam-tutuwuhan,alam-bungbuahan,alam-sayuran-bungbu,makanan`            |
| S05  | Cuaca, musim, alam               | `k:sd-u-i-8,sd-u-ii-6,sd-u-iii-3,sd-u-iv-6,sd-u-v-2`                      | `v:alam-cuaca-usum,alam-bentang,alam-wanci,alam-warna`                    |
| S06  | Pengalaman dan cerita            | `k:sd-u-i-5,sd-u-ii-4,sd-u-iii-2`                                         | `g:aspek,penghubung`, `v:waktu,perasaan`                                  |
| S07  | Hidup rukun dan perilaku         | `k:sd-u-ii-1,sd-u-ii-8,sd-u-iii-4,sd-u-iii-6,sd-u-iii-8,sd-u-iv-1`        | `g:negasi,perintah-ajakan`, `v:perasaan,kata-sifat`                       |
| S08  | Permainan, kawih, pupuh          | `k:sd-u-v-1,sd-u-v-3`                                                     | `v:ant-pagawean-lanjutan,sd-istilah` (`kenal`)                            |
| S09  | Pekerjaan, hemat, bangsa         | `k:sd-u-iii-7,sd-u-iv-2,sd-u-iv-4,sd-u-iv-7,sd-u-v-5,sd-u-vi-4,sd-u-vi-5` | `g:penghubung,kalimat-tanya`                                              |
| S10  | Tokoh dan pembentukan kata       | `k:sd-u-iv-5,sd-u-vi-2,sd-u-vi-3`                                         | `g:jamak-ar,kuliah-rarangken-tengah,kuliah-rajekan,di-ka`                 |

#### SMP

| Kode | Judul                        | Unit                                                               | Kosakata dan pola                                                                              |
| ---- | ---------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| M01  | Percakapan dan memandu acara | `k:smp-u-vii-1,smp-u-viii-5,smp-u-ix-1`                            | `v:uu-k-sapaan,smp-istilah`, `g:perintah-ajakan`                                               |
| M02  | Pengalaman dan laporan       | `k:smp-u-vii-4,smp-u-vii-8,smp-u-viii-7`                           | `g:aspek,penghubung`, `v:waktu,tempat`                                                         |
| M03  | Permainan, iklan, berita     | `k:smp-u-vii-2,smp-u-vii-3,smp-u-viii-2`                           | `g:kuliah-kalimah-pasif,di-ka,negasi`                                                          |
| M04  | Cerita dan sastra prosa      | `k:smp-u-vii-5,smp-u-viii-8,smp-u-ix-4,smp-u-ix-5`                 | `v:smp-istilah,alam-bentang` (`kenal`)                                                         |
| M05  | Puisi dan lagu               | `k:smp-u-vii-6,smp-u-vii-7,smp-u-viii-1,smp-u-viii-3,smp-u-viii-4` | `v:smp-istilah` (`kenal`)                                                                      |
| M06  | Budaya dan kekayaan bahasa   | `k:smp-u-viii-6,smp-u-ix-2,smp-u-ix-3`                             | `v:gaul-chat,gaul-kecap,gaul-singkatan`, `b:bp-amis-budi`, `g:kuliah-kalimah-salancar-ngantet` |

#### SMA

Unit SMA mengikuti judul bab buku (KI/KD resmi belum ada; lihat `docs/research/bahan-lokal.md`).

| Kode | Judul                           | Unit                                                       | Kosakata dan pola                                             |
| ---- | ------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------- |
| A01  | Biantara dan pemandu acara      | `k:sma-u-x-1,sma-u-xii-5`                                  | `v:uu-k-sapaan,sma-istilah`                                   |
| A02  | Paguneman, wawancara, tatakrama | `k:sma-u-x-2,sma-u-xi-7`                                   | `g:kuliah-tatakrama-ragam,kuliah-kecap-gaganti,kalimat-tanya` |
| A03  | Biografi dan artikel            | `k:sma-u-x-3,sma-u-xi-6,sma-u-xii-3,sma-u-xi-8`            | `g:kuliah-kalimah-salancar-ngantet,kuliah-frasa,penghubung`   |
| A04  | Aksara Sunda                    | `k:sma-u-x-4`                                              | `v:kuliah-istilah-aksara`, `g:kuliah-vokal`                   |
| A05  | Dongéng, wayang, carpon, novel  | `k:sma-u-x-5,sma-u-x-6,sma-u-x-7,sma-u-xi-4,sma-u-xii-2`   | `v:sma-istilah` (`kenal`)                                     |
| A06  | Puisi dan tembang               | `k:sma-u-x-8,sma-u-xi-1,sma-u-xi-2,sma-u-xi-3,sma-u-xii-1` | `v:sma-istilah,kuliah-istilah-sastra` (`kenal`)               |
| A07  | Pakeman basa dan tarjamahan     | `k:sma-u-xi-5,sma-u-xii-4`                                 | `g:kuliah-harti,kuliah-warna-kecap`, `b:bp-amis-daging`       |
| A08  | Drama                           | `k:sma-u-xii-6`                                            | `v:sma-istilah`                                               |

#### Kuliah

Tahap kuliah berisi metabahasa linguistik Sunda. Untuk tujuan situs ini nilainya: memberi nama dan aturan pada pola yang sudah dipakai di Dasar. **Semua pelajaran kuliah menunggu tugas `verif-kuliah`** karena `kuliah.ts` belum diverifikasi penuh. Pola yang saya cek langsung ke Wikipédia Sunda di bagian 1.3 (N-, -ar-, di-, ka-, -um-, -in-, -an, -eun, -keun, -na, ka-...-an, pang-...-keun, rajékan, tatakrama) cocok dengan ringkasannya di `kuliah.ts`; selebihnya (sintaksis, semantik, dialek, sosiolinguistik) tidak saya periksa.

| Kode | Judul                         | Unit                                                      | Pola                                                                                                                                                                  |
| ---- | ----------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| K01  | Bunyi dan aksara              | `k:kuliah-u-tata-sora,kuliah-u-aksara`                    | `g:kuliah-vokal,kuliah-konsonan-engang,kuliah-nasal-alomorf`                                                                                                          |
| K02  | Pembentukan kata              | `k:kuliah-u-morfologi,kuliah-u-warna-kecap`               | `g:kuliah-rarangken-hareup,kuliah-rarangken-tengah,kuliah-rarangken-tukang,kuliah-rarangken-barung,kuliah-rajekan,kuliah-kantetan,kuliah-wancahan,kuliah-warna-kecap` |
| K03  | Kalimat                       | `k:kuliah-u-sintaksis`                                    | `g:kuliah-frasa,kuliah-klausa,kuliah-kalimah-salancar-ngantet,kuliah-kalimah-fungsi,kuliah-kalimah-pasif`                                                             |
| K04  | Makna dan kamus               | `k:kuliah-u-semantik,kuliah-u-leksikografi`               | `g:kuliah-harti`                                                                                                                                                      |
| K05  | Tatakrama dan sosiolinguistik | `k:kuliah-u-tatakrama-pragmatik,kuliah-u-sosiolinguistik` | `g:kuliah-tatakrama-ragam,kuliah-kecap-gaganti`                                                                                                                       |
| K06  | Dialek                        | `k:kuliah-u-dialektologi`                                 | `g:kuliah-dialek`                                                                                                                                                     |
| K07  | Sastra buhun dan wacana       | `k:kuliah-u-sastra-buhun,kuliah-u-wacana-rineka-basa`     | `v:kuliah-istilah-sastra,kuliah-istilah-kalimah-harti`                                                                                                                |

### 3.6 Peta 68 pasangan `levels` ke pelajaran

Setiap pasangan dari `levels.ts` ditempatkan tepat satu kali (diperiksa otomatis). Pasangan dari `kamus-pagawean.ts` dan `kamus-lain.ts` (412 pasangan) masuk D22 dan seterusnya; urutannya menunggu data kegunaan (celah G2).

| Pelajaran | Pasangan                                                                         |
| --------- | -------------------------------------------------------------------------------- |
| D01       | `l:sehat,silakan,maaf,ya`                                                        |
| D02       | `l:saya,kamu,dia,mereka`                                                         |
| D03       | `l:nama,benar,tahu`                                                              |
| D05       | `l:tidak,bukan,tidak-mau,ada,tidak-ada,sudah,belum,sedang,akan,ingin,bisa,harus` |
| D06       | `l:mahal,murah,beli`                                                             |
| D07       | `l:ibu,anak,istri,umur`                                                          |
| D08       | `l:makan,minum,tidur,bangun,pergi,datang,pulang,rumah,duduk,masuk`               |
| D09       | `l:ikut,bawa`                                                                    |
| D10       | `l:sebentar,tunggu,lupa,ingat`                                                   |
| D11       | `l:lihat,dengar,beri,baca,tulis,kerja,minta,punya`                               |
| D12       | `l:dengan,tanya,bicara,katanya`                                                  |
| D13       | `l:jual,banyak,kecil,besar`                                                      |
| D14       | `l:tangan,kepala,mandi,sakit`                                                    |
| D16       | `l:susah`                                                                        |
| D20       | `l:meninggal`                                                                    |

## 4. Celah materi

Daftar ini menjadi bahan tugas baru (`sapopoe` sudah di antrean sebagai tugas 7 dan memakai G3 dan G6).

| No  | Celah                                                                                                                                                                                                                                                                   | Dibutuhkan di                | Usulan                                                                                                                                                                                                                                |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| G1  | **Kata tanya dan kata ganti penunjuk** belum jadi tema kosakata (hanya terselip di penjelasan `g:kalimat-tanya` dan `g:kuliah-kecap-gaganti`): naon, saha, iraha, di mana, ka mana, ti mana, kumaha, sabaraha, naha, mana; ieu, éta, itu; dieu, dinya, ditu; kieu, kitu | D02, D03, D09                | dua tema baru di `vocab.ts` atau `sapopoe.ts`: `kata-tanya` dan `kata-ganti`, dengan contoh dan bentuk lemes bila ada. Sumber: Pamekar SD I dan II, `g:kalimat-tanya`, Wikipédia Sunda "Kecap".                                       |
| G2  | **Urutan kegunaan 412 pasangan** di `kamus-pagawean.ts` dan `kamus-lain.ts`; pasangan belum diberi tingkat prioritas                                                                                                                                                    | D22                          | tambahkan penanda prioritas (tiga tingkat) setelah `kamus-impor` selesai, memakai hitungan kemunculan di korpus kalimat (Tatoeba, korpus paralel Telkom University dari `kamus-sumber.md`).                                           |
| G3  | **Kosakata kegiatan sehari-hari** (`sapopoe.ts`): bangun, mandi, sarapan, berangkat, kerja, belanja, memasak, mencuci, bersih-bersih, ibadah, tidur. Juga barang di rumah, pakaian, transportasi, uang                                                                  | D08, D11, S02                | tugas `sapopoe`; tiap kata dengan bentuk loma dan lemes bila ada, plus contoh. Jalankan `bun run audit:undak-usuk`.                                                                                                                   |
| G4  | **Latihan pola.** Semua latihan sekarang bertipe "pahami dan balas". Belum ada latihan N-, `di-`, `-ar-`, `-keun`, rajékan, ingkar, penanda waktu, angka                                                                                                                | D05, D06, D10, D11, D12, S10 | tipe baru `PatternDrill` (lihat 5.1): pilih bentuk benar, ubah bentuk, tebak kata dasar. Isi diambil dari contoh yang bersumber di `grammar.ts` dan `kuliah.ts`; ditulis ulang oleh tugas penulis latihan, bukan oleh `jalur-bangun`. |
| G5  | **Ucapan dan ejaan.** Hanya `g:kuliah-vokal`; tidak ada audio, tidak ada latihan membedakan é, e, eu                                                                                                                                                                    | D01                          | kartu ejaan tiga kolom (é, e, eu) dengan kata contoh bersumber; audio tidak dijanjikan (situs statis, tanpa audio). Ditandai terbuka di bagian 6.                                                                                     |
| G6  | **Kosakata arah dan transportasi.** `lempeng`, `mengkol`, `parapatan`, `stasion`, `alun-alun`, `macét` muncul di dialog tetapi bukan di tema mana pun                                                                                                                   | D09                          | masuk `sapopoe.ts` (G3), tema `arah-transportasi`.                                                                                                                                                                                    |
| G7  | **Dialog dasar terlalu sedikit.** Hanya 10 dialog; perlu: memesan makanan, naik angkot, janji bertemu, membicarakan cuaca, ke dokter, belanja pakaian, di sekolah atau kantor, perkenalan lengkap                                                                       | D13, D14, D15, D17, D18      | 8 sampai 10 dialog baru, loma dan lemes, tiap dialog bersumber atau ditandai "disusun". Aturan `AGENTS.md`: tanpa menciptakan kata tanpa sumber.                                                                                      |
| G8  | **Latihan angka, harga, jam.** Hanya `x:ex-sabaraha`, `x:uu-x-meser`, `x:uu-x-ngagaleuh` yang menyentuh                                                                                                                                                                 | D06, D10                     | latihan membaca angka, jam, harga (tipe `PatternDrill`).                                                                                                                                                                              |
| G9  | **Nama hari dan bulan** tidak ada di materi (`v:waktu/poé`, `bulan`, `taun` ada, nama hari dan bulan tidak). Jangan diisi dari ingatan umum; butuh sumber                                                                                                               | D10                          | sumber kandidat: `wikivoyage-sunda`, bagian Time (Days dan Months), sudah ada di `sources.ts` tetapi belum diambil ke materi; cocokkan dengan Pamekar atau Wikipédia Sunda sebelum masuk `sapopoe.ts`.                                |
| G10 | **Kata depan dan kata sambung** (di, ka, ti, jeung, ku, sareng) belum jadi tema kosakata                                                                                                                                                                                | D09, D12                     | tema `kecap-pangantet`; sumber: `g:kuliah-pangantet-panyambung`, Pamekar SD VI.                                                                                                                                                       |
| G11 | **Teks bacaan** untuk tahap SD sampai SMA (cerita pendek, dongéng, warta) belum diolah                                                                                                                                                                                  | S dan M                      | tugas `bahan-lokal` (no. 9): ambil dari Pamekar yang sudah di `data-local/`, dengan sumber dan catatan hak cipta (hanya kutipan pendek; repo publik).                                                                                 |

## 5. Model data dan halaman

### 5.1 Tipe TypeScript (usulan)

Berkas baru `src/lib/content/pelajaran/types.ts`; `types.ts` yang ada tidak diubah, kecuali penambahan `PatternDrill` (G4) yang ditunda.

```ts
import type { Level } from '../types.js';

/** Cara belajar sebuah bagian. */
export type Cara = 'hafal' | 'pola' | 'kenal';

/** Rujukan ke butir yang sudah ada. Pelajaran tidak menyalin materi. */
export type ItemRef =
	| { type: 'vocab'; theme: string; words: string[] } // words = VocabItem.su persis
	| { type: 'level'; id: string } // LevelEntry.id
	| { type: 'particle'; id: string } // Particle.id
	| { type: 'idiom'; id: string }; // Idiom.id

/** Bagian yang dihafal atau cukup dikenali. */
export type HafalBlock = {
	cara: Exclude<Cara, 'pola'>;
	title: string;
	items: ItemRef[];
	/** Bentuk lain dari butir yang sama; tidak dihitung butir baru. */
	supplements?: ItemRef[];
};

/** Pengecualian pola yang harus dihafal. Wajib bersumber. */
export type Exception = { su: string; id: string; note?: string };

/** Bagian pola: menunjuk GrammarPoint atau aturan undak-usuk (id di `allGrammar` dan `uuRules`). */
export type PolaBlock = {
	cara: 'pola';
	title: string;
	/** GrammarPoint.id; id aturan `uuRules` juga valid karena tidak bertabrakan (diuji). */
	grammarIds: string[];
	/** Satu kalimat rumus dalam bahasa Indonesia. Klaim kebahasaan: wajib punya `sources`. */
	rule: string;
	exceptions?: Exception[];
	sources: string[];
};

export type Lesson = {
	/** 'd01', 's03', 'k05'. Huruf kecil, dipakai di URL. */
	id: string;
	stage: Level;
	/** Urutan global di seluruh jalur, mulai dari 1. */
	seq: number;
	title: string;
	/** Tujuan: kalimat pendek dimulai dari kata kerja, dibaca setelah "Setelah ini kamu bisa". */
	canDo: string[];
	/** Id pelajaran yang harus selesai dulu. */
	requires: string[];
	hafal: HafalBlock[];
	pola: PolaBlock[];
	dialogueIds: string[];
	exerciseIds: string[];
	/** Pelajaran yang diulas di awal. Ulangan gabungan ditandai `review.mixed`. */
	review: { from: string[]; mixed?: boolean };
	/** Untuk tahap sekolah dan kuliah: unit kurikulum yang dicakup. */
	unitIds?: string[];
	/** Tema kosakata utuh (bukan butir), untuk tahap sekolah. */
	themeIds?: string[];
	/** Sumber untuk klaim baru di pelajaran ini (rule, exceptions). */
	sources: string[];
};
```

Contoh data D01 (disingkat):

```ts
export const dasar: Lesson[] = [
	{
		id: 'd01',
		stage: 'dasar',
		seq: 1,
		title: 'Sapaan dan sopan santun',
		canDo: [
			'menyapa menurut waktu',
			'menjawab "Kumaha damang?"',
			'berterima kasih dan meminta maaf'
		],
		requires: [],
		hafal: [
			{
				cara: 'hafal',
				title: 'Sapaan dan balasannya',
				items: [
					{
						type: 'vocab',
						theme: 'sapaan',
						words: ['Sampurasun', 'Rampés', 'Wilujeng énjing' /* ... 14 butir */]
					}
				],
				supplements: [{ type: 'level', id: 'sehat' }]
			}
		],
		pola: [],
		dialogueIds: ['tetangga', 'bertamu'],
		exerciseIds: ['ex-damang', 'ex-sampurasun', 'ex-punten', 'uu-x-sampurasun'],
		review: { from: [] },
		sources: ['wikivoyage-sunda']
	}
];
```

Peringatan kontrak: `VocabItem` tidak punya `id`, jadi `words` menyimpan `su`. Uji menjamin `su` unik di dalam satu tema (sudah ada di `content.spec.ts`, tetapi menguji `su|id`, jadi diperketat khusus kata yang dirujuk pelajaran). Alternatif: tambahkan `id?: string` pada `VocabItem`; ditunda karena menyentuh semua berkas kosakata dan `types.ts`.

Tipe latihan pola untuk celah G4 (tidak dibangun di `jalur-bangun`; tugas penulis latihan yang mengisinya):

```ts
export type PatternDrill = {
	id: string;
	/** GrammarPoint.id yang dilatih. */
	grammarId: string;
	kind: 'pilih-bentuk' | 'ubah-bentuk' | 'tebak-dasar';
	prompt: string;
	/** Jawaban benar; satu atau lebih bentuk yang diterima. */
	answers: string[];
	/** Untuk `pilih-bentuk`. */
	choices?: string[];
	/** Alasan dalam satu kalimat, merujuk ke aturan atau pengecualiannya. */
	why: string;
	sources: string[];
};
```

### 5.2 Rute dan berkas

```
src/lib/content/pelajaran/
  types.ts                    tipe di atas
  dasar.ts  sd.ts  smp.ts  sma.ts  kuliah.ts    data pelajaran per tahap
  index.ts                    lessons, lessonById, lessonsByStage, resolve(ref)
src/lib/pelajaran/progres.svelte.ts   penyimpanan progres (bagian 5.5)
src/lib/kamus.ts                      kamusHref(kata)
src/routes/pelajaran/+page.svelte             daftar pelajaran per tahap
src/routes/pelajaran/[id]/+page.ts            entries() dan load()
src/routes/pelajaran/[id]/+page.svelte        halaman pelajaran
src/routes/pelajaran/ulasan/+page.svelte      (tahap 2) ulasan kotak Leitner
```

- `/pelajaran/`: tab per tahap (`LEVELS`), kartu pelajaran: kode, judul, tiga baris "bisa ...", jumlah `hafal` dan `pola`, status (dari progres).
- `/pelajaran/[id]/`: satu pelajaran; `entries()` menghasilkan semua id supaya semuanya di-prerender (aturan situs: setiap halaman terbaca sebagai HTML statis).
- Beranda: tombol "Mulai dari D01" dan, setelah dibuka, "Lanjutkan D0x" (dibaca dari progres setelah mount).
- Navigasi: `sections` di `navigation.ts` mendapat `pelajaran/`; tab bar ponsel hanya lima tempat, jadi pilih salah satu yang dilepas (pertanyaan terbuka 9).

### 5.3 Menautkan kata ke kamus

`kamusHref(kata) = '/kamus/?q=' + encodeURIComponent(kata.trim())`, dengan konstanta `KAMUS_AKTIF` yang bernilai `false` sampai tugas `kamus-halaman` di-merge, supaya tidak ada tautan mati. Aturan penautan: setiap butir `hafal` mendapat tautan "kamus" untuk bentuk loma; bentuk lemes ditautkan terpisah. Frasa lebih dari satu kata ditautkan pada kata pertama. Query string tidak dipakai saat prerender (`?q=` hanya dibaca di klien).

### 5.4 Pemeriksaan otomatis (usulan)

Satu berkas uji `src/lib/content/pelajaran/pelajaran.spec.ts`:

1. Setiap rujukan (`ItemRef`, `grammarIds`, `dialogueIds`, `exerciseIds`, `unitIds`, `themeIds`) menunjuk ke butir yang ada; `words` ada di tema yang disebut.
2. `requires` tidak siklik dan menunjuk pelajaran dengan `seq` lebih kecil.
3. Setiap `LevelEntry` dari `levels.ts` dan setiap unit kurikulum dirujuk **paling sedikit satu** pelajaran (aturan peta bagian 3.6 dan 3.5).
4. Jumlah butir `hafal` per pelajaran tidak lebih dari batas (16, ditetapkan di konstanta; ubah bila user mengubah beban).
5. Setiap `PolaBlock` punya `sources` yang ada dan setiap `exceptions` bersumber.
6. Tanpa em dash (aturan yang sudah ada di `content.spec.ts`).

### 5.5 Progres di `localStorage`

Kunci `sunda:progres:v1` (satu kunci, satu objek JSON). Tidak ada data pribadi.

```ts
type Kotak = 1 | 2 | 3 | 4 | 5;

type Progres = {
	v: 1;
	/** Pelajaran yang ditandai selesai: tanggal ISO. */
	selesai: Record<string, string>;
	/** Pelajaran terakhir dibuka, untuk "Lanjutkan". */
	terakhir?: string;
	/** Butir hafalan. Kunci: 'v:sapaan/Hatur nuhun', 'l:makan', 'p:atuh', 'b:bp-amis-budi'. */
	butir: Record<string, { kotak: Kotak; jatuhTempo: string; dilihat: number }>;
	/** Latihan yang sudah dijawab: 'benar' atau 'salah' pada percobaan terakhir. */
	latihan: Record<string, 'benar' | 'salah'>;
};
```

- **Kotak Leitner.** Jawab benar naik satu kotak, salah kembali ke kotak 1. Interval kotak 1 sampai 5: 1, 3, 7, 14, 30 hari. Angka ini pertimbangan sendiri.
- **Aturan penyimpanan.** Baca dan tulis hanya di sisi klien (`onMount`), dibungkus `try`/`catch` (mode privat dan penyimpanan diblokir). Halaman yang di-prerender selalu tampil seolah belum ada progres; keadaan nyata muncul setelah mount, jadi tidak ada ketidakcocokan hidrasi.
- **Versi.** Bila `v` tidak dikenal, abaikan dan jangan menimpa tanpa tanya.
- **Ekspor dan impor** (opsional, tahap 2): tombol "Simpan progres" mengunduh JSON, "Pulihkan progres" membacanya. Berguna karena `localStorage` hilang saat data situs dihapus.

### 5.6 Kerangka halaman pelajaran

Teks kerangka untuk `/pelajaran/[id]/`, dari atas ke bawah. Tidak ada keputusan visual di sini.

1. **Kepala**: kode dan judul (`D04 Téh, mah, atuh: partikel inti`), tahap, tombol "Tandai selesai".
2. **"Setelah ini kamu bisa"**: daftar `canDo`.
3. **Prasyarat**: tautan ke pelajaran `requires`, dengan status selesai atau belum. Bila ada yang belum, tampilkan peringatan netral, bukan blokir.
4. **Ulasan**: lima butir dari `review.from` (kartu: kata Sunda, tekan untuk melihat arti).
5. **Bagian "Hafalkan"** (penanda `hafal`): tabel kosakata (komponen `VocabTable` yang sudah ada), bentuk loma dan lemes bersebelahan, tautan kamus per butir, tombol "Sudah hafal" yang mengirim butir ke kotak Leitner.
6. **Bagian "Pahami polanya"** (penanda `pola`): rumus satu kalimat (`rule`), contoh (`ExampleList`), kotak **"Hafalkan pengecualiannya"** untuk `exceptions`, tautan "baca penjelasan lengkap" ke `/tata-basa/#id` atau `/undak-usuk/#id`.
7. **Bagian "Kenali"** (penanda `kenal`), bila ada.
8. **Dialog**: `dialogueIds` dengan glosa; setiap baris bisa ditutup artinya untuk berlatih menebak.
9. **Latihan membalas**: `exerciseIds` dengan komponen latihan yang sudah ada; skor tersimpan di `latihan`.
10. **Penutup**: "Tandai selesai", "Pelajaran berikutnya", daftar sumber (`SourceLinks`).

Komponen baru yang dibutuhkan: `LessonCard`, `CaraBadge` (teks penanda, bukan hanya warna; gaya mengikuti hasil `ux-teks`), `ReviewCards`, `kamusHref`. Komponen yang dipakai ulang: `VocabTable`, `ExampleList`, `RegisterBadge`, `SourceLinks`, `FilterInput`.

### 5.7 Urutan pembangunan untuk `jalur-bangun`

1. Tipe dan uji (5.1, 5.4) dengan data D01 sampai D12.
2. Rute daftar dan halaman pelajaran tanpa progres.
3. Progres dan tombol "Lanjutkan".
4. Data D13 sampai D22 dan tahap sekolah.
5. Ulasan Leitner dan ekspor progres.

## 6. Keputusan user (8 Desember 2026)

User menyetujui semua usulan sesi utama atas sepuluh pertanyaan terbuka di bawah. Ringkasnya:

1. **Tiga penanda** `hafal`, `pola`, `kenal` dipakai.
2. **Beban** 10 sampai 16 butir hafalan baru per pelajaran, 20 sampai 30 menit; disesuaikan nanti bila terasa berat.
3. **Lemes sejak D01**, arah hormat di D02, sesuai tujuan bercakap dengan keluarga.
4. **Tahap SD sampai kuliah dibuka sejak awal**, diberi label "pengayaan", tidak dikunci sampai D12.
5. **Pengulangan berjarak** dengan kotak Leitner 1, 3, 7, 14, 30 hari di `localStorage`.
6. **Angka belasan memakai `welas`.** Coolsma 1913 (`alam-coolsma-1913`), lema WELAS: pembentuk angka 11 sampai 19 (sawelas, dua welas); lema BELAS: varian dari `welas` yang lebih umum dipakai. `belas` dicatat sebagai varian (tugas `rapikan-data`).
7. **Audio tidak dijanjikan** untuk sekarang.
8. **Tanpa tautan cadangan ke Wikikamus**: kamus sedang diimpor (`kamus-impor`); tautan `/kamus/?q=` dimatikan sampai `kamus-halaman` di-merge.
9. **Tab bar ponsel**: "Pelajaran" menggantikan "Beranda"; Beranda tetap ada di menu dan berisi tombol "Mulai" atau "Lanjutkan".
10. **Tahap kuliah** dibangun sebagai tugas terpisah sesudah `verif-kuliah`.

## 6a. Pertanyaan terbuka (sudah dijawab, lihat bagian 6)

1. **Tiga penanda atau dua?** `kenal` saya tambahkan di samping `hafal` dan `pola`. Cukup dua (`hafal` dan `pola`) bila `kenal` terasa berlebihan, dan butir `kenal` menjadi `hafal` ringan.
2. **Beban per pelajaran.** 10 sampai 16 butir hafalan baru dan 20 sampai 30 menit: terlalu banyak atau terlalu sedikit untuk kebiasaan belajarmu?
3. **Lemes sejak D01.** Pelajaran pertama sengaja lemes dan arah hormat di D02, karena tujuanmu bercakap dengan keluarga. Setuju, atau mulai dari loma ringan?
4. **Tahap sekolah sebagai pengayaan.** SD sampai SMA mengikuti kurikulum penutur asli dan hanya sedikit berhubungan dengan percakapan. Dibuka sejak awal atau dikunci sampai D12 selesai?
5. **Pengulangan berjarak.** Kotak Leitner dengan interval 1, 3, 7, 14, 30 hari: pakai ini, atau cukup daftar "sudah hafal" tanpa jadwal ulang?
6. **`welas` atau `belas`?** `v:angka` memakai `welas` (pengetahuan umum), Wikivoyage memakai `belas`. Sebagai penutur kamu mungkin tahu; kalau tidak, tugas `verif-kuliah` atau penutur asli yang memutuskan.
7. **Audio.** Situs statis dan tidak ada audio. Mau dipertimbangkan (rekaman sendiri, atau sintesis suara browser bila mendukung Sunda; belum dicek) atau tidak dijanjikan?
8. **Peran `/kamus/?q=`.** Tautan dimatikan sampai kamus jadi. Bila kamus lama sekali, boleh tautan keluar ke Wikikamus sementara?
9. **Tab bar ponsel.** Hanya lima tempat; mana yang dilepas untuk "Pelajaran"? Usul: "Pelajaran" menggantikan "Beranda" di tab bar, dan Beranda berisi tombol "Lanjutkan".
10. **Kapan tahap kuliah dikerjakan.** Menunggu `verif-kuliah`; apa kuliah masuk `jalur-bangun` atau tugas terpisah sesudahnya?

## 7. Temuan di luar lingkup (data yang bertentangan)

Ditemukan saat memeriksa sumber; tidak diubah di tugas ini (tugas ini hanya dokumen).

1. **Angka belasan.** `src/lib/content/vocab.ts` (tema `angka`) memakai `tilu welas` dan `dua belas`; `wikivoyage-sunda` memakai `tilu belas` dan `dua balas`, dan memuat 21 sampai 29 dengan `salikur`, `dua likur`, `salawe`, juga `sakodi` untuk 20. Catatan di butir itu sendiri mengakui `welas` dari pengetahuan umum. Perlu satu sumber lagi (kandidat: Coolsma 1904, `kuliah-coolsma-1985`, pasal bilangan).
2. **`g:ka-an`.** Contoh `kasiangan` tidak ada di Wikipédia Sunda "Rarangkén ka--an"; yang ada `kabeurangan`, `katiisan`, `kapeutingan`. Penjelasan juga bilang "tidak dibahas rinci di sumber yang berhasil dibaca", padahal `kuliah-wiki-rk-ka-an` membahasnya. Perbaiki contoh dan tambahkan sumber.
3. **`g:prefiks-nasal`.** Daftar huruf untuk `nga-` menyebut "b, d, g, h, j, l, r, w" dan `b` jadi `m-` (bawa jadi mawa). Wikipédia Sunda "Rarangkén N-": b, d, g, h, j, l, m, n, w, y; `b` lebih sering menjadi `ngab-`. Wikipedia Inggris menyertakan r. Sumber saling berbeda; tulis perbedaannya di `note`.
4. **`g:jamak-ar`.** Penjelasan bilang `-al-` bila kata dasar berawalan l "atau ada r sesudahnya"; Wikipédia Sunda: berakhir r atau gugus dengan r; Wikipedia Inggris menambah pengecualian `caruriga`. Samakan.
5. **Lambang IPA untuk `eu`.** `wikipedia-id-bahasa-sunda` memakai /ɤ/, Wikipedia Inggris dan `g:kuliah-vokal` /ɨ/ (dengan variasi [ɯ], [ɘ], [ɤ]). Kedua benar menurut sumbernya; catat di `note` agar tak tampak bertentangan.
6. **Dialog dan latihan "disusun".** Dialog di `uuDialogues` mencatat "Disusun untuk latihan, bukan kutipan percakapan nyata". Dialog di `dialogues.ts` tidak mencatatnya. Samakan agar pembaca tahu bahan mana nyata.

## Lampiran: yang saya baca dan periksa

| Sumber                                                                                                                                    | Cara                                                                                            | Dipakai untuk                                                                                                        |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Wikipédia Sunda: Rarangkén N-, -ar-, -um-, -in-, di-, ka-, -an, -eun, -keun, -na, ka--an, pang--keun; Kecap rajékan; Tatakrama basa Sunda | API MediaWiki (wikitext), dibaca 8 Desember 2026, tidak disimpan di repo                        | baris 6 sampai 12 di tabel 1.3                                                                                       |
| Wikipedia Inggris: Sundanese language                                                                                                     | API MediaWiki; bagian Vowels, Plural form, Active form, Negation, Register                      | baris 4, 6, 7, 12, 15                                                                                                |
| Wikipedia Indonesia: Bahasa Sunda                                                                                                         | API MediaWiki; bagian fonologi                                                                  | baris 15                                                                                                             |
| Wikivoyage: Sundanese phrasebook                                                                                                          | API MediaWiki; bagian angka                                                                     | baris 13                                                                                                             |
| Mamikos (`mamikos-kalimat`), HaiBunda, GNFI, wisatajabar                                                                                  | halaman web dibaca 8 Desember 2026; contoh kalimat dicocokkan                                   | baris 1, 2, 5, 14; angka (HaiBunda tidak memuat `welas`; GNFI hanya menulis "ditambah belas" dalam bahasa Indonesia) |
| Buku Pamekar SD I, II, VI (`data-local/buku/`)                                                                                            | `grep` teks lokal; daftar isi, kata tanya, undak-usuk, rarangkén tengah, rajékan, /di/ dan /ka/ | baris 3, 7, 8, 11, 12; bagian 2.1                                                                                    |
| Dialog dan latihan situs ini                                                                                                              | skrip penghitung token (tidak disimpan di repo)                                                 | tabel hitungan internal di 2.1                                                                                       |
| Jurnal PDF (Furihata 2019, Kurniawan 2013, Denafri 2019, Arifin 2016)                                                                     | **tidak dibaca ulang** (mengunduh PDF memerlukan izin)                                          | tertulis "tidak dicek ulang" di tabel 1.3                                                                            |

### Cara id diperiksa

Skrip sekali pakai (tidak disimpan di repo) mengimpor semua berkas materi, mengurai setiap rujukan berawalan `v:`, `l:`, `p:`, `g:`, `u:`, `d:`, `x:`, `b:`, `k:` di dokumen ini, dan memastikan:

- id ada di berkas yang sesuai, dan setiap kata pada notasi `v:` memang ada di tema yang disebut;
- 68 pasangan `levels` dan 100 unit kurikulum masing-masing dirujuk tepat satu kali di bagian 3.5 dan 3.6;
- tidak ada em dash.

Hasilnya dicatat di Log brief `jalur-desain.md`.
