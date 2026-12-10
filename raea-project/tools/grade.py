"""Rayghar grade: 4:5 crop, crushed wine-tinted shadows, ivory highlights, red halation, film grain, vignette.
Run: python tools/grade.py  (reads media/raw, writes media/graded at 1080x1350)."""
import numpy as np
from PIL import Image, ImageFilter
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent / "media"
import os
S = int(os.environ.get("S", "1"))  # S=2 -> 2160x2700 into media/graded2x, from media/orig when present
W, H = 1080 * S, 1350 * S
OUT = "graded2x" if S == 2 else "graded"
WINE = np.array([92, 1, 8]) / 255; OX = np.array([40, 3, 8]) / 255; INK = np.array([15, 9, 10]) / 255
IVORY = np.array([244, 236, 222]) / 255; GOLD = np.array([174, 140, 90]) / 255
# name: (centre x, centre y, zoom, mode, exposure)
SHOTS = {
  "archway":   (.50, .56, 1.00, "red", 2.4),
  "dancers":   (.50, .50, 1.00, "red", 1.05),
  "hallway":   (.50, .52, 1.00, "warm", 1.25),
  "seal":      (.45, .46, 1.10, "warm", 1.00),
  "coupe":     (.48, .50, 1.00, "warm", .95),
  "car":       (.50, .58, 1.05, "flash", 1.00),
  "turntable": (.60, .50, 1.00, "mono", 1.00),
  "sydney":    (.42, .52, 1.00, "duo", 1.30),
  "crowd":     (.47, .50, 1.00, "flash", 1.10),
  "handsup":   (.44, .50, 1.00, "red", 1.00),
  "toast":     (.50, .48, 1.00, "warm", 1.00),
  "sunset":    (.50, .52, 1.00, "warm", 1.05),
  "flashdance":(.40, .42, 1.00, "mono", 1.05),
  "reddancer": (.50, .50, 1.00, "red", 1.00),
  "waxseal":   (.48, .52, 1.25, "warm", 1.00),
  "litarch":   (.62, .50, 1.15, "red", 1.25),
}
def crop(im, cx, cy, z):
  w, h = im.size; tw = min(w, h * W / H) / z; th = tw * H / W
  x = min(max(cx * w - tw / 2, 0), w - tw); y = min(max(cy * h - th / 2, 0), h - th)
  return im.crop((int(x), int(y), int(x + tw), int(y + th))).resize((W, H), Image.LANCZOS)
def smooth(x): return x * x * (3 - 2 * x)
def grade(name, cx, cy, z, mode, ev):
  src = ROOT / "orig" / f"{name}.jpg"
  if S == 1 or not src.exists(): src = ROOT / "raw" / f"{name}.jpg"
  im = crop(Image.open(src).convert("RGB"), cx, cy, z)
  a = np.asarray(im).astype(np.float32) / 255 * ev
  a = np.clip(a, 0, 1)
  L = (a @ np.array([.2126, .7152, .0722]))[..., None]
  if True:  # unified Rayghar grade for every photo (cohesion pass); modes only set exposure now
    t = np.clip(L * 1.08, 0, 1)
    stops = np.array([0, .22, .48, .76, 1.0]); cols = np.array([[15,9,10],[52,5,12],[128,22,28],[206,140,112],[244,234,218]]) / 255
    tri = np.stack([np.interp(t[..., 0], stops, cols[:, k]) for k in range(3)], -1)
    own = L + (a - L) * .6
    a = tri * .68 + own * .32
  elif mode == "mono":
    a = np.repeat(L, 3, 2)
  elif mode == "duo":
    t = smooth(np.clip(L * 1.15, 0, 1))
    a = np.where(t < .55, INK + (WINE * 1.3 - INK) * (t / .55), WINE * 1.3 + (IVORY - WINE * 1.3) * ((t - .55) / .45))
    a = np.clip(a, 0, 1)
  else:
    sat = {"red": .95, "warm": .72, "flash": .55}[mode]
    a = L + (a - L) * sat
    # pull blues/cyans towards neutral, keep reds
    r, g, b = a[..., 0:1], a[..., 1:2], a[..., 2:3]
    cool = np.clip((b - r) * 2, 0, 1)
    a = a * (1 - .7 * cool) + L * .7 * cool
  # tone curve: crushed toe, soft shoulder
  a = np.clip((a - .035) / .97, 0, 1); a = a ** 1.08; a = a + .1 * (smooth(a) - a) * 2
  L = (a @ np.array([.2126, .7152, .0722]))[..., None]
  if mode != "duo":
    sh = np.clip(1 - L / .4, 0, 1) ** 1.5; hi = np.clip((L - .55) / .45, 0, 1)
    a = a + sh * (OX - a) * .55 * (1 - L)   # wine in the shadows
    a = a + hi * (IVORY * L / max(IVORY.mean(), 1e-3) - a) * .28  # ivory highlights
  # halation: red glow around highlights
  hl = Image.fromarray((np.clip((L[..., 0] - .6) / .4, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(18 * S))
  hl = np.asarray(hl).astype(np.float32)[..., None] / 255
  a = 1 - (1 - a) * (1 - hl * np.array([.38, .05, .04]))
  # vignette
  yy, xx = np.mgrid[0:H, 0:W]; d = np.sqrt(((xx - W / 2) / (W * .62)) ** 2 + ((yy - H / 2) / (H * .6)) ** 2)
  a = a * (1 - .5 * np.clip(d - .55, 0, 1)[..., None] ** 1.4)
  # film grain, stronger in mids
  rng = np.random.default_rng(abs(hash(name)) % 2**32)
  n = Image.fromarray(((rng.normal(0, 1, (H, W)) * 40 + 128).clip(0, 255)).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.6 * S))
  n = (np.asarray(n).astype(np.float32) / 255 - .5)[..., None]
  Lm = (a @ np.array([.2126, .7152, .0722]))[..., None]
  a = a + n * .085 * (4 * Lm * (1 - Lm) + .25)
  out = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
  (ROOT / OUT).mkdir(exist_ok=True); out.save(ROOT / OUT / f"{name}.jpg", quality=94)
ONLY = os.environ.get("ONLY")
for k, v in SHOTS.items():
  if not ONLY or k in ONLY.split(","): grade(k, *v)
print("graded", len(SHOTS))
