# Impor kamus: hasil dan bentrokan

Tugas `kamus-impor`, dikerjakan 8 Desember 2026. Rencana sumber: [kamus-sumber.md](./kamus-sumber.md). Daftar bentrokan lengkap (mesin): [kamus-impor-bentrokan.json](./kamus-impor-bentrokan.json).

## Yang dihasilkan

- Data mentah, tidak diubah, dengan README sumber (URL, ukuran, tanggal ambil, lisensi): `data/third-party/hibersunda/`, `kaikki/`, `wikikamus/`.
- `scripts/kamus/`: `unduh-wikikamus.ts` (unduh lewat API), `dari-*.ts` (konversi tiap sumber), `gabung.ts`, `bentrokan.ts`, `impor.ts` (menjalankan semuanya).
- `static/data/kamus.json` (1,1 MB), tipe di `src/lib/content/kamus/types.ts`. Dibuat ulang dengan `bun scripts/kamus/impor.ts` (tambah `--laporan` untuk menulis ulang daftar bentrokan). Tes unit menjaga berkas itu selalu sama dengan hasil impor ulang.

## Bentuk entri

`sunda`, `indonesia[]`, `inggris[]?`, `kelas?` (nama Indonesia: nomina, verba, ...), `tingkat?` (`loma`, `lemes`, `lemesSorangan`, `lemesBatur`, `kasar`, `lainnya`), `tingkatAsli?` (label sumber), `padanan?` (bentuk lain untuk makna yang sama per tingkat), `contoh[]?`, `catatan[]?`, `sumber[]`. Tanpa `tingkat` berarti sumber tidak menandainya. Dua tambahan terhadap daftar di brief: `lemes` (sumber tidak membedakan sorangan dan batur) dan `padanan`.

## Jumlah entri

| Sumber     | Data mentah                     | Entri setelah konversi        | Dengan tingkat | Dengan contoh |
| ---------- | ------------------------------- | ----------------------------- | -------------- | ------------- |
| hibersunda | 412 baris                       | 1.175 (satu per bentuk Sunda) | 1.175          | 0             |
| wikikamus  | 2.822 halaman                   | 3.012 (satu per baris arti)   | 1.343          | 756           |
| kaikki     | 3.414 baris (kata + kelas kata) | 3.431 (satu per arti)         | 64             | 406           |

Setelah digabung: 6.919 entri, 4.781 bentuk Sunda berbeda. Entri yang ada di lebih dari satu sumber: wikikamus + kaikki 387, hibersunda + wikikamus 282, ketiganya 11, hibersunda + kaikki 8. Entri yang punya arti Indonesia: 3.894 (kaikki hanya berglosa Inggris, jadi 3.025 entri kaikki-saja tidak punya arti Indonesia). Dua entri dari sumber yang sama tidak pernah dilebur, jadi jumlah per sumber tetap sama dengan sebelum penggabungan.

## Aturan konversi yang perlu diketahui

- Ejaan: NFC (e + aksen disatukan jadi é), spasi dirapikan, apostrof tipografis jadi lurus. Ejaan tidak diubah selain itu; ketiga sumber sudah memakai é dan eu.
- hibersunda: satu baris menjadi satu entri per bentuk di kolom loma, sorangan dan batur. Kata yang sama di kolom sorangan dan batur menjadi tingkat `lemes`. Kata lemes yang juga ada di kolom loma pada baris yang sama (151 baris, mis. baju, awéwé) hanya jadi satu entri `loma`: tabel sumber mengulang kata yang sama di semua kolom bila tidak ada bentuk lemes tersendiri. Teks dalam kurung di kolom arti (`suka(tentang makan)`) jadi `catatan`.
- wikikamus: hanya bagian `{{bahasa|su}}`. Tingkat dari templat di awal baris arti: `{{loma}}` ke `loma`, `{{lemes}}` dan `{{lemes pisan}}` ke `lemes`, `{{cohag}}` ke `kasar`, `{{sedeng}}`, `{{panengah}}`, `{{lemes dusun}}` ke `lainnya` (label asli disimpan di `tingkatAsli`). `lemes` dipersempit jadi `lemesSorangan` atau `lemesBatur` bila kata itu ada di parameter `hs` atau `hb` templat `{{suword}}` halaman yang sama (parameter itu juga sumber `padanan`). Ini kesimpulan impor, bukan label Wikikamus.
- wikikamus, tidak dipakai: parameter `sk` (10), `hsl` (24), `hl` (8) di `{{suword}}`, artinya tidak didokumentasikan dan belum dicek; kode kelas `p` (39 bagian) dikosongkan karena maknanya tidak jelas.
- kaikki: tingkat hanya dari kategori Loma, Lemes, Lemes ka batur, Cohag (64 entri); sisanya tanpa tingkat. Aksara Sunda dan kelas `character` dibuang. Terjemahan contoh berbahasa Inggris.

## Bentrokan antarsumber (20 bentuk)

Bentuk Sunda yang diberi tingkat berbeda oleh dua sumber atau lebih (lemes, lemesSorangan, lemesBatur dihitung serumpun; `lainnya` dilewati). Contoh: `bantal`, `kajang`, `ngagugu`, `jalma`, `nembé` (hibersunda loma, wikikamus lemes); `anggel`, `siang`, `calana`, `suku`, `leungit`, `sapertos` (hibersunda lemes, wikikamus loma); `sangu` dan `kuring` (hibersunda loma, kaikki lemes); `nyaho` (hibersunda loma, wikikamus dan kaikki kasar); `pariksa` dan `poho` (campur). Daftar lengkap di berkas JSON, kunci `antar`.

