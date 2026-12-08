# Riset undak-usuk: kata selain kata kerja (2026-12-08)

File konten: `src/lib/content/undak-usuk/kamus-lain.ts` (`uuOtherSources`, `uuOtherLevels`).

- 220 entri, semuanya di luar 68 entri `levels.ts`. Per kelas: benda 99, sifat 54, keterangan 20, sambung 19, modal 10, tanya 6, bilangan 6, kata ganti 4, sapaan 1, depan 1.
- 18 sumber, semuanya dibaca sendiri. Tiap entri mengutip minimal satu sumber.
- Kolom `kasar` hanya diisi di satu entri (mulut: bacot, dari Kats); alasan di bawah.
- Semua item tetap draf sampai dicek penutur asli.
- Riset dikerjakan dalam dua putaran. Putaran kedua (setelah putaran pertama terhenti) memeriksa ulang data dengan tabel Wikipédia, menambah tiga sumber (Kats 1982, dua halaman Wikikamus), dua entri baru (kira, segala), dan catatan baru di beberapa entri. Lihat bagian "Putaran kedua" di bawah.

## Sumber yang dibaca

| id                       | Sumber                                                                                                                  | Cara baca                                                                                                        | Dipakai untuk                                                                                                                                                                                                                                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| uu-os-suwiki-tatakrama   | Wikipédia basa Sunda, "Tatakrama basa Sunda"                                                                            | Wikitext mentah artikel dan 23 citakan `tatakrama_*` (curl `action=raw`), dicek ulang lewat WebFetch             | Sumber utama (203 entri). Tabel loma / hormat keur sorangan / hormat keur batur per tema. Ejaan é dan eu diambil dari sini.                                                                                                                                                                           |
| uu-os-suwiki-kecap-sulur | Wikipédia basa Sunda, "Kecap sulur"                                                                                     | WebFetch                                                                                                         | Kata ganti tunggal dan jamak (kami, aranjeun, hidep saréréa), kecap sesebutan (bapa, ema, emang, aki, bibi, alo). Mengutip buku Galuring Basa Sunda.                                                                                                                                                  |
| uu-os-sastrajingga-2012  | Blog Sastra Jingga (2012)                                                                                               | curl, tabel diurai jadi 434 baris                                                                                | Pembanding tabel; tanpa diakritik.                                                                                                                                                                                                                                                                    |
| uu-os-arifin-2016        | Arifin, Jurnal Pujangga 2016                                                                                            | Teks PDF (salinan yang diunduh hari ini dari URL yang sama dengan `sources.ts`)                                  | Pembanding tabel, arti Indonesia. Id-nya sama isinya dengan `arifin-2016-undak-usuk`; boleh digabung saat integrasi.                                                                                                                                                                                  |
| uu-os-mamikos-tubuh      | Mamikos, "30+ nama anggota tubuh" (Bella Carla, 2025)                                                                   | WebFetch dan curl `halaman=all`                                                                                  | Pasangan loma / lemes 28 anggota tubuh; contoh kalimat lemes dengan kata tanya.                                                                                                                                                                                                                       |
| uu-os-mamikos-170        | Mamikos, "170+ kosakata ... halus hingga kasar" (Lintang Filia, 2025)                                                   | curl (WebFetch menolak menyalin daftar)                                                                          | Pendukung saja; daftar kasar. Banyak salah tempat (mis. bumi di daftar loma, datang = pulang).                                                                                                                                                                                                        |
| uu-os-pamekar-2          | Pamekar Diajar Basa Sunda kelas II (Disdik Jabar 2014), dokumen.pub                                                     | Salinan HTML yang diunduh lebih awal hari ini; saat dicek ulang halaman langsung sedang "maintenance"            | Latihan "Ngalemeskeun kecap" anggota awak (panon = soca, suku = sampéan, beuteung = patuangan, dll.).                                                                                                                                                                                                 |
| uu-os-pamekar-guru-2     | Pamekar, buku tuturus guru kelas II, dokumen.pub                                                                        | Sama seperti di atas                                                                                             | Definisi J-1 (keur sorangan) dan J-2 (keur batur), kecap sedeng dan kecap kasar; daftar kecap pananya.                                                                                                                                                                                                |
| uu-os-pamekar-4          | Pamekar kelas IV, ebin.pub                                                                                              | Salinan HTML; halaman langsung dicek dengan WebFetch (daftar isi memuat "Ngalarapkeun Undak-Usuk Basa", hlm. 84) | Contoh anak menyebut Bapa, Mamah, Wa dengan kata lemes; "teu damang wales", "siram di jamban".                                                                                                                                                                                                        |
| uu-os-pamekar-6          | Pamekar kelas VI, dokumen.pub                                                                                           | Salinan HTML                                                                                                     | "sayaga = sayogi (lemesna)".                                                                                                                                                                                                                                                                          |
| uu-os-detik-pancakaki    | detikJabar, "Pancakaki" (Tya Eka Yulianti, 2023)                                                                        | WebFetch                                                                                                         | Istilah keluarga loma (ua, emang, alo, mitoha, minantu, téré). Tidak ada bentuk lemes.                                                                                                                                                                                                                |
| uu-os-cnn-aing-maneh     | CNN Indonesia, "Aing-maneh dalam undak-usuk basa Sunda" (2017)                                                          | WebFetch                                                                                                         | Tingkat aing, sia, manéh, urang, abdi, anjeun, hidep.                                                                                                                                                                                                                                                 |
| uu-os-husnul-2012        | Blog husnuliistri (2012)                                                                                                | curl                                                                                                             | Contoh pakean / anggoan / raksukan.                                                                                                                                                                                                                                                                   |
| uu-os-mojok-kasar        | Mojok, "10 kosakata bahasa Sunda yang sebenarnya kasar" (2024)                                                          | WebFetch                                                                                                         | beungeut terdengar kasar ke orang tua; "kirang terang".                                                                                                                                                                                                                                               |
| uu-os-bahasasundajr      | Blog bahasasundajr                                                                                                      | curl                                                                                                             | Kalimat perkenalan dalam tiga tingkat ("Ari sia saha?" / "Ari manéh saha?" / "Dupi salira téh, saha?").                                                                                                                                                                                               |
| uu-os-kats-1982          | Kats dan Soeriadiradja, Tata Bahasa dan Ungkapan Bahasa Sunda (Djambatan 1982, terjemahan edisi 1927), Internet Archive | Teks OCR (`_djvu.txt`) dari archive.org, bab 1.1 Tingkat Bahasa (putaran kedua)                                  | Sumber ilmiah yang berdiri sendiri. Daftar kasar / lemes dengan perubahan bunyi (payung / pajeng, kari / kantun, kira / kinten, saniskara / saniskanten, hawatir / hawatos), tabel sedeng / lemes (isin / lingsem, kurang / kirang), kasar pisan (bacot, babatok), bagan kata ganti (hidep, silaing). |
| uu-os-wikikamus-kinten   | Wikikamus basa Sunda, "kinten"                                                                                          | `action=raw` (putaran kedua)                                                                                     | kinten = kira, basa hormat, dua contoh kalimat; merujuk kamus Danadibrata.                                                                                                                                                                                                                            |
| uu-os-wikikamus-ajrih    | Wikikamus basa Sunda, "ajrih"                                                                                           | `action=raw` (putaran kedua)                                                                                     | ajrih = "lemesna tina éra" (dari Coolsma).                                                                                                                                                                                                                                                            |

