# jalur-desain: rancangan pelajaran berjenjang, hafalan dan pola

Sub sesi: Sonnet, effort high. Tanpa port (hanya dokumen). Aturan bersama: [README.md](./README.md).

## Tujuan

Merancang jalur belajar berjenjang dari nol sampai tingkat lanjut, dengan pemisahan yang jelas antara:

- **hafalan**: hal yang tidak bisa ditebak dan harus diingat (misalnya pasangan loma dan lemes, sebutan keluarga, kosakata dasar, babasan);
- **pola**: aturan produktif yang cukup dipahami sekali lalu dipakai berulang (misalnya imbuhan nasal N-, sisipan -ar- untuk jamak, di-, -keun, -an, rajékan, urutan kalimat, aturan mengganti kata saat beralih ke lemes).

Permintaan user: "bisa ikuti pelajaran berjenjang, dan scoping mana yang perlu dihafal mana yang berpola." Tugas ini hanya rancangan (dokumen). Pembangunannya tugas terpisah (`jalur-bangun`) setelah rancangan ditinjau.

## Latar

- Penutur bahasa Indonesia; tujuan utama paham percakapan sehari-hari dan bisa membalas. Susunan kalimat Sunda mirip Indonesia (SPO), jadi beban terbesar ada di kosakata, undak-usuk dan partikel ekspresi (téh, mah, atuh, euy).
- Undak-usuk penting: dipakai dengan keluarga dan orang yang dihormati.
- Materi yang sudah ada (pakai id-nya, jangan menulis ulang): `particles.ts` (27 partikel), `grammar.ts` (14 tata basa), `levels.ts` (68 pasangan tingkat), `vocab.ts` (10 tema), `dialogues.ts` (10), `exercises.ts` (20); `jenjang/`: `sd.ts` (45 unit), `smp.ts` (21), `sma.ts` (22), `kuliah.ts` (12 unit, 25 tata basa, 5 tema istilah), `alam.ts` (13 tema), `anteuran.ts`, `babasan.ts` (190), `gaul.ts` (136); `undak-usuk/`: `aturan.ts` (18 aturan, 101 sebutan keluarga), `kamus-pagawean.ts` (194), `kamus-lain.ts` (218), `latihan.ts` (13 dialog, 48 latihan). Kontrak data: `src/lib/content/types.ts`.
- Bahan pembanding: buku Pamekar SD I sampai VI dan SMA X sampai XII di `data-local/buku/`, KI/KD SD dan SMP di `data-local/kurikulum/`, ringkasan di `docs/research/jenjang/sekolah.md`.
- Kamus Indonesia-Sunda akan diimpor (tugas `kamus-impor`); rancangan boleh mengandalkan tautan ke `/kamus/?q=<kata>`.
- Tampilan teks Sunda dan Indonesia sedang dikaji di tugas `ux-teks`; jangan memutuskan gaya visual di sini, cukup struktur halaman.

## Lingkup

Boleh diubah: berkas baru `docs/plans/jalur-pelajaran.md`, brief ini (Log). Tidak ada perubahan kode.

## Langkah

1. **Prinsip hafalan dan pola.** Tulis kriteria pembeda, lalu golongkan setiap jenis materi yang ada. Untuk setiap pola penting, jelaskan aturannya, contohnya dan pengecualiannya, dengan sumber (`kuliah.ts` dan `grammar.ts` sudah punya sebagian sumber; cek dan kutip yang benar-benar memuatnya). Tandai pola yang tetap punya pengecualian yang harus dihafal.
2. **Urutan berdasarkan kegunaan.** Mulai dari yang paling sering muncul di percakapan (sapaan, kata ganti, partikel inti, pertanyaan, angka, waktu, keluarga). Kalau ada data frekuensi atau buku ajar yang bisa dijadikan dasar, kutip; kalau tidak, tulis bahwa urutannya pertimbangan sendiri.
3. **Jalur.** Tahap Dasar (bertahan dalam percakapan), lalu SD, SMP, SMA, kuliah, selaras dengan unit kurikulum yang ada. Untuk setiap pelajaran: kode, judul, tujuan "bisa ...", prasyarat, daftar hafalan (id materi, jumlah wajar per pelajaran), pola (id), dialog dan latihan (id), ulasan berkala. Rinci 12 pelajaran pertama; sisanya cukup garis besar per tahap.
4. **Celah.** Daftar materi yang dibutuhkan jalur tetapi belum ada (misalnya kosakata kegiatan sehari-hari untuk `sapopoe`, latihan pola, ucapan dan ejaan), sebagai bahan tugas baru.
5. **Model data dan halaman.** Usulkan tipe TypeScript (misalnya `Lesson` dan penanda `hafal` atau `pola` per bagian), rute (`/pelajaran/`, `/pelajaran/[id]/`), cara menautkan kata ke kamus, dan penyimpanan progres di `localStorage`. Sertakan kerangka isi halaman pelajaran dalam teks.

## Selesai jika

- `docs/plans/jalur-pelajaran.md` berisi kelima bagian di atas, dengan semua id materi valid (cek ke berkasnya) dan klaim kebahasaan bersumber.
- PR dibuka ke `main` (hanya dokumen) dengan ringkasan keputusan dan pertanyaan terbuka untuk user.

## Temuan di luar lingkup

(isi oleh sub sesi)

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
