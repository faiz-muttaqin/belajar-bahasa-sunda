# sapopoe: kosakata kehidupan sehari-hari

Sub sesi: Sonnet, effort medium. Port: 4198 (e2e). Mulai setelah daftar celah dari `jalur-desain` ada. Aturan bersama: [README.md](./README.md).

## Tujuan

Menulis `src/lib/content/jenjang/sapopoe.ts`: tema kosakata kegiatan sehari-hari yang dibutuhkan jalur pelajaran (daftar tema diambil dari bagian "Celah" di `docs/plans/jalur-pelajaran.md`), dengan tingkat bahasa, bentuk pasangan loma dan lemes, contoh, dan sumber.

## Lingkup

Boleh diubah: `src/lib/content/jenjang/sapopoe.ts`, `src/lib/content/index.ts` (daftarkan ekspor di `EXPECTED_EXPORTS` dan `pick()`), `docs/research/jenjang/sapopoe.md`, brief ini.

## Langkah

1. Cek tumpang tindih dengan `vocab.ts`, `alam.ts`, `gaul.ts` dan `undak-usuk/` supaya tidak dobel.
2. Tulis dari sumber yang dibaca langsung (buku Pamekar di `data-local/buku/`, Wikikamus, dan sumber web), lalu verifikasi dengan metode README sebelum PR.
3. Jalankan `bun run audit:undak-usuk` untuk contoh kalimat.

## Selesai jika

Berkas terverifikasi, catatan riset ada, pemeriksaan README lulus, PR dibuka.

## Temuan di luar lingkup

(isi oleh sub sesi)

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
