# -*- coding: utf-8 -*-
"""模擬 file:// 開啟：把每頁的相對連結／資產逐一對應到磁碟，檢查是否存在"""
import os, re, io, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
PAGES = [
    "index.html", "index-v2.html", "404.html", "about.html", "member.html", "gallery.html",
    "stories.html", "fable-bridge-stars.html", "fable-cosmic-cafe.html", "fable-fireworks.html",
    "fable-library-stars.html", "fable-rain-umbrella.html", "fable-star-seed.html",
    "hide-and-seek.html", "puppy-cuddle.html", "star-blanket.html", "welcome-home.html",
    "play.html", "quiz.html", "stickers.html", "quotes.html", "sitemap.html",
    "game-hub/index.html", "game-hub/about-infucoco遊戲追追追-brand.html",
    "infucoco-iconlib/index.html", "infucoco-iconlib/404.html",
    "ai-prompt-atlas/index.html", "ai-prompt-atlas/ai-prompts.html",
    "ai-prompt-atlas/ai-prompt-atlas.html", "ai-prompt-atlas/story-atlas.html",
    "ai-prompt-atlas/product-atlas.html", "ai-prompt-atlas/mgmt-atlas.html",
    "ai-prompt-atlas/ind-atlas.html", "ai-prompt-atlas/all-atlas.html",
    "ai-prompt-atlas/ai-resources.html", "ai-prompt-atlas/404.html",
    "shop.html", "shop/index.html",
]
ATTR = re.compile(r'\b(?:href|src|poster|data-src|data-bg)="([^"]+)"')

total = bad = 0
report = []
for page in PAGES:
    p = os.path.join(ROOT, page)
    if not os.path.exists(p):
        report.append(("missing-page", page, ""))
        continue
    base = os.path.dirname(p)
    text = io.open(p, encoding="utf-8", errors="ignore").read()
    for u in set(ATTR.findall(text)):
        if u.startswith(("http://", "https://", "//", "#", "mailto:", "tel:", "data:", "javascript:")):
            continue
        clean = u.split("#")[0].split("?")[0]
        if not clean:
            continue
        target = os.path.normpath(os.path.join(base, clean.replace("/", os.sep)))
        total += 1
        if not os.path.isfile(target):
            bad += 1
            report.append((page, u, target))

print("檢查 %d 筆相對連結／資產，缺檔 %d 筆" % (total, bad))
for r in report[:25]:
    print("  ✗", r[0], "->", r[1], "|", os.path.relpath(r[2], ROOT) if r[2] else "")

