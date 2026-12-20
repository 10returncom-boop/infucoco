# -*- coding: utf-8 -*-
"""為 ai-prompt-atlas 各頁補 JSON-LD（首頁 WebSite，其餘 CollectionPage + BreadcrumbList）"""
import io, os, re, json

ROOT = r'D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas'
PAGES = ['index.html', 'ai-prompt-atlas.html', 'ai-prompts.html', 'ai-resources.html', 'all-atlas.html',
         'ind-atlas.html', 'mgmt-atlas.html', 'product-atlas.html', 'story-atlas.html']

def txt(s, pat):
    m = re.search(pat, s, re.S | re.I)
    return re.sub(r'\s+', ' ', m.group(1)).strip() if m else ''

for fn in PAGES:
    p = os.path.join(ROOT, fn)
    s = io.open(p, encoding='utf-8').read()
    if 'application/ld+json' in s:
        print('%-26s 已有 JSON-LD，略過' % fn); continue
    title = txt(s, r'<title[^>]*>(.*?)</title>')
    desc = txt(s, r'<meta name="description" content="([^"]*)"')
    url = txt(s, r'<link rel="canonical" href="([^"]+)"') or 'https://infucoco.com/ai-prompt-atlas/'
    base = 'https://infucoco.com/ai-prompt-atlas/'
    website = {"@type": "WebSite", "name": "infucoco AI 指令庫", "url": base,
               "inLanguage": "zh-Hant", "publisher": {"@type": "Organization", "name": "infucoco",
               "url": "https://infucoco.com/"}}
    if fn == 'index.html':
        data = {"@context": "https://schema.org", "@type": "WebSite", "name": "infucoco AI 指令庫",
                "alternateName": title, "url": base, "description": desc, "inLanguage": "zh-Hant",
                "publisher": {"@type": "Organization", "name": "infucoco", "url": "https://infucoco.com/"}}
    else:
        data = {"@context": "https://schema.org", "@type": "CollectionPage", "name": title,
                "headline": title, "description": desc, "url": url, "inLanguage": "zh-Hant",
                "isPartOf": website,
                "breadcrumb": {"@type": "BreadcrumbList", "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "首頁", "item": "https://infucoco.com/"},
                    {"@type": "ListItem", "position": 2, "name": "AI 指令庫", "item": base},
                    {"@type": "ListItem", "position": 3, "name": title, "item": url}]}}
    block = '\n<script type="application/ld+json">\n' + json.dumps(data, ensure_ascii=False, indent=1) + '\n</script>\n'
    s = s.replace('</head>', block + '</head>', 1)
    io.open(p, 'w', encoding='utf-8', newline='').write(s)
    print('%-26s + JSON-LD (%s)' % (fn, data['@type']))
