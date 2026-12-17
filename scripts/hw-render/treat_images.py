"""
Recolour the original project images so the website never repeats the LinkedIn look.

Core idea: classify each image by its filename, then apply one treatment:
  pcb     green soldermask -> the project's mask colour (HSV hue/sat/val remap of
          "green" pixels only), black photo background cut out, board placed on
          the project's stage gradient with a soft shadow.
  render  CAD render: background flood-filled away, saturated parts hue-rotated
          towards the project's accent, grey parts lightly tinted, new stage.
  drawing line art on white -> blueprint (inverted lines on the project's mask colour).
  screen  app screenshot, kept as is (framed by CSS on the page).

Usage: ~/.venvs/default/bin/python scripts/hw-render/treat_images.py <jobs.json>
  jobs.json = [{"src": ".../Images/x.png", "out": "public/images/work/<slug>/g1.webp",
                "kind": "pcb|render|drawing|screen", "mask": "#8e1b1b", "bg": ["#..", "#.."], "rim": "#.."}]
"""
import json
import sys
from collections import deque

import numpy as np
from PIL import Image, ImageFilter


def hex2rgb(h):
    h = h.lstrip("#")
    return np.array([int(h[i : i + 2], 16) for i in (0, 2, 4)], dtype=np.float32) / 255


