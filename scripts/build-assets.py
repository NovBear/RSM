#!/usr/bin/env python3
"""
Asset pipeline for the R.S.M. Roofing Bristol rebuild.

Source photos are either:
  A) genuine R.S.M. Roofing photographs published on rsmroofingbristol.com
     (before / during / after shots of the same re-roof, flat roof and leadwork)
  B) CC0 (public-domain) reference photography used as temporary, clearly
     labelled stock where no genuine R.S.M. photo exists.

Everything is cropped to a consistent aspect ratio, gently graded, and exported
as progressive JPEG + WebP at two widths.
"""
import os
from PIL import Image, ImageEnhance, ImageOps

SRC_GENUINE = "/home/user/research/img"
SRC_STOCK = "/home/user/research/cand"
SRC_STOCK3 = "/home/user/research/cand3"
OUT = "/home/user/rsm-roofing/public/images"
os.makedirs(OUT, exist_ok=True)


def load(path):
    im = Image.open(path)
    im = ImageOps.exif_transpose(im)
    return im.convert("RGB")


def crop_ratio(im, ratio):
    w, h = im.size
    target = ratio
    if w / h > target:
        new_w = int(h * target)
        left = (w - new_w) // 2
        im = im.crop((left, 0, left + new_w, h))
    else:
        new_h = int(w / target)
        top = int((h - new_h) * 0.42)
        im = im.crop((0, top, w, top + new_h))
    return im


def grade(im, contrast=1.04, color=1.02, brightness=1.0):
    im = ImageEnhance.Contrast(im).enhance(contrast)
    im = ImageEnhance.Color(im).enhance(color)
    im = ImageEnhance.Brightness(im).enhance(brightness)
    return im


def export(name, src_path, ratio, widths, focus="center", grade_kw=None, quality=None):
    q_jpg = (quality or 82)
    q_webp = (quality or 80)
    im = load(src_path)
    if focus == "top":
        w, h = im.size
        new_h = int(w / ratio)
        im = im.crop((0, 0, w, min(h, new_h)))
    im = crop_ratio(im, ratio)
    im = grade(im, **(grade_kw or {}))
    for w in widths:
        h = int(w / ratio)
        r = im.resize((w, h), Image.LANCZOS)
        r.save(f"{OUT}/{name}-{w}.jpg", "JPEG", quality=q_jpg, optimize=True, progressive=True, subsampling=1)
        r.save(f"{OUT}/{name}-{w}.webp", "WEBP", quality=q_webp, method=6)
    print(f"{name}: {[w for w in widths]}")


# ---------------------------------------------------------------- genuine RSM
G = SRC_GENUINE
# Hero: finished re-roof, genuine company photograph, cinematic 16:9.
# 23c is 2048x772 (2.65:1) so a 16:9 crop trims the sides and keeps the Velux
# window, the ridge line and the neighbouring roof edge. Lower quality than the
# rest of the set: this is the largest single image on the site and the LCP
# asset, so ~170 kB at 1400 px is the budget.
export("hero", f"{G}/23c.jpg", 16 / 9, [1400, 2000], grade_kw={"contrast": 1.06, "brightness": 0.98}, quality=76)
# Project: same roof, before / during / after
export("project-reroof-before", f"{G}/23a.jpg", 4 / 3, [700, 1200])
export("project-reroof-during", f"{G}/23b.jpg", 4 / 3, [700, 1200])
export("project-reroof-after", f"{G}/23c.jpg", 4 / 3, [700, 1200])
export("project-rereoof-wide", f"{G}/23c.jpg", 3 / 2, [900, 1500])
# Re-roof in progress, scaffolding, operator on roof
export("project-reroof-progress", f"{G}/1000002171.jpg", 3 / 2, [900, 1500])
export("why-choose", f"{G}/1000002171.jpg", 4 / 5, [700, 1100], focus="top")
# Flat roof, Bristol terraces
export("project-flat-roof", f"{G}/1000002210-cropped.jpg", 3 / 2, [900, 1400])
export("service-flat-roofing", f"{G}/1000002210-cropped.jpg", 4 / 3, [700, 1100])
# Leadwork / valley detail
export("project-leadwork", f"{G}/IMG-20220819-WA0019.jpg", 4 / 3, [700, 1100])
export("service-leadwork", f"{G}/IMG-20220819-WA0019.jpg", 4 / 3, [700, 1100])
export("about-workshop", f"{G}/23b.jpg", 4 / 3, [700, 1100])
export("service-refelting", f"{G}/23b.jpg", 4 / 3, [700, 1100])
export("service-roof-replacement", f"{G}/23c.jpg", 4 / 3, [700, 1100])
export("cta-band", f"{G}/23a.jpg", 16 / 9, [1200, 1800], grade_kw={"contrast": 1.02, "brightness": 0.94})

# ------------------------------------------------------- CC0 reference stock
S = SRC_STOCK
C = SRC_STOCK3
export("service-roof-repairs", f"{S}/c06.jpg", 4 / 3, [700, 1100])
export("service-chimney", f"{S}/c09.jpg", 4 / 3, [700, 1100])
export("service-roofline", f"{S}/c16.jpg", 4 / 3, [700, 1100])
export("service-velux", f"{S}/c32.jpg", 4 / 3, [700, 1100])
export("service-tiling", f"{S}/c35.jpg", 4 / 3, [700, 1100])
export("service-flat-membrane", f"{S}/c26.jpg", 4 / 3, [700, 1100])
export("service-storm", f"{C}/c68.jpg", 4 / 3, [700, 1100])
export("service-rendering", f"{C}/render1.jpg", 4 / 3, [700, 1100])
export("team-roofer", f"{S}/c00.jpg", 3 / 2, [800, 1400])
export("og-cover", f"{G}/23c.jpg", 1200 / 630, [1200])
print("done")
