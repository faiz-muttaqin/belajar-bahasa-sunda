# jalur-lanjut: pelajaran D13 sampai D22, ulasan dan ekspor progres

**Status: selesai, PR #20.** Brief di bawah adalah catatan saat tugas dibuat.

Sesi `jalur-bangun` dipakai ulang (Sonnet, effort high). Port: 4187 (cek tampilan dan e2e). Aturan bersama: [README.md](./README.md).

## Tujuan

Langkah 4 dan 5 di bagian 5.7 [jalur-pelajaran.md](../jalur-pelajaran.md) untuk tahap Dasar:

1. **D13 sampai D22**: rinci garis besar bagian 3.4 menjadi data seperti D01 sampai D12 (bisa, prasyarat, hafal 10 sampai 16 butir, pelengkap, pola, dialog, latihan, ulasan), lalu tambahkan ke `dasar.ts`.
2. **Halaman ulasan** `/pelajaran/ulasan/`: butir yang jatuh tempo dari kotak Leitner (`jawabButir`, `jumlahJatuhTempo` di `src/lib/pelajaran/progres.ts` sudah siap), kartu "ingat atau belum", dan jumlah jatuh tempo di beranda serta daftar pelajaran.
3. **Ekspor dan impor progres**: tombol simpan ke berkas JSON dan pulihkan dari berkas (bagian 5.5), tanpa menimpa data yang tidak dikenali.

Tahap sekolah (S, M, A) adalah tugas berikutnya untuk sesi yang sama (`jalur-sekolah`); tahap kuliah tugas no. 17.

## Bahan baru sejak D01 sampai D12