## Sumber yang gagal atau tidak dipakai

- su.wikipedia `Undak-usuk_basa_Sunda` dan `Undak_usuk_basa`: 404 (artikelnya bernama "Tatakrama basa Sunda").
- su.wikipedia API: sempat menolak karena terlalu banyak permintaan; diganti dengan `action=raw` per halaman.
- `Citakan:Tatakrama_manusa_masarakat`: 404 (citakan ini belum dibuat, tampil sebagai tautan merah di artikel).
- p2k.stekom.ac.id "Kata loma": 403.
- ejournal.upi.edu Lokabasa (15958, 15971): 403.
- Wiktionary: tidak ada entri Sunda untuk "pinten"; kategori "Sundanese honorific terms" dan "formal terms" hanya berisi satu halaman. kaikki.org tidak punya label register.
- Rigg 1862 (Wikisource) dicoba, tetapi ejaan lama membuat pencarian kata lemes tidak efektif; tidak dikutip.
- Kamus LBSS, Kamus Undak-usuk, dan buku Rancagé tidak ditemukan dalam bentuk yang bisa dibaca daring.
- Kuota pencarian web habis di tengah riset, jadi belum ada pencarian tambahan untuk artikel lain tentang anggota tubuh lemes, sapaan mertua, atau kata kasar.

