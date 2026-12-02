"""Cut the drawings out of assets/cars.png into assets/cars/*.webp.

Pipeline, per crop:
  1. clean   paint out poster labels that overlap the box (ERASE)
  2. upscale 4x: Real-ESRGAN (GPU) when tools/bin/esr/realesrgan-ncnn-vulkan.exe
             is present and --esrgan is passed, else Lanczos + median de-blocking +
             edge-aware unsharp masking
  3. outline darken the drawing's contours (XDoG-style edge mask) so strokes read crisp
  4. alpha   "colour to alpha" against the crop's own paper colour: paper becomes
             transparent, graphite becomes semi-transparent ink, red accents keep colour;
             edges fade out so no rectangle shows
  5. export  WebP with alpha, capped at about 2x display size

Run:  pip install --user numpy pillow
      python3 tools/crop-cars.py            # Pillow/numpy upscale
      python3 tools/crop-cars.py --esrgan   # Real-ESRGAN, if the binary is in tools/bin/esr
"""
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "cars.png"
OUT = ROOT / "assets" / "cars"
ESR = ROOT / "tools" / "bin" / "esr"

BOXES = {  # (left, top, right, bottom) on the 736x1097 poster
    "hero-car":       (30, 345, 722, 632),
    "view-front":     (36, 76, 196, 184),
    "view-rear":      (210, 76, 370, 184),
    "view-side":      (384, 76, 700, 186),
    "view-top":       (40, 236, 162, 466),
    "sketch-side":    (470, 222, 722, 345),
    "aero-parts":     (20, 664, 404, 884),
    "wheel":          (414, 662, 520, 782),
    "wheel-exploded": (546, 662, 722, 736),
    "suspension":     (402, 812, 530, 890),
    "brake":          (586, 818, 658, 890),
    "detail-front":   (26, 908, 186, 990),   # inset to drop the poster's panel rules
    "detail-rear":    (200, 908, 376, 990),
    "detail-side":    (388, 908, 538, 990),
    "section-view":   (562, 906, 722, 992),
}

# Longest side of the exported file (about 2x the size it is shown at).
CAP = {"hero-car": 2000, "aero-parts": 1500, "view-side": 1200, "sketch-side": 1000}
CAP_DEFAULT = 900

# Poster text/drawings that overlap a crop box; painted out (per crop, in poster coords).
ERASE = {
    "hero-car": [
        (30, 345, 186, 456),    # top view + "4450 mm"
        (30, 456, 140, 477),    # bottom of the top view + its dimension rule
        (225, 378, 237, 389),   # stray mark
        (30, 474, 80, 487),     # end of the top view's dimension rule
        (186, 345, 380, 368),   # spec-table rows
        (22, 480, 74, 534),     # "AERO / SPORT / PERFORMANCE"
        (578, 612, 700, 632),   # "SAME SPIRIT. HIGHER PERFORMANCE"
        (700, 345, 722, 632),   # dimension rule + "//" mark at the right edge
    ],
    "aero-parts": [             # part labels; the site's own callouts replace them
        (22, 668, 90, 692),     # CARBON HOOD with DUCT
        (218, 688, 279, 707),   # FRONT FENDER WIDEBODY
        (334, 766, 398, 786),   # REAR FENDER WIDEBODY
        (221, 840, 262, 860),   # SIDE SKIRT
        (28, 852, 84, 871),     # FRONT BUMPER
        (95, 866, 192, 884),    # FRONT LIP SPOILER + arrow
        (328, 861, 385, 884),   # REAR DIFFUSER
    ],
    "section-view": [
        (628, 906, 708, 914),   # SECTION VIEW heading
        (568, 906, 604, 934),   # +60 mm (FRONT)
        (668, 940, 708, 962),   # +80 mm (REAR)
    ],
    "wheel": [(500, 662, 520, 680)],                 # "VOLK (INSPIRED)"
    "wheel-exploded": [(540, 662, 606, 692)],        # "RAYS VOLK RACING"
}


def border_paper(im: Image.Image) -> tuple:
    """Bright-ish percentile of the crop's 3px border: almost always bare paper."""
    a = np.asarray(im, dtype=np.float32)
    b = np.concatenate([a[:3].reshape(-1, 3), a[-3:].reshape(-1, 3), a[:, :3].reshape(-1, 3), a[:, -3:].reshape(-1, 3)])
    return tuple(int(v) for v in np.percentile(b, 60, axis=0))


def blur(a: np.ndarray, r: float) -> np.ndarray:
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(r)), dtype=np.float32)


def upscale_pillow(im: Image.Image) -> Image.Image:
    im = im.resize((im.width * 2, im.height * 2), Image.Resampling.BICUBIC)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.4, percent=90, threshold=2))
    im = im.resize((im.width * 2, im.height * 2), Image.Resampling.LANCZOS)
    return im.filter(ImageFilter.UnsharpMask(radius=2.4, percent=110, threshold=2))


