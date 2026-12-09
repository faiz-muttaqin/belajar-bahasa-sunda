# satukan-komponen: komponen latihan dan dialog yang dobel, kata ganti di D02 dan A02

**Status: selesai, PR #26.** Brief di bawah adalah catatan saat tugas dibuat.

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

- Komponen bersama baru: `LatihanMembalas.svelte` (latihan "pahami dan balas") dan `DialogKartu.svelte` (satu dialog). Keduanya murni (tanpa impor progres); `varian` (`halaman` atau `pelajaran`) hanya mengatur jarak dan ukuran supaya tampilan tiap tempat tidak berubah. `LatihanSoal.svelte` dan `DialogPelajaran.svelte` dihapus. Progres latihan tetap diurus halaman pelajaran lewat `onpilih`.
- Perbedaan HTML yang tersisa hanya penanda blok kosong Svelte (`<!--[-1--><!--]-->`, dari `{#if}` yang tak aktif) dan satu spasi; tidak terlihat dan tidak mengubah tata letak.
- Ukuran JS: halaman latihan dan percakapan tidak berubah berarti; `/pelajaran/d01/` naik dari 339.0 ke 340.1 kB (dua berkas, komponen dibagi ke bongkahan sendiri). Selisih lain 0.1 kB.
- Kata ganti: tema `kata-ganti` kini dipakai D02 (9 bentuk sebagai pelengkap blok "Kata ganti: loma dan lemes", 5 bentuk kasar sebagai `kenal`, menggantikan `gaul-kasar` di blok itu; butir hafal tetap 10) dan A02 (seluruh tema 30 bentuk). Blok pola "Kata ganti dari lemes sampai kasar" tidak diubah.
- Uji `latihan-pola` dan jumlah butir tidak berubah (196 uji unit lulus).

## Log

- 2026-12-09: brief dibuat oleh sesi utama.
- 2026-12-09 (sub sesi jalur-bangun, dipakai ulang): selesai. Perbandingan sebelum dan sesudah (HTML prerender tanpa JavaScript, DOM setelah interaksi, 16 tangkapan layar per halaman set): lihat badan PR. `check`, `lint`, `test:unit` (196), e2e di port 4187 (109) dan `cek:tampilan` (128 halaman, 0 masalah) lulus.
