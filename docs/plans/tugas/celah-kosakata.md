# celah-kosakata: kata tanya, penunjuk, kata depan, hari dan bulan

**Status: selesai, PR #13.** Brief di bawah adalah catatan saat tugas dibuat.

Sub sesi: Sesi `rapikan-data` dipakai ulang (Sonnet, effort medium). Port: 4186 (e2e). Aturan bersama: [README.md](./README.md).

## Tujuan

Menutup celah G1, G9 dan G10 di bagian 4 [jalur-pelajaran.md](../jalur-pelajaran.md): tema kosakata untuk kata tanya (naon, saha, iraha, di mana, ka mana, ti mana, kumaha, sabaraha, naha, mana), kata ganti penunjuk (ieu, éta, itu; dieu, dinya, ditu; kieu, kitu), kata depan dan kata sambung (di, ka, ti, jeung, ku, sareng, dan bentuk lemesnya), serta nama hari dan bulan. Setiap kata bersumber; nama hari dan bulan jangan diisi dari ingatan (kandidat sumber: Wikivoyage, Wikikamus, Coolsma, buku Pamekar di `data-local/buku/`).

## Lingkup

Boleh diubah: `src/lib/content/vocab.ts` (tema baru) atau berkas tema baru di `src/lib/content/jenjang/` beserta pendaftarannya di `index.ts`, `src/lib/content/sources.ts`, catatan riset `docs/research/jenjang/celah-kosakata.md`, brief ini.

## Langkah

1. Cek tumpang tindih dengan tema yang ada (`sapaan`, `waktu`, `angka`, `alam-wanci`) dan dengan `levels.ts`.
2. Tulis dari sumber yang dibaca langsung, tandai tingkat bahasa dan pasangan loma atau lemes, lalu verifikasi dengan metode README.
3. Laporkan di PR nama tema dan kata yang bisa dirujuk jalur (notasi `v:tema/kata`), supaya `jalur-lanjut` bisa memakainya.
4. Temuan `jalur-bangun`: kata tanya di D03 sementara dirujuk lewat varian `{ type: 'grammar' }` di `src/lib/content/pelajaran/dasar.ts`. Setelah tema kata tanya ada, ganti rujukan D03 ke tema baru dan hapus varian itu bila tak terpakai (berkas pelajaran masuk lingkup untuk perubahan ini saja).
5. Dari tinjauan PR #8: di tema `angka`, angka 12 masih `su: 'dua belas'` (dengan `alt: 'dua welas'`) karena dirujuk D06, sedangkan 13 dan 15 sudah memakai `welas`. Samakan: jadikan `dua welas` bentuk utama dan `dua belas` varian, lalu ganti rujukan D06 di `src/lib/content/pelajaran/dasar.ts`. Untuk 11, Coolsma menulis `sawelas`; putuskan bentuk utama dengan sumber.

## Selesai jika

Tema terverifikasi, pemeriksaan README lulus, PR dibuka.

## Temuan di luar lingkup

- Varian `{ type: 'grammar' }` di `pelajaran/types.ts` dan `pelajaran/index.ts` tak lagi dipakai oleh D03, tetapi tidak dihapus (di luar lingkup berkas yang diizinkan); bisa dihapus di tugas berikutnya.
- Kata `itu` pada daftar brief tidak ada di sumber Sunda; tidak dimasukkan (Sunda: éta).

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
- 2026-12-08: selesai. Empat tema baru di `vocab.ts`: `kata-tanya`, `penunjuk`, `kata-depan-sambung`, `hari-bulan`; dua sumber baru di `sources.ts` (`celah-wikikamus-id`, `celah-hibersunda`). D03 kini memakai `v:kata-tanya`; angka 11 dan 12 jadi `sawelas` dan `dua welas` (varian di `alt`), rujukan D06 diganti. Catatan riset: `docs/research/jenjang/celah-kosakata.md`. check, lint, test:unit, e2e (4186) lulus; audit:undak-usuk tetap 6 temuan lama.