def upscale_esrgan(ims: dict) -> dict:
    exe = ESR / "realesrgan-ncnn-vulkan.exe"
    out = {}
    with tempfile.TemporaryDirectory(dir=ROOT / "tools" / "bin") as tmp:
        tmp = Path(tmp)
        for name, im in ims.items():
            im.save(tmp / f"{name}.png")
        win = lambda p: subprocess.check_output(["wslpath", "-w", str(p)], text=True).strip()
        (tmp / "x4").mkdir()
        subprocess.run([str(exe), "-i", win(tmp), "-o", win(tmp / "x4"), "-n", "realesrgan-x4plus-anime",
                        "-m", win(ESR / "models"), "-f", "png"], check=True, cwd=ESR)
        for name in ims:
            out[name] = Image.open(tmp / "x4" / f"{name}.png").convert("RGB")
    return out


def outline(rgb: np.ndarray, strength: float = .38) -> np.ndarray:
    """XDoG-style contour mask, multiplied into the drawing to firm up its strokes."""
    lum = rgb @ np.array([.299, .587, .114], dtype=np.float32)
    dog = blur(lum, 1.2) - .985 * blur(lum, 2.6)
    edge = np.clip((-dog - 2.0) / 10.0, 0, 1)          # dark-side edges only
    edge = blur(edge * 255, .7) / 255
    return rgb * (1 - strength * edge[..., None])


def paper_map(im: Image.Image, size: tuple) -> np.ndarray:
    """Local paper colour (the poster's paper is unevenly lit): a max filter removes the ink,
    a wide blur smooths what is left. Computed small, then enlarged."""
    m = im.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(10))
    return np.asarray(m.resize(size, Image.Resampling.BILINEAR), dtype=np.float32)


def colour_to_alpha(rgb: np.ndarray, paper, floor: float = .035) -> np.ndarray:
    """GIMP-style colour-to-alpha toward black: paper -> transparent, ink keeps its colour."""
    p = np.maximum(np.asarray(paper, dtype=np.float32) - 4, 1)
    a = np.clip((p - rgb) / p, 0, 1).max(axis=2)          # how far from paper, worst channel
    safe = np.maximum(a, 1e-4)[..., None]
    col = np.clip(p - (p - rgb) / safe, 0, 255)           # un-premultiply against paper
    col = np.where(a[..., None] > 1e-4, col, 0)
    a = np.clip((a - floor) / (1 - floor), 0, 1)
    a = np.minimum(1, a * 1.25) ** .85                    # drop paper grain, firm up pencil
    return np.dstack([col, a * 255])


def edge_fade(rgba: np.ndarray, frac: float = .045) -> np.ndarray:
    h, w = rgba.shape[:2]
    d = max(4, int(min(h, w) * frac))
    ramp = lambda n: np.clip(np.minimum(np.arange(n), np.arange(n)[::-1]) / d, 0, 1)
    rgba[..., 3] *= np.outer(ramp(h), ramp(w)) ** .8
    return rgba


def main() -> None:
    use_esr = "--esrgan" in sys.argv and (ESR / "realesrgan-ncnn-vulkan.exe").exists()
    src = Image.open(SRC).convert("RGB")
    OUT.mkdir(parents=True, exist_ok=True)
    crops, papers = {}, {}
    for name, box in BOXES.items():
        paper = border_paper(src.crop(box))
        sheet = src.copy()
        for e in ERASE.get(name, []):
            sheet.paste(paper, e)
        crops[name], papers[name] = sheet.crop(box), paper
    big = upscale_esrgan(crops) if use_esr else {n: upscale_pillow(im) for n, im in crops.items()}
    total = 0
    for name, im in big.items():
        rgb = outline(np.asarray(im, dtype=np.float32))
        paper = np.maximum(paper_map(crops[name], im.size), np.array(papers[name], dtype=np.float32) - 18)
        rgba = edge_fade(colour_to_alpha(rgb, paper), .16 if name.startswith("detail") else .045)
        out = Image.fromarray(np.clip(rgba, 0, 255).astype(np.uint8), "RGBA")
        cap = CAP.get(name, CAP_DEFAULT)
        if max(out.size) > cap:
            k = cap / max(out.size)
            out = out.resize((round(out.width * k), round(out.height * k)), Image.Resampling.LANCZOS)
        path = OUT / f"{name}.webp"
        out.save(path, "WEBP", quality=88, method=6, alpha_quality=90)
        total += path.stat().st_size
        print(f"{name:15s} {out.size}  {path.stat().st_size // 1024} KB")
    print(f"{'esrgan' if use_esr else 'pillow'} upscale, total {total // 1024} KB")


if __name__ == "__main__":
    main()
