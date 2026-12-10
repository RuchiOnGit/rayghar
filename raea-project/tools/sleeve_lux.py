"""Rayghar LP sleeve, ultra-luxe: maroon linen-finish board, the logo lockup gold-foil letterpressed into it.
Writes media/props/sleeve-lux.jpg (S x S)."""
import numpy as np
from PIL import Image, ImageFilter
S = 2400
rng = np.random.default_rng(21)
def blur(a, r):
    """Gaussian blur via FFT (float images)."""
    h, w = a.shape
    fy = np.fft.fftfreq(h)[:, None]; fx = np.fft.rfftfreq(w)[None, :]
    k = np.exp(-2 * (np.pi * r) ** 2 * (fx * fx + fy * fy))
    return np.fft.irfft2(np.fft.rfft2(a) * k, s=a.shape).astype(np.float32)
def noise(r, shape=(S, S)):
    n = rng.normal(0, 1, shape).astype(np.float32); return blur(n, r) if r else n
yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
# --- linen weave height: threads both ways, each thread's thickness varies along it
streak_v = np.asarray(Image.fromarray(((noise(0, (S // 40, S)) * 40 + 128).clip(0, 255)).astype(np.uint8)).resize((S, S), Image.BICUBIC), np.float32) / 255 - .5
streak_h = np.asarray(Image.fromarray(((noise(0, (S, S // 40)) * 40 + 128).clip(0, 255)).astype(np.uint8)).resize((S, S), Image.BICUBIC), np.float32) / 255 - .5
P = 5.2
weave = (0.5 + 0.5 * np.sin(2 * np.pi * xx / P)) * (1 + 1.6 * streak_v) * (np.sin(2 * np.pi * yy / (2 * P)) > 0) \
      + (0.5 + 0.5 * np.sin(2 * np.pi * yy / P)) * (1 + 1.6 * streak_h) * (np.sin(2 * np.pi * yy / (2 * P)) <= 0)
H = 0.55 * blur(weave.astype(np.float32), 0.9) + 0.35 * noise(1.4) * 0.5 + 0.25 * noise(6) * 0.5
# --- the logo, pressed in
lk = Image.open("media/logo/lockup-4x.png").convert("RGBA")
lw = int(S * 0.70); lh = round(lk.height * lw / lk.width)
a = lk.split()[3].resize((lw, lh), Image.LANCZOS)
Am = Image.new("L", (S, S), 0); Am.paste(a, ((S - lw) // 2, int(S * 0.5 - lh * 0.55)))
A = np.asarray(Am, np.float32) / 255
press = blur(A, 2.2)                       # soft walls, like a real plate
Ht = H * 1.6 * (1 - blur(A, 1.5)) - press * 9.0   # deep impression; the foil floor is smooth (hot-stamped)
# light from the top left, slightly raking
gx = np.gradient(Ht, axis=1); gy = np.gradient(Ht, axis=0)
L = np.array([-0.55, -0.62, 0.56]); L /= np.linalg.norm(L)
nz = 1 / np.sqrt(gx * gx + gy * gy + 1); nx = -gx * nz; ny = -gy * nz
diff = np.clip(nx * L[0] + ny * L[1] + nz * L[2], 0, 1)
d0 = L[2]; shade = diff / d0
# --- board colour: maroon with a faint mottle, lit by a spot from the upper left
spot = np.exp(-(((xx - S * 0.32) / (S * 0.75)) ** 2 + ((yy - S * 0.28) / (S * 0.75)) ** 2))
board = np.array([0.40, 0.035, 0.065]) * (1 + 0.06 * noise(40)[..., None])
board = board * (0.62 + 0.55 * spot[..., None]) * (0.9 + 0.1 * (1 - np.abs(yy / S - .5))[..., None])
paper = board * (0.70 + 0.30 * shade[..., None])
# --- foil: satin gold, takes the weave a little, bright where the walls face the light
t = np.clip(0.42 + 0.45 * spot + 0.10 * np.sin((xx * 0.7 + yy) / S * np.pi * 2.4) + 0.05 * noise(10), 0, 1)
stops = np.array([0, .35, .62, .85, 1.0]); cols = np.array([[78, 50, 14], [138, 98, 34], [190, 148, 62], [226, 190, 108], [250, 228, 170]]) / 255
foil = np.stack([np.interp(t, stops, cols[:, k]) for k in range(3)], -1)
foil = foil * (1 + 0.025 * noise(1.2)[..., None])
spec = np.clip((shade - 1.0) * 1.4, 0, 1) ** 1.5
foil = np.clip(foil * (0.72 + 0.28 * shade[..., None]) + spec[..., None] * np.array([0.35, 0.30, 0.18]), 0, 1)
def shift(a, dx, dy):
    return np.roll(np.roll(a, dy, 0), dx, 1)
inner = np.clip(A - shift(blur(A, 1.4), 3, 4), 0, 1)
lip = np.clip(A - shift(blur(A, 1.2), -3, -3), 0, 1)
foil = foil * (1 - 0.55 * inner[..., None]) + lip[..., None] * np.array([0.20, 0.16, 0.07])
outer_sh = np.clip(shift(blur(A, 3), -3, -3) - A, 0, 1)
paper = paper * (1 - 0.35 * outer_sh[..., None])
Ah = np.clip((A - 0.5) * 1.6 + 0.5, 0, 1)[..., None]
img = paper * (1 - Ah) + foil * Ah
# --- the board's edges: a slight rounded bevel, lighter where fibres show at the corners
e = np.minimum.reduce([xx, yy, S - 1 - xx, S - 1 - yy])
bevel = np.clip(1 - e / 10, 0, 1)
top_left = ((xx < 10) | (yy < 10)).astype(np.float32)
img = img * (1 - 0.35 * bevel[..., None] * (1 - top_left[..., None])) + bevel[..., None] * top_left[..., None] * np.array([0.10, 0.03, 0.04])
corner = np.exp(-((np.minimum(xx, S - xx) ** 2 + np.minimum(yy, S - yy) ** 2) / (2 * 40 ** 2)))
img = img + corner[..., None] * np.clip(noise(1.0), 0, None)[..., None] * 0.06
img = np.clip(img, 0, 1)
Image.fromarray((img * 255).astype(np.uint8)).save("media/props/sleeve-lux.jpg", quality=95)
Image.fromarray((img * 255).astype(np.uint8)).crop((700, 700, 1500, 1200)).save("/private/tmp/claude-501/s/036252843675/scratchpad/lux-zoom.png")
Image.fromarray((img * 255).astype(np.uint8)).resize((800, 800), Image.LANCZOS).save("/private/tmp/claude-501/s/036252843675/scratchpad/lux.png")
