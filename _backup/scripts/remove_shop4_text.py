# -*- coding: utf-8 -*-
"""清掉商店移除後殘留的文案（周邊／選物）"""
import os, io

ROOT = r"D:\_____325WWW______21站\infucoco.com"
REPL = [
    ("故事 × 金句 × 遊戲 × 心靈療癒 × 數位商品 × 周邊。", "故事 × 金句 × 遊戲 × 心靈療癒 × 數位商品。"),
    ("還有可以直接帶走的貼圖與周邊。", "還有可以直接帶走的貼圖與插畫。"),
    ("數位貼圖、限量周邊與療癒插畫，把 infucoco 放進日常。", "數位貼圖與療癒插畫，把 infucoco 放進日常。"),
    ("限量周邊預購優先與獨家療癒插畫", "獨家療癒插畫優先下載"),
    ("數位商品與周邊，則把這些角落帶進日常的桌面、貼圖與手機。", "數位商品，則把這些角落帶進日常的桌面、貼圖與手機。"),
    ("AI 指令庫與選物，一次看清所有入口。", "AI 指令庫與數位商品，一次看清所有入口。"),
]

n = 0
for base, dirs, files in os.walk(ROOT):
    dirs[:] = [d for d in dirs if d not in {"_backup", ".git", "node_modules", ".wrangler"}]
    for fn in files:
        if not fn.endswith(".html"):
            continue
        p = os.path.join(base, fn)
        t = io.open(p, encoding="utf-8", errors="ignore").read()
        new = t
        for a, b in REPL:
            new = new.replace(a, b)
        if new != t:
            io.open(p, "w", encoding="utf-8", newline="").write(new)
            n += 1
print("更新文案的頁面數：", n)
