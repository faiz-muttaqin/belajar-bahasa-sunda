# Celah kosakata: kata tanya, penunjuk, kata depan dan sambung, hari dan bulan

Dikerjakan 8 Desember 2026. Teks sumber dibaca langsung, tidak dari ingatan.

## Metode

- Wikipedia Inggris "Sundanese language" (wikitext via API): tabel Interrogatives (formal dan polite), Prepositions (di, ka, ti, dina, kana, tina; saacan/sateuacan, sanggeus/saparantos).
- Wikivoyage "Sundanese phrasebook" (wikitext via API): nama hari (Ahad / Minggu, Senén, Salasa, Rebo, Kemis, Juma'ah, Saptu) dan dua belas bulan.
- Pamekar Diajar Basa Sunda SD Kelas II (`data-local/buku/pamekar-sd-2.txt`): "Poé Senén ... Salasa ... Rebo ... Kemis ... Jumaah ... Saptu" (tugas piket), "Ti iraha geringna?", "Ka mana ibuna Randi meuli karcis?", "kunaon kamari teu sakola?", "Kieu carana mah". Kelas I: "Da apan kitu dina hirup mah".
- `static/data/kamus.json` (Wikikamus, kaikki, hibersunda): ieu, éta, dieu, dinya, ditu, kieu, kitu, jeung, sareng, tur, sarta, atawa, nanging, tapi, sabab, margi, lamun, upami, ku; pasangan loma dan lemes dari hibersunda.

## Temuan

- Wikikamus punya dua entri `ieu`: satu "ini", satu "itu". Yang "itu" tampak keliru (Wiktionary Inggris: "this"); dicatat di `note`.
- `dinya` juga berfungsi sebagai kata ganti orang kedua (Wiktionary Inggris); dicatat.
- Kata `itu` pada daftar brief awalnya dikira tidak ada di sumber Sunda (Sunda: éta). Koreksi 9 Desember 2026: Wikipédia Sunda "Kecap (basa Sunda)" mencantumkan itu sebagai kecap panuduh wacana ("itu gedong"), jadi sudah ditambahkan ke tema `penunjuk` dengan catatan bahwa éta tetap bentuk utama.
- `mana` ("yang mana") berdiri sendiri tidak ditemukan di sumber; hanya muncul dalam di mana, ka mana, ti mana. Dipertahankan dari glos lama dengan catatan "perlu cek".
- Pasangan lemes `di mana` / `di manten` hanya dari Wikipedia Inggris (dengan dukungan Wikikamus: manten = mana); satu sumber.
- Nama bulan Hijriah Sunda (Mulud, Rajab dan seterusnya) tidak dimuat: belum ada sumber yang dibaca, dan Wikipédia Sunda belum diperiksa.
- Angka 11 dan 12: Coolsma 1913 menulis sawelas dan doewa welas, jadi bentuk utama `sawelas` dan `dua welas`; `sabelas` dan `dua belas` varian.
