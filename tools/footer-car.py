"""Split the footer illustration into a scene plate and a car layer, so the car can drive off.

  assets/a_wide_high_contrast_black_and_white_manga_ink_il.png  (2172x724, source)
    -> assets/footer-scene.webp (+ -sm)  the crowd with the car painted out (sky + road)
    -> assets/footer-car.webp            the car alone on transparency (gap behind the man filled)
    -> assets/footer-man.webp            the man in the cap, who stands in front of the car
  Stack them scene < car < man. Prints each layer's box as percentages for index.html.

Run:  python3 tools/footer-car.py   (needs numpy + pillow)
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "a_wide_high_contrast_black_and_white_manga_ink_il.png"
A = ROOT / "assets"

# Car silhouette incl. its shadow (source px). The man in the cap stands in front of it.
CAR = [(1335, 318), (1390, 290), (1392, 245), (1440, 236), (1468, 248), (1520, 196), (1560, 150),
       (1610, 118), (1700, 86), (1800, 70), (1932, 60), (1958, 56), (2000, 78), (2172, 98),
       (2172, 642), (1960, 628), (1800, 644), (1640, 634), (1622, 612), (1420, 610), (1366, 606),
       (1362, 340)]
MAN = [(1495, 184), (1536, 190), (1553, 211), (1561, 238), (1549, 252), (1556, 289), (1571, 300),
       (1601, 344), (1622, 384), (1624, 500), (1609, 531), (1594, 552), (1594, 724), (1416, 724),
       (1416, 552), (1401, 531), (1386, 500), (1377, 450), (1377, 362), (1399, 342), (1442, 315),
       (1449, 296), (1464, 272), (1460, 242), (1449, 231), (1461, 204)]
HORIZON = 548          # where the road starts behind the car
OUT_W = 1520           # exported scene width: 2x the ~760px card it is shown in (sm = 1x)
SS = 4                 # supersampling for smooth mask edges


def mask(poly, size):
    w, h = size
    m = Image.new("L", (w * SS, h * SS), 0)
    ImageDraw.Draw(m).polygon([(x * SS, y * SS) for x, y in poly], fill=255)
    return np.asarray(m.resize(size, Image.Resampling.BOX), dtype=np.float32) / 255


def hblur(a, r):
    """Horizontal box blur (motion-blur along the road)."""
    k = 2 * r + 1
    pad = np.pad(a, ((0, 0), (r, r), (0, 0)), mode="edge")
    c = np.cumsum(pad, axis=1, dtype=np.float64)
    c = np.concatenate([np.zeros_like(c[:, :1]), c], axis=1)
    return ((c[:, k:] - c[:, :-k]) / k).astype(np.float32)


def shrink(im, k):
    return im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.Resampling.LANCZOS)


def main():
    im = Image.open(SRC).convert("RGB")
    W, H = im.size
    src = np.asarray(im, dtype=np.float32)
    car = mask(CAR, (W, H))
    man = mask(MAN, (W, H))
    carOnly = np.clip(car - man, 0, 1)

    # ---- plate: sky above the horizon, streaked road below ----
    sky = np.array(src[10:40, 900:1300].reshape(-1, 3).mean(0))
    plate = np.empty_like(src)
    plate[:] = sky
    road_src = src[656:724, 1640:2172]                                # clean road under the car
    road = np.asarray(Image.fromarray(road_src.astype(np.uint8)).resize((W, H - HORIZON), Image.Resampling.BICUBIC), dtype=np.float32)
    road = hblur(road, 18)
    fade = np.clip((np.arange(H - HORIZON) / 26.0), 0, 1)[:, None, None] ** 1.4  # soft horizon
    plate[HORIZON:] = sky * (1 - fade) + road * fade
    # thin far edge of the road
    plate[HORIZON - 1:HORIZON + 1] = plate[HORIZON - 1:HORIZON + 1] * .82 + sky * .0
    soft = np.asarray(Image.fromarray((carOnly * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)), dtype=np.float32) / 255
    soft = np.maximum(soft, carOnly)                                   # grow ~1px so no car fringe remains
    scene = src * (1 - soft[..., None]) + plate * soft[..., None]
    scene_im = Image.fromarray(np.clip(scene, 0, 255).astype(np.uint8))
    k = OUT_W / W                       # every layer shrinks by the same factor, so the % boxes still line up
    shrink(scene_im, k).save(A / "footer-scene.webp", "WEBP", quality=86, method=6)
    shrink(scene_im, k / 2).save(A / "footer-scene-sm.webp", "WEBP", quality=86, method=6)

    # ---- car layer: the car, with the man-shaped gap filled by streaking the car beside it ----
    rgb = src.copy()
    hole = man > .5
    for y in range(H):
        xs = np.where(hole[y] & (car[y] > .5))[0]
        if not len(xs):
            continue
        right = min(W - 1, xs.max() + 3)
        left = max(0, xs.min() - 3)
        t = (xs - left) / max(1, right - left)
        rgb[y, xs] = src[y, left] * (1 - t)[:, None] + src[y, right] * t[:, None]
    filled = hblur(rgb, 22)
    filled = np.asarray(Image.fromarray(np.clip(filled, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3)), dtype=np.float32)
    rgb = np.where(hole[..., None], filled, rgb)
    alpha = car
    x0, y0 = min(p[0] for p in CAR), min(p[1] for p in CAR)
    x1, y1 = max(p[0] for p in CAR), max(p[1] for p in CAR)
    layer = np.dstack([rgb, alpha * 255])[y0:y1, x0:x1]
    shrink(Image.fromarray(np.clip(layer, 0, 255).astype(np.uint8), "RGBA"), k).save(A / "footer-car.webp", "WEBP", quality=88, method=6, alpha_quality=95)

    pct = lambda v, t: f"{v / t * 100:.3f}%"
    print("car box  left", pct(x0, W), "top", pct(y0, H), "width", pct(x1 - x0, W), "height", pct(y1 - y0, H))

    mx0, my0 = min(p[0] for p in MAN) - 2, min(p[1] for p in MAN) - 2
    mx1, my1 = max(p[0] for p in MAN) + 2, H
    man_layer = np.dstack([src, man * 255])[my0:my1, mx0:mx1]
    shrink(Image.fromarray(np.clip(man_layer, 0, 255).astype(np.uint8), "RGBA"), k).save(A / "footer-man.webp", "WEBP", quality=88, method=6, alpha_quality=95)
    print("man box  left", pct(mx0, W), "top", pct(my0, H), "width", pct(mx1 - mx0, W), "height", pct(my1 - my0, H))
    for n in ("footer-scene.webp", "footer-scene-sm.webp", "footer-car.webp", "footer-man.webp"):
        print(n, (A / n).stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main()
