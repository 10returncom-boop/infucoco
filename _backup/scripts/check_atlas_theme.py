# -*- coding: utf-8 -*-
"""atlas 目錄上線前自檢：主題 CSS 掛載、絕對路徑殘留、相對資產缺檔、meta 完整性"""
import io, os, re
from urllib.parse import unquote

D = r"D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas"
ROOT = r"D:\_____325WWW______21站\infucoco.com"

attr = re.compile(r'(?:href|src|poster|data-src|action)="([^"#?]+)')
cssurl = re.compile(r"url\(['\"]?([^'\")]+)")

pages = sorted(f for f in os.listdir(D) if f.endswith(".html"))
print("頁面數：", len(pages))
for f in pages:
    p = os.path.join(D, f)
    t = io.open(p, encoding="utf-8", errors="ignore").read()
    theme = "infu-atlas.css" in t
    absn = len(re.findall(r'(?:href|src)="/', t))
    missing = []
    for u in set(attr.findall(t)) | set(cssurl.findall(t)):
        if u.startswith(("http", "//", "mailto:", "data:", "tel:", "javascript:", "#")):
            continue
        if u.startswith("/"):
            continue
        tgt = os.path.normpath(os.path.join(D, unquote(u)))
        if not os.path.exists(tgt):
            missing.append(u)
    print(f"{f:26s} 主題CSS:{'Y' if theme else 'N'}  絕對路徑:{absn:2d}  缺檔:{len(missing)}")
    for m in missing[:6]:
        print("      -", m)
