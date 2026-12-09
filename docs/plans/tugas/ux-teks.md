# ux-teks: pembeda teks Sunda dan Indonesia, penjelasan dan contoh

**Status: selesai, PR #2.** Brief di bawah adalah catatan saat tugas dibuat.

Sub sesi: Sonnet, effort high. Port: 4191 (cek tampilan), 4192 (e2e). Aturan bersama: [README.md](./README.md).

## Tujuan

Pembaca harus bisa langsung membedakan, di semua halaman:

1. teks bahasa Sunda dan teks bahasa Indonesia;
2. penjelasan (aturan, catatan) dan contoh (kalimat Sunda beserta artinya).

Permintaan user: "untuk membedakan penjelasan dan contoh, membedakan bahasa Indonesia dan Sunda bisa di-highlight atau italic, namun ini tetap kembali ke kajian UX yang baik." Jadi putuskan berdasarkan kajian, bukan selera.

Sekalian perbaiki tabel kosakata di ponsel: pada lebar 375 px kolom "Tingkat" (loma, lemes) dan "Bentuk lain" terpotong dan hanya terlihat kalau tabel digeser ke samping. Padahal tingkat bahasa adalah info terpenting bagi user (dipakai saat bicara dengan keluarga).

## Latar

- Situs belajar bahasa Sunda untuk penutur bahasa Indonesia; tujuan: paham percakapan sehari-hari dan bisa membalas. SvelteKit 3, Svelte 5, Tailwind v4, semua halaman di-prerender.
- Sekarang tidak konsisten: `lang="su"` hanya di sekitar 27 tempat; `ExampleList.svelte` membesarkan teks Sunda (`text-lg`) tanpa penanda lain; `VocabTable.svelte` memiringkan contoh Sunda dan meredupkan artinya; penjelasan dan catatan memakai `text-muted-foreground` yang sama dengan terjemahan.
- Sesudah tugas ini akan ada halaman pelajaran berjenjang (tugas `jalur-bangun`) dan kamus (`kamus-halaman`) yang memakai komponen hasil tugas ini. Buat komponennya mudah dipakai ulang.

## Lingkup

Boleh diubah: `src/lib/components/**`, `src/routes/**/*.svelte`, `src/routes/layout.css`, berkas baru `docs/research/ux/pembeda-teks.md`, brief ini (Log), dan tes e2e di `tests/e2e/` bila perlu.

Jangan diubah: `src/lib/content/**` (isi materi dan `types.ts`), `docs/plans/rencana.md`.

## Langkah

1. **Kajian.** Wajib pakai skill `modern-web-guidance` untuk bagian HTML/CSS. Bahas dan kutip sumber untuk: atribut `lang` (W3C i18n), konvensi kamus dwibahasa dan buku belajar bahasa (kata utama, contoh, terjemahan, glosa), keterbacaan huruf miring untuk teks panjang dan huruf ber-diakritik (é), warna bukan satu-satunya penanda (WCAG 1.4.1), kontras AA di tema terang dan gelap, pembaca layar. Bandingkan 2 sampai 3 opsi (misalnya: Sunda tebal + aksen warna dan terjemahan biasa; Sunda miring; blok contoh berlatar) lalu pilih satu dengan alasan. Tulis di `docs/research/ux/pembeda-teks.md`.
2. **Primitif.** Buat komponen atau kelas bersama (misalnya penanda teks Sunda sebaris, blok contoh, label penjelasan) yang selalu memasang `lang="su"` pada teks Sunda.
3. **Terapkan** di semua halaman: beranda, partikel, tata basa, undak-usuk, kosakata (daftar dan per tema), percakapan, latihan, babasan, jenjang (daftar dan per jenjang), tentang. Termasuk `ExampleList`, `VocabTable`, dialog dan latihan.
4. **Tabel kosakata di ponsel.** Di layar sempit tampilkan tiap kata sebagai susunan bertumpuk (atau cara lain hasil kajian) sehingga kata Sunda, arti, tingkat dan bentuk lain terlihat tanpa menggeser ke samping. Di desktop tabel boleh tetap.
5. **Periksa** sebelum dan sesudah dengan tangkapan layar: `bun run cek:tampilan -- --port 4191 --shot /kosakata/sapaan/ --shot /tata-basa/ --shot /percakapan/ --shot /babasan/` (ponsel dan desktop, terang dan gelap). Lihat gambarnya sendiri.

## Selesai jika

- Catatan kajian ada, dengan sumber dan keputusan.
- Semua halaman memakai primitif yang sama; setiap teks Sunda punya `lang="su"`.
- Di 375 px tingkat bahasa terlihat tanpa menggeser tabel.
- Semua pemeriksaan di README lulus, `cek:tampilan` 0 masalah.
- PR dibuka ke `main` berisi ringkasan keputusan dan hasil pemeriksaan.

## Temuan di luar lingkup

- Kata Sunda di dalam `explanation`, `note`, `pitfalls`, `why` dan `function` di `src/lib/content/**` masih teks biasa (data tidak memuat penanda). Komponen sudah mendukung penanda `*kata*` (lihat `penanda-sunda.ts`); butuh tugas konten untuk menandai ratusan kalimat. Halaman akan ikut otomatis.
- Tabel kata Undak-usuk 585 baris menjadi sangat panjang di ponsel setelah bertumpuk. Pertimbangkan paginasi atau pencarian wajib (tugas `kamus-halaman`).
- Belum ada bukti suara Sunda di pembaca layar; `lang="su"` tidak dijanjikan memperbaiki pengucapan.

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
- 2026-12-08: sub sesi `ux-teks`: kajian ditulis di `docs/research/ux/pembeda-teks.md`; primitif `Su`, `TeksCampur`, `Penjelasan`, `Catatan`, `Contoh` dibuat; semua halaman memakainya; `VocabTable` dan tabel Undak-usuk bertumpuk di ponsel (`.tabel-bertumpuk` di `layout.css`); tes e2e ditambah. Pemeriksaan dan PR: lihat badan PR.
