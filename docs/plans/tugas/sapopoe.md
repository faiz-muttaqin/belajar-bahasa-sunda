# sapopoe: kosakata kehidupan sehari-hari

**Status: selesai, PR #10.** Brief di bawah adalah catatan saat tugas dibuat.

Sub sesi: Sonnet, effort medium. Port: 4198 (e2e). Mulai setelah daftar celah dari `jalur-desain` ada. Aturan bersama: [README.md](./README.md).

## Tujuan

Menulis `src/lib/content/jenjang/sapopoe.ts`: tema kosakata kegiatan sehari-hari yang dibutuhkan jalur pelajaran (daftar tema diambil dari bagian "Celah" di `docs/plans/jalur-pelajaran.md`), dengan tingkat bahasa, bentuk pasangan loma dan lemes, contoh, dan sumber.

## Lingkup

Boleh diubah: `src/lib/content/jenjang/sapopoe.ts`, `src/lib/content/index.ts` (daftarkan ekspor di `EXPECTED_EXPORTS` dan `pick()`), `docs/research/jenjang/sapopoe.md`, brief ini.

## Langkah

1. Cek tumpang tindih dengan `vocab.ts`, `alam.ts`, `gaul.ts` dan `undak-usuk/` supaya tidak dobel.
2. Tulis dari sumber yang dibaca langsung (buku Pamekar di `data-local/buku/`, Wikikamus, dan sumber web), lalu verifikasi dengan metode README sebelum PR.
3. Jalankan `bun run audit:undak-usuk` untuk contoh kalimat.
4. Isi celah G3 dan G6 di bagian 4 `docs/plans/jalur-pelajaran.md` (kegiatan harian: bangun, mandi, sarapan, berangkat, kerja, belanja, memasak, mencuci, bersih-bersih, ibadah, tidur; barang di rumah, pakaian, transportasi, uang; arah: lempeng, mengkol, parapatan, stasion, alun-alun, macét). Laporkan di PR nama tema dan kata dalam notasi `v:tema/kata` untuk dipakai `jalur-lanjut`.

## Selesai jika

Berkas terverifikasi, catatan riset ada, pemeriksaan README lulus, PR dibuka.

## Temuan di luar lingkup

- `jalur-pelajaran.md` bagian 4 menyebut `lempeng`, `mengkol`, `parapatan` di dialog: dialog menulis `mengkol`, tema ini `méngkol` (Wikikamus dan Balai). Perlu disamakan oleh tugas yang menyentuh `dialogues.ts`.
- Dialog menulis `stasion`; Balai dan Pamekar IV menulis `setatsion`. Tema memuat `setatsion` dengan `alt: stasion`.
- `audit:undak-usuk` tidak mencakup tema kosakata; kata lemes baru (lisah, abdas, pajeng, kacapanon) hanya di `alt`.

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
- 2026-12-08: sesi sub mengerjakan. Ditulis `sapopoe.ts` (9 tema, 135 kata), diverifikasi terhadap Balai (PDF diunduh ke `data-local/kamus/balai-id-su.pdf`, 2,8 MB, dari balaibahasajabar.kemendikdasmen.go.id), Pamekar I sampai VI dan XI dan Wikipédia Sunda. Catatan riset ditulis. Sisa: e2e, PR.
