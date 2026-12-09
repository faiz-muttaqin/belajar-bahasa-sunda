# verif-undak-usuk: verifikasi kamus dan latihan undak-usuk

**Status: selesai, PR #11.** Brief di bawah adalah catatan saat tugas dibuat.

Sub sesi: Sonnet, effort medium. Port: 4199 (e2e). Sebaiknya setelah `kamus-impor` (untuk pembanding). Aturan bersama: [README.md](./README.md).

## Tujuan

Mencocokkan `undak-usuk/kamus-pagawean.ts` (194 entri), `undak-usuk/aturan.ts` (18 aturan, 101 sebutan keluarga) dan `undak-usuk/latihan.ts` (13 dialog, 48 latihan) dengan sumbernya. Sejauh ini baru arah hormat yang diaudit ([arah-hormat.md](../../research/undak-usuk/arah-hormat.md)); `kamus-lain.ts` sudah diverifikasi.

## Lingkup

Boleh diubah: ketiga berkas itu, catatan di `docs/research/undak-usuk/`, brief ini.

## Langkah

Metode README; bandingkan juga dengan data kamus hasil `kamus-impor` bila sudah ada dan catat bentuk yang bertentangan. Jalankan `bun run audit:undak-usuk` sesudah perubahan.

## Pembanding dari `kamus-impor`

Laporan `docs/research/kamus-impor.md` dan `docs/research/kamus-impor-bentrokan.json`: dari 1.840 bentuk di tabel situs, 1.279 cocok dengan data kamus, 74 berbeda (50 di antaranya kata netral yang ditaruh di kolom lemes), 99 tanpa label, 388 tidak ada di data kamus. Periksa ke-74 perbedaan satu per satu terhadap sumber yang dikutip berkas undak-usuk, dan putuskan dengan alasan bersumber. Catatan: hibersunda menaruh `sim kuring` di kolom loma, kemungkinan salah ketik di sumbernya.

## Temuan di luar lingkup

- `levels.ts` dan `kamus-lain.ts` memuat ±45 dari 74 bentuk berbeda impor; tidak diubah karena didukung tabel Wikipédia Sunda (lihat catatan riset). Halaman kamus sebaiknya tidak menampilkan kata netral di kolom lemes sebagai "lemes".

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
- 2026-12-08: sub sesi selesai. Metode, angka dan perbaikan di docs/research/undak-usuk/verifikasi-pagawean-aturan-latihan.md. Satu perbaikan (wiat sanggem), tidak ada kutipan palsu. Mengunduh sumber ke folder sementara di luar repo.
