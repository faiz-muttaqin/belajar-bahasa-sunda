# Halaman Undak-usuk yang terlalu panjang di ponsel

Dikaji 2026-12-09 untuk tugas `undak-usuk-ponsel`. Lanjutan [pembeda-teks.md](./pembeda-teks.md).

## Masalah

`/undak-usuk/` di ponsel (375 px) setinggi 78.393 px. Tabel kata sudah dipaginasi, tetapi 18 aturan (dengan penjelasan, contoh dan sumber) dan 101 sebutan keluarga (4 tabel) terbentang penuh. Halaman ini paling penting bagi pembaca (bicara dengan keluarga), jadi harus mudah dijelajah.

## Syarat

Semua isi tetap di HTML prerender dan terbaca tanpa JavaScript; bisa dicari dengan Ctrl+F; tautan `#id` aturan (dari pelajaran, tata basa dan kamus) tetap membuka aturan yang benar; teks Sunda tetap lewat `Su` dan kawan-kawannya.

## Opsi

| Opsi                                                                              | Kelebihan                                                                                                         | Kekurangan                                                                                                                                 |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| A. Daftar isi saja                                                                | Murah                                                                                                             | Halaman tetap 78.000 px; daftar isi hanya mempercepat lompat                                                                               |
| B. Tab per bagian                                                                 | Satu bagian terlihat sekaligus                                                                                    | Tab memerlukan JavaScript atau trik CSS; 18 aturan tidak muat sebagai tab; isi tab lain tersembunyi tanpa cara membukanya tanpa JavaScript |
| C. `details` per aturan dan per tema, ditambah daftar isi dan tombol "Buka semua" | Native, ada di HTML, berfungsi tanpa JavaScript, bisa dicari; judul aturan sekaligus berfungsi sebagai daftar isi | Pembaca layar JAWS dan TalkBack tidak mengenali judul di dalam `summary`                                                                   |

## Keputusan: opsi C

Dasar: panduan `accordion` dan `search-hidden-content` dari skill modern-web-guidance: `details` bisa dicari dan dapat di-deep-link tanpa implementasi khusus; susun berdampingan dalam satu bagian berlabel; jangan eksklusif ("Avoid exclusive accordions", pembaca sering membandingkan isi antar item); jangan taruh heading di dalam `summary`.

- Komponen baru `Lipat.svelte` (di `src/lib/components/learning/`): `details` dengan `summary` berpenanda panah, tinggi minimum 48 px (target sentuh), judul dan baris ringkas (mis. "21 sebutan"). Bisa dipakai ulang oleh halaman panjang lain.
- 18 aturan masing-masing satu `Lipat` (judul bernomor); 4 tema sebutan keluarga masing-masing satu `Lipat` dengan jumlahnya. Ringkasnya, tabel kata dan daftar isi tetap terbuka karena itu isi utama atau alat navigasi.
- Tombol "Buka semua aturan" / "Tutup semua aturan" muncul setelah halaman hidup (JavaScript); tanpa JavaScript pembaca membuka satu per satu. Tidak eksklusif.
- Daftar tautan aturan yang dulu ada di bawah judul "Aturan" dihapus: judul tiap `Lipat` sudah menjadi daftarnya.

### Tautan `#id`

Diuji di Chromium (skrip kecil, 2026-12-09): jika target `#id` berada di dalam isi `details` yang tertutup, Chromium membukanya sendiri meski JavaScript mati. Jika target adalah `details` atau `summary` itu sendiri, tidak. Karena itu `id` aturan dipasang pada pembungkus isi (`.lipat-isi`), bukan pada `details`, dan diberi `scroll-mt-36` supaya baris judulnya tetap terlihat di atas isi saat tiba.

Cadangan JavaScript (`buka-sasaran.ts`): setelah navigasi SvelteKit (`afterNavigate`) dan `hashchange`, buka `details` di sekitar target lalu gulir ke sana. Perlu karena SvelteKit menggulir sendiri setelah navigasi sisi klien (tautan dari pelajaran), dan karena belum diuji di Firefox dan Safari (hanya Chromium terpasang di sini).

## Pengukuran (tinggi dokumen, `scrollHeight`)

| Kondisi                         | Sebelum    | Sesudah    |
| ------------------------------- | ---------- | ---------- |
| Ponsel 375 px, JavaScript hidup | 78.393 px  | 11.383 px  |
| Desktop 1280 px                 | 47.127 px  | 6.063 px   |
| Ponsel tanpa JavaScript         | 174.463 px | 107.392 px |

Sisa 107.392 px tanpa JavaScript berasal dari tabel kata: tanpa JavaScript ke-585 barisnya tetap dikirim penuh (keputusan tugas `kamus-halaman`), bukan dari aturan atau sebutan keluarga.

## Yang tidak sempurna

- Pembaca layar JAWS dan TalkBack tidak menampilkan judul aturan sebagai heading, karena heading di dalam `summary` dibuang; pembaca layar harus berpindah lewat tombol `summary`. Alternatifnya, accordion kustom (tombol di dalam heading, `hidden="until-found"`), mengharuskan JavaScript dan tidak mendukung Safari; ditolak karena syarat "terbaca tanpa JavaScript".
- Pembaca yang ingin membandingkan dua aturan harus membuka keduanya (tidak eksklusif, jadi aman), atau memakai "Buka semua".
- Buka-otomatis lewat tautan belum diuji di Firefox dan Safari; cadangan JavaScript menutupnya hanya bila JavaScript hidup.

## Pemeriksaan

Tes e2e baru (`tests/e2e/undak-usuk.e2e.ts`): halaman ponsel di bawah 20.000 px dengan semua aturan tertutup; tombol buka dan tutup semua; setiap `#id` aturan membuka aturan yang benar dan hanya itu; tautan dari pelajaran membuka aturan setelah navigasi sisi klien; tema sebutan keluarga terbuka dari `#id`; tanpa JavaScript semua isi ada di HTML dan `#id` membuka aturan.
