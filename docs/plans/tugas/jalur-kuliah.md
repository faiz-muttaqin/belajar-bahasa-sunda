# jalur-kuliah: pelajaran tahap kuliah K01 sampai K07

**Status: selesai, PR #27.** Brief di bawah adalah catatan saat tugas dibuat.

Sesi `verif-kuliah` dipakai ulang (Sonnet, effort high). Port: 4193. Aturan bersama: [README.md](./README.md).

## Tujuan

Membangun K01 sampai K07 dari bagian 3.5 [jalur-pelajaran.md](../jalur-pelajaran.md) (subbagian Kuliah) sebagai pengayaan, memakai isi `jenjang/kuliah.ts` yang sudah kamu verifikasi (PR #5). Setiap unit kuliah dirujuk tepat satu kali (aktifkan ujinya seperti tahap sekolah di PR #21). Latihan rajékan untuk K02 yang sudah ada di `latihan-pola.ts` dipasang. Pola kuliah adalah metabahasa: tandai istilah sebagai `kenal`, aturan sebagai `pola`.

## Latar teknis (berubah sejak PR #24)

Halaman mendapat data dari `load` di `+page.server.ts`; penyiapan data pelajaran ada di `src/lib/server/pelajaran.ts`, tipe halaman di `src/lib/content/pelajaran/halaman.ts`. Jangan impor seluruh materi ke komponen (lihat `AGENTS.md`). Tahap sekolah ada di `src/lib/content/pelajaran/sekolah.ts` sebagai contoh. Kode pelajaran di peta video dan fungsi kode (cari `KODE_PELAJARAN`, `kodeDariId`) belum mengenal K.

## Lingkup

Boleh diubah: berkas baru `src/lib/content/pelajaran/kuliah.ts`, `src/lib/content/pelajaran/index.ts`, `types.ts`, `halaman.ts`, uji pelajaran, `src/lib/server/pelajaran.ts`, `src/routes/pelajaran/**` (hanya untuk menampilkan tahap kuliah), peta kode di `video.ts` bila perlu, tes e2e, brief ini. Jangan ubah `dasar.ts`, `sekolah.ts` dan komponen latihan atau dialog (sesi `jalur-bangun` sedang mengubahnya), dan isi materi.

## Selesai jika

Uji rujukan lulus (termasuk semua unit kuliah dirujuk), pemeriksaan README lulus termasuk `bun run build && bun run cek:tampilan -- --port 4193 --shot /pelajaran/ --shot /pelajaran/k02/` dan `node scripts/ukur-js.mjs --route /pelajaran/k02/` (tidak naik jauh dari halaman pelajaran lain), PR dibuka ke `main`.

## Temuan di luar lingkup

- Tidak ada pelajaran kuliah yang punya butir `hafal` atau dialog: tahap ini metabahasa, jadi isinya aturan (`pola`) dan istilah (`kenal`). K04 dan K06 tidak punya tema kosakata sendiri karena tabel 3.5 tidak menetapkannya.

## Log

- 2026-12-09: brief dibuat oleh sesi utama.
- 2026-12-09: K01 sampai K07 dibangun di `pelajaran/kuliah.ts` (seq 47 sampai 53), 12 unit kuliah masing-masing dirujuk sekali, uji rujukan diaktifkan untuk kuliah (31 pelajaran sekolah dan kuliah, 100 unit), kode K dikenali di `KODE_PELAJARAN`, latihan rajékan tampil di K02, kalimat pengantar pengayaan disesuaikan untuk kuliah, e2e ditambah. Lulus: check, lint, test:unit (196), test:e2e (110, port 4193), cek:tampilan 0 masalah (135 halaman), `ukur-js` K02 sama dengan S10, A07 dan D12. Tangkapan layar `/pelajaran/` dan `/pelajaran/k02/` dilihat sendiri.