def rgb2hsv(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx = a.max(-1)
    mn = a.min(-1)
    d = mx - mn
    h = np.zeros_like(mx)
    m = d > 1e-6
    rc = np.where(m, (mx - r) / np.where(m, d, 1), 0)
    gc = np.where(m, (mx - g) / np.where(m, d, 1), 0)
    bc = np.where(m, (mx - b) / np.where(m, d, 1), 0)
    h = np.where(r == mx, bc - gc, np.where(g == mx, 2 + rc - bc, 4 + gc - rc))
    h = (h / 6) % 1
    h = np.where(m, h, 0)
    s = np.where(mx > 1e-6, d / np.where(mx > 1e-6, mx, 1), 0)
    return np.stack([h, s, mx], -1)


def hsv2rgb(a):
    h, s, v = a[..., 0], a[..., 1], a[..., 2]
    i = np.floor(h * 6).astype(int) % 6
    f = h * 6 - np.floor(h * 6)
    p = v * (1 - s)
    q = v * (1 - s * f)
    t = v * (1 - s * (1 - f))
    out = np.zeros(a.shape, dtype=np.float32)
    for k, (R, G, B) in enumerate([(v, t, p), (q, v, p), (p, v, t), (p, q, v), (t, p, v), (v, p, q)]):
        sel = i == k
        out[..., 0] = np.where(sel, R, out[..., 0])
        out[..., 1] = np.where(sel, G, out[..., 1])
        out[..., 2] = np.where(sel, B, out[..., 2])
    return out


def stage(w, h, bg):
    """Radial gradient stage, light from the upper left."""
    c0, c1 = hex2rgb(bg[0]), hex2rgb(bg[1])
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    d = np.sqrt(((xx - w * 0.3) / (w * 1.2)) ** 2 + ((yy - h * 0.2) / (h * 0.9)) ** 2)
    t = np.clip(d, 0, 1)[..., None]
    return c0 * (1 - t) + c1 * t


def flood_bg(arr, tol):
    """Mask of background pixels connected to the image border (similar colour to the corners)."""
    h, w, _ = arr.shape
    small = 1
    if max(h, w) > 900:
        small = max(h, w) // 900 + 1
    a = arr[::small, ::small]
    hh, ww, _ = a.shape
    seen = np.zeros((hh, ww), bool)
    q = deque()
    for x in range(ww):
        for y in (0, hh - 1):
            q.append((y, x))
    for y in range(hh):
        for x in (0, ww - 1):
            q.append((y, x))
    while q:
        y, x = q.popleft()
        if seen[y, x]:
            continue
        seen[y, x] = True
        ref = a[y, x]
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ny, nx = y + dy, x + dx
            if 0 <= ny < hh and 0 <= nx < ww and not seen[ny, nx]:
                if np.abs(a[ny, nx] - ref).sum() < tol:
                    q.append((ny, nx))
    m = Image.fromarray((seen * 255).astype(np.uint8)).resize((w, h), Image.NEAREST)
    return np.array(m) > 127


def compose(fg, alpha, bg, pad=0.08, shadow=True, max_w=1800):
    """Place a cut-out on the stage with a soft drop shadow."""
    ys, xs = np.where(alpha > 0.5)
    if len(xs) == 0:
        ys, xs = np.array([0, fg.shape[0] - 1]), np.array([0, fg.shape[1] - 1])
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    fg = fg[y0:y1, x0:x1]
    alpha = alpha[y0:y1, x0:x1]
    h, w = alpha.shape
    # upscale small sources a little so the page isn't blurry, cap big ones
    scale = min(max_w / (w * (1 + 2 * pad)), 2.2)
    W = int(w * scale * (1 + 2 * pad))
    H = int(max(h * scale * (1 + 2 * pad), W * 0.62))
    base = stage(W, H, bg)
    fimg = Image.fromarray((np.clip(fg, 0, 1) * 255).astype(np.uint8)).resize((int(w * scale), int(h * scale)), Image.LANCZOS)
    aimg = Image.fromarray((alpha * 255).astype(np.uint8)).resize(fimg.size, Image.LANCZOS)
    ox = (W - fimg.size[0]) // 2
    oy = (H - fimg.size[1]) // 2
    out = Image.fromarray((base * 255).astype(np.uint8))
    if shadow:
        sh = Image.new("L", (W, H), 0)
        sh.paste(aimg, (ox + int(W * 0.012), oy + int(H * 0.035)))
        sh = sh.filter(ImageFilter.GaussianBlur(W * 0.018))
        dark = Image.new("RGB", (W, H), (0, 0, 0))
        out = Image.composite(dark, out, sh.point(lambda v: int(v * 0.45)))
    out.paste(fimg, (ox, oy), aimg)
    return out


def treat_pcb(img, job):
    a = np.asarray(img.convert("RGB"), dtype=np.float32) / 255
    hsv = rgb2hsv(a)
    target = rgb2hsv(hex2rgb(job["mask"])[None, None])[0, 0]
    green = (hsv[..., 0] > 0.2) & (hsv[..., 0] < 0.5) & (hsv[..., 1] > 0.18) & (hsv[..., 2] > 0.08)
    # soft mask so edges blend
    gm = np.array(Image.fromarray((green * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)), dtype=np.float32)[..., None] / 255
    new = hsv.copy()
    new[..., 0] = target[0]
    # keep the photo's light and shade but move its level towards the target mask value
    rel = hsv[..., 2] / max(np.percentile(hsv[..., 2][green], 70) if green.any() else 0.5, 1e-3)
    new[..., 2] = np.clip(rel * target[2], 0, 1)
    new[..., 1] = np.clip(target[1] * (0.75 + 0.25 * hsv[..., 1]), 0, 1)
    rgb = hsv2rgb(new)
    out = a * (1 - gm) + rgb * gm
    if job.get("nocut"):
        img2 = Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8))
        return img2.resize((img2.size[0] * 2, img2.size[1] * 2), Image.LANCZOS) if img2.size[0] < 800 else img2
    # cut away the black studio background
    lum = a.max(-1)
    border = np.concatenate([a[:3].reshape(-1, 3), a[-3:].reshape(-1, 3)])
    if border.mean() > 0.75:
        bgm = flood_bg(a, 0.12) & (a.min(-1) > 0.7)
    else:
        bgm = flood_bg(a, 0.12) & (lum < 0.16)
    alpha = np.array(Image.fromarray((~bgm * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8)), dtype=np.float32) / 255
    return compose(out, alpha, job["bg"])


