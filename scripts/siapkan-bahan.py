#!/usr/bin/env python3
"""Fill data-local/ (gitignored) with the study material used by this project.

Copies the manually downloaded PDFs from ~/Downloads (originals stay there), extracts their
text with pdftotext, and saves the text of the Pamekar textbook pages. Safe to re-run:
existing files are kept. Inventory: docs/research/bahan-lokal.md

    python3 scripts/siapkan-bahan.py
"""

import html
import re
import shutil
import subprocess
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LOCAL = ROOT / 'data-local'
DOWNLOADS = Path.home() / 'Downloads'

# destination under data-local/ : file name in ~/Downloads
PDFS = {
    'kurikulum/kikd-sd-2017.pdf': 'KIKD SD BAHASA SUNDA ( datadikdasmen.com ).pdf',
    'kurikulum/kikd-smp-2017.pdf': 'KIKD SMP-MTs 2017 ( datadikdasmen.com ).pdf',
    'kurikulum/silabus-sd-kelas-2-2013.pdf': 'SILABUS SD KELAS II 2013_Ok.pdf',
    'modul/pkb-sd-kk-e-adegan-kecap.pdf': '227157002.pdf',
    'modul/pkb-sma-kk-f-frasa-kalimah-pantun.pdf': '227157013.pdf',
    'modul/pkb-sma-kk-h-aksara-sajak-guguritan.pdf': '227157015.pdf',
    'soal/sas-sd-kelas-6-semester-1.pdf': 'SAS Bahasa Sunda Kelas 6 SEM 1 - www.pengajarpedia.com.docx.pdf',
}

PAMEKAR = 'https://dokumen.pub/pamekar-diajar-basa-sunda-pikeun-murid-'
BOOKS = {
    'pamekar-sd-1': PAMEKAR + 'sd-mi-kelas-i-9786021300008-9786021300015.html',
    'pamekar-sd-2': PAMEKAR + 'sd-mi-kelas-ii-9786021300008-9786021300022.html',
    'pamekar-sd-3': PAMEKAR + 'sd-mi-kelas-iii-9786021300008-9786021300039.html',
    'pamekar-sd-4': 'https://ebin.pub/pamekar-diajar-basa-sunda-pikeun-murid-sd-mi-kelas-iv-9786021300008-9786021300046.html',
    'pamekar-sd-5': PAMEKAR + 'sd-mi-kelas-v-9786021300008-9786021300053.html',
    'pamekar-sd-6': PAMEKAR + 'sd-mi-kelas-vi-9786021300008-9786021300060.html',
    'pamekar-smp-7': PAMEKAR + 'smp-mts-kelas-vii-9786021300077-9786021300084.html',
    'pamekar-smp-8': PAMEKAR + 'smp-mts-kelas-viii-9786021300077-9786021300091.html',
    'pamekar-sma-10': 'https://fliphtml5.com/hpxnq/zrgp/Basa_Sunda_10/',
    'pamekar-sma-11': PAMEKAR + 'sma-smk-ma-mak-kelas-xi-9786021300114-9786021300138.html',
    'pamekar-sma-12': PAMEKAR + 'sma-smk-ma-mak-kelas-xii-9786021300114-9786021300145.html',
}


def page_text(url: str) -> str:
    request = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (compatible; reader/1.0)'})
    raw = urllib.request.urlopen(request, timeout=60).read().decode('utf-8', 'ignore')
    raw = re.sub(r'(?s)<(script|style).*?</\1>', ' ', raw)
    text = html.unescape(re.sub(r'<[^>]+>', '\n', raw))
    text = re.sub(r'[ \t]+', ' ', text)
    return re.sub(r'\n\s*\n+', '\n', text)


def main() -> None:
    for target, source in PDFS.items():
        pdf = LOCAL / target
        pdf.parent.mkdir(parents=True, exist_ok=True)
        if not pdf.exists():
            if not (DOWNLOADS / source).exists():
                print(f'tidak ada di Downloads: {source}')
                continue
            shutil.copy2(DOWNLOADS / source, pdf)
        text = pdf.with_suffix('.txt')
        if not text.exists():
            subprocess.run(['pdftotext', '-layout', str(pdf), str(text)], check=True)
        print(f'ok  {target}')

    books = LOCAL / 'buku'
    books.mkdir(parents=True, exist_ok=True)
    for name, url in BOOKS.items():
        out = books / f'{name}.txt'
        if not out.exists():
            try:
                out.write_text(f'Sumber: {url}\n\n{page_text(url)}', encoding='utf-8')
            except Exception as error:  # a host may block or disappear; keep going
                print(f'gagal {name}: {error}')
                continue
        print(f'ok  buku/{name}.txt ({out.stat().st_size // 1024} KB)')


if __name__ == '__main__':
    main()
