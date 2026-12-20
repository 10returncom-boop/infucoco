# -*- coding: utf-8 -*-
"""上線前總檢查：sitemap 對檔、站內連結、資產、meta、robots、IndexNow 金鑰"""
import io, os, re, sys, xml.etree.ElementTree as ET
from urllib.parse import unquote

ROOT = r'D:\_____325WWW______21站\infucoco.com'
SITE = 'https://infucoco.com'
LIVE_DIRS = ['ai-prompt-atlas', 'game-hub', 'infucoco-iconlib']

fails, warns = [], []

def rel(p):
    return os.path.relpath(p, ROOT).replace('\\', '/')

# ---------- 1. sitemap 對檔 ----------
sm_path = os.path.join(ROOT, 'sitemap.xml')
xml_ok = True
try:
    tree = ET.parse(sm_path)
except Exception as e:
    xml_ok = False
    fails.append('sitemap.xml 不是合法 XML：%s' % e)
locs = []
if xml_ok:
    ns = '{http://www.sitemaps.org/schemas/sitemap/0.9}'
    locs = [e.text.strip() for e in tree.getroot().iter(ns + 'loc')]

def url_to_file(u):
    p = unquote(u.replace(SITE, '')).strip('/')
    if not p:
        return os.path.join(ROOT, 'index.html')
    cand = os.path.join(ROOT, p.replace('/', os.sep))
    if os.path.isfile(cand):
        return cand
    if os.path.isfile(cand + '.html'):
        return cand + '.html'
    if os.path.isfile(os.path.join(cand, 'index.html')):
        return os.path.join(cand, 'index.html')
    return None

missing_sm = [u for u in locs if not url_to_file(u)]
for u in missing_sm[:10]:
    fails.append('sitemap 指向不存在的頁面：%s' % u)

dups = len(locs) != len(set(locs))
if dups:
    fails.append('sitemap 有重複 URL')

# ---------- 2. 掃頁面 ----------
pages = []
for f in sorted(os.listdir(ROOT)):
    if f.endswith('.html'):
        pages.append(os.path.join(ROOT, f))
for d in LIVE_DIRS:
    dp = os.path.join(ROOT, d)
    if os.path.isdir(dp):
        for f in sorted(os.listdir(dp)):
            if f.endswith('.html'):
                pages.append(os.path.join(dp, f))

bad_links = []
missing_alt = []
no_canon = []
bad_canon = []
no_viewport = []
no_lang = []
noindex_pages = []
abs_paths = []
placeholders = []
h1_bad = []
og_missing_file = []

for p in pages:
    s = io.open(p, encoding='utf-8', errors='ignore').read()
    base = os.path.dirname(p)
    # 連結與資產
    for m in re.finditer(r'(?:href|src)="([^"]+)"', s, re.I):
        u = m.group(1).split('#')[0].split('?')[0]
        if not u or u.startswith(('cdn-cgi', "'+")) or ("'+" in u) or u.startswith(('http://', 'https://', '//', 'mailto:', 'tel:', 'data:', 'javascript:')):
            continue
        target = os.path.normpath(os.path.join(base, u.replace('/', os.sep)))
        if not os.path.exists(target):
            bad_links.append('%s → %s' % (rel(p), u))
    # 圖片 alt
    for img in re.findall(r'<img\b[^>]*>', s, re.I):
        if not re.search(r'\balt=', img, re.I):
            missing_alt.append(rel(p))
            break
    # canonical
    m = re.search(r'rel="canonical" href="([^"]+)"', s)
    if not m:
        if 'noindex' not in s:
            no_canon.append(rel(p))
    else:
        if not m.group(1).startswith(SITE):
            bad_canon.append('%s → %s' % (rel(p), m.group(1)))
    if 'name="viewport"' not in s:
        no_viewport.append(rel(p))
    if not re.search(r'<html[^>]+lang="zh-Hant', s):
        no_lang.append(rel(p))
    if re.search(r'name="robots"[^>]*noindex', s) and 'index-v2' not in p and 'index_old' not in p and '404' not in p:
        noindex_pages.append(rel(p))
    if re.search(r'(?:href|src)="(?:file://|[A-Za-z]:\\)', s):
        abs_paths.append(rel(p))
    if 'YOUR_' in s:
        placeholders.append(rel(p))
    if len(re.findall(r'<h1[\s>]', s, re.I)) == 0 and '404' not in p:
        h1_bad.append(rel(p))
    m = re.search(r'property="og:image" content="([^"]+)"', s)
    if m:
        u = m.group(1).replace(SITE + '/', '')
        if not os.path.exists(os.path.join(ROOT, u.replace('/', os.sep))):
            og_missing_file.append('%s → %s' % (rel(p), u))

for x in sorted(set(bad_links))[:15]:
    fails.append('壞連結：' + x)
if len(bad_links) > 15:
    fails.append('…另有 %d 個壞連結' % (len(bad_links) - 15))
for x in missing_alt:
    warns.append('圖片缺 alt：' + x)
for x in no_canon:
    warns.append('缺 canonical：' + x)
for x in bad_canon:
    fails.append('canonical 指到非本站：' + x)
for x in no_viewport:
    fails.append('缺 viewport：' + x)
for x in no_lang:
    warns.append('html lang 非 zh-Hant：' + x)
for x in noindex_pages:
    fails.append('不該有的 noindex：' + x)
for x in abs_paths:
    fails.append('頁面含本機絕對路徑：' + x)
for x in placeholders:
    warns.append('殘留 YOUR_ 佔位字串：' + x)
for x in h1_bad:
    fails.append('缺 H1：' + x)
for x in og_missing_file:
    fails.append('og:image 檔案不存在：' + x)

# ---------- 3. robots / 金鑰 ----------
rb = io.open(os.path.join(ROOT, 'robots.txt'), encoding='utf-8').read()
if 'Sitemap:' not in rb:
    fails.append('robots.txt 沒有 Sitemap:')
if 'Disallow: /' in rb.replace('Disallow: /\n', '') and 'Allow: /' not in rb:
    warns.append('robots.txt 可能封鎖全站')

keyname = 'infucoco2026seo8f3a9b1c.txt'
kp = os.path.join(ROOT, keyname)
if not os.path.exists(kp):
    fails.append('IndexNow 金鑰檔不存在：' + keyname)
else:
    if io.open(kp, encoding='utf-8').read().strip() != 'infucoco2026seo8f3a9b1c':
        fails.append('IndexNow 金鑰檔內容不符')

# ---------- 4. 摘要 ----------
print('=' * 56)
print('上線前總檢查')
print('=' * 56)
print('掃描頁面：%d 頁｜sitemap URL：%d 筆' % (len(pages), len(locs)))
print('站內連結檢查：%d 個｜圖片 alt 缺漏：%d 頁' % (sum(1 for p in pages for _ in re.finditer(r'(?:href|src)="', io.open(p, encoding="utf-8", errors="ignore").read())), len(missing_alt)))
print('-' * 56)
if fails:
    print('❌ 阻擋項 %d：' % len(fails))
    for f in fails:
        print('   • ' + f)
else:
    print('✅ 阻擋項：0（可以上線）')
if warns:
    print('⚠️  提醒 %d：' % len(warns))
    for w in warns[:12]:
        print('   • ' + w)
else:
    print('✅ 提醒：0')
sys.exit(1 if fails else 0)

