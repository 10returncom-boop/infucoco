# -*- coding: utf-8 -*-
"""atlas 站頭 logo 重做：>_ 終端機字改成紙感索引徽章（三條索引線），字標改襯線、去漸層"""
import io, os, glob, shutil, datetime, re

base = r'D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas'
bakdir = os.path.join(r'D:\_____325WWW______21站\infucoco.com\_backup',
                      'atlas-logo-' + datetime.datetime.now().strftime('%Y%m%d-%H%M%S'))
os.makedirs(bakdir, exist_ok=True)

SVG = ('<div class="mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true">'
       '<rect x="4" y="5.2" width="13" height="2.5" rx="1.25" fill="currentColor"/>'
       '<rect x="4" y="10.75" width="16" height="2.5" rx="1.25" fill="currentColor" opacity=".5"/>'
       '<rect x="4" y="16.3" width="9" height="2.5" rx="1.25" fill="url(#atlasGrad)"/>'
       '<defs><linearGradient id="atlasGrad" x1="4" y1="0" x2="13" y2="0" gradientUnits="userSpaceOnUse">'
       '<stop stop-color="#E36B00"/><stop offset="1" stop-color="#C2539A"/></linearGradient></defs></svg></div>')

n = 0
for f in sorted(glob.glob(os.path.join(base, '*.html'))):
    s = io.open(f, encoding='utf-8').read()
    orig = s
    s = re.sub(r'<div class="mark">\s*&gt;_\s*</div>', SVG, s)
    s = re.sub(r'<span class="mark">\s*&gt;_\s*</span>', SVG.replace('div class="mark"', 'span class="mark"'), s)
    s = s.replace('<div class="sub">PROMPT ATLAS</div>', '<div class="sub">PROMPT ATLAS · 5,320</div>')
    if s != orig:
        shutil.copy2(f, os.path.join(bakdir, os.path.basename(f)))
        io.open(f, 'w', encoding='utf-8', newline='').write(s)
        n += 1
print('改動頁面:', n, '備份:', bakdir)

css = os.path.join(base, 'infu-atlas.css')
block = u'''
/* ============ v37 · 站頭 LOGO 重做：紙感索引徽章＋襯線字標（去終端機味、去漸層字） ============ */
.header .logo,html body .logo{align-items:center!important;gap:10px!important}
html body .logo .mark{
  width:34px!important;height:34px!important;border-radius:11px!important;
  background:#FFFDF8!important;background-image:none!important;
  border:1px solid rgba(27,24,19,.16)!important;color:#1B1813!important;
  box-shadow:0 1px 0 #fff inset,0 6px 16px -10px rgba(27,24,19,.65),0 1px 2px rgba(27,24,19,.06)!important;
  display:flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;
  font-size:0!important;
}
html body .logo .mark svg{display:block;width:21px;height:21px}
html body .logo .nm{
  font-family:'Noto Serif TC','Songti TC','PMingLiU',serif!important;
  font-size:15.5px!important;font-weight:800!important;letter-spacing:.03em!important;
  color:#1B1813!important;line-height:1.15!important;
}
html body .logo .nm em{
  font-style:normal!important;font-weight:800!important;color:#1B1813!important;
  -webkit-text-fill-color:#1B1813!important;background:none!important;background-image:none!important;
}
html body .logo .sub{
  font-family:'Noto Sans TC',system-ui,sans-serif!important;
  font-size:9px!important;font-weight:600!important;letter-spacing:.28em!important;
  color:#A2968A!important;margin-top:3px!important;text-transform:uppercase!important;
}
/* 頁尾品牌徽章同步 */
footer.site .fbrand .mark,footer.site .logo .mark{
  background:#FFFDF8!important;background-image:none!important;border:1px solid rgba(27,24,19,.18)!important;
  color:#1B1813!important;box-shadow:none!important;
}
footer.site .fbrand .nm{font-family:'Noto Serif TC',serif!important;letter-spacing:.03em!important}
footer.site .fbrand .nm em{-webkit-text-fill-color:#FFF6E9!important;color:#FFF6E9!important;background:none!important}
@media(max-width:640px){
  html body .logo .mark{width:30px!important;height:30px!important;border-radius:10px!important}
  html body .logo .mark svg{width:18px;height:18px}
  html body .logo .nm{font-size:14px!important}
  html body .logo .sub{font-size:8.4px!important;letter-spacing:.22em!important}
}
'''
with io.open(css, 'a', encoding='utf-8') as f:
    f.write(block)
print('CSS 已追加')
