# rapikan-data: rapikan data yang bertentangan

**Status: selesai, PR #8.** Brief di bawah adalah catatan saat tugas dibuat.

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

- `docs/research/2026-12-08-riset-materi.md` baris 36 masih menyebut `kasiangan` sebagai contoh pengetahuan umum (catatan riset, tidak diubah karena memang catatan sejarah).
- `kuliah.ts` memuat `kuliah-wiki-rk-ka-an` dan `kuliah-wiki-rk-n`; dipakai dari `grammar.ts` lewat id (sumber digabung di `allSources`).
- `bun run audit:undak-usuk` melaporkan 6 kalimat untuk dilihat, semuanya di `undak-usuk/*.ts` (`uu-r-kecap-sulur`, `uu-k-sapaan`), berkas yang diurus `verif-undak-usuk`; tidak berubah oleh tugas ini.

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
- 2026-12-08: selesai. Teks sumber dibaca ulang sendiri: Coolsma 1913 (`_djvu.txt` archive.org; lema WELAS, BÊLAS, LIKOER dan bab Telwoord), Wikipédia Sunda "Rarangkén ka--an", "N-" dan "-ar-" (wikitext via API), Wikipedia Inggris (Plural form), Wikivoyage (angka), serta empat sumber `bp-hampang-birit` (Rani, Wikipédia Sunda Babasan, Jatisunda, Sukabumi Update). Unduhan hanya ke folder sementara, tidak di repo.
  - Angka: `welas` sumbernya Coolsma ("sawëlas, doewa wélas"; BÊLAS = "'t meer gebr. wêlas", jadi belas varian). `sabelas` dan `dua belas` tetap sebagai varian (kunci `su` dipakai lesson d06). Tambah `salikur` dan `salawé` (Coolsma LIKOER; 25 = salawe atau lima likur).
  - `g:ka-an`: `kasiangan` diganti `kabeurangan` (ada di tabel Wikipédia Sunda), tiga makna dijelaskan, sumber `kuliah-wiki-rk-ka-an` ditambah.
  - `g:prefiks-nasal`: perbedaan b, m, n, y, r dan w dicatat; sumber `kuliah-wiki-rk-n` ditambah.
  - `g:jamak-ar`: syarat `-al-` (awal l, akhir r, gugus dengan r) dan pengecualian curiga/caruriga (Wikipedia Inggris, mengutip Bennett 2015); sumber `kuliah-wiki-rk-ar`.
  - `bp-hampang-birit`: "rajin" ada di Jatisunda dan Sukabumi Update, bukan di Rani dan Wikipédia Sunda (hanya babari dititah, heunteu kedul); arti dipersempit dan dicatat.
  - `dialogues.ts`: 10 dialog diberi "Disusun untuk latihan, bukan kutipan percakapan nyata." di `situation`.
  - Pemeriksaan: check, lint, test:unit (123 lulus), e2e port 4189 (32 lulus) lulus; PR dibuka.
