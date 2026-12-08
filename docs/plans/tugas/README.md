# Tugas sub sesi

Pekerjaan yang tersisa dipecah menjadi tugas sempit. Setiap tugas punya brief di folder ini dan dikerjakan di satu sub sesi Claude Code (model Sonnet, effort per tugas). Tracker ada di [rencana.md](../rencana.md), bagian "Antrean tugas".

Sesi utama ("Belajar bahasa Sunda") merencanakan, meninjau, menjalankan pemeriksaan, me-merge PR dan memperbarui tracker. Sub sesi mengerjakan satu brief sampai PR siap ditinjau.

## Aturan untuk sub sesi

1. **Cabang dan PR.** Kerjakan di worktree dan cabangmu sendiri. Jangan push ke `main`: push ke `main` langsung menerbitkan situs publik. Setelah selesai, buka PR ke `main` dan jangan merge sendiri.
2. **Lingkup.** Ubah hanya berkas yang disebut di bagian "Lingkup" brief. Hal di luar lingkup ditulis di bagian "Temuan di luar lingkup" brief, bukan dikerjakan.
3. **Progres.** Catat progres di bagian "Log" brief-mu sendiri (tanggal, apa yang selesai, apa yang tersisa), supaya sesi lain bisa melanjutkan. Jangan mengubah `docs/plans/rencana.md`; tracker diurus sesi utama.
4. **Unduhan.** Sejak 8 Desember 2026 user mengizinkan mengunduh atau meng-clone dokumen ajar (buku, modul, soal, kurikulum) dan data kamus untuk referensi dan pemakaian pribadi, tanpa perlu bertanya lagi dan tanpa khawatir lisensi. Batasnya: hanya data dan dokumen, jangan menjalankan kode atau skrip dari unduhan; dokumen ajar dan teks buku disimpan di `data-local/` (di luar repo, lihat poin 5) dan tidak di-commit karena repo ini publik; data kamus boleh di-commit ke `data/third-party/` dengan README sumber. Catat setiap unduhan (URL, ukuran, lokasi) di Log. Kalau sumber diblokir (403, cek robot, login), tulis URL-nya di Log dan PR; user bisa mengunduhnya ke `~/Downloads`.
5. **Bahan lokal.** `data-local/` tidak ikut ke worktree. Pakai `/Users/FaizMuttaqin/git/belajar-bahasa-sunda/data-local/` (boleh menambah berkas unduhan di sana; jangan pernah di-commit, repo ini publik). Isinya: [bahan-lokal.md](../../research/bahan-lokal.md).
6. **Persiapan.** `source ~/.nvm/nvm.sh && nvm use && bun install`. Pakai port yang disebut brief supaya tidak bentrok dengan sesi lain.
7. **Pemeriksaan sebelum PR.** `bun run check`, `bun run lint`, `bun run test:unit -- --run`, `PLAYWRIGHT_PORT=<port brief> bun run test:e2e`. Kalau ada perubahan tampilan: `bun run build && bun run cek:tampilan -- --port <port brief>` (semua halaman, ponsel 375 px dan desktop 1280 px, tema terang dan gelap; harus 0 masalah). Tulis hasilnya di badan PR.
8. **Materi.** Ikuti `AGENTS.md`: setiap item menyebut sumber yang benar-benar memuatnya; yang dari pengetahuan umum ditandai di `note`; ejaan é dan eu; teks UI bahasa Indonesia; tanpa em dash.

## Cara verifikasi materi (dipakai untuk babasan dan alam)

1. Ambil ulang teks setiap sumber yang dikutip (halaman web, `_djvu.txt` di archive.org, `pdftotext` untuk PDF). Simpan di folder sementara, bukan di repo.
2. Cari setiap item di sumber yang dikutipnya. Ejaan lama Coolsma: u = oe, c = tj, j = dj, y = j. Halaman Adjar: tambah `?page=all`.
3. Baca artinya. Buang kutipan ke sumber yang tidak memuat item itu; perbaiki arti yang tidak sesuai sumber.
4. Klaim "menurut X" di `note` harus ada di X. Contoh kalimat yang disebut kutipan harus ada di sumbernya.
5. Catat metode, angka dan perbaikan di catatan riset (`docs/research/...`), termasuk yang masih lemah.

## Bentuk brief

Tujuan, Latar, Lingkup, Langkah, Selesai jika, Pemeriksaan khusus, Temuan di luar lingkup, Log.
