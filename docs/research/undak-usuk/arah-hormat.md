# Audit arah hormat (8 Desember 2026)

Kesalahan paling berbahaya saat berbicara dengan orang tua: kata untuk orang lain dipakai untuk diri sendiri (`abdi tuang`), atau sebaliknya. `bun run audit:undak-usuk` memeriksa 502 kalimat Sunda (dialog, jawaban benar latihan, contoh aturan dan sebutan keluarga) terhadap tabel kata.

## Diperbaiki

- `uu-x-ameng` dan dialog incu-nini: `ameng` dipakai untuk diri sendiri. Tabel Wikipédia Sunda dan Arifin menaruhnya untuk orang lain; diganti `ulin`. Dialog Sonora memakai `ameng` untuk diri sendiri, jadi perbedaan ini dicatat.
- Contoh `abdi ... ngadamel PR` (ngadamel untuk orang lain) dan `abdi teu ngabantun gentos` diganti kalimat yang tidak ambigu.
- Catatan baris `méré`: untuk kata kerja memberi, kolom menunjuk siapa yang menerima. Ini disimpulkan dari [tabel Wikipédia Sunda](https://su.wikipedia.org/wiki/Citakan:Tatakrama_m%C3%A9r%C3%A9_nyokot) dan Arifin, belum ada sumber yang menjelaskannya dengan kalimat tegas.

## Tanda yang tersisa (benar, bukan kesalahan)

- `abdi mios ka bumi pun Aki ... ka anjeunna`: rumah dan "beliau" menunjuk Aki.
- `Abdi neda di tengah bumi`: rumah orang tua (kutipan buku Pamekar).
- `sim kuring ngahaturkeun nuhun`: ungkapan baku, memuliakan penerima.
- `Anjeun mah ... tos lali ka abdi`: pelaku "lupa" adalah anjeun.

## Batasan

Audit hanya menangkap kata yang tercatat eksklusif di satu kolom, dalam klausa yang memuat `abdi`, `sim kuring`, `anjeunna`, `salira` atau sapaan + kata bantu. Kalimat tanpa penanda itu tidak diperiksa. Tidak menggantikan penutur asli.