## Hubungan antar sumber (penting)

Tabel Wikipédia, blog Sastra Jingga, bahasasundajr, rupasundapura, husnuliistri, dan Arifin 2016 isinya hampir sama baris per baris. Arifin sendiri menyebut dua blog sebagai sumbernya. Jadi tiga sumber di satu entri (W, S, A) **bukan** tiga konfirmasi independen. Sumber yang berdiri sendiri: buku Pamekar (Disdik Jabar), Mamikos anggota tubuh, Kecap sulur (dari Galuring Basa Sunda), detikJabar, CNN. Untuk anggota tubuh, Pamekar kelas II dan Mamikos cocok dengan tabel, jadi bagian ini paling kuat.

## Ejaan

Wikipédia memakai é dan eu; Arifin dan blog tanpa diakritik. Semua bentuk dinormalkan ke ejaan Wikipédia. Kasus yang perlu dicek:

- sayagi (Wikipédia, Arifin, blog) vs sayogi (Pamekar VI, Kecap sulur). Keduanya dicantumkan.
- lambey (Wikipédia, Pamekar) vs lambé (Mamikos 170).
- landong (Wikipédia) vs landog (Arifin, blog): kemungkinan salah ketik.
- gohgoy (Wikipédia) vs bantuk / bohgoy (Arifin): kemungkinan salah ketik.
- margi (Wikipédia) vs mari (Arifin, blog).
- puseur (Wikipédia) vs puser (Arifin).
- sateuacan (Wikipédia) vs sateuacanna (Arifin, blog).

## Perbedaan antar sumber

- **Lutut:** deku (Wikipédia) vs tengku (Mamikos). Keduanya dicantumkan.
- **Mata:** Mamikos menulis loma "mata"; tabel lain dan Pamekar memakai panon.
- **Mulut:** Wikipédia memberi "sungut, cangkem" untuk keur sorangan; Arifin dan blog hanya "cangkem"; Mamikos 170 menaruh sungut dan ngabangus di daftar kasar. Kats memberi sungut sebagai kata umum dan bacot sebagai kasar pisan. Di entri: sungut / sungut / baham, kasar bacot.
- **Bibi:** tuang ibu (Wikipédia) vs tuang bibi (Arifin, blog).
- **Paman:** Wikipédia memberi tuang rama, sama dengan ayah.
- **Adik:** pun adi / tuang rai (Wikipédia) vs adi / rai, rayi (Arifin, blog).
- **Suami:** keur sorangan "pun lanceuk" di semua tabel; Mamikos 170 memberi caroge dan pameget.
- **Enak:** genah menjadi raos / raos, tetapi ngeunah tetap ngeunah untuk diri sendiri.
- **Kiri:** tabel memberi kédé untuk loma, Pamekar II memakai kénca dalam kalimat biasa.
- **beulah:** Arifin mengartikan "patah"; Wikipédia memasukkannya ke kelompok tempat (sebelah).
- **Topi:** langgukan dan dudukuy hanya di Arifin dan blog.

## Kolom kasar

Hanya satu entri yang diisi `kasar`: mulut = bacot. Kats menyebut bacot (mulut) dan babatok (kepala) sebagai "kasar pisan", kata untuk binatang yang dipakai sebagai makian kepada orang. Sumber lain jarang memberi bentuk kasar untuk kata benda dan kata sifat:

- Daftar kasar Mamikos 170 isinya kebanyakan kata kerja (hakan, lebok, hees, modar, mantog) dan makian, dan kualitasnya rendah.
- Buku guru Pamekar memberi contoh kasar hanya untuk kata kerja (dahar menjadi nyatu).
- **Jebakan istilah:** buku Pamekar kelas II menyebut kata loma sebagai "kecap kasar" (leungeun = kasar, panangan = lemes). Kats juga memakai "basa kasar" untuk bahasa umum "tanpa basa-basi, tetapi juga tanpa kata menghina". Jadi "kasar" di buku sekolah dan buku tua sering berarti loma; basa kasar dalam arti kasar seperti aing/sia di Kats disebut "kasar pisan".
- beungeut ada di kolom loma pada tabel, tetapi Mojok dan Mamikos 170 menyebutnya terdengar kasar bila dipakai ke orang tua. Dicatat di entri muka.

## Yang sengaja tidak dimasukkan