- Kosakata: `jenjang/sapopoe.ts` (9 tema kegiatan harian, rumah, pakaian, arah, transportasi, uang; PR #10) dan tema `kata-tanya`, `penunjuk`, `kata-depan-sambung`, `hari-bulan` di `vocab.ts` (PR #13).
- Dialog: 9 dialog baru di `dialogues.ts` (PR #16) dengan saran pemetaan di `docs/research/dialog-tambahan.md` (D13 `warung-nasi`, `meuli-papakean`; D14 `ka-dokter`; D16 `cuaca`; D19 `janji-panggih`; D20 dan D22 `wanohkeun-diri`, `di-sakola`, `di-kantor`).
- Latihan pola yang menunggu pelajarannya: -ar- untuk D14 (di `latihan-pola.ts`, PR #17).
- Video: peta di `src/lib/content/video.ts` sudah memuat D13 sampai D22.
- Bahan lokal: `docs/research/bahan-lokal-olah.md` (PR #15).

## Lingkup

Boleh diubah: `src/lib/content/pelajaran/**` (data, tipe, indeks, uji), `src/lib/pelajaran/**`, rute `src/routes/pelajaran/**`, beranda (hanya jumlah ulasan jatuh tempo dan tombol), komponen pelajaran di `src/lib/components/learning/`, tes e2e, brief ini.

Jangan diubah: isi materi di `src/lib/content/*.ts`, `jenjang/`, `undak-usuk/` (celah ditulis di "Temuan di luar lingkup"), `src/lib/kamus.ts` dan `src/lib/components/kamus/` (sesi `kamus-halaman`), `src/routes/undak-usuk/` (sesi `ux-teks`), `docs/plans/rencana.md`.

## Langkah

1. Hapus varian rujukan `{ type: 'grammar' }` bila memang tak lagi dipakai (temuan PR #13).
2. D13 sampai D22: pilih butir dengan alasan kegunaan; D21 (babasan) dan D22 (20 pasangan undak-usuk per blok) dipilih dari materi yang sudah diverifikasi. Teks `rule` dan `exceptions` mengikuti tabel 1.3 dan sumbernya.
3. Aktifkan lagi uji "setiap pasangan `levels` dirujuk" untuk tahap Dasar (unit kurikulum tetap menunggu `jalur-sekolah`).
4. Halaman ulasan dan ekspor/impor, dengan tes e2e (jatuh tempo, benar naik kotak, salah kembali ke kotak 1, ekspor lalu impor menghasilkan data sama, berkas asing ditolak tanpa menimpa).

## Selesai jika

Uji rujukan lulus, pemeriksaan README lulus termasuk `bun run build && bun run cek:tampilan -- --port 4187 --shot /pelajaran/ --shot /pelajaran/d20/ --shot /pelajaran/ulasan/` (lihat sendiri tangkapan layar), PR dibuka ke `main` dengan daftar butir per pelajaran.

## Temuan di luar lingkup

- **Varian `{ type: 'grammar' }` dihapus** (tipe, `resolveRef`, `refCount`, uji): sejak `rapikan-data` kata tanya D03 memakai `v:kata-tanya`.
- **Pemetaan dialog** berbeda sedikit dari saran `dialog-tambahan.md`: `meuli-papakean` ke D16 (tawar-menawar dan sifat, bukan D13 yang hanya tentang makanan), `angkot` ke D18 (alasan dan kalimat majemuk), `wanohkeun-diri` ke D20, `di-sakola` dan `di-kantor` ke D22. Kesembilan dialog baru terpakai.
- **D21** (babasan) tidak punya dialog dan latihan; uji mengecualikannya. 16 butir dipilih dari 190 butir `babasan.ts`: hanya yang punya contoh kalimat dan catatannya tidak menandai "satu sumber" atau arti yang belum dicek. Latihan babasan (pilih arti) belum ada: celah baru, dan tipe `PatternDrill` bukan tempat yang pas karena tidak punya `grammarId`.
- **D22**: 16 pasangan dari `uuVerbLevels` dan `uuOtherLevels`, dipilih menurut jumlah kemunculan di dialog dan latihan situs ini (bukan frekuensi bahasa sebenarnya; celah G2 tetap terbuka). Kata tanya, sebutan keluarga dan butir yang sudah ada di pelajaran lain tidak diulang.
- **Pola D19 dan D20** bersumber dari bagian aturan `uu-r-wa-telepon`, `uu-r-pasangan-mitoha` dan `uu-r-campur` yang sendiri menyatakan "tidak ada sumber"; keduanya ditampilkan dengan catatan "Tentatif" yang memisahkan saran dari yang bersumber.
- **Latihan pola tambahan** (17) untuk D13, D14 (ka-...-an), D16, D17 dan D18 di `latihan-pola.ts`, supaya pelajaran tanpa latihan membalas tetap punya latihan. Pengecoh jawaban ditulis sendiri dan perlu ditinjau penutur.
- **Pulihkan progres mengganti, tidak menggabung**: berkas divalidasi (hanya JSON `"v": 1`), pratinjau jumlah ditampilkan, dan progres diganti hanya setelah dikonfirmasi. Data di peramban yang tidak dikenali ikut tertimpa hanya bila pembelajar mengonfirmasi, dengan peringatan. Penggabungan bisa ditambahkan nanti bila perlu.
- **Selang Leitner** (1, 3, 7, 14, 30 hari) tetap pertimbangan sendiri; tanggal jatuh tempo memakai tanggal lokal peramban.
- Uji unit kurikulum (`it.skip`) menunggu tahap sekolah (`jalur-sekolah`).
- Label tombol berkas "Choose File" mengikuti bahasa peramban; tidak diubah supaya tetap pengendali asli yang aksesibel.

## Log

- 2026-12-09: brief dirinci sesi utama setelah jeda.
- 2026-12-09 (sub sesi jalur-bangun, dipakai ulang): selesai. D13 sampai D22 di `dasar.ts` (daftar butir di badan PR), varian `grammar` dihapus, uji "68 pasangan `levels` dirujuk tepat sekali" aktif lagi, 17 latihan pola tambahan, halaman `/pelajaran/ulasan/` (kotak Leitner, kartu "ingat atau belum", jumlah jatuh tempo di beranda dan daftar), simpan dan pulihkan progres. Pemeriksaan lokal: `check`, `lint`, `test:unit` (170 lulus, 1 skip), e2e di port 4187 (71 lulus) dan `cek:tampilan` (0 masalah, 103 halaman) lulus; tangkapan layar `/pelajaran/`, `/pelajaran/d20/` dan `/pelajaran/ulasan/` dilihat sendiri. Berkas kamus dan halaman Undak-usuk tidak disentuh.
