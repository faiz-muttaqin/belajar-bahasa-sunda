# kamus-halaman: halaman kamus dua arah

Sub sesi: Sonnet, effort medium. Port: 4195 (cek tampilan dan e2e). Mulai setelah `kamus-impor` dan `ux-teks` di-merge. Aturan bersama: [README.md](./README.md).

## Tujuan

Halaman `/kamus/` dengan pencarian Sunda ke Indonesia dan Indonesia ke Sunda, kolom tingkat bahasa, dan tautan dari kata di halaman lain (`/kamus/?q=<kata>`).

## Lingkup

Boleh diubah: `src/routes/kamus/**`, komponen baru di `src/lib/components/`, navigasi di layout, halaman `/tentang/` (atribusi sumber kamus), tes e2e, brief ini.

## Langkah

1. Kerangka halaman di-prerender dan terbaca tanpa JavaScript (keterangan dan cara pakai); data dimuat saat dibuka.
2. Pencarian cepat untuk sekitar beberapa ribu entri, aman untuk huruf é dan eu (cari "eu" juga cocok tanpa diakritik).
3. Tampilkan tingkat (loma, lemes sorangan, lemes batur) dengan primitif dari `ux-teks`, dan sumber tiap entri.
4. Tabel kata di halaman Undak-usuk (585 baris) sangat panjang di ponsel sejak bertumpuk (temuan `ux-teks`). Pindahkan pencarian kata ke kamus dan pertimbangkan paginasi atau tautan "cari di kamus" di Undak-usuk.
5. Atribusi lisensi di halaman kamus dan `/tentang/`.

## Selesai jika

Pemeriksaan README lulus termasuk `cek:tampilan`, tes e2e untuk pencarian dua arah, PR dibuka.

## Temuan di luar lingkup

(isi oleh sub sesi)

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
