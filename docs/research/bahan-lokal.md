# Bahan lokal (`data-local/`)

Folder `data-local/` ada di `.gitignore`: berisi dokumen dan teks buku untuk dilanjutkan nanti. Jangan di-commit, karena repo ini publik.

## Menyiapkan ulang

1. Pastikan `pdftotext` ada (`brew install poppler`).
2. Unduh PDF yang diblokir untuk robot ke folder Downloads (tautan di bawah).
3. Jalankan:

```bash
python3 scripts/siapkan-bahan.py
```

Skrip menyalin PDF (file asli tetap di Downloads), mengekstrak teksnya, dan menyimpan teks buku Pamekar. Aman dijalankan berulang.

## Isi

| Berkas di `data-local/`                     | Sumber                                                                                                           | Sudah dipakai                      | Bisa dikerjakan                                                                    |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------- |
| `kurikulum/kikd-sd-2017`                    | [Drive, KI/KD SD](https://drive.google.com/open?id=1jSyPiw1AHcnTI4fe4RfsqYfzn9YwXARr)                            | 45 unit SD                         | Materi pembelajaran per KD (bagian silabus) belum dibaca                           |
| `kurikulum/kikd-smp-2017`                   | [Drive, KI/KD SMP](https://drive.google.com/open?id=1ONZoYheDcBAitoGcyk_C9ycB-DwdNero)                           | 21 unit SMP                        | Sama seperti SD                                                                    |
| `kurikulum/silabus-sd-kelas-2-2013`         | [Google Docs](https://docs.google.com/document/d/16BbR_zPfX07DGYqTsEhxoHzvsHU1b3F-Nw5AoDfRYog/export?format=pdf) | Belum                              | Kegiatan per tema Kelas II (versi 2013)                                            |
| `modul/pkb-sd-kk-e-adegan-kecap`            | [core.ac.uk 227157002](https://core.ac.uk/download/227157002.pdf)                                                | Diolah (lihat bahan-lokal-olah.md) | Contoh pembentukan kata dengan halaman untuk `latihan-pola`                        |
| `modul/pkb-sma-kk-f-frasa-kalimah-pantun`   | [core.ac.uk 227157013](https://core.ac.uk/download/227157013.pdf)                                                | Belum                              | Frasa, kalimat, carita pantun                                                      |
| `modul/pkb-sma-kk-h-aksara-sajak-guguritan` | [core.ac.uk 227157015](https://core.ac.uk/download/227157015.pdf)                                                | Daftar KD Kelas XI                 | Aksara Sunda, sajak, guguritan                                                     |
| `soal/sas-sd-kelas-6-semester-1`            | [Google Docs](https://docs.google.com/document/d/1Q4AeEE8NHGuuDADvQuKv-98DByh4O8EV/export?format=pdf)            | Belum                              | Latihan membaca Kelas VI (pilihan ganda, kunci jawaban tidak disertakan)           |
| `buku/pamekar-sd-1` sampai `-6`             | dokumen.pub dan ebin.pub (URL di baris pertama tiap berkas)                                                      | Judul pelajaran                    | Kosakata per tema, teks bacaan, dongéng, dialog                                    |
| `buku/pamekar-smp-7` dan `-8`               | dokumen.pub (URL di baris pertama tiap berkas)                                                                   | Belum                              | Teks bacaan, dialog, surat; daftar di [bahan-lokal-olah.md](./bahan-lokal-olah.md) |
| `buku/pamekar-sma-10` sampai `-12`          | fliphtml5 dan dokumen.pub                                                                                        | Judul bab                          | Contoh biantara, carpon, istilah sastra                                            |

Teks buku berasal dari OCR atau ekstraksi halaman web, jadi ada huruf yang terpisah dan ejaan yang perlu dicek.

## Diunduh tetapi tidak dipakai

Dokumen berikut dari tautan hasil pencarian ternyata bukan materi Bahasa Sunda (kata "Sunda" tidak muncul), jadi tidak disalin: `5. KTSP BAB 3`, `6. KI-KD PAI`, `B.1. KI dan KD ... B. Indonesia`, `Dokumen KI_dan_KD_SD`, `KI-KD Kelas 1 SD Kurikulum 2013`, `Kelas 3 KD SD Kurtilas`, `Kelas 4 KI KD Kurtilas`. Boleh dihapus dari Downloads, begitu juga salinan berakhiran `(1)` yang identik.

## Belum diunduh

- KI/KD resmi SMA/SMK (unit SMA masih mengikuti bab buku).
- Kamus: lihat [kamus-sumber.md](./kamus-sumber.md).
- `kamus/balai-id-su.pdf` (Kamus Indonesia-Sunda-Cerbon, Balai Bahasa Jabar 2022): sudah diunduh, dipakai oleh `sapopoe`.

Ringkasan pemakaian bahan yang sudah diolah: [bahan-lokal-olah.md](./bahan-lokal-olah.md).
