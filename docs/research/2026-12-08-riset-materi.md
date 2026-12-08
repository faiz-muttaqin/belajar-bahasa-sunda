# Riset materi bahasa Sunda (2026-12-08)

Materi di `src/lib/content/` disusun dari sumber internet, bukan dari guru. Semua item masih draf sampai dicek penutur asli.

## Sumber yang berhasil dibaca

| id                                  | Sumber                               | Yang dipakai                                                                                                                                                    |
| ----------------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| kurniawan-2013                      | Kurniawan, Litera UNY 2013 (PDF)     | Fungsi téh (topik, info lama) vs mah (fokus, kontras), contoh Ujang téh / Ujang mah, contoh janggal "#Manéhna urang Amérika téh". Sumber terkuat untuk téh/mah. |
| furihata-2019                       | Furihata, SEAS TUFS 2019 (PDF)       | téh = topik resumtif, mah = topik kontrastif; contoh "Ieu téh perkara kadua", pola P-S.                                                                         |
| gunawan-fauziyah-2021               | Wacana 22(1) (hanya abstrak)         | mah modern tidak dipakai setelah kata kerja perintah. PDF lengkap di HAL diblokir anti-bot.                                                                     |
| wahya-2019-euy                      | Wahya, Metahumaniora 2019 (PDF)      | Posisi dan contoh euy, juga geuning, meureun, piraku, sok, deui.                                                                                                |
| wahya-2021-fatis                    | Wahya dkk., Metahumaniora 2021 (PDF) | Fatis penegas (atuh, nya, enya) dan fatis emosi (ah, ih, beu, is, euh).                                                                                         |
| wisatajabar-mah-teh-tea             | wisatajabar.com                      | Contoh populer mah, téh, téa dengan terjemahan.                                                                                                                 |
| mojok-partikel, mojok-mah-indonesia | Mojok                                | Contoh Asep mah / Asep téh; da disebut tanpa definisi; mah dalam bahasa Indonesia gaul.                                                                         |
| wiktionary-teh/mah/atuh/geuning     | Wiktionary                           | Glos singkat; téh punya tiga arti (partikel, kakak perempuan, minuman).                                                                                         |
| wikipedia-sundanese                 | Wikipedia (en)                       | Kata ganti per tingkat, angka, prefiks nasal, -ar-/-al-, pasif di-...ku, negasi, dupi/ari.                                                                      |
| wikipedia-id-bahasa-sunda           | Wikipedia (id)                       | Vokal é /ɛ/ dan eu /ɤ/.                                                                                                                                         |
| wikivoyage-sunda                    | Wikivoyage                           | Frasa dasar, hormat ka batur / ka sorangan.                                                                                                                     |
| arifin-2016-undak-usuk              | Arifin, Jurnal Pujangga 2016 (PDF)   | Tabel panjang loma / lemes keur sorangan / lemes keur batur. Sumber utama levels.ts. Ditulis tanpa diakritik.                                                   |
| detik-lemes-30                      | detikJabar                           | 30 kosakata lemes dengan contoh (neda/tuang, bantun/candak).                                                                                                    |
| mamikos-kalimat                     | Mamikos                              | 55 kalimat sehari-hari lemes dan loma. Banyak contoh tata bahasa diambil dari sini.                                                                             |
| haibunda-110                        | HaiBunda                             | Kata tanya, ungkapan dengan weh/atuh/euy/tong, keluarga, perasaan.                                                                                              |
| gnfi-100                            | GNFI                                 | Hanya ringkasan terbaca (alat ringkas menolak menyalin daftar penuh).                                                                                           |
| denafri-2019-afiks                  | Jurnal Arbitrer 2019 (PDF)           | Daftar afiks dengan contoh. Beberapa glos meragukan (lihat bawah).                                                                                              |
| muhsin-panganteb                    | Blog Muhsin Pamungkas                | Daftar kecap anteuran / panganteb (penguat sifat), hanya latar.                                                                                                 |

## Sumber yang gagal

- Omniglot (403), Balai Bahasa Jawa Barat kamus PDF (DNS gagal), Wikibooks Sundanese (404), su.wikipedia "Kecap panganteb" (404), HAL PDF Gunawan (anti-bot), ejournal.upi.edu (403). pure.mpg.de dan ANU dilewati sesuai instruksi.

## Celah yang diketahui

- **kétang, kapan, lah, da**: tidak ada definisi di sumber yang terbaca. Isinya dari pengetahuan umum; tetap dikutip ke sumber terdekat dengan catatan di `pitfalls`.
- **nyah**: diminta dalam daftar, tidak ditemukan sama sekali. Digabung ke entri nya dengan catatan.
- **Konfiks ka-...-an** (kahujanan, kasiangan): contoh dari pengetahuan umum.
- **Angka 13 sampai 19 (welas)**: dari pengetahuan umum; GNFI hanya menyebut ada aturan khusus.
- **Semua dialog dan latihan** disusun sendiri dari kosakata dan fungsi partikel di sumber, bukan kutipan percakapan asli.
- Ejaan sumber sering tanpa diakritik (mis. "sare", "maneh"); di file konten sudah dinormalkan ke é/eu. Normalisasi ini perlu dicek.

## Perlu dicek penutur asli

1. Pembagian lemes keur sorangan / keur batur untuk: méré (maparin vs ngahaturanan, Arifin tampak terbalik dari kebiasaan umum), nyarios, damel, diuk (calik vs linggih: Wikipedia dan Arifin berbeda), mandi (siram).
2. nyacat sebagai lemes leumpang (Wikipedia), jarang terdengar.
3. Fungsi dan contoh kétang, kapan, da, lah, teuing (arti "entah").
4. Apakah "Pangéstu" vs "Damang" masih dibedakan ketat dalam percakapan sehari-hari.
5. Glos Denafri dkk. 2019: -an "membentuk kata kerja aktif", -keun "membentuk perintah", dan sae > sarae diberi glos "good" (seharusnya jamak). Dipakai hanya contoh bentuknya.
6. Kewajaran semua dialog (terutama tawar-menawar, ojek, WhatsApp) dan register "urang" sebagai "saya".
7. deuih (ejaan) di dialog izin-maaf; lauk = ikan; lada = pedas.
