"""Post 07 (label): the record's centre label fills the frame, the vinyl grooves at the edges. Photoreal render:
anisotropic groove highlights from a warm key + a maroon rim light, chrome spindle, slight camera tilt, depth of field,
bloom, lens CA, grain. Label = the foil-pressed linen label (media/pressed/m2.jpg). Writes media/graded2x/labelcine.jpg."""
import numpy as np
from PIL import Image, ImageFilter
T = 4000; c = T / 2
W, H = 2160, 2700
rng = np.random.default_rng(9)
yy, xx = np.mgrid[0:T, 0:T].astype(np.float32)
dx, dy = xx - c, yy - c
r = np.sqrt(dx * dx + dy * dy); th = np.arctan2(dy, dx)
Rl, Rv = 1150.0, 1950.0
def adiff(a, b): return np.abs(np.angle(np.exp(1j * (a - b))))
def n1(n, scale):  # smooth 1-D noise
    x = rng.normal(0, 1, n); k = np.exp(-np.linspace(-3, 3, scale) ** 2); return np.convolve(x, k / k.sum(), "same")
# --- the vinyl
ri = np.clip(r.astype(np.int32), 0, 2047)
music = 0.55 + 0.45 * np.tanh(n1(2048, 40) * 4)            # how loud each groove ring is
gaps = np.zeros(2048, np.float32)
for g in (1290, 1440, 1560, 1700, 1810):                  # silent bands between tracks
    gaps[g - 9:g + 9] = 1
runout = (r > Rl + 6) & (r < Rl + 120)                     # the smooth run-out area near the label
lead = (r > Rv - 40)                                       # the lead-in edge
groove = 0.5 + 0.5 * np.sin(2 * np.pi * r / 7.0)
wob = np.sin(th * 3 + r * 0.013) * 0.5 + 0.5
rough = np.where(runout | lead | (gaps[ri] > 0), 0.25, 1.0) * (0.75 + 0.25 * wob)
base = np.array([0.012, 0.009, 0.010], np.float32)
phiK = np.arctan2(-0.55, -1.0); phiR = np.arctan2(0.85, 1.0)
wk = 0.07 + 0.11 * rough * music[ri]                         # rougher grooves spread the light wider
hk = np.exp(-(adiff(th, phiK) / wk) ** 2) + 0.3 * np.exp(-(adiff(th, phiK + np.pi) / (wk * 1.3)) ** 2)
hr = np.exp(-(adiff(th, phiR) / (0.12 + 0.1 * rough)) ** 2)
fine = (0.65 + 0.35 * groove) * (0.8 + 0.2 * music[ri])
key = hk * fine * (0.55 + 0.45 * rough) * 1.15

room = (0.10 + 0.10 * np.exp(-(adiff(th, phiR) / 1.0) ** 2)) * (0.7 + 0.3 * groove) * (0.6 + 0.4 * music[ri])
vin = base[None, None, :] * (0.8 + 0.4 * groove[..., None]) + key[..., None] * np.array([1.0, 0.82, 0.62]) \
    + room[..., None] * np.array([0.62, 0.05, 0.11]) \
    + (hr * fine * 0.55)[..., None] * np.array([0.75, 0.16, 0.22])
# rim: the record's edge catches the key
rim = np.exp(-((r - Rv + 4) / 5) ** 2) * (0.25 + 0.75 * np.exp(-(adiff(th, phiK) / 0.6) ** 2))
vin = vin + rim[..., None] * np.array([0.9, 0.75, 0.55])
# --- the platter mat beyond the record: dark felt with a maroon cast
mat = np.array([0.035, 0.012, 0.016]) * (1 + 0.15 * rng.normal(0, 1, (T, T)).astype(np.float32)[..., None] * 0.3)
img = np.where((r < Rv)[..., None], vin, mat * (1 - 0.6 * np.exp(-((r - Rv) / 60) ** 2))[..., None])
# --- the label
m2 = Image.open("media/pressed/m2.jpg").convert("RGB").crop((40, 140, 2120, 2220)).resize((int(2 * Rl), int(2 * Rl)), Image.LANCZOS)
L = np.zeros((T, T, 3), np.float32); o = int(c - Rl)
L[o:o + int(2 * Rl), o:o + int(2 * Rl)] = np.asarray(m2, np.float32) / 255
sheen = 0.78 + 0.36 * np.exp(-(((xx - c + 650) / 1300) ** 2 + ((yy - c + 800) / 1100) ** 2))
L = L * sheen[..., None]
edge = np.clip((r - (Rl - 14)) / 14, 0, 1)                 # the label's edge, sitting a hair below the vinyl's step
L = L * (1 - 0.55 * edge[..., None])
lab = np.clip((Rl - r) / 1.5, 0, 1)[..., None]
img = img * (1 - lab) + L * lab
step = np.exp(-((r - Rl - 3) / 3.5) ** 2) * (0.3 + 0.7 * np.exp(-(adiff(th, phiK) / 0.8) ** 2))
img = img + step[..., None] * np.array([0.5, 0.42, 0.32])
# --- the chrome spindle and its shadow on the label
sh = np.exp(-(((xx - c - 24) ** 2 + (yy - c - 30) ** 2) / (2 * 46 ** 2)))
img = img * (1 - 0.55 * sh[..., None])
sp = r < 34
lx, ly = dx / 34, dy / 34
nz = np.sqrt(np.clip(1 - lx * lx - ly * ly, 0, 1))
Lk = np.array([-0.55, -0.6, 0.58]); Lk /= np.linalg.norm(Lk)
ndl = np.clip(lx * Lk[0] + ly * Lk[1] + nz * Lk[2], 0, 1)
chrome = 0.12 + 0.35 * ndl + 1.4 * ndl ** 40
img = np.where(sp[..., None], (chrome[..., None] * np.array([1.0, 0.93, 0.85])), img)
img = img.clip(0, 1.6).astype(np.float32)
# --- camera: a slight tilt (the top recedes), the label nearly filling the width
src = [(0, 0), (T, 0), (T, T), (0, T)]
dst = [(-560, -460), (2720, -460), (2840, 3020), (-680, 3020)]
A = []; B = []
for (x, y), (u, v) in zip(dst, src):
    A += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]; B += [u, v]
