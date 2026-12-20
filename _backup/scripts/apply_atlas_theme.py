# -*- coding: utf-8 -*-
"""把 infu-atlas.css 掛進 atlas 全系列頁面，並在首頁 hero 加上 infucoco 風格的標籤列與數據條"""
import os, io, re

D = r"D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas"
LINK = '<link rel="stylesheet" href="./infu-atlas.css">\n'

n = 0
for fn in os.listdir(D):
    if not fn.endswith(".html"):
        continue
    p = os.path.join(D, fn)
    t = io.open(p, encoding="utf-8", errors="ignore").read()
    if "infu-atlas.css" in t:
        continue
    if "</head>" in t:
        t = t.replace("</head>", LINK + "</head>", 1)
    else:
        continue
    io.open(p, "w", encoding="utf-8", newline="").write(t)
    n += 1

# 首頁 hero 加上標籤列與數據條
p = os.path.join(D, "index.html")
t = io.open(p, encoding="utf-8").read()
if "infu-pills" not in t:
    pills = ('<div class="infu-pills">'
             '<span class="infu-pill"><b>INFUCOCO</b>・整合版</span>'
             '<span class="infu-pill">100 主題 × 30 任務型態</span>'
             '<span class="infu-pill">5,320 條已上線</span>'
             '</div>\n')
    t = t.replace('<div class="hero">\n<h1>', '<div class="hero">\n' + pills + '<h1>', 1)

    stats = ('<div class="infu-stats">'
             '<div><b>5,320</b><span>條指令</span></div>'
             '<div><b>100</b><span>個主題</span></div>'
             '<div><b>30</b><span>種任務型態</span></div>'
             '<div><b>10</b><span>DDC 大類</span></div>'
             '</div>\n')
    t = t.replace('</div>\n<div id="sections">', stats + '</div>\n<div id="sections">', 1)
    io.open(p, "w", encoding="utf-8", newline="").write(t)
    print("首頁 hero 已加入標籤列與數據條")

print("已掛載主題 CSS 的頁面數：", n)
