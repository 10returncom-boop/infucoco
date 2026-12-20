# -*- coding: utf-8 -*-
"""首頁 hero 改用 all-atlas 版（.hero + 滿版春日圖），移除 ix-hero / ix-stats"""
import io, os, shutil, datetime

base = r'D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas'
p = os.path.join(base, 'index.html')
bak = os.path.join(r'D:\_____325WWW______21站\infucoco.com\_backup',
                   'index-before-allatlas-hero-' + datetime.datetime.now().strftime('%Y%m%d-%H%M%S') + '.html')
shutil.copy2(p, bak)

html = io.open(p, encoding='utf-8').read()
start = html.index('<section class="ix-hero"')
end = html.index('<div id="sections"></div>')
print('替換長度:', end - start)

new = '''<div class="hero hero-home">
      <h1>八個資料庫，<span>一張索引看完</span></h1>
      <p>主題指令庫 3,000 ＋ 指令大全 1,300 ＋ 創作包 100 ＋ 商機包 110 ＋ 五管包 250 ＋ 產業包 240 ＋ 社群包 322 ＋ 資源庫 320 ＝ 5,320 條。全部標註 DDC 杜威分類，變數是複選膠囊，填完就能複製完整指令。</p>
      <div class="hots" id="hots">
        <span class="hotlb">熱門搜尋</span>
        <button class="hot" data-q="品牌定位">品牌定位</button>
        <button class="hot" data-q="SEO">SEO</button>
        <button class="hot" data-q="簡報">簡報</button>
        <button class="hot" data-q="預算">預算</button>
        <button class="hot" data-q="法規">法規</button>
        <button class="hot" data-q="自動化">自動化</button>
        <button class="hot" data-q="KPI">KPI</button>
        <button class="hot" data-q="教育訓練">教育訓練</button>
        <button class="hot" data-q="遷移">遷移</button>
        <button class="hot" data-q="風險">風險</button>
      </div>
    </div>
    '''
html = html[:start] + new + html[end:]
io.open(p, 'w', encoding='utf-8', newline='').write(html)
print('完成，大小:', os.path.getsize(p))
print('備份:', bak)
