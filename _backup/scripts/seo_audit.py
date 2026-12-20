# -*- coding: utf-8 -*-
"""上線前 SEO / 圖文 / 連結 稽核（只掃實際對外的頁面群）"""
import io, os, re, sys, json, html
from urllib.parse import urljoin

ROOT = r'D:\_____325WWW______21站\infucoco.com'
SITE = 'https://infucoco.com/'

def pages():
    out = []
    for f in sorted(os.listdir(ROOT)):
        if f.endswith('.html'):
            out.append(f)
    for d in ['ai-prompt-atlas', 'game-hub']:
        p = os.path.join(ROOT, d)
        if os.path.isdir(p):
            for f in sorted(os.listdir(p)):
                if f.endswith('.html'):
                    out.append(d + '/' + f)
    return out

def get(pat, s, flags=re.I | re.S):
    m = re.search(pat, s, flags)
    return m.group(1).strip() if m else ''

rows = []
titles = {}
descs = {}

for rel in pages():
    path = os.path.join(ROOT, rel.replace('/', os.sep))
    s = io.open(path, encoding='utf-8', errors='ignore').read()
    t = get(r'<title[^>]*>(.*?)</title>', s)
    d = get(r'<meta[^>]+name=["\']description["\'][^>]+content=["\'](.*?)["\']', s) or \
        get(r'<meta[^>]+content=["\'](.*?)["\'][^>]+name=["\']description["\']', s)
    h1 = len(re.findall(r'<h1[\s>]', s, re.I))
    canon = get(r'<link[^>]+rel=["\']canonical["\'][^>]+href=["\'](.*?)["\']', s)
    ogt = 'og:title' in s
    ogd = 'og:description' in s
    ogi = get(r'property=["\']og:image["\'][^>]+content=["\'](.*?)["\']', s)
    tw = 'name="twitter:card"' in s or "name='twitter:card'" in s
    lang = get(r'<html[^>]+lang=["\']([^"\']+)', s)
    jsonld = 'application/ld+json' in s
    ga = ('googletagmanager' in s) or ('gtag(' in s) or ('G-' in s and 'google-analytics' in s)
    noindex = re.search(r'name=["\']robots["\'][^>]+noindex', s, re.I) is not None
    imgs = re.findall(r'<img\b[^>]*>', s, re.I)
    noalt = [i for i in imgs if not re.search(r'\balt=', i, re.I)]
    # 內部連結（相對 / 根相對）
    badlinks = []
    for m in re.finditer(r'(?:href|src)=["\']([^"\']+)["\']', s, re.I):
        u = m.group(1)
        if u.startswith(('http://', 'https://', '//', '#', 'mailto:', 'tel:', 'data:', 'javascript:')):
            continue
        u0 = u.split('#')[0].split('?')[0]
        if not u0:
            continue
        target = os.path.normpath(os.path.join(os.path.dirname(path), u0.replace('/', os.sep)))
        if not os.path.exists(target):
            # 允許無副檔名的 clean URL 對應 .html
            if not os.path.exists(target + '.html') and not u0.endswith('/'):
                badlinks.append(u)
    rows.append(dict(page=rel, title=t, tlen=len(t), dlen=len(d), h1=h1, canon=canon,
                     ogt=ogt, ogd=ogd, ogi=bool(ogi), tw=tw, lang=lang, jsonld=jsonld,
                     ga=ga, noindex=noindex, imgs=len(imgs), noalt=len(noalt),
                     bad=len(badlinks), badlist=badlinks[:5]))
    titles.setdefault(t, []).append(rel)
    descs.setdefault(d, []).append(rel)

dupt = {k: v for k, v in titles.items() if k and len(v) > 1}
dupd = {k: v for k, v in descs.items() if k and len(v) > 1}

print('頁面數：%d' % len(rows))
def cnt(pred):
    return sum(1 for r in rows if pred(r))

print('  缺 title          : %d' % cnt(lambda r: not r['title']))
print('  title 過長(>60字) : %d' % cnt(lambda r: r['tlen'] > 60))
print('  缺 description    : %d' % cnt(lambda r: r['dlen'] == 0))
print('  desc 過短(<50)    : %d' % cnt(lambda r: 0 < r['dlen'] < 50))
print('  desc 過長(>160)   : %d' % cnt(lambda r: r['dlen'] > 160))
print('  h1 不是剛好 1 個  : %d' % cnt(lambda r: r['h1'] != 1))
print('  缺 canonical      : %d' % cnt(lambda r: not r['canon']))
print('  缺 og:title       : %d' % cnt(lambda r: not r['ogt']))
print('  缺 og:image       : %d' % cnt(lambda r: not r['ogi']))
print('  缺 twitter:card   : %d' % cnt(lambda r: not r['tw']))
print('  缺 JSON-LD        : %d' % cnt(lambda r: not r['jsonld']))
print('  缺 GA/gtag        : %d' % cnt(lambda r: not r['ga']))
print('  有 noindex        : %d' % cnt(lambda r: r['noindex']))
print('  lang 非 zh-Hant   : %d' % cnt(lambda r: r['lang'] not in ('zh-Hant', 'zh-Hant-TW', 'zh-TW')))
print('  有缺 alt 的圖     : %d 頁（合計 %d 張）' % (cnt(lambda r: r['noalt'] > 0), sum(r['noalt'] for r in rows)))
print('  有壞連結的頁      : %d 頁（合計 %d 個）' % (cnt(lambda r: r['bad'] > 0), sum(r['bad'] for r in rows)))
print('  title 重複        : %d 組' % len(dupt))
print('  description 重複  : %d 組' % len(dupd))

os.makedirs(os.path.join(ROOT, '_backup', 'seo-audit'), exist_ok=True)
out = os.path.join(ROOT, '_backup', 'seo-audit', 'audit.csv')
with io.open(out, 'w', encoding='utf-8-sig', newline='') as f:
    cols = ['page', 'title', 'tlen', 'dlen', 'h1', 'canon', 'ogt', 'ogd', 'ogi', 'tw', 'lang', 'jsonld', 'ga', 'noindex', 'imgs', 'noalt', 'bad']
    f.write(','.join(cols) + '\n')
    for r in rows:
        vals = []
        for c in cols:
            v = r[c]
            if isinstance(v, bool):
                v = 'Y' if v else ''
            v = str(v).replace(',', '，').replace('"', '＂')
            vals.append('"%s"' % v)
        f.write(','.join(vals) + '\n')
print('\n明細：' + out)

print('\n--- title 重複 ---')
for k, v in list(dupt.items())[:10]:
    print('  %s  ← %s' % (k[:40], ', '.join(v[:4])))
print('--- description 重複 ---')
for k, v in list(dupd.items())[:10]:
    print('  %s…  ← %s' % (k[:36], ', '.join(v[:4])))
print('--- 壞連結樣本 ---')
n = 0
for r in rows:
    for b in r['badlist']:
        print('  %-28s %s' % (r['page'], b))
        n += 1
        if n > 20:
            break
    if n > 20:
        break
