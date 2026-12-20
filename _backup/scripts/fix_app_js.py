# -*- coding: utf-8 -*-
"""修正 js/infucoco-app.js 內選單連結：改為依 script 位置推算的網站根，任何深度、file:// 皆可用"""
import io, re, os

p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "js", "infucoco-app.js")
t = io.open(p, encoding="utf-8").read()

if "const ROOT =" not in t:
    t = t.replace('"use strict";', '''"use strict";

/* 站台根目錄：不論頁面在哪一層、或用 file:// 開，都能正確組出連結 */
const ROOT = (function(){
  const s = document.currentScript || document.querySelector('script[src$="infucoco-app.js"]');
  return s ? s.src.replace(/[^/]*$/, "").replace(/js\\/$/, "") : "";
})();
''', 1)

targets = [
    "quotes.html", "stories.html", "game-hub/index.html", "quiz.html", "gallery.html",
    "stickers.html", "member.html", "about.html",
    "infucoco-iconlib/index.html", "infucoco-iconlib/emoji/index.html",
    "infucoco-iconlib/kaomoji/index.html", "infucoco-iconlib/blank/index.html",
    "infucoco-iconlib/font/index.html", "infucoco-iconlib/text-tools/index.html",
]
n = 0
for target in targets:
    old = 'href="%s"' % target
    new = 'href="${ROOT}%s"' % target
    if old in t:
        t = t.replace(old, new)
        n += 1

io.open(p, "w", encoding="utf-8", newline="").write(t)
print("已改寫 %d 條選單連結，ROOT 注入：%s" % (n, "const ROOT =" in t))
