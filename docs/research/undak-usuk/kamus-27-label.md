# 27 entri kamus berlabel beda dari tabel situs (9 Desember 2026)

Daftar dari `sumberBedaDariSitus` (`src/lib/kamus-situs.ts`) atas `static/data/kamus.json`: 27 entri, 25 bentuk (`cageur` dan `jalma` muncul dua kali). Tiap bentuk dibandingkan dengan baris tabel situs, Wikipédia Sunda (23 citakan tatakrama), tabel Arifin, hibersunda, halaman Wikikamus, Kats 1982, Coolsma tata bahasa 1985 dan kamus 1913 (teks OCR dibaca langsung).

Pola umum: hibersunda kadang menaruh bentuk lemes di kolom loma (kolom tampak bergeser pada baris `bantal, kajang, mastaka`, `ical`, `nembé`); Wikikamus kadang memberi label pada glos, bukan pada kata (`cageur`, `poho`, `jalma`), atau label yang bertentangan dengan templat `suword` di halaman yang sama (`siang`, `sapertos`, `modol`).

## Diperbaiki (3)

| bentuk   | tabel sebelumnya         | sumber                                                                                                               | keputusan                                                           |
| -------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `heueuh` | loma                     | Coolsma 1913 dan 1985: heueuh k.p. (kasar pisan), enya k., muhun l.; Wikikamus dan kaikki: cohag                     | dipindah ke kolom kasar di baris `ya` (levels.ts). enya tetap loma. |
| `kaduga` | hanya kolom diri sendiri | Wikipédia Sunda dan hibersunda: `duga / kaduga                                                                       | kaduga                                                              | kiat` | `kaduga` ditambah ke loma di `uu-o-kuat`. |
| `paéh`   | kasar                    | Wikikamus, Wikipedia Indonesia, Coolsma (paeh k.): tingkat biasa, "untuk selain manusia"; cohag: kojor, modar, jeger | tetap kasar untuk manusia; `kojor, modar` ditambah ke kolom kasar.  |

## Tabel benar, alasan dicatat di `note` (22)

| bentuk               | label sumber                             | alasan tabel dipertahankan                                                                                                                             |
| -------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `bantal`             | hibersunda loma                          | Coolsma: bantal l. van anggel; Wikipédia, Wikikamus: bantal lemes. Kolom hibersunda bergeser.                                                          |
| `mastaka`            | hibersunda loma                          | baris yang sama dengan bantal; Wikipédia: sirah \| sirah \| mastaka.                                                                                   |
| `cageur` (dua entri) | Wikikamus lemes, hibersunda diri sendiri | Coolsma: cageur k., damang l. Label lemes Wikikamus ada pada glos damang. Hibersunda `waras \| cageur` untuk sembuh sudah dicatat di `uu-o-sembuh`.    |
| `poho`               | Wikikamus lemes                          | halaman memuat poho loma dan glos hilap lemes.                                                                                                         |
| `jalma` (dua entri)  | Wikikamus lemes                          | Coolsma: jalma k., jalmi l.; hibersunda: jalma loma, jalmi lemes.                                                                                      |
| `hidep saréréa`      | Wikikamus lemes                          | Kats: bentuk orang tua kepada yang lebih muda, bukan bentuk hormat.                                                                                    |
| `ical`               | hibersunda loma                          | Arifin dan Wikipédia Sunda: untuk orang lain; hibersunda kolomnya tertukar.                                                                            |
| `kakara`, `karék`    | hibersunda lemes untuk orang lain        | Coolsma: kakara k., kakarek dan nembé l. Wikipédia dan Arifin: loma. Konflik antar sumber; tabel loma (Wikipédia, Arifin), `karék` ditandai perlu cek. |
| `nembé`              | hibersunda loma                          | Coolsma: nèmbe l.; baris hibersunda mengulang nembé di semua kolom.                                                                                    |
| `kuring`             | kaikki lemes                             | Coolsma: pelayan, juga kata ganti; Wikikamus panengah. Wikipédia dan Arifin: loma.                                                                     |
| `sim kuring`         | hibersunda loma                          | Suherman 2022 dan Wikipédia Sunda: untuk diri sendiri; hibersunda kemungkinan salah ketik.                                                             |
| `modol`              | Wikikamus loma                           | halaman `ngising` Wikikamus menaruh modol sebagai cohag; Mamikos: kasar.                                                                               |
| `nyaho`              | Wikikamus, kaikki cohag/informal         | Coolsma: nyaho k., uninga l. (k. = tingkat biasa); Arifin, Wikipédia: loma.                                                                            |
| `ngagugu`            | Wikikamus lemes                          | Coolsma: tanpa tanda tingkat.                                                                                                                          |
| `ngajuru`            | Wikikamus lemes                          | Coolsma: ngowo l. van ngajuru.                                                                                                                         |
| `ngajurung`          | hibersunda loma                          | Coolsma: ngajurung s., nitah k., miwarang l.; Kats: sama.                                                                                              |
| `pitulung`           | hibersunda loma                          | Coolsma: pitulung dan pitandang l.; Arifin: kolom diri sendiri.                                                                                        |
| `piwuruk`            | Wikikamus loma                           | Coolsma: wuruk l. van ajar; Wikipédia: kolom orang lain.                                                                                               |
| `purun`              | hibersunda loma                          | Coolsma: purun s.; Wikikamus sedeng.                                                                                                                   |
| `sapertos`           | Wikikamus loma                           | Coolsma: saperti k., sapértos l.; contoh di Wikikamus sendiri berkalimat lemes.                                                                        |
| `siang`              | Wikikamus loma                           | templat suword halaman itu: h=siang, l=beurang; Wikipédia, Arifin: lemes.                                                                              |

