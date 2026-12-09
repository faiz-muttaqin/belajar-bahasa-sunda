# verif-kuliah: verifikasi materi kuliah

**Status: selesai, PR #5.** Brief di bawah adalah catatan saat tugas dibuat.

Sub sesi: Sonnet, effort medium. Port: 4193 (e2e). Aturan bersama: [README.md](./README.md).

## Tujuan

Mencocokkan seluruh isi `src/lib/content/jenjang/kuliah.ts` (12 unit, 25 tata basa, 5 tema istilah dengan 173 istilah, 61 sumber) dengan teks sumber yang dikutipnya, lalu memperbaiki yang tidak sesuai. Semua 61 tautan sudah dicek bisa dibuka (2 di antaranya PDF).

## Latar

Isinya ditulis agen riset dan belum diperiksa. Verifikasi babasan menemukan 15 kutipan ke halaman yang tidak memuat ungkapannya dan 1 arti salah; verifikasi alam hanya menemukan 3 catatan keliru. Pakai metode di README.

## Lingkup

Boleh diubah: `src/lib/content/jenjang/kuliah.ts`, `docs/research/jenjang/kuliah.md` (tambahkan bagian "Verifikasi"), brief ini.

## Langkah

1. Ambil teks ke-61 sumber. Catat yang gagal dibuka.
2. Cocokkan setiap istilah, unit, tata basa dan contoh dengan sumbernya; cek klaim di `note` dan contoh yang disebut kutipan.
3. Perbaiki: buang kutipan palsu, betulkan arti, tandai yang hanya dari pengetahuan umum.
4. Sekalian, dari temuan `jalur-desain` (bagian 7 di `docs/plans/jalur-pelajaran.md`): lambang IPA untuk eu berbeda antarsumber (/ɤ/ dan /ɨ/); catat perbedaannya di `note` `kuliah-vokal` bila sumbernya memang begitu. Temuan lain (angka, ka-an, N-, -al-) dikerjakan tugas `rapikan-data`, jangan disentuh di sini kecuali menyangkut berkas kuliah.
5. Tambahkan keterangan verifikasi di kepala berkas dan bagian "Verifikasi" di catatan riset, termasuk yang masih lemah.

## Selesai jika

Semua item tercek, perbaikan tercatat, pemeriksaan README lulus (tidak ada perubahan tampilan, `cek:tampilan` tidak wajib), PR dibuka.

## Temuan di luar lingkup

- Data babasan (`bp-hampang-birit`) mengartikan hampang birit "rajin, mudah disuruh"; Kamus Élmuning hanya "babari dititah" (mudah disuruh). Tidak diubah di sini; bisa dipersempit saat ada tugas babasan berikutnya.
- Wikipédia Sunda Rarangkén para- dan per- adalah artikel pendek tanpa rujukan; sebaiknya tidak dijadikan sumber tunggal di jalur pelajaran.

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
- 2026-12-08: sub sesi `verif-kuliah`: 61 sumber diambil ulang (3 lewat PDF tertaut, termasuk API repositori Kyoto untuk Moriyama); 173 istilah, 102 contoh dan klaim di `explanation` dan `note` dicocokkan; 9 perbaikan dan 4 sumber Wikipédia ditambahkan (rincian di bagian Verifikasi `docs/research/jenjang/kuliah.md`); catatan eu IPA ditambahkan di `kuliah-vokal`. Unduhan: PDF Sudaryat 2009 (320 KB), Heryadi 2014 (636 KB), Moriyama 1996 (1,9 MB), PDF Kamus Élmuning (2,3 MB, hanya untuk satu halaman) dan pedoman Unpad (31 MB), semuanya di folder sementara di luar repo. `check`, `lint`, `test:unit`, `test:e2e` lulus (lihat PR).
