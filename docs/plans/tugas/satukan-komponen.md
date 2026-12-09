# satukan-komponen: komponen latihan dan dialog yang dobel, kata ganti di D02 dan A02

Sesi `jalur-bangun` dipakai ulang (Sonnet, effort medium). Port: 4187. Aturan bersama: [README.md](./README.md).

## Tujuan

1. **Satukan komponen** (temuan PR #7): `LatihanSoal.svelte` dan `DialogPelajaran.svelte` meniru isi `src/routes/latihan/+page.svelte` dan `src/routes/percakapan/+page.svelte`. Jadikan satu komponen bersama yang dipakai di kedua tempat. Tidak boleh ada perubahan tampilan: bandingkan HTML prerender dan tangkapan layar halaman `/latihan/`, `/percakapan/` dan dua halaman pelajaran sebelum dan sesudah, seperti cara PR #24.
2. **Kata ganti** (PR #22): blok "Kata ganti dari lemes sampai kasar" di D02 dan A02 sekarang dirangkai dari `levels.ts`; rujuk tema baru `v:kata-ganti` (30 bentuk, urut lemes ke kasar), tetap dalam batas 16 butir hafalan per pelajaran (sisanya `kenal` atau pelengkap). Notasi lengkap ada di badan PR #22.

## Latar teknis

Sejak PR #24 halaman mendapat data dari `+page.server.ts`; penyiapan data pelajaran di `src/lib/server/pelajaran.ts`. Jangan impor seluruh materi ke komponen (lihat `AGENTS.md`).

## Lingkup

Boleh diubah: komponen latihan dan dialog di `src/lib/components/learning/`, `src/routes/latihan/+page.svelte`, `src/routes/percakapan/+page.svelte`, `src/routes/pelajaran/[id]/+page.svelte` (hanya pemakaian komponen), `src/lib/content/pelajaran/dasar.ts` dan `sekolah.ts` (hanya blok kata ganti D02 dan A02), uji, tes e2e, brief ini. Jangan ubah berkas pelajaran kuliah dan `index.ts` pelajaran (sesi `verif-kuliah` sedang menambah tahap kuliah) kecuali benar-benar perlu, dan isi materi.

## Selesai jika

HTML dan tangkapan layar halaman yang disebut sama sebelum dan sesudah (kecuali blok kata ganti D02 dan A02), pemeriksaan README lulus termasuk `cek:tampilan`, PR dibuka ke `main` dengan hasil perbandingan.

## Temuan di luar lingkup

(isi oleh sub sesi)

## Log

- 2026-12-09: brief dibuat oleh sesi utama.
