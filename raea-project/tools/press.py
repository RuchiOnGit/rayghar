"""Letterpress any artwork into maroon linen board.
mask: white = gold foil, pure green = blind deboss (pressed, no foil). Usage: press.py MASK.png OUT.jpg"""
import sys, numpy as np
from PIL import Image
m = np.asarray(Image.open(sys.argv[1]).convert("RGB"), np.float32) / 255
Hh, Ww = m.shape[:2]
A = m[..., 0]; B = np.clip(m[..., 1] - m[..., 0], 0, 1)
rng = np.random.default_rng(21)
def blur(a, r):
    h, w = a.shape; fy = np.fft.fftfreq(h)[:, None]; fx = np.fft.rfftfreq(w)[None, :]
    return np.fft.irfft2(np.fft.rfft2(a) * np.exp(-2 * (np.pi * r) ** 2 * (fx * fx + fy * fy)), s=a.shape).astype(np.float32)
def noise(r, shape=(Hh, Ww)):
    n = rng.normal(0, 1, shape).astype(np.float32); return blur(n, r) if r else n
def up(a): return np.asarray(Image.fromarray(((a * 40 + 128).clip(0, 255)).astype(np.uint8)).resize((Ww, Hh), Image.BICUBIC), np.float32) / 255 - .5
yy, xx = np.mgrid[0:Hh, 0:Ww].astype(np.float32)
sv = up(noise(0, (Hh // 40, Ww))); sh_ = up(noise(0, (Hh, Ww // 40))); P = 5.2
alt = np.sin(2 * np.pi * yy / (2 * P)) > 0
weave = np.where(alt, (0.5 + 0.5 * np.sin(2 * np.pi * xx / P)) * (1 + 1.6 * sv), (0.5 + 0.5 * np.sin(2 * np.pi * yy / P)) * (1 + 1.6 * sh_))
H = 0.55 * blur(weave.astype(np.float32), 0.9) + 0.175 * noise(1.4) + 0.125 * noise(6)
# Real hot-foil stamping: the foil sits flat on the floor of a shallow impression and follows the linen's grain;
# satin antique gold (not mirror), crisp but slightly ragged edges, a few pin-holes where the foil didn't take.
A0 = A
A = np.clip((blur(A, 0.6) - 0.45 + 0.06 * noise(0.9)) * 5 + 0.5, 0, 1)            # ragged edge
A = np.maximum(A, np.clip((A0 - 0.35) * 2.5, 0, 1))   # never lose a hairline
holes = (noise(0.7) > 2.3).astype(np.float32); holes = np.clip(blur(holes, 0.6) * 3, 0, 1)
cov = A * (1 - 0.9 * holes)
imp = blur(A, 1.1) * 5.5 + blur(A, 3.2) * 12.0 + 0.8 * blur(B, 1.4) * 5.5   # a soft wall the paper bends into: a visible deboss
Ht = H * 1.6 - imp
gx = np.gradient(Ht, axis=1); gy = np.gradient(Ht, axis=0)
L = np.array([-0.55, -0.62, 0.56]); L /= np.linalg.norm(L)
nz = 1 / np.sqrt(gx * gx + gy * gy + 1)
shade = np.clip(-gx * nz * L[0] - gy * nz * L[1] + nz * L[2], 0, 1) / L[2]
spot = np.exp(-(((xx - Ww * 0.36) / (Ww * 0.8)) ** 2 + ((yy - Hh * 0.30) / (Hh * 0.75)) ** 2))
board = np.array([0.40, 0.035, 0.065]) * (1 + 0.06 * noise(40)[..., None])
board = board * (0.55 + 0.6 * spot[..., None])
paper = board * (0.72 + 0.28 * shade[..., None]) * (1 - 0.12 * blur(B, 1.0)[..., None])
# foil: muted brass, a broad soft sheen, the weave showing through, very little specular
t = np.clip(0.40 + 0.30 * spot + 0.08 * np.sin((xx * 0.6 + yy) / Ww * np.pi * 1.6) + 0.04 * noise(30), 0, 1)
stops = np.array([0, .5, 1.0]); cols = np.array([[112, 84, 40], [176, 140, 76], [218, 188, 126]]) / 255
foil = np.stack([np.interp(t, stops, cols[:, k]) for k in range(3)], -1)
Hf = blur(H, 1.6) * 0.7 - imp                      # the foil bridges the finest weave, so it reads smoother than the paper
fx_ = np.gradient(Hf, axis=1); fy_ = np.gradient(Hf, axis=0); fn = 1 / np.sqrt(fx_ * fx_ + fy_ * fy_ + 1)
fshade = np.clip(-fx_ * fn * L[0] - fy_ * fn * L[1] + fn * L[2], 0, 1) / L[2]
fs = np.clip(0.86 + 0.22 * (fshade - 1.0), 0.6, 1.12)
foil = foil * fs[..., None] * (1 + 0.04 * noise(0.8)[..., None])
foil = foil + (np.clip((fshade - 1.05) * 0.9, 0, 1) * 0.08)[..., None] * np.array([1.0, 0.92, 0.75])
img = paper * (1 - cov[..., None]) + foil * cov[..., None]
vg = np.sqrt(((xx - Ww / 2) / (Ww * .75)) ** 2 + ((yy - Hh / 2) / (Hh * .75)) ** 2)
img = img * (1 - 0.3 * np.clip(vg - .45, 0, 1)[..., None])
Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)).save(sys.argv[2], quality=95)