Dua pola di balik sebagian besar bentrokan:

1. Sumber berbeda dalam menamai kata yang sama dengan lawannya. Di hibersunda `suku` ada di kolom lemes, di Wikikamus berlabel loma; keduanya benar sebagai bagian dari sepasang bentuk, tetapi label per kata bertabrakan.
2. Label ganda: satu kata sah di dua tingkat (`poho`, `pariksa`).

Perlu dicatat: dua sumber memakai label yang tidak sama jenisnya. Wikikamus melabeli per kata dan memakai `sedeng`, `panengah` dan `lemes dusun` yang tidak ada di tabel mana pun milik situs ini. `dahar` berlabel `panengah` di Wikikamus (`neda` berlabel `sedeng`), sedangkan hibersunda, `levels.ts` dan semua tabel undak-usuk memakai `dahar` loma dan `neda` lemesSorangan. Karena itu `dahar` muncul sebagai dua entri (wikikamus `lainnya`, hibersunda + kaikki `loma`) dan tidak dilebur.

## Bentrokan dengan `levels.ts` dan `undak-usuk/kamus-*.ts`

Dibandingkan per bentuk: 1.840 bentuk di kolom loma, lemesSorangan, lemesBatur dan kasar pada tabel (`levels.ts`, `kamus-pagawean.ts`, `kamus-lain.ts`), dipisah di koma, garis miring dan titik koma dengan keterangan dalam kurung dibuang.

| Hasil                                 | Jumlah |
| ------------------------------------- | -----: |
| Bentuk tidak ada di data impor        |    388 |
| Ada di impor tanpa tingkat            |     99 |
| Ada di impor dengan tingkat yang sama |  1.279 |
| Ada di impor dengan tingkat berbeda   |     74 |

Sama berarti tingkat serumpun, atau bentuk itu disebut di `padanan` pada kolom yang sama. 388 bentuk yang tidak ada adalah frasa dan bentuk bersambung (`tilar dunya`, `hidep saréréa`) dan bentuk yang tidak masuk ketiga sumber; ini bukan salah.

Dari 74 yang berbeda:

- 50 adalah tabel menaruh kata di kolom lemes (`lemesSorangan` 44, `lemesBatur` 6) padahal sumber impor memberi `loma`. Hampir semuanya kata netral yang tabel ulang di kolom lemes karena tidak ada bentuk lemes tersendiri, mis. `beuheung`, `buuk`, `kuku`, `tuur`, `taun`, `naon`, `kumaha`, `kénca`, `katuhu`, `leumpang`, `kaluar`, `mikir`, `ngajar`. Sesuai dengan cara hibersunda menulisnya (kata sama di semua kolom), jadi ini bukan kesalahan tabel, tetapi halaman kamus sebaiknya tidak menampilkannya sebagai "lemes".
- 8 adalah tabel `loma` sementara impor `lemes`, `lemesSorangan` atau `lemesBatur` (hibersunda: `buka`, `nurut`, `kanyeri`, `perlu`, `kakara`, `karék`). Perlu cek ke sumber tabel.
- 13 memakai `lainnya` di impor (label Wikikamus `sedeng`, `panengah`, `lemes dusun`): `ningal`, `maot`, `pupus`, `tilar dunya`, `bubuang`, `nyaneut`, `mireungeuh`. Tabel menaruhnya di loma atau lemes, Wikikamus di tingkat tengah.
- 3 soal `kasar`: `heueuh` (tabel loma "ya", Wikikamus dan kaikki `kasar`), `paéh` (tabel kasar, Wikikamus loma), `modol` (tabel kasar, Wikikamus loma).

Selisih pada padanan, bukan hanya label: hibersunda menaruh `sim kuring` di kolom loma ("kuring, sim kuring" untuk "saya"), sedangkan `levels.ts` dan Wikipédia basa Sunda menaruhnya di lemesSorangan (`abdi, sim kuring`). Kemungkinan salah ketik di hibersunda (kolom sorangan baris itu berisi "abdi, sim abdi"); belum dicek ke sundapedia. Entri `sim kuring` tetap tampil sebagai loma di data impor; ini sebab bentrokan antarsumber `sim kuring | hibersunda: loma; wikikamus: lemes`. Tabel situs tidak diubah (di luar lingkup).

## Rekomendasi untuk halaman kamus

- Tampilkan `padanan` (lihat satu kata di semua tingkatnya) dan jangan memperlakukan `tingkat` di entri hibersunda sebagai kebenaran tunggal; tampilkan juga sumbernya.
- Sembunyikan atau beri catatan untuk label `lainnya` sampai ada yang menjelaskan sedeng/panengah. Wikikamus menganggap `dahar` panengah, tetapi tabel situs menganggapnya loma, dan itu yang dipakai pelajaran.
- Entri kaikki tanpa arti Indonesia (3.025) ditampilkan dengan glosa Inggris; pencarian dari bahasa Indonesia hanya menemukan hibersunda dan Wikikamus.
- Jangan menggabungkan hibersunda dengan sumber lain atas dasar arti saja: arti Indonesia di hibersunda satu kata per baris, di Wikikamus bisa berupa penjelasan panjang (mis. `tuang` sebagai artikel).

## Yang belum diperiksa

- Isi data per sumber tidak diverifikasi ulang ke sumber aslinya (sundapedia, halaman Wikikamus); hanya bentuk dan konsistensinya.
- Arti parameter `sk`, `hsl`, `hl` dan kode kelas `p` di Wikikamus.
- Lisensi data hibersunda (dikutip dari sundapedia) tidak jelas; dipakai atas izin pemilik situs ini untuk belajar pribadi.
