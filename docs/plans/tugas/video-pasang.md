# video-pasang: "Dengar dan tiru" per pelajaran

**Status: selesai, PR #9.** Brief di bawah adalah catatan saat tugas dibuat.

Sub sesi: Sonnet, effort high. Port: 4181 (cek tampilan dan e2e). Aturan bersama: [README.md](./README.md).

## Tujuan

Memasang video dari [video-percakapan.md](../../research/video-percakapan.md) di situs: bagian "Dengar dan tiru" di setiap halaman pelajaran yang punya video, dan halaman `/video/` berisi seluruh daftar. Keputusan user (8 Desember 2026): **pasang sekarang**, semua video tampil dengan label **"Belum ditinjau"**; user menontonnya nanti lalu memberi tahu mana yang dipakai atau dibuang.

## Latar

- 41 video (V01 sampai V41) dan 4 kanal, semuanya lolos cek oEmbed 8 Desember 2026, tetapi belum ada yang ditonton. Peta ke pelajaran ada di bagian "Peta ke pelajaran"; cara memakai di bagian "Cara memakai satu video"; usulan data dan privasi di bagian "Usulan pemasangan di situs". Ikuti usulan itu, kecuali: video yang belum ditinjau tetap tampil (berlabel), bukan disembunyikan.
- Tidak ada header CSP di Nginx (`deploy/`), jadi iframe `youtube-nocookie.com` tidak diblokir. Jangan menambah header.
- Halaman pelajaran ada di `src/routes/pelajaran/[id]/+page.svelte` (D01 sampai D12); kode pelajaran di peta (D01, S, M, A) dipetakan ke id kecil (`d01`). Video untuk D13 ke atas dan tahap sekolah tetap dicatat di data supaya muncul saat pelajarannya dibangun.
- Tampilan teks memakai komponen di `src/lib/components/learning/` (judul video yang berbahasa Sunda memakai `Su`).

## Lingkup

Boleh diubah: berkas baru `src/lib/content/video.ts` (tipe, data, uji `video.spec.ts`), komponen baru di `src/lib/components/learning/` (misalnya `VideoKartu.svelte`, `DengarTiru.svelte`), `src/routes/pelajaran/[id]/+page.svelte` (hanya menambah bagian "Dengar dan tiru"), rute baru `src/routes/video/**`, skrip manual `scripts/cek-video.ts` (cek oEmbed, tidak masuk `verify`), tes e2e, brief ini.

Jangan diubah: `src/lib/navigation.ts` dan `/tentang/` (sedang diubah sesi `kamus-halaman`; sesi utama menambah menu Video dan catatan privasi di `/tentang/` saat merge, tulis teks usulannya di "Temuan di luar lingkup"), isi materi, `docs/plans/rencana.md`.

## Langkah

1. **Data** `video.ts`: semua 41 video dan 4 kanal dengan judul dan kanal persis dari oEmbed, durasi, jenis, tingkat, tingkat bahasa (dugaan ditandai), ada teks atau belum dicek, pelajaran, catatan, `checkedOn`, dan status tinjauan (`belum-ditinjau` untuk semua). Uji: id 11 karakter unik, tanggal valid, kode pelajaran valid (D01 sampai D22, S, M, A), tiap pelajaran D01 sampai D12 di peta benar.
2. **Privasi**: tidak ada permintaan ke YouTube saat halaman dimuat (tanpa gambar mini dari `i.ytimg.com`). Yang di-prerender: judul, kanal, durasi, label, dan tautan biasa "Buka di YouTube" (berfungsi tanpa JavaScript). Tombol "Putar di sini" baru membuat iframe `https://www.youtube-nocookie.com/embed/<id>?rel=0` (dengan `start` bila ada) saat diklik, dengan keterangan singkat bahwa YouTube menerima data sejak diputar.
3. **"Dengar dan tiru"** di halaman pelajaran: dua sampai empat video sesuai peta, label "Belum ditinjau" sebagai teks, langkah pakai singkat (dengar tanpa teks, dengan teks, tirukan per kalimat, balas, ulang besok), dan tautan ke `/video/`. Bagian tidak tampil bila pelajaran tidak punya video (D05, D09, D10, D11).
4. **`/video/`**: seluruh daftar dikelompokkan (tutorial, percakapan, podcast dan vlog, film dan komedi, dongéng dan wayang, video ajar, warta), kanal unggulan, saringan per pelajaran atau jenis, penjelasan label "Belum ditinjau" dan cara memakai, serta dasar shadowing singkat dengan sumber dari dokumen riset.
5. **Tes e2e**: tanpa JavaScript tautan YouTube ada dan tidak ada iframe; setelah klik "Putar di sini" iframe muncul dengan domain `youtube-nocookie.com`; tidak ada permintaan ke domain YouTube sebelum klik.

