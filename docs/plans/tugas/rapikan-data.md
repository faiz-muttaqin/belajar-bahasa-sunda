# rapikan-data: rapikan data yang bertentangan

Sub sesi: Sonnet, effort medium. Port: 4189 (e2e). `verif-kuliah` sudah di-merge. Aturan bersama: [README.md](./README.md).

## Tujuan

Memperbaiki data yang ditemukan bertentangan saat merancang jalur pelajaran (bagian 7 di [jalur-pelajaran.md](../jalur-pelajaran.md)), dengan sumber:

1. **Angka belasan.** `vocab.ts` tema `angka` memakai `welas` dengan catatan "pengetahuan umum". Sesi utama sudah menemukan sumbernya: Coolsma 1913 (`alam-coolsma-1913`, https://archive.org/details/soendaneesch-hollandsch-woordenboek), lema WELAS: pembentuk angka 11 sampai 19 (sawelas, dua welas), dan lema BELAS: "== 't meer gebr. welas" (varian dari welas yang lebih umum). Ganti catatan, tambahkan sumber, catat varian `belas` dan `sabelas` (Wikivoyage), serta `likur` dan `salawé` bila memang ada di sumber.
2. **`g:ka-an`**: contoh `kasiangan` tidak ada di sumber; pakai contoh yang ada (`kabeurangan`, `katiisan`, `kapeutingan`) dan tambahkan sumber Wikipédia Sunda "Rarangkén ka--an".
3. **`g:prefiks-nasal`**: catat perbedaan sumber soal huruf (b sering `ngab-`; r, m, n, y).
4. **`g:jamak-ar`**: samakan syarat `-al-` dengan sumber (berakhir r atau gugus dengan r; pengecualian `caruriga`).
5. **`bp-hampang-birit` di `jenjang/babasan.ts`**: Kamus Élmuning (temuan `verif-kuliah`) hanya memberi "babari dititah" (mudah disuruh); cek apakah "rajin" memang ada di sumber yang dikutip, kalau tidak, persempit artinya.
6. **Dialog di `dialogues.ts`**: tandai yang disusun sendiri seperti `uuDialogues` ("Disusun untuk latihan, bukan kutipan percakapan nyata") bila memang disusun.

## Lingkup

Boleh diubah: `src/lib/content/vocab.ts`, `src/lib/content/grammar.ts`, `src/lib/content/dialogues.ts`, `src/lib/content/sources.ts`, `src/lib/content/jenjang/babasan.ts` (hanya `bp-hampang-birit`), catatan riset terkait, brief ini. Bukan `kuliah.ts` (diurus `verif-kuliah`).

## Selesai jika

Setiap perubahan bersumber, pemeriksaan README lulus (`cek:tampilan` tidak wajib kalau hanya data), PR dibuka.

## Temuan di luar lingkup

(isi oleh sub sesi)

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
