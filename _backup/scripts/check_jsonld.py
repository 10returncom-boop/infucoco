# -*- coding: utf-8 -*-
import json, re, io, glob, os
os.chdir(r'D:\_____325WWW______21站\infucoco.com')
bad = 0
checked = 0
for f in glob.glob('**/*.html', recursive=True):
    if f.startswith('_backup') or f.startswith('.git'):
        continue
    s = io.open(f, encoding='utf-8', errors='ignore').read()
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        checked += 1
        try:
            json.loads(m.group(1))
        except Exception as e:
            print('BAD', f, e)
            bad += 1
print('檢查 JSON-LD 區塊：%d，錯誤：%d' % (checked, bad))
