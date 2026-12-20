# -*- coding: utf-8 -*-
"""把 atlas 首頁 hero 換成全新版型（目錄扉頁式），保留 #hots / #sections 功能"""
import io, os, re, shutil, datetime

base = r'D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas'
p = os.path.join(base, 'index.html')
stamp = datetime.datetime.now().strftime('%Y%m%d-%H%M%S')
bak = os.path.join(r'D:\_____325WWW______21站\infucoco.com\_backup', f'index-hero-backup-{stamp}.html')
shutil.copy2(p, bak)

html = io.open(p, encoding='utf-8').read()

start_marker = '<div class="hero hero-index">'
end_marker = '<div id="sections"></div>'
i = html.index(start_marker)
j = html.index(end_marker)
old = html[i:j]
print('舊 hero 長度:', len(old))

new = '''<section class="ix-hero" aria-labelledby="ixTitle">
      <div class="ix-hero__grid">
        <div class="ix-lead">
          <div class="ix-kicker"><i></i>PROMPT ATLAS ・ DDC 編目索引 ・ VOL.01</div>
          <h1 class="ix-title" id="ixTitle">AI 指令索引<span>5,320 條・每條都有杜威分類</span></h1>
          <p class="ix-dek">把提示詞當成基礎設施：統一編目、統一變數、統一輸出格式。<br>挑一個主題，勾幾個變數，直接複製完整指令。</p>
          <div class="ix-cta">
            <a class="ix-btn ix-btn--ink" href="#sections">開始挑指令</a>
            <a class="ix-btn ix-btn--ghost" href="./all-atlas.html">看全部 5,320 條</a>
          </div>
          <div class="ix-hots" id="hots">
            <span class="hotlb">熱門</span>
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

        <nav class="ix-index" aria-label="資料庫索引">
          <div class="ix-index__hd"><span>資料庫索引</span><span>條目</span></div>
          <a class="ix-row on" href="./index.html"><em>01</em><b>主題指令庫</b><span>3,000</span></a>
          <a class="ix-row" href="./ai-prompt-atlas.html"><em>02</em><b>指令大全</b><span>1,300</span></a>
          <a class="ix-row" href="./story-atlas.html"><em>03</em><b>創作指令包</b><span>100</span></a>
          <a class="ix-row" href="./product-atlas.html"><em>04</em><b>商機商品包</b><span>110</span></a>
          <a class="ix-row" href="./mgmt-atlas.html"><em>05</em><b>管理五管包</b><span>250</span></a>
          <a class="ix-row" href="./ind-atlas.html"><em>06</em><b>產業專業包</b><span>240</span></a>
          <a class="ix-row" href="./all-atlas.html#tab=soc"><em>07</em><b>社群製作包</b><span>322</span></a>
          <a class="ix-row" href="./ai-resources.html"><em>08</em><b>AI 資源庫</b><span>320</span></a>
          <a class="ix-row ix-row--sum" href="./all-atlas.html"><em>Σ</em><b>全部指令總清單</b><span>5,320</span></a>
        </nav>
      </div>
    </section>

    <section class="ix-stats" aria-label="站台數據">
      <div class="ix-stat"><b>5,320</b><span>條指令</span></div>
      <div class="ix-stat"><b>100</b><span>主題</span></div>
      <div class="ix-stat"><b>30</b><span>任務型態</span></div>
      <div class="ix-stat"><b>10</b><span>DDC 領域</span></div>
      <div class="ix-stat ix-stat--note"><b>0</b><span>需登入・需付費</span></div>
    </section>
    '''
html = html[:i] + new + html[j:]
io.open(p, 'w', encoding='utf-8', newline='').write(html)
print('新 hero 寫入完成；檔案大小:', os.path.getsize(p))
print('備份:', bak)
