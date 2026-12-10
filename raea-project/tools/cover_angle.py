"""Post 07 photo: a low camera at the sleeve's near edge. The cover recedes in perspective, the gold-foil logo is in
focus, the linen rakes in the light, the record behind melts into blur. Writes media/graded2x/coverangle.jpg (2160x2700)."""
import numpy as np, os
from PIL import Image, ImageFilter, ImageDraw
W, H = 2160, 2700
S = 2400
rng = np.random.default_rng(5)
TW, TH = int(2.0 * S), int(2.4 * S)
ox, oy = int(0.5 * S), int(1.4 * S)          # sleeve's top-left in plane-texture space
def up(a, size): return np.asarray(Image.fromarray(a).resize(size, Image.BICUBIC))
# --- the surface: black velvet, a faint crushed nap
nap = (rng.normal(0, 1, (TH // 16, TW // 16)) * 30 + 128).clip(0, 255).astype(np.uint8)
nap = up(nap, (TW, TH)).astype(np.float32) / 255 - .5
surf = np.stack([0.060 + nap * 0.03, 0.026 + nap * 0.014, 0.030 + nap * 0.016], -1)
plane = Image.fromarray((surf.clip(0, 1) * 255).astype(np.uint8))
# --- the record: rendered vinyl, an ivory label (type is lost to the blur anyway)
VD = int(0.98 * S)
vin = Image.open("media/props/vinyl.png").resize((VD, VD), Image.LANCZOS)
lab = Image.new("RGBA", (VD, VD), (0, 0, 0, 0)); d = ImageDraw.Draw(lab)
lr = int(VD * 0.16); c = VD // 2
d.ellipse((c - lr, c - lr, c + lr, c + lr), fill=(70, 4, 10, 255))
d.ellipse((c - lr + 18, c - lr + 18, c + lr - 18, c + lr - 18), outline=(196, 156, 84, 255), width=6)
for i, w in enumerate((0.55, 0.35, 0.42, 0.38)):
    y = c - lr * 0.55 + i * lr * 0.34; d.rectangle((c - lr * w, y, c + lr * w, y + 16), fill=(196, 156, 84, 170))
d.ellipse((c - 14, c - 14, c + 14, c + 14), fill=(12, 8, 9, 255))
rec = Image.alpha_composite(lab, vin)
rim = Image.new("RGBA", (VD, VD), (0, 0, 0, 0)); rd = ImageDraw.Draw(rim)
rd.arc((6, 6, VD - 6, VD - 6), 195, 330, fill=(255, 205, 140, 230), width=22)
rd.arc((VD*0.12, VD*0.12, VD*0.88, VD*0.88), 210, 300, fill=(255, 190, 120, 90), width=40)
rec = Image.alpha_composite(rec, rim.filter(ImageFilter.GaussianBlur(6)))
vx, vy = ox + int(0.60 * S) - VD // 2, oy - int(0.30 * S) - VD // 2
# shadows on the velvet
sh = Image.new("L", (TW, TH), 0); sd = ImageDraw.Draw(sh)
sd.ellipse((vx + 40, vy + 70, vx + VD + 40, vy + VD + 70), fill=200)
sd.rectangle((ox + 50, oy + 90, ox + S + 60, oy + S + 90), fill=235)
sh = sh.filter(ImageFilter.GaussianBlur(70))
plane = Image.composite(Image.new("RGB", (TW, TH), (2, 1, 1)), plane, sh)
plane.paste(rec, (vx, vy), rec)
# the sleeve on top (the record slides out of its far edge)
sleeve = Image.open("media/props/sleeve-lux.jpg").convert("RGB").resize((S, S))
plane.paste(sleeve, (ox, oy))
# --- camera: low, at the near edge, a slight yaw. Sleeve corners (texture) -> screen.
src = [(ox, oy), (ox + S, oy), (ox + S, oy + S), (ox, oy + S)]
dst = [(250, 760), (1990, 640), (4100, 3500), (-1900, 3800)]
def coeffs(dst, src):
    A = []; B = []
    for (x, y), (u, v) in zip(dst, src):
        A += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]; B += [u, v]
    return np.linalg.solve(np.array(A, float), np.array(B, float))
k = coeffs(dst, src)
img = plane.transform((W, H), Image.PERSPECTIVE, tuple(k), Image.BICUBIC)
# where the plane would be beyond the texture (towards the horizon): fade to the dark room
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
den = k[6] * xx + k[7] * yy + 1
v_t = (k[3] * xx + k[4] * yy + k[5]) / den
a = np.asarray(img, np.float32) / 255
room = np.zeros_like(a) + np.array([0.035, 0.014, 0.018])
far = np.clip((300 - v_t) / 300, 0, 1)[..., None]
a = a * (1 - far) + room * far
# --- light: a warm spot on the logo, falling off to the far room and the near edge
spot = np.exp(-(((xx - W * 0.46) / (W * 0.55)) ** 2 + ((yy - H * 0.40) / (H * 0.30)) ** 2))
a = a * (0.45 + 0.75 * spot[..., None])
# --- depth of field: focus on the logo's row; the far side blurs fast, the near edge less
logo_v = oy + 0.47 * S
ys = np.arange(H, dtype=np.float32); den_c = k[6] * W / 2 + k[7] * ys + 1
v_c = (k[3] * W / 2 + k[4] * ys + k[5]) / den_c
fy = float(ys[np.argmin(np.abs(v_c - logo_v))])
radii = [0, 2, 5, 10, 18, 30, 46]
base = Image.fromarray((a.clip(0, 1) * 255).astype(np.uint8))
stack = [np.asarray(base.filter(ImageFilter.GaussianBlur(r)) if r else base, np.float32) / 255 for r in radii]
r_row = np.where(ys < fy, (fy - ys) * 0.034, (ys - fy) * 0.022)
r_row = np.clip(r_row - 1.2, 0, radii[-1])
out = np.zeros_like(a)
for y0 in range(H):
    r = r_row[y0]; i = np.searchsorted(radii, r); i = min(max(i, 1), len(radii) - 1)
    t = (r - radii[i - 1]) / (radii[i] - radii[i - 1])
    out[y0] = stack[i - 1][y0] * (1 - t) + stack[i][y0] * t
# --- bokeh: warm points far in the room, very soft
bk = Image.new("RGB", (W, H), (0, 0, 0)); bd = ImageDraw.Draw(bk)
for (x, y, r, col) in [(260, 260, 70, (190, 90, 40)), (620, 150, 46, (230, 150, 70)), (1500, 210, 90, (170, 40, 30)),
                       (1880, 380, 55, (220, 130, 60)), (1080, 90, 36, (240, 180, 110)), (1760, 120, 30, (240, 170, 90))]:
    bd.ellipse((x - r, y - r, x + r, y + r), fill=col)
bk = np.asarray(bk.filter(ImageFilter.GaussianBlur(14)), np.float32) / 255
out = 1 - (1 - out) * (1 - bk * 0.55 * np.clip((fy - yy) / fy, 0, 1)[..., None])
# --- grain + slight vignette
n = rng.normal(0, 1, (H, W)).astype(np.float32)
out = out + n[..., None] * 0.012
vg = np.sqrt(((xx - W / 2) / (W * .7)) ** 2 + ((yy - H / 2) / (H * .7)) ** 2)
out = out * (1 - 0.35 * np.clip(vg - .5, 0, 1)[..., None])
os.makedirs("media/graded2x", exist_ok=True)
Image.fromarray((out.clip(0, 1) * 255).astype(np.uint8)).save("media/graded2x/coverangle.jpg", quality=95)
print("focus row", fy)
