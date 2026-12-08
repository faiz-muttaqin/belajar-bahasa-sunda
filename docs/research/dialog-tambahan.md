# Dialog tambahan (8 Desember 2026)

Tugas `celah-dialog` (celah G7). Sembilan dialog baru di `src/lib/content/dialogues.ts`; sepuluh dialog lama tidak diganti idnya.

## Dialog baru

| id               | Situasi                                 | Tingkat | Pelajaran yang cocok                               |
| ---------------- | --------------------------------------- | ------- | -------------------------------------------------- |
| `warung-nasi`    | memesan makanan di warung nasi          | lemes   | D13 (makanan, rasa, warung makan)                  |
| `angkot`         | naik angkot                             | lemes   | D12 (ulangan) atau tema arah dan transportasi      |
| `janji-panggih`  | janji bertemu kakak sepupu lewat telpon | lemes   | D19 (telepon dan chat)                             |
| `cuaca`          | membicarakan cuaca dengan tetangga      | lemes   | D16 (sifat dan perbandingan) atau tema cuaca (S05) |
| `ka-dokter`      | memeriksakan anak ke dokter             | lemes   | D14 (tubuh, sehat dan sakit)                       |
| `meuli-papakean` | membeli baju di toko                    | lemes   | D13 atau D16 (tawar-menawar, sifat)                |
| `di-sakola`      | murid terlambat dan bertanya ke guru    | lemes   | D22 (undak-usuk intensif)                          |
| `di-kantor`      | dua rekan kerja saling minta tolong     | lemes   | D22                                                |
| `wanohkeun-diri` | perkenalan lengkap dengan orang tua     | lemes   | D20 (silaturahmi) atau D22                         |

Pemetaan hanya saran; `pelajaran/dasar.ts` tidak diubah di tugas ini.

## Dasar dan metode

- Semua dialog disusun untuk latihan dan bertanda "Disusun untuk latihan, bukan kutipan percakapan nyata". `ka-dokter` mengikuti dialog di Pamekar kelas II (Randi di Puskesmas) dengan enam kalimat dikutip (dipendekkan) dan ditandai di `note`; sisanya disusun.
- Kosakata dari `jenjang/sapopoe.ts` (Balai 2022, Pamekar), `jenjang/alam.ts` dan `vocab.ts`. Semua kata di dialog baru dicek ada di teks Balai, buku Pamekar atau berkas konten yang sudah ada; satu-satunya yang tidak ada adalah `ongkosna` (ongkos ada di sapopoe) dan `filena` (serapan).
- `tambihan` (nambah, lemes `tambih`) dikonfirmasi di Balai: "tambah; (lem) tambih". Bentuk `tambihan` untuk "ditambah" diturunkan dan ditandai perlu cek.
- Arah hormat dicek dengan `bun run audit:undak-usuk` (572 kalimat, sama 6 tanda seperti sebelumnya; tidak ada temuan baru). Pemeriksaan manual menangkap dan memperbaiki: `ngabantun` untuk orang lain (jadi `nyandak`), `hoyong` untuk menanyai pembeli (jadi `rék`), `ngagaduhan` (jadi `gaduh`).
- Penjual, guru, dan orang tua berbicara loma kepada yang lebih muda; pembeli, murid, dan anak lemes kepada mereka. Ini ditulis di `note` supaya tidak terbaca sebagai tidak sopan.
- Ejaan disamakan dengan Balai dan Pamekar: `setatsion` dan `méngkol` (sebelumnya `stasion` dan `mengkol` di dialog `tanya-jalan`).

## Yang masih lemah

- `ngabantosan` (SW babantos vs Wikipedia Indonesia: bantos lemes dusun), `tambihan`, `lempeng` dengan arti lancar, dan `Heug` ditandai perlu cek.
- Semua draf sampai dicek penutur asli.
