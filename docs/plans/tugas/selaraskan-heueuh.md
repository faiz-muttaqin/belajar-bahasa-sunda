# selaraskan-heueuh: heueuh dan itu di berkas materi lain

**Status: selesai, PR #25.** Brief di bawah adalah catatan saat tugas dibuat.

Sesi `verif-undak-usuk` dipakai ulang (Sonnet, effort medium). Port: 4199 (e2e). Aturan bersama: [README.md](./README.md).

## Tujuan

1. **heueuh** (temuan PR #23): tabel undak-usuk sekarang menaruh `heueuh` di kasar untuk "ya" (Coolsma: heueuh k.p., enya k., muhun l.; Wikikamus dan kaikki: cohag), tetapi `undak-usuk/latihan.ts`, `vocab.ts` dan `jenjang/gaul.ts` masih menyebutnya loma. Selaraskan dengan sumber; bila ada sumber yang memang menyebut `heueuh` lazim di antara teman akrab, catat keduanya di `note`, jangan menghapus salah satunya tanpa alasan.
2. **itu** (temuan PR #22): Wikipédia Sunda "Kecap (basa Sunda)" memuat `itu` sebagai kecap panuduh; tema `penunjuk` di `vocab.ts` belum memuatnya, dan catatan riset PR #13 keliru menyebutnya tidak ada. Tambahkan bila sumbernya mendukung dan betulkan catatan risetnya.

## Lingkup

Boleh diubah: `src/lib/content/vocab.ts`, `src/lib/content/jenjang/gaul.ts`, `src/lib/content/undak-usuk/latihan.ts`, `src/lib/content/sources.ts`, catatan riset terkait, brief ini. Jangan ganti atau hapus id, dan jangan ubah berkas pelajaran.

## Selesai jika

Pemeriksaan README lulus, `bun run audit:undak-usuk` tanpa temuan baru, PR dibuka ke `main` dengan daftar perubahan dan sumbernya.

## Temuan di luar lingkup

- `levels.ts` baris `ya` masih memuat catatan lama "heueuh sangat akrab ... dari pengetahuan umum" di belakang catatan kamus-27; `docs/plans/tugas/celah-kosakata.md` baris 28 masih menyebut `itu` tidak ada di sumber.

## Log

- 2026-12-09: brief dibuat oleh sesi utama.
- 2026-12-09: selesai. heueuh diselaraskan di vocab.ts dan lima item latihan.ts (kasar, lazim antarteman menurut Mojok); itu ditambah ke tema penunjuk (Wikipédia Sunda Kecap); catatan celah-kosakata.md dikoreksi.