k = np.linalg.solve(np.array(A, float), np.array(B, float))
chs = []
for ch in range(3):
    im = Image.fromarray(np.ascontiguousarray(img[..., ch]))
    chs.append(np.asarray(im.transform((W, H), Image.PERSPECTIVE, tuple(k), Image.BICUBIC), np.float32))
out = np.stack(chs, -1)
# where is the label's centre on screen
gy, gx = np.mgrid[0:H, 0:W].astype(np.float32)
den = k[6] * gx + k[7] * gy + 1; u = (k[0] * gx + k[1] * gy + k[2]) / den; v = (k[3] * gx + k[4] * gy + k[5]) / den
cy = float(np.unravel_index(np.argmin((u - c) ** 2 + (v - c) ** 2), u.shape)[0]); print("label centre row", cy)
# --- depth of field: sharp across the label, the far edge and the near rim soften
def fblur(a, rad):
    h, w = a.shape; fy = np.fft.fftfreq(h)[:, None]; fx = np.fft.rfftfreq(w)[None, :]
    return np.fft.irfft2(np.fft.rfft2(a) * np.exp(-2 * (np.pi * rad) ** 2 * (fx * fx + fy * fy)), s=a.shape).astype(np.float32)
def blur_rgb(a, rad):
    if rad <= 0: return a
    return np.stack([fblur(a[..., i], rad) for i in range(3)], -1)
radii = [0, 3, 7, 13, 22]
stack = [blur_rgb(out, rr) for rr in radii]
ys = np.arange(H, dtype=np.float32)
rr_ = np.where(ys < cy, np.clip((cy - 900 - ys) * 0.035, 0, 22), np.clip((ys - cy - 1050) * 0.03, 0, 22))
res = np.zeros_like(out)
for y0 in range(H):
    q = rr_[y0]; i = min(max(np.searchsorted(radii, q), 1), len(radii) - 1); t = (q - radii[i - 1]) / (radii[i] - radii[i - 1])
    res[y0] = stack[i - 1][y0] * (1 - t) + stack[i][y0] * t
out = res
# --- bloom on the highlights
hi = np.clip(out - 0.9, 0, None)
out = out + 0.2 * blur_rgb(hi, 18) + 0.12 * blur_rgb(hi, 60)
# --- grade: blacks lifted into deep maroon, highlights warm, a soft roll-off
out = out + np.array([0.022, 0.004, 0.008]) * (1 - np.clip(out.mean(-1, keepdims=True) * 4, 0, 1))
out = 1 - np.exp(-out * 1.15)
out = out / (1 - np.exp(-1.15))
# --- match the label's paper to the pinned posts' wine (user 2026-12-07): ~ (100, 6, 14) on average, lighting kept
onlab = (np.sqrt((u - c) ** 2 + (v - c) ** 2) < Rl - 3).astype(np.float32)
paperw = onlab * np.clip((0.22 - out[..., 1] / np.maximum(out[..., 0], 1e-3)) / 0.08, 0, 1)   # paper is G/R ~0.06, foil ~0.7
sel = paperw > 0.99
gain = (np.array([100, 6, 14]) / 255) / out[sel].mean(0)
print("label gain", gain.round(3))
out = out * (1 - paperw[..., None]) + out * gain * paperw[..., None]
# --- lens: vignette, a touch of chromatic aberration at the edges, grain
vg = np.sqrt(((gx - W / 2) / (W * .72)) ** 2 + ((gy - cy) / (H * .62)) ** 2)
out = out * (1 - 0.45 * np.clip(vg - .55, 0, 1) ** 1.2)[..., None]
def scale_ch(a, s):
    im = Image.fromarray(np.ascontiguousarray(a)); w2, h2 = int(W * s), int(H * s)
    im = im.resize((w2, h2), Image.BICUBIC); l, t = (w2 - W) // 2, (h2 - H) // 2
    return np.asarray(im.crop((l, t, l + W, t + H)), np.float32)
out[..., 0] = scale_ch(out[..., 0], 1.0016); out[..., 2] = scale_ch(out[..., 2], 0.9984)
g = rng.normal(0, 1, (H, W)).astype(np.float32)
g = fblur(g, 0.6)
out = out + g[..., None] * 0.016 * (1.2 - out.mean(-1, keepdims=True))
Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8)).save("media/graded2x/labelcine.jpg", quality=95)
