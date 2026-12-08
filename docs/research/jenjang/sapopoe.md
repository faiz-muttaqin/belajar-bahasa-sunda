# Kosakata kehidupan sehari-hari (`src/lib/content/jenjang/sapopoe.ts`)

9 tema, 135 kata, 14 sumber (daftar dan URL ada di `sapopoeSources`). Mengisi celah G3 dan G6 di `docs/plans/jalur-pelajaran.md`. Belum ada penutur asli yang mengecek.

## Tema

| Tema                | Kata | Isi                                                              |
| ------------------- | ---- | ---------------------------------------------------------------- |
| `kegiatan-pagi`     | 8    | gosok gigi, handuk, cermin, berdandan, berganti baju             |
| `kerja-rumah`       | 21   | menyapu, mengepel, menyetrika, menjemur, sampah, bersih, kunci   |
| `dapur-masak`       | 14   | memasak, kompor, api, merebus, wajan, alat makan                 |
| `ibadah-harian`     | 7    | azan, doa, wudu (loma dan lemes), sajadah, mukena, subuh, magrib |
| `kerja-harian`      | 10   | ke kantor, pabrik, pekerja, gaji, libur, rapat                   |
| `balanja-duit`      | 13   | berbelanja, jualan, menawar, ongkos, kembalian, tabungan, dompet |
| `barang-imah`       | 16   | kasur, tikar, kursi, lemari, jendela, pintu, atap, lampu         |
| `pakaian`           | 15   | kemeja, kaus, sepatu, sandal, ikat pinggang, kancing, tas        |
| `arah-transportasi` | 31   | lempeng, méngkol, parapatan, alun-alun, setatsion, macét, angkot |

## Sumber dan cara membacanya

- **Kamus Indonesia-Sunda-Cerbon, Balai Bahasa Jabar (2022)**: sumber utama. PDF diunduh ke `data-local/kamus/balai-id-su.pdf` (2,8 MB, tidak di-commit) lalu `pdftotext -layout`. Tiap kata Indonesia ada dengan padanan Sunda; bentuk lemes ditandai "(lem)". Dari 73 klaim "Balai: X = Y" di `note`, semuanya dicocokkan ke baris kamus (beberapa bentuk bersarang di bawah kata induk, misalnya kaus kaki di bawah kaus).
- **Pamekar SD I sampai VI dan SMA XI** (`data-local/buku/`): bacaan tanpa definisi. Dipakai untuk memastikan kata itu dipakai dan untuk 19 contoh kutipan. Semua kutipan dicari ulang di teks bukunya; hasil pencarian itu membetulkan nomor buku di empat contoh (lempeng dan parapatan ternyata dari buku SMA XI, bukan SD) dan mengganti satu contoh (runtah) dengan kalimat yang benar-benar ada.
- **Wikipédia Sunda**: Angkot dan Beus (diambil lewat API, kalimat pembuka dibaca).
- **Wikikamus, Wiktionary (kaikki) dan hibersunda** lewat `static/data/kamus.json`: pembanding tingkat bahasa dan arti.

## Tingkat bahasa

Balai hanya menandai bentuk lemes. Kata tanpa tanda dan tanpa pasangan lemes diberi `netral`. Pasangan lemes yang ditemukan: minyak/lisah, wulu/abdas, payung/pajeng, kacamata/kacapanon (hanya di `alt`, dengan awalan "lemes:"). Catatan yang bertentangan antar sumber dicatat di `note` (bantal sudah dihapus karena ada di undak-usuk; kacapanon: Balai lemes, Wikikamus loma).

## Tumpang tindih

16 kata yang ternyata sudah ada di `vocab.ts`, `levels.ts`, `alam.ts` atau `undak-usuk/` tidak dimasukkan lagi (sasarap, dangdan, nyangu, béas, bungbu, uyah, gula, ngajual, mayar, bantal, simbut, jamban, payung, naék, nganteur, dua). Deskripsi tema menyebut tempat kata itu ada. Untuk `v:tema/kata` yang dipakai pelajaran: kata-kata itu dirujuk dari tema aslinya.

## Yang masih lemah

- **Tanpa definisi di sumber yang dibaca:** kompor, ngaliwet (arti dari konteks dan pengetahuan umum), magrib, subuh, trotoar, taksi, treuk, kaméja versi Sunda ada di Balai tetapi tidak di buku.
- **Sumber bertentangan:** méngkol (dialog di situs menulis mengkol, Wikikamus dan Balai méngkol), kacapanon (loma atau lemes), stasion lawan setatsion (Balai dan Pamekar IV: setatsion; dialog di situs: stasion).
- **Tidak ditemukan padanan:** kata untuk "mematikan lampu" (Balai hanya memberi maéhan, membunuh); lalu lintas (Balai: patalimarga, tidak dimasukkan karena terdengar buatan); nama hari dan bulan (celah G9, bukan tugas ini).
- **Contoh disusun:** 3 kalimat (sapatu, méngkol, parapatan), ditandai di `note`.
- `audit:undak-usuk` tidak memeriksa tema ini (hanya contoh di `undak-usuk/`); 6 temuan yang ada adalah temuan lama.

## Cara mengecek ulang

```bash
curl -L -o balai-id-su.pdf "https://balaibahasajabar.kemendikdasmen.go.id/wp-content/uploads/2023/09/Buku-Kamus19-Lengkap_compressed.pdf"
pdftotext -layout balai-id-su.pdf balai.txt   # cari kata Indonesia di kolom kiri
```
