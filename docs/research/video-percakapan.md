# Video percakapan untuk mendengar dan meniru

Catatan riset tugas `riset-video`, 8 Desember 2026. Hanya dokumen: tidak ada kode yang berubah dan tidak ada video atau audio yang diunduh. Pemasangan di situs adalah tugas terpisah sesudah daftar ini ditinjau.

## Ringkasan

- 41 video dan 4 kanal tambahan. **Semua 45 tautan lolos cek oEmbed YouTube pada 8 Desember 2026** (judul dan kanal di tabel diambil dari hasil oEmbed, bukan dikarang).
- **Saya tidak menonton satu pun video.** Penilaian di bawah hanya dari judul, kanal, durasi dan usia unggahan di daftar hasil pencarian YouTube. Karena itu semua video diberi "perlu ditonton user". Kolom "dialek, ragam" dan "teks" adalah dugaan dari judul, bukan pengamatan.
- Yang paling menjanjikan untuk tujuan situs (percakapan keluarga, loma dan lemes), dari judul saja: V14, V15, V16 (undak-usuk), V23 (keluarga berbahasa Sunda di rumah), V26 (film pendek dengan subtitle Indonesia), V27 (wayang dengan subtitle Indonesia), V35 (dialog menawar harga).
- Kelemahan yang jelas: hampir semua tutorial pemula adalah daftar kalimat, bukan percakapan utuh antar dua penutur asli; video "dialog" dari sekolah umumnya tugas murid dan kualitas ucapannya tidak pasti. Percakapan penutur asli yang alami (podcast, komedi, film) lebih cepat dan jarang bertulisan.
- Kesenjangan: tidak ada video yang saya temukan khusus tentang mertua atau anak ke orang tua dengan lemes. Hasil pencarian untuk "lemes ka kolot" dan "mertua" hanya menampilkan tutorial umum. Ini celah yang perlu dicari user sendiri atau diisi lewat sumber lain.

## Cara pencarian dan pemeriksaan

1. Pencarian lewat halaman hasil pencarian YouTube (`/results?search_query=...`) untuk sekitar 40 kata kunci: percakapan pemula, lemes dan loma, mertua, telepon, dokter, angkot, pasar, bertamu dan Lebaran, film pendek, komedi, dongéng, podcast, warta, vlog, video ajar SD sampai SMA, dialek. Dari sini diambil id, judul, kanal, durasi dan usia unggahan (usia dihitung dari keterangan "x tahun lalu" pada 8 Desember 2026, jadi kasar).
2. Cek oEmbed: `https://www.youtube.com/oembed?url=<url>&format=json` untuk setiap id yang masuk daftar. Hasilnya JSON dengan `title` dan `author_name`; kode selain 200 berarti dibuang.
3. Satu video ditolak oleh oEmbed dengan 401 (vlog Kimbab Family tentang berbicara bahasa Sunda seharian, id `00GKXGQMVjo`), kemungkinan pemilik melarang penyematan. Video itu **tidak** masuk daftar.
4. Metadata halaman tonton (daftar subtitle, deskripsi, tanggal unggah persis) tidak diambil karena YouTube membatasi permintaan itu dari skrip. Jadi kolom "teks" belum terverifikasi kecuali judul menyebutnya (V26 "sub indo", V27 "subtitle Indonesia"). **Tanggal cek: 8 Desember 2026** untuk semua tautan.
5. Jangan menganggap tautan ini tetap hidup: video bisa dihapus atau disembunyikan. Cek ulang berkala (bagian "Usulan pemasangan").

## Kriteria penilaian

| Kriteria       | Pertanyaan yang diajukan                                                                             | Cara saya menilainya                                                |
| -------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Percakapan     | Ada dua penutur atau lebih yang bertukar kalimat, bukan hanya daftar kata atau satu pengajar membaca | dari judul ("percakapan", "paguneman", "dialog", "film", "podcast") |
| Ucapan jelas   | Satu orang bicara pada satu waktu, tempo wajar, suara bersih                                         | tidak bisa dinilai; ditandai "perlu ditonton"                       |
| Dialek         | Priangan (standar situs) atau lain (Banten, Cirebon, Karawang, Bogor, Garut dan seterusnya)          | dari judul dan kanal saja; dugaan                                   |
| Tingkat bahasa | loma, lemes, campuran, atau kasar                                                                    | dari judul bila disebut; selebihnya dugaan                          |
| Teks           | subtitle Sunda atau Indonesia, atau transkrip di deskripsi                                           | hanya bila judul menyebutnya                                        |
| Panjang        | pendek (di bawah 10 menit) untuk tiru per kalimat; panjang untuk telinga                             | dari durasi di daftar hasil                                         |
| Level          | pemula, menengah, lanjut menurut jalur pelajaran                                                     | dari jenis video dan topik                                          |

## Daftar video

Kolom "usia" adalah perkiraan dari keterangan "x tahun lalu" di hasil pencarian. "Teks" belum terverifikasi kecuali tertulis di judul. Semua baris lolos oEmbed pada 8 Desember 2026.

