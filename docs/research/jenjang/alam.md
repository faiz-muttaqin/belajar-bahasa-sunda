# Kosakata alam (`src/lib/content/jenjang/alam.ts`)

13 tema, 359 kata, 30 sumber (daftar dan URL ada di `alamSources`). Sumber dikutip per tema, bukan per kata. Belum ada penutur asli yang mengecek.

## Verifikasi (8 Desember 2026)

Dikerjakan langsung, tanpa agen. Teks sumber diambil ulang, lalu:

- tiap kata dicari di sumber temanya dan artinya dibaca. Coolsma memakai ejaan Belanda lama (u = oe, c = tj, j = dj, y = j), jadi dicari dengan ejaan itu;
- jam setiap wanci dicocokkan dengan Wikipédia Sunda, GNFI, Adjar dan Pamekar III;
- klaim "menurut X" di `note` dicek ke X (Coolsma, kaikki, blog dan media);
- 140 contoh yang mengaku kutipan dicari di sumbernya, dan tanda tingkat bahasa dibaca.

Hasilnya: semua kata punya sumber, semua jam dan kutipan cocok. Tiga `note` diperbaiki:

- **raos**: klaim "Wiktionary: juga berarti merasa" dibuang. Itu arti kata Jawa asal-usulnya, bukan arti Sundanya.
- **bayeungyang**: klaim atas nama Sukabumiupdate dibuang, halaman yang dikutip tidak memuatnya.
- **ngéong**: Coolsma menulis éyong, bukan éong.

## Yang masih lemah

- **Dari satu sumber atau pengetahuan umum** (sudah ditandai di `note`): ngéong, konyal (markisa), ékék dan cangkurileung (padanan Indonesia), kungkang (walang sangit), paray (wader), giung (hanya Adjar), anak-anak hewan yang hanya ada di daftar web.
- **Hanya terlihat pemakaiannya:** sekitar 30 kata umum (misalnya méga, katumbiri, caah, hiber, tatangkalan) muncul di buku Pamekar yang seluruhnya berbahasa Sunda, tanpa definisi. Artinya dari konteks dan pengetahuan umum.
- **Sumber bertentangan:** kulawu (abu-abu, Coolsma: cokelat), pahang (rasa atau bau), jam haneut moyan, rumangsang dan pecat sawed.

## Cara mengecek ulang

Halaman Adjar terbagi beberapa halaman: tambahkan `?page=all`. Entri kaikki dibuka per kata (`kaikki.org/dictionary/Sundanese/meaning/<huruf>/<dua huruf>/<kata>.html`). Teks Pamekar I sampai IV ada di `data-local/buku/`.
