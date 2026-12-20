# -*- coding: utf-8 -*-
"""移除購物相關殘留樣式（shop-off 區塊）"""
import os, re, io

ROOT = r"D:\_____325WWW______21站\infucoco.com"
SKIP = {"_backup", ".git", "node_modules", ".wrangler"}
PAT = re.compile(r'<!-- shop-off:\d+ start -->.*?<!-- shop-off:\d+ end -->\s*', re.S)

n = 0
for base, dirs, files in os.walk(ROOT):
    dirs[:] = [d for d in dirs if d not in SKIP]
    for fn in files:
        if not fn.endswith(".html"):
            continue
        p = os.path.join(base, fn)
        t = io.open(p, encoding="utf-8", errors="ignore").read()
        if "shop-off" not in t:
            continue
        new = PAT.sub("", t)
        if new != t:
            io.open(p, "w", encoding="utf-8", newline="").write(new)
            n += 1
print("清掉 shop-off 樣式的頁面數：", n)
