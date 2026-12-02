"""Hammad Khan portfolio logo: an italic "HK" monogram on a near-black tile, with the
red trim stripe from the car drawings underneath (the lip-spoiler line on the hero car).

One set of shapes -> every output, so the SVG and the PNG/ICO sizes always match:
  assets/logo/logo.svg              the mark (also the SVG favicon)
  assets/logo/logo-mono.svg         ink-only mark (currentColor), for use inside the page
  assets/logo/icon-512.png, apple-touch-icon.png (180), icon-192.png, favicon-32.png
  favicon.ico                       16 / 32 / 48, at the site root

Run:  python3 tools/make-logo.py   (needs pillow)
"""
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "logo"

TILE, INK, PAPER, RED = "#111111", "#111111", "#F2F1EE", "#C62828"
SLANT = .2          # italic: x shifts right as y goes up (speed)
MID_Y = 30          # slant pivots around the letters' middle

# 64x64 design grid. Letters are drawn as plain polygons so they stay crisp at 16 px.
LETTERS = [
    # H
    [(10, 17), (17, 17), (17, 43), (10, 43)],
    [(24, 17), (31, 17), (31, 43), (24, 43)],
    [(16, 26.5), (25, 26.5), (25, 32.5), (16, 32.5)],
    # K
    [(35, 17), (42, 17), (42, 43), (35, 43)],
    [(41, 27.5), (48.5, 17), (57, 17), (45.5, 33.5)],      # upper arm
    [(44.5, 27.5), (57, 43), (48.5, 43), (41, 34)],        # lower arm
]
STRIPE = [(7, 51.5), (11.5, 47.5), (55, 47.5), (52, 51.5)]  # red trim, tapered like a speed line


def slant(poly):
    return [(x - (y - MID_Y) * SLANT, y) for x, y in poly]


def svg(mono=False):
    fg = "currentColor" if mono else PAPER
    paths = "".join(f'<path d="M{" L".join(f"{x:.2f} {y:.2f}" for x, y in slant(p))}Z"/>' for p in LETTERS)
    stripe = f'<path fill="{"currentColor" if mono else RED}" d="M{" L".join(f"{x:.2f} {y:.2f}" for x, y in slant(STRIPE))}Z"/>'
    tile = "" if mono else f'<rect width="64" height="64" rx="15" fill="{TILE}"/>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="HK — Hammad Khan">'
            f'{tile}<g fill="{fg}">{paths}</g>{stripe}</svg>\n')


def raster(size, pad=0.0):
    """Draw at 16x and downsample: smooth edges at every size. pad shrinks the art inside the tile."""
    S = size * 16
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, S - 1, S - 1], radius=S * 15 / 64, fill=TILE)
    k = S / 64 * (1 - 2 * pad)
    off = S * pad
    tr = lambda p: [(off + x * k, off + y * k) for x, y in slant(p)]
    for p in LETTERS:
        d.polygon(tr(p), fill=PAPER)
    d.polygon(tr(STRIPE), fill=RED)
    return im.resize((size, size), Image.Resampling.LANCZOS)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "logo.svg").write_text(svg())
    (OUT / "logo-mono.svg").write_text(svg(mono=True))
    raster(512).save(OUT / "icon-512.png", optimize=True)
    raster(192).save(OUT / "icon-192.png", optimize=True)
    raster(32).save(OUT / "favicon-32.png", optimize=True)
    # iOS draws its own rounded mask over a full-bleed square: give it a flat tile
    big = raster(180)
    flat = Image.new("RGBA", big.size, TILE)
    flat.alpha_composite(big)
    flat.convert("RGB").save(OUT / "apple-touch-icon.png", optimize=True)
    raster(48).save(ROOT / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)],
                    append_images=[raster(16), raster(32)])
    for f in sorted(OUT.iterdir()) + [ROOT / "favicon.ico"]:
        print(f"{f.relative_to(ROOT)}  {f.stat().st_size} B")


if __name__ == "__main__":
    main()