## Selesai jika

Pemeriksaan README lulus termasuk `bun run build && bun run cek:tampilan -- --port 4181 --shot /video/ --shot /pelajaran/d01/` (lihat sendiri tangkapan layar ponsel dan desktop, terang dan gelap), PR dibuka ke `main` dengan ringkasan dan teks usulan untuk menu dan `/tentang/`. Jangan merge PR.

## Temuan di luar lingkup

**Usulan untuk sesi utama saat merge** (berkas ini tidak disentuh sub sesi):

- `src/lib/navigation.ts`: tambah menu "Video" menuju `/video/` (usulan deskripsi: "Video YouTube untuk mendengar dan menirukan percakapan, belum ditinjau"). `PageIntro` di `/video/` sengaja tidak memakai `section`, karena `SectionId` belum punya `video`; setelah menu ditambah, beri ikon (mis. `play` atau `headphones`) dan isi `section="video"`.
- `/tentang/`, bagian "Data" (usulan teks): "Situs ini tidak memuat apa pun dari YouTube saat halaman dibuka. Halaman Video dan bagian Dengar dan tiru hanya berisi teks dan tautan biasa. Pemutar dari youtube-nocookie.com baru dibuat saat kamu menekan Putar di sini; sejak itu YouTube dan Google menerima data perangkatmu. Daftar video belum ditinjau: semua dipilih dari judul, kanal dan durasi, dan belum ada yang ditonton."
- Judul dan kanal dari oEmbed ternyata memuat spasi ganda atau spasi di ujung pada tujuh entri (V04, V14, V26, V28, V32, V40 dan kanal contoh Rais Nada). Dokumen riset memadatkannya; `video.ts` menyimpan aslinya dan `scripts/cek-video.ts` membandingkan persis. Tidak perlu mengubah dokumen riset.
- Pemutar memakai `autoplay=1` (tidak ada di usulan riset) supaya satu klik cukup; pemutar dibuat setelah klik, jadi tidak menambah permintaan sebelum klik. Hapus parameternya di `embedUrl` (`video.ts`) bila tidak diinginkan.
- Kode pelajaran S, M, A dipetakan ke tahap, bukan ke S02, M04 dan seterusnya. Saat pelajaran tahap sekolah dibangun, pecah `PETA_PELAJARAN` per pelajaran. V02 (satu jam, bank bahan) tidak ada di peta mana pun, sesuai dokumen riset; hanya tampil di `/video/`.
- CLI `modern-web-guidance` kehabisan waktu (pemeriksaan paket npm), jadi panduannya tidak terambil. HTML/CSS memakai fitur standar: `aspect-video`, `<select>` asli, `<ul>`/`<article>`.
- Pemeriksaan tautan manual: `bun scripts/cek-video.ts` (butuh jaringan, tidak masuk `verify`). Dijalankan 8 Desember 2026: 45 tautan, 0 masalah.

## Log

- 2026-12-08: brief dibuat oleh sesi utama atas keputusan user "pasang sekarang".
- 2026-12-08 (sub sesi `video-pasang`): selesai. `video.ts` (41 video, 4 kanal, peta pelajaran, uji `video.spec.ts`), komponen `VideoKartu`, `DengarTiru`, `LangkahTiru`, `TinjauBadge`, bagian "Dengar dan tiru" di halaman pelajaran, rute `/video/` dengan saringan, tes e2e `tests/e2e/video.e2e.ts`, skrip `scripts/cek-video.ts`. Pemeriksaan: check, lint, unit (132 lulus), e2e port 4181 (36 lulus), `cek:tampilan` 78 halaman 0 masalah; tangkapan layar ponsel dan desktop dilihat. Tersisa untuk sesi utama: menu, catatan `/tentang/`, tracker.
