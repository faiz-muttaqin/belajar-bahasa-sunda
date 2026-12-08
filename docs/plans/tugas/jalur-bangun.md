# jalur-bangun: halaman pelajaran berjenjang (tahap 1)

Sub sesi: Sonnet, effort high. Port: 4197 (cek tampilan dan e2e). Mulai setelah ada slot kosong (rancangan sudah disetujui user, `ux-teks` sudah di-merge). Aturan bersama: [README.md](./README.md).

## Tujuan

Membangun tahap pertama jalur pelajaran sesuai [jalur-pelajaran.md](../jalur-pelajaran.md), dengan keputusan user di bagian 6 dokumen itu. Ini langkah 1 sampai 3 di bagian 5.7: tipe dan uji, data D01 sampai D12, rute daftar dan halaman pelajaran, progres dan tombol "Lanjutkan". D13 sampai D22, tahap sekolah, halaman ulasan Leitner dan ekspor progres adalah tugas `jalur-lanjut`.

## Latar

- Pelajaran hanya menunjuk id materi yang sudah ada, tidak menyalin isi (bagian 5.1). Notasi rujukan dan isi D01 sampai D12 ada di bagian 3.3.
- Tampilan memakai komponen dari `ux-teks` di `src/lib/components/learning/` (`Su`, `Penjelasan`, `Catatan`, `Contoh`, `ExampleList`, `VocabTable`); jangan menulis `lang="su"` atau gaya teks Sunda sendiri. Kajiannya: `docs/research/ux/pembeda-teks.md`.
- Penanda `hafal`, `pola`, `kenal` harus terbaca sebagai teks, bukan hanya warna (WCAG 1.4.1).
- Semua halaman di-prerender dan harus terbaca tanpa JavaScript; progres hanya dibaca setelah mount (bagian 5.5).

## Lingkup

Boleh diubah: berkas baru di `src/lib/content/pelajaran/` (tipe, data D01 sampai D12, indeks, uji), `src/lib/pelajaran/` (progres), `src/lib/kamus.ts` (dengan `KAMUS_AKTIF = false`), rute baru `src/routes/pelajaran/**`, beranda (`src/routes/+page.svelte`), navigasi dan tab bar di `src/lib/components/layout/` dan `navigation.ts`, komponen baru di `src/lib/components/learning/` (`LessonCard`, `CaraBadge`, `ReviewCards`), tes e2e, brief ini.

Jangan diubah: isi materi di `src/lib/content/*.ts`, `jenjang/`, `undak-usuk/` (kalau ada id yang hilang atau salah, catat di "Temuan di luar lingkup"), `docs/plans/rencana.md`.

## Langkah

1. Tipe (bagian 5.1, tanpa `PatternDrill`) dan uji `pelajaran.spec.ts` (bagian 5.4; untuk tahap ini aturan "setiap pasangan dan unit dirujuk paling sedikit sekali" cukup diuji untuk butir di D01 sampai D12, atau ditandai `skip` dengan alasan).
2. Data D01 sampai D12 persis dari bagian 3.3. Butir `kenal` di D02 ikut.
3. `/pelajaran/` (daftar per tahap; tahap lain tampil sebagai "segera" atau garis besar dengan tautan ke halaman jenjang yang sudah ada, berlabel "pengayaan") dan `/pelajaran/[id]/` (kerangka bagian 5.6).
4. Progres di `localStorage` (bagian 5.5): tandai selesai, terakhir dibuka, tombol "Sudah hafal" yang memasukkan butir ke kotak 1. Beranda: "Mulai dari D01" atau "Lanjutkan D0x".
5. Tab bar ponsel: "Pelajaran" menggantikan "Beranda" (Beranda tetap di menu).
6. Tes e2e: daftar dan satu halaman pelajaran tampil tanpa JavaScript; tandai selesai tersimpan dan "Lanjutkan" muncul setelah dimuat ulang.

## Selesai jika

Uji rujukan lulus untuk D01 sampai D12, pemeriksaan README lulus termasuk `bun run cek:tampilan -- --port 4197` (lihat sendiri tangkapan layar `/pelajaran/` dan `/pelajaran/d04/` di ponsel dan desktop, terang dan gelap), PR dibuka.

## Temuan di luar lingkup

(isi oleh sub sesi)

## Log

- 2026-12-08: brief dibuat oleh sesi utama; dirinci setelah user menyetujui rancangan.
