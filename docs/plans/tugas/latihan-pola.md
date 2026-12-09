# latihan-pola: latihan untuk pola, angka dan jam

**Status: selesai, PR #17.** Brief di bawah adalah catatan saat tugas dibuat.

Sesi `jalur-bangun` dipakai ulang (Sonnet, effort high). Port: 4184 (cek tampilan dan e2e). Aturan bersama: [README.md](./README.md).

## Tujuan

Menutup celah G4 dan G8 di bagian 4 [jalur-pelajaran.md](../jalur-pelajaran.md): latihan untuk pola (bukan hanya "pahami dan balas"), serta latihan membaca angka, harga dan jam. Setiap jawaban dan alasannya bersumber pada aturan di tabel 1.3 rancangan (dan sumber yang dikutip di sana).

## Latar

- Tipe `PatternDrill` diusulkan di bagian 5.1 rancangan; jenis `pilih-bentuk`, `ubah-bentuk`, `tebak-dasar`. Tambahkan jenis untuk angka dan jam bila perlu (misalnya `baca-angka`).
- Pelajaran D01 sampai D12 sudah ada (`src/lib/content/pelajaran/dasar.ts`); halaman pelajaran di `src/routes/pelajaran/[id]/+page.svelte`, progres di `src/lib/pelajaran/`. Angka belasan memakai `welas` (Coolsma 1913) sejak PR #8.
- Sesi `rapikan-data` sedang mengubah `dasar.ts` (rujukan D03 dan D06) dan `vocab.ts`. Supaya tidak bentrok, **jangan ubah `dasar.ts`**: petakan latihan ke pelajaran dari berkas latihanmu sendiri (misalnya `lessons: ['d05']`).

## Lingkup

Boleh diubah: `src/lib/content/pelajaran/types.ts` (tambah `PatternDrill`), berkas baru `src/lib/content/pelajaran/latihan-pola.ts` dan ujinya, `src/lib/content/pelajaran/index.ts` (indeks latihan per pelajaran), komponen baru di `src/lib/components/learning/` (misalnya `LatihanPola.svelte`), `src/routes/pelajaran/[id]/+page.svelte` (bagian baru "Latih polanya" setelah blok pola), `src/lib/pelajaran/` (simpan hasil dengan kunci tersendiri, misalnya `pola:<id>`), tes e2e, brief ini.

## Langkah

1. Tipe dan uji: setiap latihan punya `grammarId` yang ada, jawaban yang benar termasuk pilihan (untuk `pilih-bentuk`), alasan satu kalimat, sumber yang ada, dan pelajaran yang ada.
2. Isi: N- dan di- (D11), ingkar dan penanda waktu (D05), angka dan harga (D06), jam dan waktu (D10), perintah dan `-keun` (D12), serta beberapa untuk -ar- dan rajékan yang ditandai untuk pelajaran D13 ke atas. Kira-kira 6 sampai 10 per pelajaran. Contoh kata diambil dari materi situs atau sumber yang dikutip, bukan dikarang; pengecualian yang ada di tabel 1.3 ikut dilatih.
3. Tampilan: satu soal per kartu, umpan balik langsung dengan alasan dan pola yang dirujuk, tetap terbaca tanpa JavaScript (soal dan kunci di balik `details`).
4. Simpan hasil di progres (kunci terpisah dari latihan membalas) tanpa menimpa data lama.

## Selesai jika

Pemeriksaan README lulus termasuk `bun run build && bun run cek:tampilan -- --port 4184 --shot /pelajaran/d05/ --shot /pelajaran/d11/` (lihat sendiri tangkapan layar), PR dibuka ke `main` dengan jumlah latihan per pelajaran.

## Temuan di luar lingkup

- **Jam**: Wikivoyage menyediakan bagian "Clock time" tetapi kosong untuk bahasa Sunda; satu-satunya pola jam di sumber adalah `tabuh` + angka + bagian hari (Mamikos). Jadi tidak ada latihan setengah jam, seperempat jam atau menit. Nama hari dan bulan (G9) juga tidak dilatih sebelum dicocokkan dengan Pamekar atau Wikipédia Sunda.
- **Pilihan jawaban salah** ditulis sendiri sebagai pengecoh (bentuk yang melanggar aturan, misalnya `ngakol` untuk `takol`); hanya jawaban benar, contoh dan alasan yang datang dari materi atau sumber. Perlu ditinjau penutur.
- **Latihan untuk pelajaran yang belum ada** (-ar- untuk D14 dan S10, rajékan untuk S10 dan K02) sudah ditulis tetapi belum tampil sampai pelajaran itu dibangun (`jalur-lanjut`); kodenya terdaftar di `PLANNED_LESSONS`.
- Uji tidak memeriksa bahwa `grammarId` sebuah latihan ada di blok pola pelajarannya, supaya tidak bergantung pada `dasar.ts` yang sedang diubah `rapikan-data`. Pemeriksaan itu bisa ditambahkan setelah perubahan itu di-merge.
- Hasil latihan pola disimpan di rekaman `latihan` yang sama dengan latihan membalas, dengan awalan `pola:` pada kuncinya, jadi data lama tidak berubah dan tidak ada format baru.
- Jawaban ketik dibandingkan tanpa memperhatikan aksen, huruf besar dan spasi berlebih (é dan e dianggap sama); selisih é dan e tetap diajarkan di D01 dan di tabel jawaban.

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
- 2026-12-08: dirinci sesi utama setelah `jalur-bangun` dan `sapopoe` di-merge.
- 2026-12-08 (sub sesi jalur-bangun, dipakai ulang): selesai. Tipe `PatternDrill` (jenis ditambah `baca-angka`, ditambah `lessons`, `choiceLang`), `latihan-pola.ts` dengan 53 latihan bersumber: D05 9, D06 8, D10 6, D11 11, D12 7, D14 dan S10 6 (-ar-), S10 dan K02 6 (rajékan). Komponen `LatihanPola.svelte`, bagian "Latih polanya" di halaman pelajaran, hasil di `latihan` dengan kunci `pola:<id>`. `dasar.ts` tidak diubah. Pemeriksaan lokal: `check`, `lint`, `test:unit` (141 lulus, 1 skip), e2e di port 4184 (42 lulus) dan `cek:tampilan` (0 masalah) lulus; tangkapan layar D05 dan D11 dilihat sendiri. Sumber baru yang diambil: Wikivoyage Sundanese phrasebook (teks mentah, hanya dibaca untuk memeriksa angka dan jam, tidak disimpan di repo).
