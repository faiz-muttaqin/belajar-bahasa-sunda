# Kata ganti orang dari lemes sampai kasar

Dikerjakan 9 Desember 2026. Teks dibaca langsung lewat API MediaWiki dan `static/data/kamus.json`.

## Sumber

- Wikipédia Sunda, Citakan "Kecap gaganti" (dipakai di halaman Kecap (basa Sunda)): tabel jalma kahiji, kadua, katilu, tunggal dan loba, dengan tingkat dan contoh kalimat.
- Wikipédia Sunda, Citakan "Tatakrama gaganti ngaran" (halaman Tatakrama basa Sunda): kolom loma, hormat ka sorangan, hormat ka batur.
- Wikipedia Inggris "Sundanese language", tabel Personal pronouns: kolom Lemes, Loma, Cohag (kasar); membedakan "kita" inklusif dan "kami" eksklusif.
- Wikikamus dan kaikki lewat `static/data/kamus.json`: arti Indonesia dan Inggris.
- Wikipédia Sunda "Tatakrama basa Sunda": basa kasar atau garihal dipakai saat marah, memaki, bertengkar, mengejek atau kepada hewan, dan tidak termasuk tatakrama.

Kamus Balai di `data-local/kamus/balai.txt` hanya memuat déwék dalam arti Indonesia-Sunda; tidak membantu untuk tingkat tutur.

## Temuan

- Sunda tidak membedakan "kami" dan "kita" seperti bahasa Indonesia lewat satu kata: kami / kaula di Sunda justru loma yang meninggikan diri sendiri (singular). "Kita" inklusif: urang, arurang (loma), urang samudayana (lemes, hanya Wikipedia Inggris). "Kami" eksklusif jamak: sim kuring sadayana, abdi sadayana (lemes), kuring saréréa (loma), aing kabéhan (kasar, hanya Wikipedia Inggris).
- `hidep`: Wikipedia Inggris dan Wikikamus menaruhnya lemes atau untuk yang lebih muda; Citakan Tatakrama menaruhnya di kolom loma. Dicatat di `note`.
- `kuring`: Wikipédia Sunda hanya "loma", Wikipedia Inggris "loma, formal".
- Tidak ada bentuk kasar "mereka" di sumber; tidak diisi. Bentuk "hormat ka sorangan" untuk orang kedua dan ketiga di Citakan Tatakrama bertanda "..." (kosong); tidak diisi.
- Tiga terjemahan contoh yang kata kuncinya kurang pasti (jejem, paos) ditandai "perlu cek".
- Koreksi untuk PR #13: `itu` ternyata ada di Wikipédia Sunda "Kecap (basa Sunda)" sebagai kecap panuduh wacana (ieu, éta, itu, kitu, kieu). Pernyataan "itu tidak ada di sumber Sunda" di PR itu keliru; tema `penunjuk` belum memuat `itu`.
- Kata ganti refleksif (sorangan, nyalira) dan bentuk milik (pun, tuang) tidak dimuat di tema ini.
