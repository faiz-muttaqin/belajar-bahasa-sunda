#!/usr/bin/env python3
"""Print the knowledge competencies (KD 3.x) per class from a West Java KI/KD PDF.

The tables have three columns (theme, 3.x, 4.x) that `pdftotext -layout` interleaves, so
words are picked by position instead. A new class starts when numbering returns to 3.1.

    python3 scripts/kd-per-kelas.py data-local/kurikulum/kikd-sd-2017.pdf 34 51
    python3 scripts/kd-per-kelas.py data-local/kurikulum/kikd-smp-2017.pdf 24 44

The two numbers are the first and last PDF page of the competency tables.
"""

import html
import re
import subprocess
import sys

WORD = re.compile(
    r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="[\d.]+" yMax="[\d.]+">([^<]*)</word>'
)
STOP = r'\bKURIKULUM TINGKAT\b|\bBAB ii\b|\bMULOK\b|\bmencakup empat\b|\bTujuan kurikulum\b'


def competencies(pdf: str, first: int, last: int):
    out = subprocess.run(
        ['pdftotext', '-bbox', '-f', str(first), '-l', str(last), pdf, '-'],
        capture_output=True,
        text=True,
        check=True,
    ).stdout
    for page in out.split('<page ')[1:]:
        words = [(float(x), float(y), html.unescape(w)) for x, y, w in WORD.findall(page)]
        anchors = [w for w in words if re.fullmatch(r'3\.\d{1,2}\.?', w[2])]
        if not anchors:
            continue
        x3 = min(w[0] for w in anchors)
        anchors = sorted((w for w in anchors if w[0] < x3 + 25), key=lambda w: w[1])
        skills = [w[0] for w in words if re.fullmatch(r'4\.\d{1,2}\.?', w[2]) and w[0] > x3 + 80]
        x4 = min(skills, default=x3 + 150)
        bottom_margin = max(w[1] for w in words) - 55
        for index, anchor in enumerate(anchors):
            top = anchor[1] - 3
            bottom = anchors[index + 1][1] - 3 if index + 1 < len(anchors) else bottom_margin
            column = sorted(
                (w for w in words if x3 - 3 <= w[0] < x4 - 4 and top <= w[1] < bottom),
                key=lambda w: (round(w[1] / 4), w[0]),
            )
            text = re.sub(r'(\w)-\s+(\w)', r'\1\2', ' '.join(w[2] for w in column))
            text = re.split(STOP, text)[0]
            number = int(re.match(r'3\.(\d+)', anchor[2]).group(1))
            yield number, re.sub(r'\s*3\.\d{1,2}\.?\s*', ' ', text, count=1).strip()


def main() -> None:
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    group = 0
    for number, text in competencies(sys.argv[1], int(sys.argv[2]), int(sys.argv[3])):
        if number == 1:
            group += 1
            print(f'### kelas ke-{group}')
        print(f'  3.{number} {text}')


if __name__ == '__main__':
    main()
