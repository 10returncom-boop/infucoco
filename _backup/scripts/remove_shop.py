# -*- coding: utf-8 -*-
"""移除 shop（商店）相關檔案、連結、導覽、設定；檔案先搬到 _backup 不直接刪"""
import os, re, io, shutil

ROOT = r"D:\_____325WWW______21站\infucoco.com"
BK = os.path.join(ROOT, "_backup", "shop-removed-20261220")
SKIP = {"_backup", ".git", "node_modules", ".wrangler"}

# ---- 1. 搬移檔案 ----
os.makedirs(BK, exist_ok=True)
for item in ("shop.html", "shop", "functions"):
    src = os.path.join(ROOT, item)
    if os.path.exists(src):
        dst = os.path.join(BK, item)
        if os.path.exists(dst):
            shutil.rmtree(dst) if os.path.isdir(dst) else os.remove(dst)
        shutil.move(src, dst)
        print("搬移", item)

# ---- 2. 連結樣式 ----
EDITS = [
    # 導覽列「數位週邊」下拉 → 直接連數位商品
    (re.compile(r'<span class="nav-dd"><button[^>]*>數位週邊<span class="nav-dd-arrow">▾</span></button><div class="nav-dd-panel">(?:(?!</div></span>).)*?shop/index\.html(?:(?!</div></span>).)*?</div></span>', re.S),
     '<a href="stickers.html">數位商品</a>'),
    # hero CTA
    (re.compile(r'\s*<a href="shop/index\.html" class="btn o">數位周邊</a>'), ''),
    # footer 網站地圖
    (re.compile(r'<li><a href="shop/index\.html">周邊</a></li>'), ''),
    # 浮動選單
    (re.compile(r'<a href="shop/index\.html">實體周邊</a>'), ''),
    # 會員表單的「周邊商品預訂」
    (re.compile(r'\s*<label><input type="radio" name="intent" value="shop">周邊商品預訂</label>'), ''),
]

pages = 0
for base, dirs, files in os.walk(ROOT):
    dirs[:] = [d for d in dirs if d not in SKIP]
    for fn in files:
        if not fn.lower().endswith((".html", ".js")):
            continue
        p = os.path.join(base, fn)
        t = io.open(p, encoding="utf-8", errors="ignore").read()
        new = t
        for pat, rep in EDITS:
            new = pat.sub(rep, new)
        if new != t:
            io.open(p, "w", encoding="utf-8", newline="").write(new)
            pages += 1
print("改寫連結的檔案數：", pages)

# ---- 3. _redirects / _headers ----
for name in ("_redirects", "_headers"):
    p = os.path.join(ROOT, name)
    if not os.path.exists(p):
        continue
    lines = io.open(p, encoding="utf-8").read().splitlines()
    out, skip_block = [], False
    for ln in lines:
        s = ln.strip()
        if s.startswith("#") and "shop" in s.lower():
            continue
        if s.startswith("/shop"):
            skip_block = True
            continue
        if skip_block and (s == "" or s.startswith(("  ", "\t"))):
            continue
        skip_block = False
        out.append(ln)
    io.open(p, "w", encoding="utf-8", newline="\n").write("\n".join(out).strip() + "\n")
    print("整理", name)