Catatan: jumlah baris tabel yang diubah atau diberi catatan 25; sisanya sudah punya catatan yang cocok atau berbagi baris.

## Masih lemah

- `karék` dan `kakara`: Wikipédia, Arifin (loma) lawan Coolsma, hibersunda (lemes).
- `kuring` berada di antara loma dan lemes (sedeng/panengah di dua sumber); tabel tetap loma.
- Teks latihan (`latihan.ts`, di luar lingkup) menyebut heueuh "loma yang sangat akrab"; setelah perubahan ini lebih tepat "kasar".
- Semua tetap draf sampai dicek penutur asli.

## Tindak lanjut: heueuh dan itu (9 Desember 2026)

- **heueuh**: dua sumber tampak bertentangan tetapi sebenarnya saling melengkapi. Coolsma (k.p.) dan Wikikamus (cohag) menaruhnya di kasar; Mojok, "kata iya dari halus ke kasar" (2025), juga menyebutnya kasar, dihindari kepada orang yang dihormati, lebih tua atau belum dikenal, tetapi wajar antarteman, adik dan yang lebih muda ("Heueuh euy urang keur geuring"), bahkan `muhun` kepada teman akrab terasa aneh. Keduanya dicatat. Diselaraskan: `vocab.ts` (alt `heueuh (kasar)` dengan catatan), lima item di `latihan.ts` (satu dialog, empat latihan) yang menyebutnya loma, sumber `gaul-mojok-iya` ditambahkan. `gaul.ts` sudah menulis "kasar, hanya teman akrab" dan tidak diubah. Catatan lama di `levels.ts` baris `ya` ("heueuh sangat akrab ... dari pengetahuan umum") masih ada di belakang catatan baru; berkas itu di luar lingkup tugas ini.
- **itu**: Wikipédia Sunda "Kecap (basa Sunda)" memuat tabel kecap panuduh wacana ieu, éta, itu, kitu, kieu, dengan contoh "itu gedong". `itu` ditambahkan ke tema `penunjuk` dengan catatan bahwa éta tetap bentuk utama; catatan di `docs/research/jenjang/celah-kosakata.md` yang menyebut `itu` tidak ada sudah dikoreksi. Brief `celah-kosakata.md` (baris 28) masih memuat pernyataan lama dan bukan bagian tugas ini.
