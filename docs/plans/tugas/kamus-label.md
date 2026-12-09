# kamus-label: selaraskan label tingkat di kamus dengan tabel situs

**Status: selesai, PR #18.** Brief di bawah adalah catatan saat tugas dibuat.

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

- 27 entri berlabel sumber yang berbeda keluarga dari tabel situs (sekarang tampil sebagai catatan "berbeda dari tabel situs"), mis. `bantal`, `cageur`, `heueuh`, `jalma`, `ical`, `kakara`, `karék`, `kuring` (kaikki lemes), `mastaka`, `modol`. Beberapa sudah dicatat di `docs/research/kamus-impor.md` ("perlu cek ke sumber tabel": `buka`, `nurut`, `kanyeri`, `perlu`, `kakara`, `karék`). Tabel tidak diubah; kalau sesi verifikasi tabel ingin memeriksa ulang, daftarnya mudah diambil dengan `sumberBedaDariSitus` di `src/lib/kamus-situs.ts`.
- Entri kaikki berglosa Inggris untuk kata di tabel (mis. `neda: to eat`, `imah: house`) tetap tanpa label tingkat, karena tidak ada cara aman mencocokkan artinya dengan baris tabel (`bumi` juga berarti "earth"). Label tabel hanya dipakai untuk entri yang sumbernya memberi tingkat atau yang arti Indonesianya sama dengan arti baris tabel.
- 1.067 entri berlabel sumber ada di luar tabel situs dan tidak berubah.
- Bentuk lain (`padanan`) masih dari sumber kamus, bukan dari tabel situs; untuk kata yang ada di tabel keduanya umumnya sama.

## Log

- 2026-12-09: brief dirinci sesi utama setelah jeda.
- 2026-12-09: selesai di cabang `fix/kamus-label`. Dibuat `src/lib/kamus-situs.ts` (tingkat menurut tabel `levels.ts` + `undak-usuk/kamus-*.ts`, dihitung saat dijalankan dari berkas tabel sehingga tidak bisa basi ketika tabel berubah; `kamus.json` tidak diubah). `HasilKamus` menampilkan tingkat tabel sebagai label utama dengan tautan ke `/undak-usuk/#tabel`; label sumber menjadi catatan "Label di <sumber>: ..." ("berbeda dari tabel situs" atau "lebih rinci dari tabel situs" untuk sedeng, panengah, lemes pisan, lemes dusun, cohag) dengan penjelasan bersumber di bawahnya. Catatan "sumber berbeda soal tingkat" hanya untuk kata di luar tabel. Kata di tabel yang ditampilkan: bentuk `sama` (kata yang sama di loma dan lemes, mis. `taun`) berlabel "Loma dan lemes (bentuk sama)". Uji: `src/lib/kamus-situs.spec.ts` (dahar, neda, tuang, imah, bumi, sim kuring, kata di luar tabel) dan e2e. Pemeriksaan: check, lint, test:unit (181 lulus), test:e2e port 4195 (66 lulus), cek:tampilan 92 halaman, 0 masalah. Tangkapan layar `/kamus/?q=dahar` dan `?q=sim kuring` di ponsel, terang dan gelap, dilihat langsung.