def treat_render(img, job):
    """CAD render. Never cut out (cut-outs leak into white parts and textured floors):
    - plain light background -> multiply onto a tinted 'paper' stage, so the white
      backdrop takes the project's colour while lines and shading stay intact;
    - busy or dark background -> keep the scene and recolour it in place.
    Saturated parts are hue-rotated onto the project's mask hue either way."""
    a = np.asarray(img.convert("RGB"), dtype=np.float32) / 255
    hsv = rgb2hsv(a)
    mask_hsv = rgb2hsv(hex2rgb(job["mask"])[None, None])[0, 0]
    sat = hsv[..., 1] > 0.22
    new = hsv.copy()
    if sat.any():
        dom = np.median(hsv[..., 0][sat])
        new[..., 0] = np.where(sat, (hsv[..., 0] + mask_hsv[0] - dom) % 1, hsv[..., 0])
        new[..., 1] = np.where(sat, np.clip(hsv[..., 1] * 0.6 + mask_hsv[1] * 0.4, 0, 1), hsv[..., 1])
    rgb = hsv2rgb(new)
    h, w, _ = a.shape
    border = np.concatenate([a[:4].reshape(-1, 3), a[-4:].reshape(-1, 3), a[:, :4].reshape(-1, 3), a[:, -4:].reshape(-1, 3)])
    light_plain = border.mean() > 0.8 and border.std() < 0.08
    if light_plain:
        bg = [job["bg"][0], job["bg"][1]]
        c0 = hex2rgb(bg[0])
        if c0.mean() < 0.5:  # dark stage: use a pale tint of the rim colour as paper instead
            tint = hex2rgb(job["rim"])
            bg = ["#%02x%02x%02x" % tuple(int(v) for v in (0.88 + 0.12 * tint) * 255), "#%02x%02x%02x" % tuple(int(v) for v in (0.7 + 0.15 * tint) * 255)]
        paper = stage(w, h, bg)
        # multiply: white -> paper, dark lines and shading preserved
        rgb = rgb * paper
    else:
        # recolour the whole scene slightly towards the project's stage
        tint = hex2rgb(job["rim"])
        rgb = rgb * 0.9 + rgb * tint * 0.1
    out = Image.fromarray((np.clip(rgb, 0, 1) * 255).astype(np.uint8))
    if out.size[0] > 1800:
        out = out.resize((1800, int(1800 * out.size[1] / out.size[0])), Image.LANCZOS)
    elif out.size[0] < 900:
        k = 1100 / out.size[0]
        out = out.resize((1100, int(out.size[1] * k)), Image.LANCZOS)
    return out


def treat_drawing(img, job):
    a = np.asarray(img.convert("L"), dtype=np.float32) / 255
    ink = 1 - a  # lines become bright
    ink = np.clip((ink - 0.08) * 1.25, 0, 1)
    base = hex2rgb(job.get("paper", "#10213d"))
    line = hex2rgb("#e9f2ff")
    acc = hex2rgb(job["rim"])
    rgb = base[None, None] * (1 - ink[..., None]) + line[None, None] * ink[..., None]
    # faint blueprint grid
    h, w = a.shape
    step = max(16, w // 48)
    grid = np.zeros((h, w), np.float32)
    grid[::step, :] = 1
    grid[:, ::step] = 1
    rgb = rgb + (acc[None, None] * 0.07 * grid[..., None]) * (1 - ink[..., None])
    out = Image.fromarray((np.clip(rgb, 0, 1) * 255).astype(np.uint8))
    if out.size[0] > 1800:
        out = out.resize((1800, int(1800 * out.size[1] / out.size[0])), Image.LANCZOS)
    elif out.size[0] < 1000:
        out = out.resize((1200, int(1200 * out.size[1] / out.size[0])), Image.LANCZOS)
    return out


def treat_screen(img, job):
    im = img.convert("RGB")
    if im.size[0] < 360:
        im = im.resize((im.size[0] * 2, im.size[1] * 2), Image.LANCZOS)
    return im


def main():
    jobs = json.load(open(sys.argv[1]))
    only = sys.argv[2] if len(sys.argv) > 2 else None
    for j in jobs:
        if only and only not in j["out"]:
            continue
        img = Image.open(j["src"])
        fn = {"pcb": treat_pcb, "render": treat_render, "drawing": treat_drawing, "screen": treat_screen}[j["kind"]]
        out = fn(img, j)
        import os

        os.makedirs(os.path.dirname(j["out"]), exist_ok=True)
        out.save(j["out"], "WEBP", quality=84, method=5)
        print("wrote", j["out"], out.size)


if __name__ == "__main__":
    main()
