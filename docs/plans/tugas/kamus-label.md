# kamus-label: selaraskan label tingkat di kamus dengan tabel situs

Sesi `kamus-halaman` dipakai ulang (Sonnet, effort medium). Port: 4195. Aturan bersama: [README.md](./README.md).

## Masalah

Di `/kamus/?q=dahar`, hasil pertama berlabel "Panengah" (label Wikikamus), padahal tabel undak-usuk situs (`levels.ts`, `undak-usuk/kamus-*.ts`, sudah diverifikasi di PR #11) menyebut `dahar` loma, `neda` lemes untuk diri sendiri, `tuang` lemes untuk orang lain. Pelajar bisa mengira `dahar` tidak boleh dipakai sehari-hari. Kasus serupa: label hibersunda `sim kuring` di kolom loma (kemungkinan salah ketik di sumbernya; Suherman 2022 menyebutnya lemes untuk diri sendiri).

## Tujuan

Untuk setiap kata yang ada di tabel situs, tampilkan **tingkat menurut tabel situs** lebih dulu (dengan tautan ke `/undak-usuk/` atau pelajaran), lalu label sumber kamus sebagai keterangan tambahan berlabel sumbernya. Label rinci Wikikamus (sedeng, panengah, lemes pisan, lemes dusun, cohag) tetap tampil dengan penjelasan, tetapi tidak menjadi label utama bila tabel situs punya jawaban. Kata yang tidak ada di tabel situs tetap memakai label sumber seperti sekarang.

## Lingkup

Boleh diubah: `scripts/kamus/*` (misalnya menambah field tingkat dari tabel situs saat menggabung, lalu membuat ulang `static/data/kamus.json`), `src/lib/content/kamus/` (tipe dan uji), `src/lib/kamus.ts`, `src/lib/components/kamus/`, `src/routes/kamus/`, tes e2e kamus, brief ini. Jangan ubah tabel undak-usuk dan materi lain; perbedaan yang tetap mencurigakan ditulis di "Temuan di luar lingkup".

## Selesai jika

Uji: `dahar`, `neda`, `tuang`, `imah`, `bumi`, `sim kuring` tampil dengan tingkat tabel situs sebagai label utama; kata di luar tabel tidak berubah. Pemeriksaan README lulus termasuk `bun run build && bun run cek:tampilan -- --port 4195 --shot /kamus/`, dan tangkapan layar `/kamus/?q=dahar` di ponsel kamu lihat sendiri. PR dibuka ke `main`.

## Temuan di luar lingkup

(isi oleh sub sesi)

## Log

- 2026-12-09: brief dirinci sesi utama setelah jeda.
