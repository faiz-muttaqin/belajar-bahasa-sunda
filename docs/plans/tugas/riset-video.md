# riset-video: video percakapan untuk mendengar dan meniru

**Status: selesai, PR #6.** Brief di bawah adalah catatan saat tugas dibuat.

Sub sesi: Sonnet, effort medium. Tanpa port (hanya dokumen). Aturan bersama: [README.md](./README.md).

## Tujuan

Menyusun daftar video YouTube (dan kanal) yang berguna untuk membiasakan telinga dan meniru percakapan bahasa Sunda. Permintaan user: "riset video tutorial YouTube yang berguna, untuk membiasakan mendengar dan melihat skenario percakapan, karena manusia lebih mudah mendengar percakapan dan meniru."

## Latar

- Pembelajar penutur bahasa Indonesia; tujuan paham percakapan sehari-hari dan bisa membalas, termasuk dengan keluarga (lemes dan loma, arah hormat).
- Jalur pelajaran sudah dirancang: [jalur-pelajaran.md](../jalur-pelajaran.md) (D01 sampai D22, lalu tahap sekolah). Video sebaiknya bisa dipetakan ke pelajaran itu.
- Situs statis tanpa audio. Video menjadi pelengkap "dengar dan tiru" per pelajaran; pemasangan di situs adalah tugas terpisah sesudah daftar ini ditinjau.

## Lingkup

Boleh diubah: berkas baru `docs/research/video-percakapan.md`, brief ini. Tidak ada perubahan kode. Jangan mengunduh video atau audio; cukup tautan.

## Langkah

1. **Cari** dengan beberapa sudut: tutorial percakapan untuk pemula ("belajar bahasa Sunda percakapan sehari-hari", "bahasa Sunda halus untuk mertua"), bahasa Sunda dalam situasi nyata ("paguneman basa Sunda", "obrolan basa Sunda", vlog, film pendek, sinétron atau komedi Sunda, dongéng, podcast, warta), serta materi sekolah (video ajar Bahasa Sunda SD sampai SMA).
2. **Periksa setiap video** lewat endpoint oEmbed YouTube (`https://www.youtube.com/oembed?url=<url>&format=json`, tanpa kunci) untuk memastikan video ada, judul dan kanalnya benar; catat tanggal cek. Dari halaman video atau hasil pencarian catat bila bisa: durasi, tahun unggah, ada atau tidaknya teks (subtitle Sunda atau Indonesia).
3. **Nilai** dengan kriteria tertulis: percakapan (bukan hanya daftar kata), ucapan jelas, dialek (Priangan atau lain), tingkat bahasa (loma, lemes, campuran), ada teks, panjang wajar, cocok untuk pemula atau lanjut. Kamu tidak bisa menonton video: tulis dasar penilaianmu (judul, deskripsi, transkrip bila terbaca, ulasan) dan tandai "perlu ditonton user" bila belum pasti.
4. **Petakan** ke pelajaran (D01 sampai D22, S, M, A) dan beri saran cara pakai singkat (misalnya dengar dulu tanpa teks, lalu dengan teks, lalu tirukan per kalimat).
5. **Dasar belajar dengan mendengar dan meniru** (misalnya teknik shadowing): cari dan kutip sumber yang membahas manfaat dan batasnya; jangan menulis dari ingatan.
6. **Usulan pemasangan di situs** (tanpa membangun): bentuk data per video (id, judul, kanal, url, detik mulai, tingkat, tingkat bahasa, pelajaran, ada teks, tanggal cek), tampilan "Dengar dan tiru" per pelajaran, dan privasi (tautan biasa atau embed `youtube-nocookie.com` yang baru dimuat saat diklik).

## Selesai jika

`docs/research/video-percakapan.md` berisi daftar terkurasi (sekitar 20 sampai 40 video plus kanal unggulan) yang semuanya lolos cek oEmbed, kriteria penilaian, pemetaan ke pelajaran, dasar teori bersumber, dan usulan pemasangan; `bun run lint` lulus; PR dibuka ke `main` (hanya dokumen). Jangan merge PR.

## Temuan di luar lingkup

- Video siswa (tugas sekolah) mendominasi hasil pencarian dialog; pemasangan sebaiknya hanya memakai yang ditonton user.
- Celah: tidak ada video lemes untuk mertua atau orang tua yang ditemukan; D05, D09, D10, D11, D16 tanpa video.

## Log

- 2026-12-08: brief dibuat oleh sesi utama atas permintaan user.
- 2026-12-08: `docs/research/video-percakapan.md` selesai: 41 video dan 4 kanal tambahan lolos oEmbed (tanggal cek 2026-12-08). Satu kandidat ditolak oEmbed (401). Metadata halaman tonton (subtitle) tidak bisa diambil (dibatasi YouTube). Sumber shadowing: hanya Foote dan McDonough 2017 dan Wikipedia (Input hypothesis) yang dibaca; Hamada dan lainnya ditandai belum terverifikasi. Tersisa: user menonton dan memilih; tugas pemasangan.