- **capé (lelah):** Wikipédia memberi palay untuk keur batur, padahal palay berarti "ingin". Kemungkinan salah; tidak dimasukkan sampai dicek. Putaran kedua: Wikikamus hanya melabeli capé "basa loma" tanpa pasangan lemes; pencarian "lungsé" tidak menemukan sumber; Kats tidak memuat capé.
- **sieun (takut):** tidak ada bentuk lemes di sumber yang dibaca. Yang ada: inggis, risi menjadi rémpan (dimasukkan sebagai "takut, waswas") dan gimir menjadi rentag manah (Wikipédia, Sastra Jingga; tidak dimasukkan karena batas 220 entri dan tidak ada glos Indonesia di sumber). **ajrih:** Wikikamus (dari Coolsma) mencatatnya sebagai "lemesna tina éra" dengan contoh ajrihing gawé = sieun ku gawé. Apakah juga lemes untuk sieun belum jelas; dicatat di entri malu.
- **Tenggorokan (genggerong / tikoro) dan dada (dada / payun):** hanya di Mamikos dan tampak janggal.
- **bangga menjadi sesah:** ada di Wikipédia dan Arifin, tetapi sesah berarti susah. Kemungkinan salah.
- **ieu, éta, kitu, kieu, ogé, ka, ti, di:** tidak ada di tabel mana pun. Kemungkinan sama di semua tingkat, tetapi tidak ada sumber yang menyatakannya. Wikikamus melabeli ieu dan kitu "basa loma" tanpa menyebut pasangan lemes; contoh kalimat lemes di sumber lain tetap memakai ieu (mis. "Mangga ieu caina dileueut heula", detikJabar).
- **Angka (hiji sampai sapuluh):** Mamikos hanya memberi daftar loma; Wikikamus melabeli hiji "basa loma" tanpa pasangan lemes. Tidak ada sumber yang memberi angka lemes.
- **ua, bésan, dahuan, adi beuteung:** ada di detikJabar, tetapi tanpa bentuk lemes.
- **déwék, silaing, manténna, inyana, kaula:** ada di Kecap sulur tanpa label tingkat. Wikipédia menaruh déwék di kolom loma, sedangkan Mamikos 170 menaruhnya di daftar kasar.
- **Kata kerja** (termasuk kawin, ngajuru, nikah) adalah bagian file lain.

## Entri yang memakai asumsi

- **iraha dan sabaraha:** tidak ada sumber yang memberi bentuk lemes. Diisi sama di semua tingkat dan diberi label asumsi di catatan. naon, saha, kumaha, dan ka mana punya contoh kalimat lemes di Mamikos. Wikikamus melabeli sabaraha "basa loma" dan tidak memberi pasangan lemes; entri iraha di Wikikamus tidak memberi label.
- **hidep:** putaran pertama menyimpulkan "jangan dipakai ke orang tua sendiri" dari pola pemakaian. Putaran kedua: bagan kata ganti Kats menyatakan "awak, hidep" dipakai orang tua kepada yang lebih muda, jadi kesimpulan ini sekarang bersumber.
- **kira-kira (entri baru):** Kats memberi kira / kinten, Wikikamus memberi kinten dan kinten-kinten. Bentuk ulang loma "kira-kira" adalah kesimpulan dari pola itu.

## Koreksi untuk levels.ts (tidak diedit, hanya dilaporkan)

1. **mahal:** `levels.ts` memberi lemesSorangan "awis". Wikipédia memberi mahal / mahal / awis (awis hanya untuk orang lain). Arifin memberi awis / awis. Sumber berbeda.
2. **anak:** Wikipédia membedakan anak (keturunan) menjadi pun anak / tuang putra, dan budak menjadi budak / murangkalih. `levels.ts` menggabungkan keduanya; bisa ditambah "pun anak" di keur sorangan.
3. **istri:** Wikipédia memberi keur batur "tuang rai / tuang istri / geureuha"; `levels.ts` hanya "tuang rayi".
4. **maaf:** Wikipédia memberi keur batur "hapunten / haksama / haksami"; Arifin "hapunten, haksama".
5. **dia (kasar):** `levels.ts` menulis "si éta"; Mamikos 170 menulis "sieta". Ejaan perlu dicek.
6. **kepala:** `levels.ts` tidak mengisi kasar. Kats memberi babatok sebagai kasar pisan (makian) dan hulu (bukan sirah) di kolom kasar umum. Bisa ditambah kasar "babatok" dengan catatan "makian, jangan dipakai".
7. **istri:** Kats memberi pun bojo (sedeng, istri sendiri) dan garwa, geureuha (lemes, istri orang lain). Mendukung koreksi nomor 3: garwa dan geureuha bisa ditambah di keur batur.
8. **sehat:** Wikikamus melabeli damang "basa loma". Ini bertentangan dengan semua tabel (damang = hormat keur batur). Label Wikikamus dianggap keliru; `levels.ts` tidak perlu diubah.

