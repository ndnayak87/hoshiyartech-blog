# -*- coding: utf-8 -*-
"""Site ki images ko chhota karta hai (build se pehle ek baar chalao).

1. public/logo-256.webp  — header/company ke liye halka logo
2. public/cards/<name>-card.webp — article cards ke liye 640px wide thumbnail

Chalane ka tareeka:
    python scripts/optimize-images.py
"""
import os
import sys

from PIL import Image

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = os.path.join(os.path.dirname(__file__), "..")
PUBLIC = os.path.join(ROOT, "public")
CARDS = os.path.join(PUBLIC, "cards")
os.makedirs(CARDS, exist_ok=True)


def kb(path):
    return os.path.getsize(path) / 1024


# ---- 1. logo ----
logo_src = os.path.join(PUBLIC, "logo.jpg")
logo_out = os.path.join(PUBLIC, "logo-256.webp")
if os.path.exists(logo_src):
    im = Image.open(logo_src).convert("RGB")
    im.thumbnail((256, 256), Image.LANCZOS)
    im.save(logo_out, "WEBP", quality=88, method=6)
    print(f"logo: {kb(logo_src):7.1f} KB -> {kb(logo_out):6.1f} KB  logo-256.webp ({im.size[0]}x{im.size[1]})")

# ---- 2. card thumbnails ----
count = 0
saved = 0.0
for name in sorted(os.listdir(PUBLIC)):
    if not name.lower().endswith((".webp", ".jpg", ".jpeg", ".png")):
        continue
    if name.startswith("logo") or name.startswith("our-work") or name.endswith("-card.webp"):
        continue
    if name.startswith(("favicon", "icon-", "apple-touch-icon")):
        continue
    src = os.path.join(PUBLIC, name)
    out_name = os.path.splitext(name)[0] + "-card.webp"
    out = os.path.join(CARDS, out_name)
    try:
        im = Image.open(src).convert("RGB")
        before = os.path.getsize(src)
        if im.width > 640:
            h = round(im.height * 640 / im.width)
            im = im.resize((640, h), Image.LANCZOS)
        im.save(out, "WEBP", quality=74, method=6)
        after = os.path.getsize(out)
        saved += max(before - after, 0)
        count += 1
        print(f"  {name[:52]:52} {before/1024:7.1f} -> {after/1024:6.1f} KB")
    except Exception as e:
        print("  skip", name, e)

print(f"\ncards: {count} files | total saving: {saved/1024/1024:.1f} MB")
