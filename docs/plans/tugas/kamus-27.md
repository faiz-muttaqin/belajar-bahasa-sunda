# kamus-27: periksa 27 entri yang labelnya berbeda dari tabel situs

**Status: selesai, PR #23.** Brief di bawah adalah catatan saat tugas dibuat.

Sesi `verif-undak-usuk` dipakai ulang (Sonnet, effort medium). Port: 4199 (e2e). Aturan bersama: [README.md](./README.md).

## Masalah

Temuan PR #18 (`kamus-label`): 27 entri kamus berlabel sumber yang berbeda keluarga dari tabel undak-usuk situs, misalnya `bantal`, `cageur`, `heueuh`, `jalma`, `ical`, `kakara`, `karék`, `mastaka`, `modol`. Daftarnya bisa diambil dengan `sumberBedaDariSitus` di `src/lib/kamus-situs.ts`.

## Tujuan

Untuk setiap entri: bandingkan label sumber kamus (hibersunda, Wikikamus) dengan baris tabel situs dan sumber yang dikutip baris itu. Bila tabel situs salah, perbaiki dengan sumber; bila sumber kamus yang keliru atau keduanya punya dasar, catat alasannya di `note` baris tabel. Tulis hasil per kata di catatan riset.

## Lingkup

Boleh diubah: `src/lib/content/levels.ts`, `src/lib/content/undak-usuk/kamus-*.ts`, catatan di `docs/research/undak-usuk/`, brief ini. Jalur pelajaran merujuk id, jadi jangan ganti atau hapus id.

## Selesai jika

Ke-27 entri diputuskan dengan alasan bersumber, pemeriksaan README lulus, `bun run audit:undak-usuk` tanpa temuan baru, PR dibuka ke `main`.

## Temuan di luar lingkup

- `latihan.ts` menulis `heueuh` sebagai "loma yang sangat akrab" (baris 580, 1309, 1642, 1694, 2460); setelah `heueuh` pindah ke kasar, kata-katanya perlu diselaraskan. `vocab.ts` baris 51 (`alt: 'enya, heueuh (loma)'`) dan `gaul.ts` baris 118 juga.

## Log

- 2026-12-09: brief dibuat oleh sesi utama.
- 2026-12-09: 27 entri diputuskan (3 diperbaiki: heueuh, kaduga, paéh; 22 dicatat di note). Catatan: docs/research/undak-usuk/kamus-27-label.md.
