# -*- coding: utf-8 -*-
"""把有內容但缺 H1 的頁面：將第一個 .section-title 內的 h2 升級為 h1（樣式由 .section-title 控制，外觀不變）"""
import io, os, re

ROOT = r'D:\_____325WWW______21站\infucoco.com'
FILES = ['quotes.html', 'stories.html', 'stickers.html', 'member.html', 'quiz.html', 'gallery.html']

for fn in FILES:
    p = os.path.join(ROOT, fn)
    s = io.open(p, encoding='utf-8').read()
    if re.search(r'<h1[\s>]', s, re.I):
        print('%-16s 已有 h1，略過' % fn)
        continue
    m = re.search(r'(<div class="section-title"[^>]*>\s*)<h2(\s[^>]*)?>(.*?)</h2>', s, re.S)
    if not m:
        print('%-16s 找不到 section-title+h2' % fn)
        continue
    new = m.group(1) + '<h1%s>%s</h1>' % (m.group(2) or '', m.group(3))
    s = s[:m.start()] + new + s[m.end():]
    io.open(p, 'w', encoding='utf-8', newline='').write(s)
    print('%-16s h2 → h1  OK  (%s)' % (fn, re.sub(r'<[^>]+>', '', m.group(3)).strip()[:24]))
