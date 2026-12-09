# celah-dialog: dialog sehari-hari tambahan

**Status: selesai, PR #16.** Brief di bawah adalah catatan saat tugas dibuat.

Sesi `verif-undak-usuk` dipakai ulang (Sonnet, effort medium). Port: 4185 (e2e). Aturan bersama: [README.md](./README.md).

## Tujuan

Menutup celah G7 di bagian 4 [jalur-pelajaran.md](../jalur-pelajaran.md): 8 sampai 10 dialog baru untuk memesan makanan, naik angkot, janji bertemu, membicarakan cuaca, ke dokter, belanja pakaian, di sekolah atau kantor, dan perkenalan lengkap. Campuran loma dan lemes sesuai situasi, dengan arah hormat yang benar.

## Lingkup

Boleh diubah: `src/lib/content/dialogues.ts`, `src/lib/content/sources.ts`, catatan riset `docs/research/dialog-tambahan.md`, brief ini.

## Langkah

1. Dasarkan dialog pada sumber yang dibaca langsung (buku Pamekar di `data-local/buku/`, buku frasa, contoh di sumber web). Dialog yang disusun sendiri wajib ditandai "Disusun untuk latihan, bukan kutipan percakapan nyata".
2. Setiap kata lemes dicek arahnya; jalankan `bun run audit:undak-usuk`.
3. Kosakata sehari-hari baru ada di `jenjang/sapopoe.ts` (PR #10): pakai kata dari sana. Catatan dari PR itu: dialog lama menulis `mengkol` dan `stasion`, padahal Balai dan Pamekar memberi `méngkol` dan `setatsion`; samakan di dialog yang kamu sentuh.
4. Laporkan id dialog baru dan pelajaran D13 sampai D22 yang cocok di PR.

## Selesai jika

Dialog terverifikasi, audit undak-usuk tanpa temuan baru, pemeriksaan README lulus, PR dibuka.

## Temuan di luar lingkup

- `jenjang/sapopoe.ts`: kata `kintun`, `tambih`, `bayeungyang` dipakai di dialog baru; sapopoe tidak punya `surélék` (Balai tidak memuatnya).

## Log

- 2026-12-08: brief dibuat oleh sesi utama.
- 2026-12-08: sembilan dialog baru (warung-nasi, angkot, janji-panggih, cuaca, ka-dokter, meuli-papakean, di-sakola, di-kantor, wanohkeun-diri), tanya-jalan disamakan ejaannya. Catatan: docs/research/dialog-tambahan.md. Audit tanpa temuan baru.
