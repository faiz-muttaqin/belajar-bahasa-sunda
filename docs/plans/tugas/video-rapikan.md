# video-rapikan: rapikan tampilan video dan siapkan tinjauan user

**Status: selesai, PR #14.** Brief di bawah adalah catatan saat tugas dibuat.

Sesi `video-pasang` dipakai ulang (Sonnet, effort medium). Port: 4181. Aturan bersama: [README.md](./README.md).

## Tujuan

Dari tinjauan PR #9 oleh sesi utama:

1. **Keterangan privasi tidak diulang di setiap kartu.** Sekarang tiga baris "Tombol ini memuat pemutar dari youtube-nocookie.com ..." muncul di bawah setiap video (41 kali di `/video/`). Tampilkan sekali per daftar (di kepala bagian "Dengar dan tiru" dan di pengantar `/video/`); di kartu cukup tombol dan, bila perlu, keterangan sangat pendek yang tetap jujur.
2. **Siapkan tinjauan user.** User akan menonton lalu menyebut kode video yang dipakai atau dibuang (misalnya "V03 bagus, V25 buang"). Pastikan status tinjauan di `video.ts` cukup diubah di satu tempat per video (misalnya `status: 'belum-ditinjau' | 'dipakai' | 'dibuang'` dengan catatan user dan tanggal), video `dibuang` tidak tampil di pelajaran dan `/video/`, dan video `dipakai` kehilangan label "Belum ditinjau". Tambahkan uji untuk ketiga status.

## Lingkup

Boleh diubah: `src/lib/content/video.ts` dan ujinya, komponen video di `src/lib/components/learning/` (`VideoKartu`, `DengarTiru`, `TinjauBadge`, `LangkahTiru`), `src/routes/video/+page.svelte` (bukan `PageIntro section`, yang diisi sesi utama setelah menu Video ditambahkan oleh `kamus-halaman`), tes e2e video, brief ini.

## Selesai jika

Pemeriksaan README lulus termasuk `bun run build && bun run cek:tampilan -- --port 4181 --shot /video/ --shot /pelajaran/d01/` (lihat sendiri tangkapan layar), PR dibuka ke `main`.

## Temuan di luar lingkup

- Cara user memberi tinjauan: cukup tambah baris di `TINJAUAN` di `src/lib/content/video.ts`, misalnya `V03: { status: 'dipakai', catatan: 'ucapan jelas', tanggal: '2026-12-20' }` atau `V25: { status: 'dibuang', tanggal: '2026-12-20' }`. Video tanpa baris tetap "Belum ditinjau". `dibuang` hilang dari pelajaran dan `/video/` (peta pelajaran ikut), tetapi tetap ada di `semuaVideo` untuk uji dan `scripts/cek-video.ts`.
- Teks "Belum ada celah untuk D05, D09, D10, D11" di pengantar `/video/` masih statis; perbarui bila video baru ditambahkan untuk pelajaran itu.

## Log

- 2026-12-08: brief dibuat oleh sesi utama setelah meninjau PR #9.
- 2026-12-08 (sub sesi `video-pasang`, dipakai ulang): selesai. Keterangan privasi sekali di kepala "Dengar dan tiru" dan pengantar `/video/`, tidak di kartu. Status `belum-ditinjau`, `dipakai`, `dibuang` lewat `TINJAUAN` (+ `terapkanTinjauan`, `yangTampil`, `semuaVideo`); label hanya untuk yang belum ditinjau, catatan user tampil di kartu, `dibuang` disembunyikan. Uji unit (136 lulus), e2e (36 lulus), cek:tampilan 0 masalah; tangkapan layar D01 ponsel gelap dilihat.
