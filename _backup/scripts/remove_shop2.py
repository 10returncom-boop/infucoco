# -*- coding: utf-8 -*-
"""第二階段：清掉所有深度的 shop 連結（含鏡像頁的 ../shop/）、修好 _headers、刪掉 shop 專屬 OG/icon"""
import os, re, io, glob

ROOT = r"D:\_____325WWW______21站\infucoco.com"
SKIP = {"_backup", ".git", "node_modules", ".wrangler"}

PATS = [
    # 導覽下拉（面板只剩實體周邊的情況）
    (re.compile(r'<a href="[^"]*shop/index\.html"><span class="mm-icon">[^<]*</span>實體周邊</a>'), ''),
    # hero CTA
    (re.compile(r'\s*<a href="[^"]*shop/index\.html" class="btn o">數位周邊</a>'), ''),
    # footer 清單項
    (re.compile(r'<li><a href="[^"]*shop/index\.html">周邊</a></li>'), ''),
    # 浮動選單
    (re.compile(r'<a href="[^"]*shop/index\.html">實體周邊</a>'), ''),
    # 其餘任何指向 shop 的連結
    (re.compile(r'<a href="[^"]*shop/index\.html"[^>]*>([^<]*)</a>'), ''),
    # JS 內的周邊項目
    (re.compile(r'\s*<a class="popover-dropdown__link" href="[^"]*shop[^"]*">[^<]*</a>'), ''),
]

changed = 0
for base, dirs, files in os.walk(ROOT):
    dirs[:] = [d for d in dirs if d not in SKIP]
    for fn in files:
        if not fn.lower().endswith((".html", ".js")):
            continue
        p = os.path.join(base, fn)
        t = io.open(p, encoding="utf-8", errors="ignore").read()
        new = t
        for pat, rep in PATS:
            new = pat.sub(rep, new)
        # 收拾空掉的下拉 / 空白
        new = new.replace('<span class="nav-dd"></span>', '')
        if new != t:
            io.open(p, "w", encoding="utf-8", newline="").write(new)
            changed += 1
print("第二階段改寫：", changed, "個檔案")

# _headers 重建（原本只有 /shop 規則）
io.open(os.path.join(ROOT, "_headers"), "w", encoding="utf-8", newline="\n").write(
    "# Cloudflare Pages 標頭設定（商店已移除，保留檔案給日後使用）\n"
)

# shop 專屬 OG / icon 一併移除（內容已無頁面使用）
for f in glob.glob(os.path.join(ROOT, "assets", "og", "bronze-shop.*")) + \
         glob.glob(os.path.join(ROOT, "assets", "icons", "shop-*")):
    os.remove(f)
    print("刪除", os.path.relpath(f, ROOT))