## Pola penting untuk bicara dengan keluarga

- **Keluarga sendiri:** pun + kata loma (pun bapa, pun biang, pun lanceuk, pun incu).
- **Keluarga lawan bicara:** tuang + kata lemes (tuang rama, tuang ibu, tuang raka, tuang putu). Pola ini muncul di semua tabel pancakaki.
- **Menyapa orang tua sendiri:** cukup sapaan biasa (Bapa, Mamah, Wa) dengan kata kerja lemes keur batur. Pamekar IV: "Bapa angkat ka sakola", "Mamah tuang di tengah bumi". Untuk diri sendiri tetap kata keur sorangan: "Abdi neda", "Abdi wangsul".
- **Anggota tubuh:** untuk tubuh sendiri tetap kata loma, untuk orang yang dihormati kata lemes. Contoh latihan Pamekar II: "Wawan tarangna" (anak) vs kata lemes taar untuk "Kang Ujang".
- **Sapaan mertua, ipar, uwa:** tidak ada sumber yang membahas sapaan langsung ke mertua atau ipar. Ini perlu ditanyakan langsung ke keluarga.

## Putaran kedua (2026-12-08, setelah putaran pertama terhenti)

### Yang diperiksa

- Wikitext tujuh citakan Wikipédia (rasa awak, rasa haté, gaganti ngaran, ukuran kumpulan, pancakaki, bagian awak, kaayaan lain) plus kecap panyambung dan panambah modalitas diunduh ulang dan dibandingkan dengan entri. Tidak ada salah salin yang ditemukan.
- Blog Sastra Jingga diunduh ulang untuk mencari capé, sieun, gimir, kira, sabaraha: hanya gimir / gimir / rentag manah yang ada.
- detikJabar, "30 kosakata bahasa Sunda lemes atau halus" (Cornelis Jonathan Sopamena, 2022) dibaca dengan WebFetch. Isinya kebanyakan sudah ada di `levels.ts` (kedah, seueur, alit, ageung, atanapi); tidak dikutip di file ini.
- Kats dan Soeriadiradja (1982) dibaca dari teks OCR archive.org. OCR berantakan pada tabel berkolom; pasangan hanya diambil bila urutan kolom kasar, lemes, dan arti bisa dicocokkan satu per satu. "panjang / paos" tidak dipakai karena urutannya tidak jelas.

### Perubahan pada file

- Sumber baru: `uu-os-kats-1982`, `uu-os-wikikamus-kinten`, `uu-os-wikikamus-ajrih`.
- Entri baru: `uu-o-kira` (kira / kinten) dan `uu-o-segala` (sagala, saniskara / saniskanten; Wikipédia dan Kats).
- `uu-o-mulut`: kasar "bacot" (Kats, kasar pisan) dengan peringatan.
- `uu-o-kamu-ke-anak`: catatan hidep sekarang bersumber Kats.
- `uu-o-malu`: catatan pola éra / isin / lingsem dari Kats dan ajrih sebagai lemes éra.
- Kats ditambahkan sebagai sumber pendukung di payung, sisa, uang, hal, arti, tentu, seperti, supaya, kasihan, kecuali, kurang, kuat, salah, bulan, rasa, selamat, sebab, dengan catatan bila Kats menambah informasi (hawatos juga berarti khawatir; karanten; luput; waluya / wilujeng; arta / artos; jabi; sasih sebagai panengah).
- Sempat ditambahkan entri pingsan (kapidara), lalu dihapus karena sudah ada di `kamus-pagawean.ts` (`uu-v-pingsan`).

### Sumber yang gagal di putaran kedua

