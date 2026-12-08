# kamus-impor: impor data kamus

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

(isi oleh sub sesi)

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
