# Wikikamus bahasa Indonesia: lema bahasa Sunda

- Sumber: https://id.wiktionary.org/wiki/Kategori:su:Lema lewat MediaWiki API (`https://id.wiktionary.org/w/api.php`): daftar anggota kategori (`list=categorymembers`) dan wikitext per 50 judul (`prop=revisions&rvprop=content&rvslots=main`), dengan User-Agent yang menyebut proyek ini dan jeda 1,5 detik antarpermintaan.
- Diambil: 8 Desember 2026 oleh `scripts/kamus/unduh-wikikamus.ts` (permintaan sempat dibatasi HTTP 429; skrip menunggu sesuai `Retry-After`).
- Berkas:
  - `lema.json`: 1.530.223 byte, 2.822 halaman, judul ke wikitext penuh (semua bagian bahasa; konversi hanya memakai bagian `{{bahasa|su}}`).
  - `kategori-tingkat.json`: 13.255 byte, anggota tujuh kategori tingkat (Kata lemes 541, loma 535, lemes pisan 60, sedeng 65, panengah 48, cohag 91, lemes dusun 33).
- Lisensi: CC BY-SA 4.0 (teks Wikimedia). Pengarang tiap lema ada di riwayat halaman https://id.wiktionary.org/wiki/<lema>. Turunan yang dibagikan ulang harus memakai lisensi yang sama, dan halaman kamus di situs wajib mencantumkan atribusi ini.
- Konversi: `scripts/kamus/dari-wikikamus.ts`.