| Kode | Judul (oEmbed)                                                                                                                                        | Kanal (oEmbed)                           | Durasi  | Usia      | Jenis                  | Dialek, ragam (dugaan)                                 | Teks                                            | Level                  | Pelajaran          | Dasar penilaian                                                                                                                        | Status         |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ------- | --------- | ---------------------- | ------------------------------------------------------ | ----------------------------------------------- | ---------------------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| V01  | [Belajar Percakapan Bahasa Sunda Sehari-hari dengan Mudah](https://www.youtube.com/watch?v=ZhQN2HyADnk) `ZhQN2HyADnk`                                 | Belajar Bahasa Sunda                     | 6:16    | k. 1 thn  | tutorial               | percakapan pendek; tingkat campuran (dugaan)           | terjemahan disebut di judul serial; belum dicek | pemula                 | D01, D03           | Judul menjanjikan percakapan sehari-hari; kanal sama punya versi 1 jam dan 20 menit.                                                   | perlu ditonton |
| V02  | [Full Satu Jam Belajar Bahasa Sunda Dengan Mudah](https://www.youtube.com/watch?v=_V2Jo1dO-ko) `_V2Jo1dO-ko`                                          | Belajar Bahasa Sunda                     | 1:00:04 | k. 1 thn  | tutorial panjang       | kompilasi; campuran (dugaan)                           | belum dicek                                     | pemula                 | D01 sampai D12     | Satu jam: pakai sebagai bank bahan, jangan ditonton sekali duduk. Cari bab yang sesuai pelajaran.                                      | perlu ditonton |
| V03  | [10+ Percakapan Bahasa Sunda Sehari-hari yang Sering Dipakai](https://www.youtube.com/watch?v=eNFe2eiojY0) `eNFe2eiojY0`                              | Sundain Yuk!                             | 5:05    | k. 5 thn  | tutorial               | percakapan; ragam anak muda menurut hasil pencarian    | belum dicek                                     | pemula                 | D01, D03           | Hasil pencarian menyebut frasa ini lazim dipakai anak muda; ragam kemungkinan loma.                                                    | perlu ditonton |
| V04  | [Kalimat Bahasa Sunda Sehari-hari dan Artinya - Belajar Bahasa Sunda #1](https://www.youtube.com/watch?v=rsEIG70y0HE) `rsEIG70y0HE`                   | Sundain Yuk!                             | 6:58    | k. 6 thn  | tutorial               | kalimat sehari-hari (bukan dialog utuh)                | judul Inggris ada; sub belum dicek              | pemula                 | D01                | Seri bernomor (#1); daftar kalimat, cocok untuk menirukan satu kalimat sekali.                                                         | perlu ditonton |
| V05  | [Penggunaan kata Mah, Atuh, Tea, Teh, Dalam Bahasa Sunda - Belajar Bahasa Sunda](https://www.youtube.com/watch?v=uVaUw7VF9Po) `uVaUw7VF9Po`           | Sundain Yuk!                             | 3:42    | k. 5 thn  | tutorial partikel      | penjelasan dengan contoh                               | belum dicek                                     | pemula                 | D04                | Topiknya mah, atuh, téa, téh: sama dengan inti D04.                                                                                    | perlu ditonton |
| V06  | ["SIMKURING", "ABDI", "UING" dan "AING" ini bedanya. #bahasasunda #amonestv](https://www.youtube.com/watch?v=G5d7gO2G-AY) `G5d7gO2G-AY`               | AMONES TV                                | 2:15    | k. 2 thn  | tutorial pendek        | membedakan simkuring, abdi, uing, aing                 | belum dicek                                     | pemula                 | D02                | Cocok untuk membangun rasa arah hormat kata ganti.                                                                                     | perlu ditonton |
| V07  | [Aing, Urang, Abdi, Simkuring Bedanya Adalah ll Belajar Bahasa Sunda](https://www.youtube.com/watch?v=_41emd53xo0) `_41emd53xo0`                      | Pemimpi07                                | 3:50    | k. 4 thn  | tutorial pendek        | aing, urang, abdi, simkuring                           | belum dicek                                     | pemula                 | D02                | Pembanding untuk video di atas; bandingkan apakah penjelasannya sejalan.                                                               | perlu ditonton |
| V08  | [Cara Perkenalan Diri dalam Bahasa Sunda ❗ Wawanohan Basa Sunda](https://www.youtube.com/watch?v=Q9fDF1RBlyo) `Q9fDF1RBlyo`                          | Aldi MR                                  | 6:25    | k. 3 thn  | tutorial               | perkenalan diri                                        | belum dicek                                     | pemula                 | D03                | Judul: wawanohan basa Sunda; cocok dengan kata tanya dan perkenalan.                                                                   | perlu ditonton |
| V09  | [Belajar Bahasa Sunda Sehari hari: Cara Beli atau Jajan dalam Bahasa Sunda](https://www.youtube.com/watch?v=qppDSjtCt5Q) `qppDSjtCt5Q`                | Belajar Bahasa Sunda                     | 8:03    | k. 1 thn  | tutorial               | jajan dan membeli                                      | belum dicek                                     | pemula                 | D06                | Percakapan membeli; cocok dengan harga dan pasar.                                                                                      | perlu ditonton |
| V10  | [Belajar bahasa sunda percakapan sehar-hari \| beli beras ke warung](https://www.youtube.com/watch?v=wP_MveJVkBg) `wP_MveJVkBg`                       | cai sunda                                | 2:34    | k. 5 thn  | percakapan peran       | beli beras ke warung                                   | belum dicek                                     | pemula                 | D06, D13           | Judul menyebut situasi warung; pendek, mudah ditiru.                                                                                   | perlu ditonton |
| V11  | [belajar bahasa sunda percakapan sehari-hari \| ketika bertamu ke rumah teman](https://www.youtube.com/watch?v=oynwTLOJh5o) `oynwTLOJh5o`             | cai sunda                                | 3:02    | k. 5 thn  | percakapan peran       | bertamu ke rumah teman                                 | belum dicek                                     | pemula                 | D12                | Situasi bertamu sama dengan dialog `bertamu` di D12.                                                                                   | perlu ditonton |
| V12  | [Ucapan Idul Fitri dalam Bahasa Sunda Sehari-Hari II Lebaran](https://www.youtube.com/watch?v=A_TBLloLpaw) `A_TBLloLpaw`                              | Belajar Bahasa Sunda                     | 4:34    | k. 1 thn  | tutorial               | ucapan Idul Fitri                                      | belum dicek                                     | pemula                 | D01, D20           | Ucapan Lebaran; berguna sebelum silaturahmi keluarga.                                                                                  | perlu ditonton |
| V13  | [Percakapan Bahasa Sunda Sehari-hari - Cara Memberikan Respon Bahagia](https://www.youtube.com/watch?v=zwLDzAQWbKw) `zwLDzAQWbKw`                     | Sundain Yuk!                             | 6:02    | k. 5 thn  | percakapan             | cara menanggapi kabar baik                             | judul Inggris ada                               | pemula                 | D15                | Tanggapan emosi dan seruan.                                                                                                            | perlu ditonton |
| V14  | [Kalimat bahasa Sunda Lemes dan Artinya \| Belajar Bahasa Sunda #6](https://www.youtube.com/watch?v=LW93IButd8k) `LW93IButd8k`                        | Sundain Yuk!                             | 10:34   | k. 6 thn  | tutorial lemes         | kalimat lemes dan artinya                              | belum dicek                                     | pemula sampai menengah | D08, D22           | Seri bernomor (#6); contoh kalimat lemes untuk dituruti sebagai pola.                                                                  | perlu ditonton |
| V15  | [Undak Uduk Basa dina Paguneman (Sunda7)](https://www.youtube.com/watch?v=vsC-MZ8MF54) `vsC-MZ8MF54`                                                  | Sundanisa                                | 5:45    | k. 6 thn  | tutorial dengan dialog | undak-usuk basa dalam paguneman                        | belum dicek                                     | menengah               | D08, D22           | Judul menyebut paguneman: peluang melihat loma dan lemes dalam dialog.                                                                 | perlu ditonton |
| V16  | [Ragam Basa Hormat (basa loma, lemes keur sorangan, lemes keur batur)](https://www.youtube.com/watch?v=W4yM8MI69BE) `W4yM8MI69BE`                     | edwin rachmatulloh                       | 9:42    | k. 6 thn  | tutorial sekolah       | loma, lemes keur sorangan, lemes keur batur            | belum dicek                                     | menengah               | D02, D22           | Sama dengan pembagian ragam yang dipakai di situs.                                                                                     | perlu ditonton |
| V17  | [PERBEDAAN SUNDA KASAR DAN HALUS \| saung kalingga](https://www.youtube.com/watch?v=TXYs7L3Oz9s) `TXYs7L3Oz9s`                                        | Saung Kalingga                           | 15:59   | k. 1 thn  | tutorial               | perbedaan Sunda kasar dan halus                        | belum dicek                                     | pemula sampai menengah | D22                | Cukup panjang; pakai untuk mengenali beda kasar, loma dan lemes.                                                                       | perlu ditonton |
| V18  | [Paguneman Telepon \|\| Percakapan \|\| Bahasa Sunda \|\| Al-Irsyad Satya Islamic School](https://www.youtube.com/watch?v=pu6oohTtGXs) `pu6oohTtGXs`  | SundaNice                                | 5:48    | k. 5 thn  | dialog sekolah         | paguneman telepon                                      | belum dicek                                     | pemula                 | D19                | Tugas sekolah: dialog telepon, mungkin dibacakan murid.                                                                                | perlu ditonton |
| V19  | [Paguneman (Percakapan dina Telpon)](https://www.youtube.com/watch?v=UjIA_oln64A) `UjIA_oln64A`                                                       | Dina Herlina                             | 1:07    | k. 5 thn  | dialog pendek          | paguneman dina telepon                                 | belum dicek                                     | pemula                 | D19                | Sangat pendek; cocok untuk tiru satu kali.                                                                                             | perlu ditonton |
| V20  | [Teman Sekamar Eps. 55 \| Basa Sunda feat Budi Dalton](https://www.youtube.com/watch?v=3K8kDcVCLoI) `3K8kDcVCLoI`                                     | Guzman Sige                              | 1:08:00 | k. 7 bln  | podcast                | basa Sunda bersama Budi Dalton; obrolan santai         | belum dicek                                     | menengah ke atas       | D12 (sesudah), D20 | Judul menyebut basa Sunda dan Budi Dalton, tokoh budaya Sunda. Panjang dan cepat: dengar dengan sengaja, per potongan.                 | perlu ditonton |
| V21  | [ABG - ARIF BRATA BELAJAR NGOMONG SUNDA DARI KAMAL OCON](https://www.youtube.com/watch?v=g7ytusW7Sqg) `g7ytusW7Sqg`                                   | Bintang Emon                             | 59:15   | k. 1 thn  | podcast komedi         | pelajaran ngomong Sunda untuk penutur nonSunda         | belum dicek                                     | pemula sampai menengah | D01, D04           | Judul: belajar ngomong Sunda; penutur Sunda mengajar orang luar. Sifat hiburan; kebenaran perlu dicek.                                 | perlu ditonton |
| V22  | [NU TIASA NYARIOS SUNDA KADARIEU feat GUZMAN SIGE](https://www.youtube.com/watch?v=5YoD9a_gHLU) `5YoD9a_gHLU`                                         | Pandji Pragiwaksono                      | 35:43   | k. 1 thn  | podcast                | membahas berbahasa Sunda                               | belum dicek                                     | menengah               | D17, D18           | Kanal nasional; kualitas bahasa Sunda perlu dinilai user.                                                                              | perlu ditonton |
| V23  | [CITRA KIRANA TERAPKAN BERBAHASA SUNDA DIRUMAH, REZKY ADHITYA KEBINGUNGAN!!](https://www.youtube.com/watch?v=CJFrMJXFvO8) `CJFrMJXFvO8`               | CikyCitraRezky                           | 12:52   | k. 4 thn  | vlog keluarga          | berbahasa Sunda di rumah                               | belum dicek                                     | pemula sampai menengah | D07, D08           | Judul: keluarga berbahasa Sunda di rumah: dekat dengan tujuan percakapan keluarga.                                                     | perlu ditonton |
| V24  | [PERSIAPAN BAHASA SUNDA UNTUK PULANG KAMPUNG KE BANDUNG! 🧳](https://www.youtube.com/watch?v=oTFDi0oPcGo) `oTFDi0oPcGo`                               | Kimbab Family                            | 19:55   | k. 2 thn  | vlog                   | persiapan bahasa Sunda untuk pulang kampung ke Bandung | belum dicek                                     | pemula                 | D01, D20           | Judul menyebut persiapan pulang kampung; sesuai dengan silaturahmi.                                                                    | perlu ditonton |
| V25  | [Fajar: Bahasa Sunda (Study Tour)](https://www.youtube.com/watch?v=yPFT-oVeVS8) `yPFT-oVeVS8`                                                         | Stand Up Kompas TV                       | 3:00    | k. 10 thn | stand up               | bahasa Sunda sebagai bahan lawakan                     | belum dicek                                     | menengah               | D04                | Hiburan, bukan pelajaran. Berguna mengenali intonasi dan partikel.                                                                     | perlu ditonton |
| V26  | [KABAYAN 2018 \|\| Film Pendek (bahasa sunda) sub indo](https://www.youtube.com/watch?v=TVKLf05QWas) `TVKLf05QWas`                                    | BYFILMS PRODUCTION                       | 8:27    | k. 8 thn  | film pendek            | bahasa Sunda; tokoh Kabayan                            | judul: sub indo                                 | menengah               | D12                | Judul menyebut subtitle Indonesia: calon terbaik untuk dengar dengan teks.                                                             | perlu ditonton |
| V27  | [Wayang Bodoran - Giri Harja III - Cepot Paranormal - Asep Sunandar \| SUBTITLE INDONESIA](https://www.youtube.com/watch?v=SrLV0EE7Y-E) `SrLV0EE7Y-E` | Dian Records Official                    | 58:41   | k. 5 thn  | wayang golek           | Cepot bersama dalang Asep Sunandar; ragam wayang       | judul: subtitle Indonesia                       | menengah ke atas       | D15, D21           | Ragam pedalangan, bukan sehari-hari. Berguna untuk irama, humor dan babasan.                                                           | perlu ditonton |
| V28  | [FILM CERITA SUNDA PAMAJIKAN BAWEL MATAK JENGKEL](https://www.youtube.com/watch?v=T27Tl_DRjfM) `T27Tl_DRjfM`                                          | KASBA OFFICIAL (Katineung Sunda Baheula) | 20:16   | k. 1 thn  | film cerita            | percakapan pasangan; ragam rumah tangga                | belum dicek                                     | menengah               | D07, D15           | Situasi rumah tangga: nada keluarga. Mungkin tanpa teks.                                                                               | perlu ditonton |
| V29  | [BERANGKAT KONDANGAN \|\| KOMEDI SUNDA NYAI & AKANG @akangenday.official](https://www.youtube.com/watch?v=tAkx_jkw5vw) `tAkx_jkw5vw`                  | Akang Enday Official                     | 24:24   | k. 2 thn  | komedi                 | Nyai dan Akang; ragam gaul                             | belum dicek                                     | menengah               | D15                | Komedi percakapan dua tokoh; mungkin tanpa teks.                                                                                       | perlu ditonton |
| V30  | [KISAH SITU BAGENDIT \| JUARA 1 FILM PENDEK BAHASA SUNDA OLEH BALAI BAHASA JAWA BARAT](https://www.youtube.com/watch?v=_CsvVINq-R0) `_CsvVINq-R0`     | Simpul Project                           | 5:49    | k. 1 thn  | film pendek            | juara 1 lomba film pendek Balai Bahasa Jawa Barat      | belum dicek                                     | menengah               | D12                | Judul menyebut penghargaan dari Balai Bahasa: indikasi kualitas bahasa, tetap perlu ditonton.                                          | perlu ditonton |
| V31  | [Dongeng Bahasa Sunda "Sangkuriang" - Sasakala Tangkuban Parahu](https://www.youtube.com/watch?v=LYv3J-PwcFk) `LYv3J-PwcFk`                           | Nopi Krisnawati                          | 7:49    | k. 4 thn  | dongéng                | Sangkuriang, sasakala Tangkuban Parahu                 | belum dicek                                     | menengah               | S03, M04           | Tuturan dongéng, satu penutur. Cocok untuk telinga, bukan percakapan.                                                                  | perlu ditonton |
| V32  | [Pemenang I Mendongeng Kategori Putri Jenjang SMP, FTBI Jawa Barat 2024](https://www.youtube.com/watch?v=h8Lh0fZXxBA) `h8Lh0fZXxBA`                   | Balai Bahasa Provinsi Jawa Barat         | 7:39    | k. 1 thn  | dongéng lomba          | pemenang FTBI Jawa Barat 2024, tingkat SMP             | belum dicek                                     | menengah               | M04                | Unggah resmi Balai Bahasa; pembawaan lomba biasanya jelas.                                                                             | perlu ditonton |
| V33  | [Basa Sunda 7 \|\| Materi Paguneman](https://www.youtube.com/watch?v=OJc-Q0kaxDw) `OJc-Q0kaxDw`                                                       | Ruang Belajar                            | 7:02    | k. 2 thn  | video ajar SMP         | materi paguneman kelas 7                               | belum dicek                                     | pemula sampai menengah | M01, D12           | Pembahasan paguneman; ada contoh dialog menurut judul.                                                                                 | perlu ditonton |
| V34  | [Paguneman ~ Bahasa Sunda SMP Kelas 7](https://www.youtube.com/watch?v=bF3NeY6gM78) `bF3NeY6gM78`                                                     | TV DISDIKPORA KARAWANG                   | 5:19    | k. 5 thn  | video ajar SMP         | paguneman kelas 7 oleh TV Disdikpora Karawang          | belum dicek                                     | pemula sampai menengah | M01                | Kanal dinas pendidikan; dialek Karawang mungkin berbeda dari Priangan.                                                                 | perlu ditonton |
| V35  | [Ngenyang Rega Barang (Menawar Harga Barang)](https://www.youtube.com/watch?v=ROnBk88o4Mg) `ROnBk88o4Mg`                                              | KARYA KREATIF                            | 5:47    | k. 1 thn  | dialog dengan teks     | ngenyang rega barang: menawar harga                    | belum dicek                                     | pemula                 | D06                | Dialog menawar; tepat untuk pelajaran harga.                                                                                           | perlu ditonton |
| V36  | [Contoh Negosiasi dalam Bahasa Sunda Kelas X IPA](https://www.youtube.com/watch?v=K6xVWtPVL20) `K6xVWtPVL20`                                          | SMAN1 Pasirkuda                          | 2:43    | k. 6 thn  | tugas SMA              | contoh negosiasi kelas X                               | belum dicek                                     | menengah               | A02                | Tugas siswa: kualitas ucapan tidak pasti.                                                                                              | perlu ditonton |
| V37  | [ANIMASI BASA SUNDA EPS. 1 - PAGUNEMAN: HASNA UDUR](https://www.youtube.com/watch?v=1n81O7LySWk) `1n81O7LySWk`                                        | NaNaNa Kids Channel                      | 2:52    | k. 5 thn  | animasi                | paguneman bertema Hasna udur (sakit)                   | belum dicek                                     | pemula                 | D14                | Animasi pendek berdialog; sakit sesuai D14.                                                                                            | perlu ditonton |
| V38  | [Pelajaran Bahasa Sunda Kelas 1 SD Tema 4 Kulawarga/Keluarga](https://www.youtube.com/watch?v=CNEkvlC_SF8) `CNEkvlC_SF8`                              | Joe Sunda                                | 1:07    | k. 6 thn  | video ajar SD          | tema kulawarga kelas 1                                 | belum dicek                                     | pemula                 | D07, S02           | Sangat pendek; ucapan kosakata keluarga.                                                                                               | perlu ditonton |
| V39  | [Ngapalkeun Babarengan - Dialog bahasa Sunda kelas III](https://www.youtube.com/watch?v=pHaY-A2-GQI) `pHaY-A2-GQI`                                    | Rena Melina                              | 3:14    | k. 3 mgg  | video ajar SD          | dialog bahasa Sunda kelas III                          | belum dicek                                     | pemula                 | S02                | Judul: dialog kelas III; baru diunggah.                                                                                                | perlu ditonton |
| V40  | [KALAWARTA 03 JANUARY 2023](https://www.youtube.com/watch?v=l5rirfYaDpQ) `l5rirfYaDpQ`                                                                | TVRI Jawa Barat                          | 30:01   | k. 3 thn  | warta TV               | Kalawarta TVRI Jawa Barat                              | belum dicek                                     | lanjut                 | A01, A03           | Judul Kalawarta kemungkinan buletin berbahasa Sunda dari TVRI Jawa Barat; belum dipastikan seluruhnya bahasa Sunda. Ragam lemes resmi. | perlu ditonton |
| V41  | [Contoh Warta Sunda \|\| bahasasunda.id \|\| Pasanggiri Tingkat Provinsi Jawa Barat](https://www.youtube.com/watch?v=cntyM53yNE0) `cntyM53yNE0`       | bahasasunda id - Gemanakarnalle          | 4:05    | k. 8 thn  | contoh warta           | contoh warta untuk Pasanggiri tingkat provinsi         | belum dicek                                     | menengah ke atas       | A03                | Contoh dari bahasasunda.id untuk lomba; ragam resmi.                                                                                   | perlu ditonton |

## Kanal unggulan

Kanal di bawah juga dicek lewat oEmbed pada satu video contoh (8 Desember 2026). Catatan tentang isinya dari judul dan nama kanal saja.

| Kanal (oEmbed)  | Catatan                                                                                               | Video contoh yang dicek                                                                                                                                  |
| --------------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RIFIRDUS        | RIFIRDUS: kartun berdubbing Sunda; ragam gaul (dugaan dari judul)                                     | contoh: [Kumpulan perjurigan (dubbing sunda)](https://www.youtube.com/watch?v=Bhvi9_LDl7U) `Bhvi9_LDl7U`                                                 |
| FIKSI AUNUROFIK | FIKSI AUNUROFIK: sketsa Sunda; dikaji di studi UPI tentang ragam basa (hasil pencarian, belum dibaca) | contoh: [URANG SUNDA NGOMONG B INDONESIA PART IV](https://www.youtube.com/watch?v=Qjoy5RVuXZ0) `Qjoy5RVuXZ0`                                             |
| Rais Nada       | Rais Nada: film pendek Sunda berseri                                                                  | contoh: [PAPASAKAN \|\| FILM PENDEK SUNDA](https://www.youtube.com/watch?v=MQ_xqlKD-io) `MQ_xqlKD-io`                                                    |
| Ridwan Remin    | Ridwan Remin: Guzman Sige dan Kamal Ocon, podcast komedi Sunda                                        | contoh: [SALING SEMPROT EPS 42 - GUZMAN SIGE & KAMAL OCON SIAP MENGHIBUR ANDA DI SHOW MEREKA](https://www.youtube.com/watch?v=OuLilsQy0mo) `OuLilsQy0mo` |

Kanal dari tabel video yang layak diikuti bila banyak videonya cocok: Sundain Yuk! (seri pelajaran bernomor: V04, V03, V05, V13, V14), Belajar Bahasa Sunda (V01, V02, V09, V12), Dian Records Official (wayang golek Giri Harja 3, V27, judul menyebut subtitle) dan Balai Bahasa Provinsi Jawa Barat (V32, unggahan lomba resmi).

## Peta ke pelajaran

Kode pelajaran dari [jalur-pelajaran.md](../plans/jalur-pelajaran.md). "Siap dipasang" berarti judul cocok dan pendek; bukan jaminan kualitas.

| Pelajaran                     | Video              | Catatan                                                                       |
| ----------------------------- | ------------------ | ----------------------------------------------------------------------------- |
| D01 Sapaan                    | V01, V03, V04, V12 | utamakan yang pendek untuk meniru                                             |
| D02 Abdi atau kuring          | V06, V07, V16      | bandingkan penjelasan dua video kata ganti                                    |
| D03 Kata tanya, perkenalan    | V01, V08           |                                                                               |
| D04 Téh, mah, atuh            | V05, V25, V21      | video pertama penjelasan; lainnya untuk mendengar partikel dalam ucapan nyata |
| D05 Teu, lain, can, geus      | belum ada          | celah pencarian                                                               |
| D06 Angka, harga, pasar       | V09, V10, V35      |                                                                               |
| D07 Keluarga                  | V23, V38, V28      |                                                                               |
| D08 Dahar, saré, indit        | V14, V15, V23      | video kedua menyebut undak-usuk dalam paguneman                               |
| D09 Tempat dan arah           | belum ada          | celah pencarian                                                               |
| D10 Waktu                     | belum ada          | celah pencarian                                                               |
| D11 Kegiatan harian           | belum ada          | celah pencarian                                                               |
| D12 Perintah, ajakan, ulangan | V11, V26, V30, V33 |                                                                               |
| D13 Makanan, warung           | V10                |                                                                               |
| D14 Tubuh, sakit              | V37                | dialog dokter belum ditemukan                                                 |
| D15 Perasaan, seruan          | V13, V29, V27, V28 |                                                                               |
| D16 Sifat, perbandingan       | belum ada          |                                                                               |
| D17 Partikel lanjut           | V22                |                                                                               |
| D18 Alasan, kalimat majemuk   | V22                |                                                                               |
| D19 Telepon dan chat          | V18, V19           |                                                                               |
| D20 Silaturahmi, Lebaran      | V12, V24, V20      | belum ada video mertua                                                        |
| D21 Babasan dan paribasa      | V27                | ragam pedalangan                                                              |
| D22 Undak-usuk intensif       | V14, V15, V16, V17 |                                                                               |
| S (SD)                        | V38, V39, V31      | video ajar dan dongéng                                                        |
| M (SMP)                       | V33, V34, V32, V31 | M01 paguneman, M04 dongéng                                                    |
| A (SMA)                       | V36, V40, V41      | A02 percakapan, A03 warta                                                     |

Catatan: kode V mengikuti urutan tabel; bila tabel diubah, perbarui peta ini. Jangan mengikat pemasangan ke peta ini sebelum user menonton dan memilih.

## Cara memakai satu video (saran)

Urutan satu putaran 10 sampai 15 menit untuk video pendek (di bawah 8 menit) atau potongan 1 sampai 3 menit dari video panjang:

1. **Dengar tanpa teks** satu kali, hanya untuk menangkap suasana dan siapa berbicara kepada siapa (loma atau lemes, ke yang lebih tua atau sebaya).
2. **Dengar dengan teks** (subtitle bila ada, atau teks dialog di pelajaran situs) sambil mencatat kata yang sudah dikenal dari pelajaran.
3. **Tiru per kalimat**: jeda, ucapkan keras dengan tempo yang sama, ulangi tiga kali. Ini shadowing bertahap (lihat landasan di bawah).
4. **Balas**: pilih satu kalimat dan jawab dengan kalimat sendiri, dengan arah hormat yang benar.
5. **Ulang di hari berikutnya** tanpa teks. Hanya 2 sampai 3 kalimat yang dimasukkan ke kotak Leitner pelajaran.

Untuk video panjang (podcast, film, wayang): jangan menonton penuh sekaligus. Pilih potongan dengan penanda waktu, dengar sebagai latihan telinga, dan jangan ditiru kalimat demi kalimat bila temponya terlalu cepat.

## Landasan belajar dengan mendengar dan meniru

Saya hanya mengutip sumber yang sudah saya baca; yang gagal dibuka dicatat sebagai belum terverifikasi.

**Terverifikasi (halaman dibaca):**

- Foote, J. A. dan McDonough, K. (2017). _Using shadowing with mobile technology to improve L2 pronunciation._ Journal of Second Language Pronunciation 3(1): 34-56, DOI 10.1075/jslp.3.1.02foo ([halaman Benjamins](https://www.benjamins.com/catalog/jslp.3.1.02foo)). Menurut abstraknya: 16 peserta menirukan dialog pendek dengan iPod selama delapan minggu (minimal empat kali seminggu, minimal 10 menit), dinilai oleh 22 penutur bahasa Inggris. Peserta membaik pada ukuran bicara yang diukur (termasuk keterpahaman dan kelancaran), **kecuali logat (accentedness)**. Batas yang terbaca dari abstrak: sampel kecil (16), tidak disebut kelompok kontrol, bukan studi tentang kemampuan menyimak, dan sebagian temuan berasal dari wawancara persepsi peserta.
- Krashen (hipotesis _input_, ditulis 1977 menurut Wikipédia, hipotesis lima bagian dikembangkan 1970-an dan 1980-an) ([Wikipedia: Input hypothesis](https://en.wikipedia.org/wiki/Input_hypothesis)). Ide umum: bahasa kedua berkembang dari _input_ yang dipahami. Kritik yang tercatat di halaman itu: hipotesisnya sulit diuji, istilah dasarnya samar, dan peran _input_ dilebihkan; kritik terbaru menekankan interaksi sosial dan pengalaman multimodal. Halaman itu sendiri bertanda kurang kutipan, jadi pakai hanya sebagai penunjuk arah.

**Disebut hasil pencarian tetapi belum dibaca penuh (jangan dikutip sebagai fakta):** Hamada (2015, 2016, 2018) tentang shadowing dan menyimak bahasa Inggris (halaman penerbit memberi 403 atau perlu login); satu tinjauan sistematik tentang shadowing untuk pelafalan yang menyebut hasilnya inkonklusif (disertasi MSc, perlu dicek ke literatur terbit); Swain (1985) dan Pica dkk. (1989) tentang pentingnya _output_. Bila user ingin landasan yang lebih kuat, tugas lanjutan: ambil teks tinjauan shadowing dari jurnal terbit lalu kutip dari teksnya.

**Batas yang aman disimpulkan:**

1. Shadowing diteliti terutama pada bahasa Inggris sebagai bahasa kedua dengan sampel kecil; belum ada penelitian yang saya temukan tentang bahasa Sunda. Jadi ini asumsi kerja, bukan hasil penelitian untuk Sunda.
2. Studi Foote dan McDonough menunjukkan perbaikan keterpahaman dan kelancaran, bukan logat, dan tidak menguji pemahaman menyimak.
3. Mendengar saja tidak cukup untuk berbicara: kritik terhadap hipotesis _input_ mengatakan bahwa interaksi dan _output_ juga berperan. Karena itu langkah "balas" di atas penting, dan video bukan pengganti berbicara dengan keluarga.
4. Ucapan yang ditiru dari penutur yang tidak dikenal bisa membawa kebiasaan yang salah (ragam kasar, dialek lain, bahasa tugas murid). Itu alasan kolom dialek dan ragam, dan alasan user perlu menonton dulu.

## Usulan pemasangan di situs

Bukan untuk dibangun sekarang; bahan untuk tugas pemasangan sesudah daftar ditinjau.

### Bentuk data

Satu berkas `src/lib/content/video.ts` (nama usulan) mengikuti pola `types.ts`, dengan sumber di `sources.ts` hanya untuk video yang dipakai sebagai bahan, bukan untuk judul saja:

```ts
export interface Video {
	id: string; // id YouTube, 11 karakter
	title: string; // judul dari oEmbed
	channel: string; // dari oEmbed
	url: string; // https://www.youtube.com/watch?v=<id>
	startSeconds?: number; // mulai dari potongan yang dipilih
	endSeconds?: number;
	level: Level; // dasar, sd, smp, sma
	speechLevel: 'loma' | 'lemes' | 'campuran' | 'kasar';
	dialect?: string; // 'Priangan' dan seterusnya
	hasText: 'sunda' | 'indonesia' | 'tidak' | 'belum-dicek';
	lessons: string[]; // 'D01', 'S02', dan seterusnya
	note: string; // dasar penilaian dan peringatan
	checkedOn: string; // tanggal cek oEmbed, YYYY-MM-DD
	reviewedByUser: boolean; // true setelah user menonton
}
```

`reviewedByUser: false` menjaga video baru dari tampil sebelum ditonton. Judul dan kanal disalin dari oEmbed; jangan diubah.

### Tampilan "Dengar dan tiru" per pelajaran

Satu bagian di akhir pelajaran: daftar video yang cocok (dua sampai tiga saja), masing-masing dengan judul, kanal, durasi, tingkat bahasa, apakah ada teks, dan penanda waktu bila hanya potongan. Di bawahnya tiga langkah pendek dari bagian "Cara memakai satu video". Bagian disembunyikan bila tidak ada video bagi pelajaran itu.

### Privasi dan prerender

- Halaman tetap statis dan terbaca tanpa JavaScript: yang diprerender hanya judul, kanal dan tautan `https://www.youtube.com/watch?v=<id>` (tautan biasa). Tidak ada permintaan ke YouTube saat halaman dimuat.
- Opsi pemutar tersemat: tombol "Putar di sini" yang baru **saat diklik** membuat `<iframe src="https://www.youtube-nocookie.com/embed/<id>?start=<detik>&rel=0">`. Sebelum diklik, tidak ada yang dimuat dari YouTube. Domain `youtube-nocookie.com` menunda pemasangan cookie sampai pemutaran, tetapi permintaan ke Google tetap terjadi saat dimuat, jadi beri keterangan singkat di tombol.
- Tidak semua video bisa disematkan (satu kandidat ditolak oEmbed dengan 401). Sediakan selalu tautan "Buka di YouTube" sebagai cadangan.
- Jangan menyimpan preferensi tonton di mana pun selain `localStorage` yang sudah dipakai situs.
- Pemeriksaan: tambahkan ke `content.spec.ts` bahwa setiap `Video` punya id 11 karakter, tanggal cek valid, dan setiap `lessons` ada di jalur pelajaran. Skrip cek tautan yang memanggil oEmbed dijalankan manual (bukan bagian `bun run verify`, karena bergantung pada jaringan), misalnya sebulan sekali.

## Pertanyaan untuk user

1. Maukah menonton daftar ini dan menandai mana yang dipakai? Sebaiknya mulai dari V01, V03, V14, V15, V16, V23, V26, V27, V35 (yang paling dekat dengan tujuan).
2. Dialek mana yang dijadikan acuan? Situs memakai ragam Priangan; beberapa video berasal dari Karawang atau Banten.
3. Apakah ada kenalan penutur Sunda yang bisa merekam dialog pendek untuk celah mertua dan orang tua (lemes)? Itu bahan yang paling sulit ditemukan di YouTube.

## Temuan di luar lingkup

- Tidak ada.

## Log

- 2026-12-08: dokumen dibuat dari pencarian YouTube dan cek oEmbed. 41 video dan 4 kanal tambahan lolos. Tidak ada video atau audio yang diunduh.
