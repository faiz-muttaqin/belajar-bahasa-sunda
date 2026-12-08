# Verifikasi kamus-pagawean, aturan dan latihan (8 Desember 2026)

Berkas: `undak-usuk/kamus-pagawean.ts` (194 entri), `aturan.ts` (18 aturan, 101 sebutan keluarga), `latihan.ts` (13 dialog, 48 latihan). Tugas: [verif-undak-usuk.md](../../plans/tugas/verif-undak-usuk.md).

## Metode

Teks sumber diambil ulang ke folder sementara (tidak di repo): tabel 23 citakan `tatakrama_*` Wikipédia Sunda (`action=raw`), teks OCR Coolsma 1985 dan kamus 1913, Djajasudarma 1994, Kats 1982 (archive.org), PDF Arifin 2016 dan Suherman 2022 (`pdftotext`), 40 halaman web yang dikutip aturan dan latihan, serta data hibersunda dan Wikikamus yang sudah ada di `data/third-party/`. Pemeriksaan dibuat dengan skrip sementara (bun), hasilnya dibaca satu per satu:

1. Per bentuk dan kolom: 1.236 bentuk di kolom loma, diri sendiri dan orang lain dicocokkan ke kolom yang sama di Wikipédia Sunda, hibersunda dan templat `suword` Wikikamus (dengan pelonggaran imbuhan). 995 cocok, 55 ada di kolom lain, 186 tidak ditemukan pada sumber tabel yang dikutip.
2. Selisih dibaca manual. Hampir semuanya bentuk berimbuhan dari bentuk dasar yang ada di tabel (ngawaler dari waler), kata netral yang diulang di kolom lemes (pola `x | x | y` di tabel Wikipédia), atau selisih antarsumber yang sudah dicatat di `note`.
3. Kutipan: 631 pasangan entri-sumber diperiksa; 19 tanpa dukungan kata. Semuanya entri netral yang mengutip Djajasudarma 1994 untuk konsep kata netral (ada di sumber), atau lema Coolsma yang tidak berejaan sama. Lema Coolsma 1913 untuk 57 entri dibaca langsung (kagok k., kandeg l.; uluk salam k., unjuk salam l.; njeuseul l.p. dan njarekan k. cocok dengan catatan).
4. Klaim di `note` (129 kalimat dengan nama sumber dan bentuk, 12 klaim label Wikikamus seperti panengah dan sedeng): semua cocok, termasuk contoh kalimat Wikikamus (ngalongok, kumbah) yang bertanda tebal di sumbernya.
5. Arti: glos 140 entri dibandingkan dengan glos hibersunda dan Wikikamus; 19 tanpa tumpang tindih kata, semuanya variasi (menyusul/udag, terhalang/tanggung) bukan salah arti.
6. aturan dan latihan: 385 kalimat Sunda dicocokkan (trigram) ke seluruh teks sumber. 119 ditemukan di sumber, 147 menyatakan disusun (tiap dialog dan latihan memang disusun, tertulis di kepala `latihan.ts`), 119 sisanya latihan jawaban yang disusun. 84 kutipan berkutip dua dicek: yang tidak ditemukan adalah contoh salah yang sengaja ditulis. Angka (22% dan 15% Suherman, 400 sampai 500 kata loma di Wikipedia Indonesia, 633 kata Ardiansah) cocok. 101 sebutan keluarga: semua bentuk ada di Wikipédia Sunda, detikJabar, Arifin atau Kats. `Pangéstu, hatur nuhun` ada di Wikivoyage, `nyatu` kasar dan J-1/J-2 ada di buku guru Pamekar kelas II (catatan: Pamekar menyebut dahar kecap sedeng, bukan loma).

## Perbaikan

- `uu-v-titip-pesan`: kolom diri sendiri `wiat saur` diganti `wiat sanggem`. Arifin menulis `wiat saur` di kedua kolom lemes, tetapi hibersunda (dari Sundapedia) memberi `wiat sanggem | wiat saur`, dan pasangan sanggem (diri sendiri) dan saur (orang lain) ada di tabel Suherman 2022. Satu-satunya kesalahan arah yang ditemukan. Sumber `uu-vs-hibersunda` ditambahkan ke `uuVerbSources`.
- `uu-v-sampai`: catatan menyebut hibersunda memberi `dugi` di kedua kolom.
- Tidak ada kutipan palsu yang perlu dibuang dan tidak ada arti yang perlu diganti.

## Pembanding kamus-impor: 74 bentuk berbeda

Dibaca satu per satu terhadap baris tabel Wikipédia Sunda, hibersunda dan Wikikamus. Bentuk di berkas lingkup tidak diubah karena sumber tabel mendukung; yang berada di `levels.ts` dan `kamus-lain.ts` hanya dicatat (di luar lingkup).

- Kata netral diulang di kolom lemes (±50: beuheung, buuk, kuku, tuur, taun, naon, kumaha, kénca, katuhu, leumpang, kaluar, mikir, ngajar, ngégél, hitut, udul, apal, mangku, teureuy ...). Wikipédia Sunda memakai pola yang sama (`gado | gado | angkeut`); Wikikamus melabelinya `loma` karena menaruh bentuk lemes di `h`. Dipertahankan; halaman kamus sebaiknya tidak menampilkannya sebagai "lemes".
- `lainnya` (sedeng, panengah): `ningal` (SW: ningal / ningalian di kedua kolom lemes), `mireungeuh` (SW persis: bireungeuh / mireungeuh | mireungeuh | ningali), `nyaneut` (SW: caneut / nyaneut | nyaneut | ngaleueut), `bubuang` (SW loma: buang / bubuang / ngising; Wikikamus sedeng), `wanoh` (hibersunda: wanoh di kolom diri sendiri), `maot`, `pupus`, `tilar dunya` (SW: maot | maot | pupus / tilar dunya). Dipertahankan menurut Wikipédia Sunda; label Wikikamus dicatat sebagai selisih.
- hibersunda `loma` vs tabel lemes (`buka`, `nurut`, `raksa`, `kakara`, `karék`, `kanyeri`, `perlu`): SW memuat buka (puasa) di loma dan buka di diri sendiri; nurut di loma dan diri sendiri pada baris berbeda; kakara dan karék di loma. Dipertahankan.
- `modol` (tabel kasar, Wikikamus loma) dan `paéh`: bukan klaim baru; Wikikamus menaruh `modol` di `l` dan `ngising` memakai `ch=modol`, jadi kasar hanya menurut Mamikos (dicatat di entri). `paéh` Wikikamus loma, tabel `levels.ts` kasar; belum ada sumber ketiga.
- `sim kuring`: hibersunda menulis `kuring, sim kuring | abdi, sim abdi | sim abdi`, Wikipédia Sunda `kuring / déwék / urang | abdi / sim kuring`, dan Suherman 2022 memakai "Sim kuring bade mios ka Bandung". Jadi `sim kuring` lemes untuk diri sendiri; hibersunda kemungkinan salah ketik. `levels.ts` benar.

## Yang masih lemah

- Semua item tetap draf sampai dicek penutur asli.
- Wikipédia Sunda, Arifin, hibersunda dan Rupa Sundapura bukan saksi independen (satu daftar).
- Pemeriksaan kata per kolom tidak menangkap bentuk yang salah tetapi ada di tabel yang sama.
- Dialog dan latihan disusun; yang diperiksa hanyalah arah hormat (`bun run audit:undak-usuk`, 502 kalimat, tanda sama seperti [arah-hormat.md](./arah-hormat.md)) dan kutipan sumbernya.
