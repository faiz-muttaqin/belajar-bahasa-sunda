# kamus-impor: impor data kamus

**Status: selesai, PR #4.** Brief di bawah adalah catatan saat tugas dibuat.

Sub sesi: Sonnet, effort medium. Port: 4194 (e2e). Izin unduh ketiga sumber diberikan user pada 8 Desember 2026. Aturan bersama: [README.md](./README.md).

## Tujuan

Mengimpor data kamus terbuka menjadi satu berkas data kamus untuk situs, sesuai rencana di [kamus-sumber.md](../../research/kamus-sumber.md). User: "akses ke kamus tetap diperlukan."

## Latar

User mengizinkan mengunduh ketiga sumber di bawah (boleh juga meng-clone repo hibersunda) dan tidak mempersoalkan lisensinya untuk pemakaian pribadi; atribusi tetap dicantumkan. Data diperiksa 8 Desember 2026:

| Sumber     | Berkas                                                                                   | Ukuran                  | Lisensi                                                        |
| ---------- | ---------------------------------------------------------------------------------------- | ----------------------- | -------------------------------------------------------------- |
| hibersunda | `undakUsukBasa.json` (412 entri loma, lemes sorangan, lemes batur, Indonesia)            | 54,6 KB                 | kode MIT; data dikutip dari sundapedia, lisensinya tidak jelas |
| kaikki.org | `kaikki.org-dictionary-Sundanese.jsonl` (ekstrak Wiktionary Inggris, sekitar 3.200 kata) | 3,95 MB                 | CC BY-SA                                                       |
| Wikikamus  | 2.822 halaman lema Sunda lewat MediaWiki API (arti Indonesia, label tingkat)             | banyak permintaan kecil | CC BY-SA 4.0                                                   |

## Lingkup

Boleh diubah: `data/third-party/<sumber>/` (data mentah + README berisi sumber, lisensi, tanggal ambil), `scripts/kamus/`, `static/data/kamus*.json` atau modul di `src/lib/content/kamus/`, tes unit untuk hasil impor, brief ini. Jangan membuat halaman `/kamus/` (tugas `kamus-halaman`).

## Langkah

1. Izin sudah ada; catat URL, ukuran dan tanggal setiap unduhan di Log dan README data.
2. Unduh, simpan mentah dengan README.
3. Skrip konversi ke satu bentuk entri: Sunda, Indonesia, kelas kata, tingkat (loma, lemes sorangan, lemes batur, kasar, lainnya), contoh bila ada, sumber.
4. Gabungkan dan tandai bentuk yang bertentangan antar sumber dan dengan `levels.ts` serta `undak-usuk/kamus-*.ts` (laporan di `docs/research/kamus-impor.md`).
5. Tes: jumlah entri per sumber, tidak ada entri tanpa sumber, ejaan é dinormalkan.

## Selesai jika

Data dan skrip ada, laporan bentrokan ada, pemeriksaan README lulus, PR dibuka.

## Temuan di luar lingkup

- Entri kaikki tidak punya arti Indonesia (glosa Inggris saja); halaman `/kamus/` perlu menampilkannya dengan jelas.
- Wikikamus memberi `dahar` label panengah dan `neda` sedeng, berbeda dari tabel situs (loma, lemesSorangan). Perlu keputusan sesi utama soal label sedeng/panengah di halaman kamus.
- Hibersunda menaruh `sim kuring` di kolom loma, kemungkinan salah ketik; belum dicek ke sundapedia. `levels.ts` tidak diubah.
- Arti parameter `sk`, `hsl`, `hl` di templat `{{suword}}` Wikikamus belum diperiksa.

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
- 2026-12-08: unduhan (izin user): `undakUsukBasa.json` dari https://raw.githubusercontent.com/hiberin/hibersunda/main/undakUsukBasa.json (54.585 byte, commit 4e46c8d383) dan `LICENSE.md` repo itu; `kaikki.org-dictionary-Sundanese.jsonl` dari https://kaikki.org/dictionary/Sundanese/ (3.952.727 byte, 3.414 baris); lema Sunda Wikikamus lewat MediaWiki API, 2.822 halaman, `lema.json` 1.530.223 byte dan `kategori-tingkat.json` 13.255 byte (sempat HTTP 429, skrip menunggu `Retry-After`). Semua di `data/third-party/<sumber>/` dengan README. Repo hibersunda tidak di-clone, hanya berkas JSON-nya.
- 2026-12-08: skrip di `scripts/kamus/`, hasil `static/data/kamus.json` (6.919 entri gabungan), tipe `src/lib/content/kamus/types.ts`, tes `src/lib/content/kamus/kamus.spec.ts`, laporan `docs/research/kamus-impor.md` dan `kamus-impor-bentrokan.json`. Tersisa: pemeriksaan penuh dan PR.
