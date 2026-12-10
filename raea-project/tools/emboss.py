"""Blind emboss / deboss of the Door + wings on textured cotton paper, full bleed, a pressed frame line inside the edge.
Usage: emboss.py MASK.png OUT.jpg emboss|deboss maroon|white"""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
mode, paper = sys.argv[3], sys.argv[4]
M = np.asarray(Image.open(sys.argv[1]).convert("L"), np.float32) / 255
H_, W_ = M.shape
rng = np.random.default_rng(3 if paper == "maroon" else 4)
def blur(a, r):
    h, w = a.shape; fy = np.fft.fftfreq(h)[:, None]; fx = np.fft.rfftfreq(w)[None, :]
    return np.fft.irfft2(np.fft.rfft2(a) * np.exp(-2 * (np.pi * r) ** 2 * (fx * fx + fy * fy)), s=a.shape).astype(np.float32)
def noise(r): n = rng.normal(0, 1, (H_, W_)).astype(np.float32); return blur(n, r) if r else n
yy, xx = np.mgrid[0:H_, 0:W_].astype(np.float32)
# --- paper: cotton fibres (short curled strands), cloudy formation, fine tooth
fib = Image.new("L", (W_, H_), 0); d = ImageDraw.Draw(fib)
for _ in range(60000):
    x, y = rng.uniform(0, W_), rng.uniform(0, H_); a = rng.uniform(0, np.pi); l = rng.uniform(6, 34); c = rng.uniform(0.3, 1.0)
    pts = [(x, y)]
    for s in range(4):
        a += rng.normal(0, 0.35); x += np.cos(a) * l / 4; y += np.sin(a) * l / 4; pts.append((x, y))
    d.line(pts, fill=int(40 + 60 * c), width=1)
fib = np.asarray(fib.filter(ImageFilter.GaussianBlur(0.7)), np.float32) / 255
form = noise(18) * 0.5 + noise(60) * 0.5                     # formation: the cloudy density of the sheet
form /= form.std()
tooth = noise(1.0); tooth /= tooth.std()
paperH = 1.1 * fib + 0.22 * tooth + 0.5 * noise(4) / noise(4).std() * 0.25
# --- the pressed frame line near the edge
Fi = 120
F = Image.new("L", (W_, H_), 0); fd = ImageDraw.Draw(F)
fd.rectangle((Fi, Fi, W_ - Fi, H_ - Fi), outline=255, width=6)
fd.rectangle((Fi + 30, Fi + 30, W_ - Fi - 30, H_ - Fi - 30), outline=255, width=2)
F = np.asarray(F, np.float32) / 255
# --- relief. Emboss: a raised pillow with soft shoulders, the paper stretched over it (fibres flattened a little).
# Deboss: the plate crushes the floor flat and a touch darker/smoother; walls crisp, a soft dished shoulder around.
sm = lambda a, r: np.clip(blur(a, r), 0, 1)
if mode == "emboss":
    relief = 9.0 * sm(M, 1.6) + 5.0 * sm(M, 6) + 2.0 * sm(M, 16)
    texk = 1 - 0.35 * sm(M, 2)
    floor = np.zeros_like(M)
else:
    relief = -(9.0 * sm(M, 1.1) + 3.5 * sm(M, 4.5) + 1.5 * sm(M, 14))
    texk = 1 - 0.65 * sm(M, 1.2)
    floor = sm(M, 1.0)
relief = relief - 4.5 * sm(F, 1.2) - 1.5 * sm(F, 5)
floor = np.maximum(floor, sm(F, 1.0) * 0.8)
Hgt = relief + paperH * texk
gx = np.gradient(Hgt, axis=1); gy = np.gradient(Hgt, axis=0)
L = np.array([-0.52, -0.62, 0.59]); L /= np.linalg.norm(L)
nz = 1 / np.sqrt(gx * gx + gy * gy + 1); nx, ny = -gx * nz, -gy * nz
ndl = np.clip(nx * L[0] + ny * L[1] + nz * L[2], 0, 1) / L[2]
# soft sheen (paper is matte, a crushed deboss floor slightly burnished)
Hh = (L + np.array([0, 0, 1])); Hh /= np.linalg.norm(Hh)
ndh = np.clip(nx * Hh[0] + ny * Hh[1] + nz * Hh[2], 0, 1)
sheen = (0.04 + 0.10 * floor) * ndh ** 30
# ambient occlusion: crevices and the foot of a raised edge collect shadow
cav = np.clip(blur(Hgt, 6) - Hgt, 0, None); ao = 1 - np.clip(cav * 0.05, 0, 0.35)
# cast shadow: a raised mark shades the paper down-right of it; a pressed one shades its own upper-left wall
if mode == "emboss":
    cast = np.clip(np.roll(np.roll(sm(M, 4), 9, 0), 8, 1) - sm(M, 1.0), 0, 1) * 0.30
else:
    cast = np.clip(sm(M, 0.8) - np.roll(np.roll(sm(M, 1.6), 5, 0), 4, 1), 0, 1) * 0.40
cast += np.clip(sm(F, 0.8) - np.roll(np.roll(sm(F, 1.2), 3, 0), 3, 1), 0, 1) * 0.30
# albedo: the sheet's colour with formation mottle and fibre tint; crushed paper a shade deeper
if paper == "maroon":
    base = np.array([0.40, 0.030, 0.058]); fibc = np.array([0.52, 0.06, 0.09])
    k = 0.55; mott = 0.018
else:
    base = np.array([0.945, 0.925, 0.885]); fibc = np.array([0.90, 0.875, 0.83])
    k = 0.32; mott = 0.006
alb = base * (1 + mott * form)[..., None]
alb = alb * (1 - fib[..., None] * 0.6) + fibc * fib[..., None] * 0.6
alb = alb * (1 - 0.07 * floor)[..., None]
spot = np.exp(-(((xx - W_ * 0.30) / (W_ * 0.95)) ** 2 + ((yy - H_ * 0.22) / (H_ * 0.9)) ** 2))
light = (0.76 + 0.34 * spot) if paper == "maroon" else (0.82 + 0.20 * spot)
img = alb * (light * (1 - k + k * ndl) * ao * (1 - cast))[..., None] + sheen[..., None] * np.array([1.0, 0.95, 0.9])
img = img + noise(0)[..., None] * 0.006
Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)).save(sys.argv[2], quality=95)
