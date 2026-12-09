# kinerja-muatan: halaman hanya memuat materi yang dipakainya

Sesi `kamus-halaman` dipakai ulang (Sonnet, effort high). Port: 4195. Aturan bersama: [README.md](./README.md).

## Masalah

Diukur 9 Desember 2026 (build lokal, ukuran belum dikompres): setiap halaman memuat satu berkas JavaScript sekitar 793 kB berisi seluruh materi, ditambah sekitar 138 kB tata letak; total sekitar 1,1 MB per halaman, termasuk beranda. Penyebab yang paling mungkin: halaman dan komponen mengimpor agregat `src/lib/content/index.ts` (dan indeks pelajaran yang menyelesaikan rujukan ke semua materi), sehingga semua materi ikut ke bundel klien.

## Tujuan

Setiap halaman hanya mengirim ke peramban data yang ia tampilkan, tanpa mengubah tampilan atau perilaku.

## Arah yang disarankan (kaji dulu, putuskan dengan alasan)

- Semua halaman di-prerender, jadi data bisa disiapkan saat build lewat `load` di `+page.server.ts` (prerender, adapter-static) dan diserialisasi ke HTML atau `__data.json`, alih-alih mengimpor modul materi di komponen. Pastikan hidrasi tetap cocok dan halaman tetap terbaca tanpa JavaScript.
- Bagian yang memang butuh data di klien (pencarian kamus, saringan, latihan, progres) memuat hanya yang perlu, atau memakai berkas data statis yang dimuat saat dibutuhkan seperti `static/data/kamus.json`.
- `src/lib/kamus-situs.ts` (label tabel situs di kamus) sebaiknya tidak menarik semua tabel undak-usuk ke bundel klien.

## Lingkup

Boleh diubah: cara impor dan pemuatan di `src/routes/**`, `src/lib/content/index.ts`, `src/lib/content/pelajaran/index.ts`, `src/lib/kamus*.ts`, komponen yang mengimpor materi, skrip pengukuran baru `scripts/ukur-js.mjs` (ukuran JavaScript per halaman, dipakai sebelum dan sesudah), tes, brief ini.

Jangan diubah: isi berkas materi dan nama atau letak berkasnya (sesi lain sedang mengubah isi `vocab.ts` dan `undak-usuk/*.ts`), `docs/plans/rencana.md`.

## Selesai jika

Tabel ukuran JavaScript per halaman sebelum dan sesudah untuk beranda, `/pelajaran/`, `/pelajaran/d01/`, `/kamus/`, `/kosakata/sapaan/`, `/undak-usuk/` dan `/babasan/` ada di PR (target: beranda dan halaman kecil jauh di bawah 300 kB tanpa kompres); semua pemeriksaan README lulus termasuk `bun run build && bun run cek:tampilan -- --port 4195` dengan 0 masalah dan seluruh tes e2e; tidak ada perubahan tampilan (bandingkan tangkapan layar beberapa halaman sebelum dan sesudah). PR dibuka ke `main`.

## Temuan di luar lingkup

(isi oleh sub sesi)

## Log

- 2026-12-09: brief dibuat oleh sesi utama.
