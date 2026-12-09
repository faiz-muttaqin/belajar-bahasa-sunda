# kata-ganti: tabel kata ganti dari lemes sampai kasar

**Status: selesai, PR #22.** Brief di bawah adalah catatan saat tugas dibuat.

Sesi `rapikan-data` dipakai ulang (Sonnet, effort medium). Port: 4186 (e2e). Aturan bersama: [README.md](./README.md).

## Latar

Permintaan user (9 Desember, lewat sesi `jalur-bangun`): kata ganti dari lemes sampai kasar. PR #21 menambah blok pola "Kata ganti dari lemes sampai kasar" di D02 dan A02 dari `levels.ts` (saya, kamu, dia, mereka), dan mengusulkan tema kosakata `kata-ganti` yang lengkap (temuan di `docs/plans/tugas/jalur-sekolah.md`).

## Tujuan

Tema `kata-ganti` di `vocab.ts`: kata ganti orang pertama, kedua dan ketiga, tunggal dan jamak, termasuk "kita" dan "kami", dengan setiap tingkat yang ada di sumber (lemes pisan, lemes untuk diri sendiri, lemes untuk orang lain, loma, kasar), urut dari paling halus ke paling kasar, beserta kapan dipakai dan contoh. Bentuk yang tidak ada di sumber jangan diisi (misalnya "mereka" kasar). Sumber yang bisa dibaca: Wikipédia Sunda "Tatakrama basa Sunda" dan "Kecap gaganti", Wikipedia Inggris "Sundanese language" (tabel pronoun), kamus Balai di `data-local/kamus/`, `static/data/kamus.json`, `g:kuliah-kecap-gaganti`.

## Lingkup

Boleh diubah: `src/lib/content/vocab.ts` (tema baru), `src/lib/content/sources.ts`, catatan riset `docs/research/kata-ganti.md`, brief ini. Pengalihan rujukan D02 dan A02 ke tema baru dikerjakan sesudahnya oleh sesi utama atau `jalur-bangun` (berkas pelajaran sedang disentuh tugas lain).

## Selesai jika

Tema terverifikasi, pemeriksaan README lulus, `bun run audit:undak-usuk` tanpa temuan baru, PR dibuka ke `main` dengan notasi `v:kata-ganti/...` untuk jalur.

## Temuan di luar lingkup

- Koreksi untuk PR #13: `itu` ada di Wikipédia Sunda "Kecap (basa Sunda)" (kecap panuduh wacana: ieu, éta, itu, kitu, kieu). Tema `penunjuk` di `vocab.ts` belum memuatnya; bisa ditambah di tugas berikutnya.
- Refleksif (sorangan, nyalira) dan milik (pun, tuang) belum dimuat.

## Log

- 2026-12-09: brief dibuat oleh sesi utama.
- 2026-12-09: selesai. Tema `kata-ganti` (30 bentuk) di `vocab.ts`, sumber baru `kg-wiki-tatakrama-citakan`, catatan riset `docs/research/kata-ganti.md`. Berkas pelajaran tidak disentuh.