- Kamus Indonesia-Sunda-Cirebon Balai Bahasa Jawa Barat (PDF di balaibahasajabar.kemdikbud.go.id): nama host tidak bisa di-resolve (curl dan WebFetch). Sumber ini punya label "lem" dan layak dicoba lagi.
- ojs.badanbahasa.kemdikbud.go.id (jurnal Ranah) dan journal.unas.ac.id (Arifin): nama host tidak bisa di-resolve di sesi ini.
- pustaka.unpad.ac.id, "Kamus istilah kesehatan dalam kebudayaan Sunda": 404.
- Wikikamus: tidak ada halaman untuk gimir, rentag, lungsé, pinten, sepuh, sakedik, seueur, carios, saniskanten, muhun, sumuhun, kénging, kedah, tiasa, sareng, nuju, parantos, badé. Label tingkat di Wikikamus tidak bisa diandalkan (damang, anom, dan salira dilabeli "basa loma"), jadi hanya isi arti dan contohnya yang dipakai.
- su.wikipedia memberi 429 tanpa user agent; berhasil setelah memakai user agent umum.
- en.wiktionary: tidak ada entri Sunda untuk ajrih, gimir, kinten, kira, capé, pinten.

### Tumpang tindih dengan `kamus-pagawean.ts` (untuk integrasi)

File kata kerja (dikerjakan terpisah) juga memuat kata sifat dan keadaan. Arti berikut ada di kedua file; isinya umumnya sama karena sumbernya sama (Wikipédia). Saat integrasi pilih satu, atau tampilkan sekali saja:

hamil, batuk, pegal, lapar, pusing, pilek, kenyang, mengantuk, demam, sembuh, marah, suka / gemar, mau / bersedia (daék), malu, heran, takut / waswas, khawatir, rindu, habis, hati-hati, kalah, hidup, hilang, sanggup.

Pasangan yang mirip tetapi beda kelas kata (benda di sini, kerja di sana): ludah / meludah, muntahan / muntah, utang / berutang, izin / mengizinkan, salat, puasa / berpuasa, sisa / tertinggal (kari), boleh / mendapat (beunang), tambah / menambah, rasa / merasa.

## Untuk dicek penutur asli

1. Apakah cangkem terasa kasar, dan apakah sungut aman dipakai untuk mulut sendiri dalam kalimat lemes?
2. Lemes untuk capé (lelah) dan sieun (takut). Sumber hanya memberi palay untuk capé (diragukan) dan tidak ada untuk sieun. Apakah ajrih dipakai untuk "takut" atau hanya untuk "malu, segan"? Apakah gimir / rentag manah masih dipakai?
3. Lutut: deku atau tengku?
4. sayagi atau sayogi?
5. Apakah iraha dan sabaraha benar tidak berubah, dan apakah pinten dipakai untuk "berapa"?
6. Sapaan langsung ke mertua, uwa, dan kakak ipar: apakah tetap Bapa / Ibu / Ua / Akang / Tétéh?
7. Bibi: tuang ibu atau tuang bibi? Paman: tuang rama atau yang lain?
8. Suami sendiri: apakah "pun lanceuk" masih dipakai, atau orang lebih sering bilang "salaki abdi" atau "caroge abdi"?
9. Kata yang jarang terdengar dan mungkin kuno: kapiputra, réréhan, kawalon, honeng, éwed, nyenyepan.
10. mahal: apakah "awis" boleh dipakai untuk barang milik sendiri (lihat koreksi levels.ts nomor 1)?
11. kinten-kinten: apakah lazim untuk "kira-kira" dalam percakapan dengan orang tua, dan apakah loma-nya "kira-kira" atau "meureun"?
12. saniskanten: apakah masih umum, atau cukup "sadayana"?

## Penerapan temuan pemeriksa (8 Desember 2026)

38 temuan dari dua pemeriksa sudah diterapkan ke `kamus-lain.ts` (baris ganda antarberkas sudah dibereskan agen sebelumnya).

- Label kelas kata di kolom arti dihapus supaya seragam dengan tabel lain.
- Baris benda `salat` dan `puasa` dihapus karena bentuknya sama persis dengan baris kata kerja.
- Karya yang sama di beberapa berkas kini ditampilkan sekali (disatukan berdasarkan URL di `index.ts`).
- Sumber baru yang dicek langsung: su.wiktionary `hidep`.

Koreksi yang mungkin diperlukan di `levels.ts`: entri istri menulis `tuang rayi`, Wikipédia menulis `rai`.

Masih perlu penutur asli: bentuk lemes untuk `mulut` sendiri, `weuteuh` untuk "baru", `tengku` untuk lutut, dan apakah `ajrih` dipakai untuk "takut".
