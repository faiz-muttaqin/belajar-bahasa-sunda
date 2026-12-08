# verif-undak-usuk: verifikasi kamus dan latihan undak-usuk

Sub sesi: Sonnet, effort medium. Port: 4199 (e2e). Sebaiknya setelah `kamus-impor` (untuk pembanding). Aturan bersama: [README.md](./README.md).

## Tujuan

Mencocokkan `undak-usuk/kamus-pagawean.ts` (194 entri), `undak-usuk/aturan.ts` (18 aturan, 101 sebutan keluarga) dan `undak-usuk/latihan.ts` (13 dialog, 48 latihan) dengan sumbernya. Sejauh ini baru arah hormat yang diaudit ([arah-hormat.md](../../research/undak-usuk/arah-hormat.md)); `kamus-lain.ts` sudah diverifikasi.

## Lingkup

Boleh diubah: ketiga berkas itu, catatan di `docs/research/undak-usuk/`, brief ini.

## Langkah

Metode README; bandingkan juga dengan data kamus hasil `kamus-impor` bila sudah ada dan catat bentuk yang bertentangan. Jalankan `bun run audit:undak-usuk` sesudah perubahan.

## Temuan di luar lingkup

(isi oleh sub sesi)

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
