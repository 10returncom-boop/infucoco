# -*- coding: utf-8 -*-
"""把 index-v2.html 升為正式首頁：備份舊首頁 → 覆寫 index.html → index-v2 變成轉址頁"""
import io, os, re, shutil

ROOT = r'D:\_____325WWW______21站\infucoco.com'
BK = os.path.join(ROOT, '_backup', 'index-old-20261220.html')

v2 = io.open(os.path.join(ROOT, 'index-v2.html'), encoding='utf-8').read()

# 1) 備份舊首頁
shutil.copy2(os.path.join(ROOT, 'index.html'), BK)

TITLE = 'infucoco｜故事・遊戲・工具 × 5,320 條 AI 指令庫'
DESC = ('infucoco 文創數字的異想世界：睡前故事、療癒金句、七款小遊戲、文字工具，'
        '加上 100 主題 × 30 任務型態、5,320 條 AI 指令，一頁走完。')

s = v2

# 2) 移除 noindex 與其註解
s = re.sub(r'\n<!-- V2 預覽檔：[^>]*?-->\s*\n<meta name="robots" content="noindex,follow">', '', s)
s = re.sub(r'\n<meta name="robots" content="noindex[^>]*>', '', s)

# 3) canonical / hreflang / og:url 改指向根網域
s = s.replace('https://infucoco.com/index-v2', 'https://infucoco.com/')

# 4) title / description / og / twitter 文案
s = re.sub(r'<title>.*?</title>', '<title>%s</title>' % TITLE, s, count=1, flags=re.S)
s = re.sub(r'<meta name="description" content="[^"]*">',
           '<meta name="description" content="%s">' % DESC, s, count=1)
s = re.sub(r'<meta property="og:title" content="[^"]*">',
           '<meta property="og:title" content="%s">' % TITLE, s, count=1)
s = re.sub(r'<meta property="og:description" content="[^"]*">',
           '<meta property="og:description" content="%s">' % DESC, s, count=1)
s = re.sub(r'<meta property="og:image:alt" content="[^"]*">',
           '<meta property="og:image:alt" content="%s">' % TITLE, s, count=1)
s = re.sub(r'<meta name="twitter:title" content="[^"]*">',
           '<meta name="twitter:title" content="%s">' % TITLE, s, count=1)
s = re.sub(r'<meta name="twitter:description" content="[^"]*">',
           '<meta name="twitter:description" content="%s">' % DESC, s, count=1)

io.open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8', newline='').write(s)

# 5) index-v2.html 改成轉址頁
redir = '''<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<title>infucoco｜故事・遊戲・工具 × 5,320 條 AI 指令庫</title>
<meta name="description" content="%s">
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="https://infucoco.com/">
<meta http-equiv="refresh" content="0; url=./index.html">
<script>location.replace('./index.html'+location.search+location.hash);</script>
</head>
<body>
<p><a href="./index.html">infucoco 文創數字的異想世界</a></p>
</body>
</html>
''' % DESC
io.open(os.path.join(ROOT, 'index-v2.html'), 'w', encoding='utf-8', newline='').write(redir)
print('done: index.html 已由 V2 覆寫，舊首頁備份 → ' + BK)
