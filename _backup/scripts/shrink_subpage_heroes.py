# -*- coding: utf-8 -*-
"""v40：子頁 hero 一律只留圖、高度砍半、文字全撤（僅首頁保留標題與文字）"""
import io, os, re, shutil, datetime

base = r'D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas'
bak = os.path.join(r'D:\_____325WWW______21站\infucoco.com\_backup',
                   'subpage-hero-' + datetime.datetime.now().strftime('%Y%m%d-%H%M%S'))
os.makedirs(bak, exist_ok=True)

targets = ['ai-prompts.html', 'all-atlas.html', 'ind-atlas.html', 'mgmt-atlas.html',
           'story-atlas.html', 'product-atlas.html', 'ai-resources.html']

for f in targets:
    p = os.path.join(base, f)
    s = io.open(p, encoding='utf-8').read()
    orig = s
    s = s.replace('<div class="hero">', '<div class="hero hero-clean">', 1)
    if s != orig:
        shutil.copy2(p, os.path.join(bak, f))
        io.open(p, 'w', encoding='utf-8', newline='').write(s)
        print('標記 hero-clean:', f)

# ai-prompts：把 pentries（資料庫導覽）與 hots（熱門搜尋）搬出 hero，留在圖下方
p = os.path.join(base, 'ai-prompts.html')
s = io.open(p, encoding='utf-8').read()
i = s.index('<div class="hero hero-clean">')
j = s.index('<div id="sections"')
hero = s[i:j]
def cut(seg, cls):
    k = seg.index('<div class="%s"' % cls)
    depth = 0
    for m in re.finditer(r'<div\b|</div>', seg[k:]):
        depth += 1 if m.group(0) == '<div' else -1
        if depth == 0:
            return seg[k:k + m.end()], seg[:k] + seg[k + m.end():]
    return '', seg
pent, hero2 = cut(hero, 'pentries')
hots, hero2 = cut(hero2, 'hots')
# hero2 收尾：保留 h1/p，補上結尾
if not hero2.rstrip().endswith('</div>'):
    hero2 = hero2.rstrip() + '\n</div>\n'
else:
    hero2 = hero2
s = s[:i] + hero2 + '\n' + pent + '\n' + hots + '\n</div>\n' + s[j:]
io.open(p, 'w', encoding='utf-8', newline='').write(s)
print('ai-prompts 導覽已搬出 hero')

css = os.path.join(base, 'infu-atlas.css')
block = u'''
/* ============ v40 · 子頁 hero：只留滿版圖、高度砍半、文字全撤（僅首頁保留文字） ============ */
html body .hero.hero-clean{
  height:clamp(170px,20vw,250px)!important;
  min-height:0!important;max-height:none!important;
  padding:0!important;margin:0 0 18px!important;
  background-size:cover!important;background-position:center 52%!important;
  display:block!important;overflow:hidden!important;border-radius:0!important;
}
html body .hero.hero-clean .eyebrow,
html body .hero.hero-clean>p,
html body .hero.hero-clean .hint,
html body .hero.hero-clean .stat,
html body .hero.hero-clean .nums,
html body .hero.hero-clean .hots{display:none!important}
html body .hero.hero-clean h1,
html body .hero.hero-clean h2{
  position:absolute!important;width:1px!important;height:1px!important;
  overflow:hidden!important;clip-path:inset(50%)!important;white-space:nowrap!important;
  border:0!important;padding:0!important;margin:-1px!important;
}
html body .hero.hero-clean::before,html body .hero.hero-clean::after{display:none!important}
html body .hero.hero-clean .pentries,
html body .hero.hero-clean .hots{margin:0!important}
@media(max-width:640px){
  html body .hero.hero-clean{height:clamp(140px,32vw,190px)!important;margin-bottom:12px!important}
}
'''
with io.open(css, 'a', encoding='utf-8') as fh:
    fh.write(block)
print('CSS v40 已追加')
