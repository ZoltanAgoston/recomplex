#!/usr/bin/env python3
"""
Genera las tarjetas Open Graph (1200x630) de cada idioma en assets/img/.
Tarjeta clara, en línea con la dirección de diseño A · Blanco editorial.

    python3 scripts/og.py

Necesita Pillow. Las fuentes (Space Grotesk + IBM Plex Mono, licencia SIL OFL)
están en scripts/fonts/; si no están, se usan las del sistema.
"""
import json
import os
import subprocess
import sys

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', 'img')
FONTS = os.path.join(ROOT, 'scripts', 'fonts')
DISPLAY = os.path.join(FONTS, 'SpaceGrotesk.ttf')
MONO = os.path.join(FONTS, 'IBMPlexMono-Regular.ttf')
FALLBACK_DISPLAY = '/System/Library/Fonts/Supplemental/Arial Bold.ttf'
FALLBACK_MONO = '/System/Library/Fonts/Supplemental/Arial Unicode.ttf'

W, H = 1200, 630
BG = (255, 255, 255)
BAND = (245, 248, 250)
INK = (11, 27, 43)
INK_2 = (90, 107, 124)
INK_3 = (132, 148, 166)
GREEN = (31, 107, 58)
LIME = (155, 210, 43)
ORANGE = (240, 118, 27)


def pick(preferred, fallback):
    return preferred if os.path.exists(preferred) else fallback


def display(size, weight=500):
    f = ImageFont.truetype(pick(DISPLAY, FALLBACK_DISPLAY), size)
    try:
        f.set_variation_by_axes([weight])
    except Exception:
        pass
    return f


def mono(size):
    return ImageFont.truetype(pick(MONO, FALLBACK_MONO), size)


def draw_tracked(draw, xy, text, font, fill, tracking):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill)
        x += draw.textlength(ch, font=font) + tracking
    return x


def wrap(draw, text, font, max_w):
    lines, line = [], ''
    for word in text.split():
        probe = (line + ' ' + word).strip()
        if draw.textlength(probe, font=font) <= max_w:
            line = probe
        else:
            lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


def build(code, texts):
    img = Image.new('RGB', (W, H), BG)
    dr = ImageDraw.Draw(img)

    # banda inferior muy clara
    dr.rectangle([0, H - 96, W, H], fill=BAND)
    dr.line([(0, H - 96), (W, H - 96)], fill=(228, 233, 239), width=1)

    # filete vertical de acento junto al titular
    dr.rectangle([0, 0, 10, H], fill=LIME)

    logo = Image.open(os.path.join(OUT, 'source', 'rcx-mark-color.png')).convert('RGBA')
    lw = 236
    logo = logo.resize((lw, int(logo.height * lw / logo.width)), Image.LANCZOS)
    img.paste(logo, (72, 64), logo)
    dr = ImageDraw.Draw(img)

    draw_tracked(dr, (74, 202), texts['eyebrow'].upper(), mono(19), GREEN, 2.6)

    f_title = display(74, 500)
    y = 244
    for line in wrap(dr, texts['title'], f_title, 960)[:2]:
        dr.text((72, y), line, font=f_title, fill=INK)
        y += int(f_title.size * 1.08)
    if texts.get('accent'):
        dr.text((72, y), texts['accent'], font=f_title, fill=GREEN)

    dr.line([(72, 486), (1128, 486)], fill=(228, 233, 239), width=1)
    draw_tracked(dr, (72, 512), 'RECOMPLEX KFT', mono(21), INK_2, 2.2)
    draw_tracked(dr, (330, 512), '·', mono(21), INK_3, 0)
    draw_tracked(dr, (352, 512), 'DEPARTIFY.APP', mono(21), GREEN, 2.2)
    dr.text((1128 - dr.textlength('recomplex.hu', font=mono(21)), 512), 'recomplex.hu', font=mono(21), fill=INK_3)

    path = os.path.join(OUT, 'og-%s.png' % code)
    img.save(path)
    print('  %s  (%dx%d)' % (path, W, H))


def main():
    raw = subprocess.check_output(['node', os.path.join(ROOT, 'scripts', 'og-texts.mjs')])
    texts = json.loads(raw)
    print('Generando tarjetas Open Graph:')
    for code, t in texts.items():
        build(code, t)


if __name__ == '__main__':
    sys.exit(main())
