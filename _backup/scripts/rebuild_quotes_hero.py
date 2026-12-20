# -*- coding: utf-8 -*-
"""重建 quotes.html：滿版 hero 圖 + 今日金句 + 金句牆 + 分頁"""
import io, os, shutil, datetime

root = r'D:\_____325WWW______21站\infucoco.com'
p = os.path.join(root, 'quotes.html')
bak = os.path.join(root, '_backup', 'quotes-before-hero-' + datetime.datetime.now().strftime('%Y%m%d-%H%M%S') + '.html')
shutil.copy2(p, bak)

QUOTES = [
    ("今天不用很努力，先把自己好好放著。", "日常"),
    ("有些日子只適合發呆，那也是一種前進。", "日常"),
    ("你已經撐過很多個沒人看見的晚上。", "陪伴"),
    ("慢慢來，路不會因為你走得慢就消失。", "陪伴"),
    ("不是每件事都要有答案，有些只需要時間。", "時間"),
    ("疲倦的時候，先把自己當成需要照顧的人。", "陪伴"),
    ("你不需要每天堅強，偶爾柔軟也很漂亮。", "溫柔"),
    ("心情不好的日子，就先喜歡今天的月亮。", "日常"),
    ("走得慢的人，才看得見路邊的花。", "時間"),
    ("今天少做一點，明天多一點力氣。", "日常"),
    ("你正在長成自己的樣子，不用跟誰一樣。", "成長"),
    ("有些難過不用急著好，它會自己慢慢退。", "時間"),
    ("把話說小一點，把自己抱緊一點。", "溫柔"),
    ("世界很大，但你只需要今天這一格。", "日常"),
    ("你不是不夠好，你只是累了。", "陪伴"),
    ("晚上睡不著，就當成世界多送你幾個小時。", "時間"),
    ("喜歡的事做得慢，也是喜歡。", "溫柔"),
    ("不用解釋自己，懂的人自然會留下。", "關係"),
    ("有些道別不是結束，是讓彼此都好過。", "關係"),
    ("你值得被好好對待，包括被自己。", "溫柔"),
    ("日子會有霧，但霧散了路還在。", "時間"),
    ("做不完的清單，就先留給明天的自己。", "日常"),
    ("允許自己普通，普通也很難得。", "成長"),
    ("不是所有情緒都要處理，有些只要陪著。", "陪伴"),
    ("你現在的樣子，已經夠值得被喜歡。", "溫柔"),
    ("天氣轉涼，記得也對自己溫柔一點。", "日常"),
    ("傷口在癒合的時候，才會開始癢。", "時間"),
    ("今天只要活得像自己，就算成功。", "成長"),
    ("想哭就哭，眼淚也是很誠實的東西。", "溫柔"),
    ("把別人的期待放下一點，肩膀就輕了。", "關係"),
]

cards = "\n".join(
    '        <article class="card-b q-card"><span class="tag">%s</span><p>「%s」</p></article>' % (tag, text)
    for text, tag in QUOTES
)

new_body = '''<body data-page="quotes">
<h1 class="sr-only">infucoco 心靈金句｜每天一句剛剛好的療癒文字，不喊加油、只陪你</h1>

<header class="site-header"><div class="header-inner">
<a href="https://infucoco.com/" class="logo" aria-label="infucoco 首頁"><span class="rip">i</span><span class="rip">n</span><span class="rip">f</span><span class="rip">u</span><span class="rip">c</span><span class="rip">o</span><span class="rip">c</span><span class="rip">o</span><small>文創數字的異想世界</small></a>
<nav class="nav-links"> <a href="./index.html">首頁</a><a href="infucoco-iconlib/index.html">工具</a><span class="nav-dd"><button type="button" class="nav-dd-btn" aria-haspopup="true" aria-expanded="false">數位週邊<span class="nav-dd-arrow">▾</span><span class="nav-dd"><button type="button" class="nav-dd-btn" aria-haspopup="true" aria-expanded="false">infu百寶箱<span class="nav-dd-arrow">▾</span></button><div class="nav-dd-panel"><a href="quotes.html" class="active">金句</a><a href="quiz.html">心靈療癒</a><a href="stories.html">故事</a></div></span><a href="game-hub/index.html">遊戲</a></button><div class="nav-dd-panel"><a href="stickers.html">數位商品</a></div></span><a href="member.html">會員</a><a href="about.html">關於</a> </nav>
</div></header>

<section class="q-hero">
  <img class="q-hero__bg" src="assets/webp/infucoco_night_redapple_house_stand.webp" alt="夜裡的紅蘋果小屋，窗內透出暖光，infucoco 角色站在門前">
  <div class="q-hero__veil" aria-hidden="true"></div>
  <div class="q-hero__inner">
    <p class="q-hero__kicker">每日一句 · 心靈金句</p>
    <h2 class="q-hero__title">不喊加油，<span class="hl">只陪你</span></h2>
    <p class="q-hero__lead">三十句剛剛好的話，短到能記住，軟到能撐住一天。想換一句就按一下，不必有理由。</p>
    <div class="q-hero__today">
      <span class="q-hero__label">今天的句子</span>
      <p id="q-today">「今天不用很努力，先把自己好好放著。」</p>
    </div>
    <div id="q-main" class="q-hero__main"></div>
  </div>
</section>

<section class="skew-sec" style="padding-top:72px">
<div class="container">
  <div class="section-title"><span class="sec-no">金句牆</span><h2>三十句<span class="rl">慢慢讀</span></h2><p class="lead">一次 15 句，翻頁看下一批。</p></div>
  <div class="q-wall" id="q-list">
%s
  </div>
  <nav class="quote-pager" id="q-pager" aria-label="金句分頁"></nav>
</div>
</section>

''' % cards

html = io.open(p, encoding='utf-8').read()
i = html.index('<body data-page="quotes">')
j = html.index('<section class="skew-sec" style="padding-top:110px">')  # 繼續探索
html = html[:i] + new_body + html[j:]
io.open(p, 'w', encoding='utf-8', newline='').write(html)
print('完成', os.path.getsize(p), '備份:', bak)

css = os.path.join(root, 'css', 'main.css')
block = u'''
/* ===== 金句頁滿版 HERO ===== */
.q-hero{position:relative;min-height:min(80vh,620px);display:flex;align-items:center;justify-content:center;overflow:hidden;isolation:isolate;background:#141018}
.q-hero__bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 42%;z-index:0}
.q-hero__veil{position:absolute;inset:0;z-index:1;background:
  radial-gradient(ellipse 78% 72% at 50% 46%, rgba(14,11,18,.62) 0%, rgba(14,11,18,.42) 48%, rgba(14,11,18,.20) 76%, rgba(14,11,18,.34) 100%),
  linear-gradient(180deg, rgba(14,11,18,.62) 0%, rgba(14,11,18,.18) 36%, rgba(14,11,18,.30) 72%, rgba(14,11,18,.72) 100%)}
.q-hero__inner{position:relative;z-index:2;width:100%;max-width:940px;padding:96px 24px 80px;text-align:center;color:#fff}
.q-hero__kicker{display:inline-block;margin:0 0 18px;padding:6px 16px;border-radius:999px;font-size:.76rem;letter-spacing:.16em;color:#FFEBD2;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.28);backdrop-filter:blur(8px)}
.q-hero__title{font-family:'Noto Serif TC','Songti TC','PMingLiU',serif;font-size:clamp(2rem,5.2vw,3.6rem);font-weight:900;line-height:1.24;margin:0 0 18px;color:#fff;text-shadow:0 4px 26px rgba(0,0,0,.55)}
.q-hero__title .hl{color:#FFD79A;text-shadow:0 4px 26px rgba(227,107,0,.55),0 2px 4px rgba(0,0,0,.5)}
.q-hero__lead{max-width:640px;margin:0 auto 26px;font-size:clamp(.92rem,1.2vw,1.05rem);line-height:2;color:rgba(255,255,255,.88);text-shadow:0 2px 12px rgba(0,0,0,.6)}
.q-hero__today{max-width:660px;margin:0 auto;padding:24px 26px;border-radius:20px;background:rgba(255,253,248,.93);border:1px solid rgba(255,255,255,.5);box-shadow:0 22px 60px rgba(0,0,0,.38),inset 0 1px 0 rgba(255,255,255,.7);backdrop-filter:blur(10px)}
.q-hero__label{display:block;font-size:.72rem;letter-spacing:.2em;color:#A8752A;margin-bottom:10px}
.q-hero__today p#q-today{margin:0;font-family:'Noto Serif TC','Songti TC','PMingLiU',serif;font-size:clamp(1.1rem,2.2vw,1.5rem);line-height:1.9;color:#241F19;font-weight:700}
.q-hero__main{margin-top:6px}
.q-hero__main .btn-row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px!important}
/* 金句牆 */
.q-wall{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:24px}
.q-card{position:relative;display:flex;flex-direction:column;gap:10px;padding:24px 22px 22px;border-radius:18px;background:var(--card,#fff);border:1px solid var(--line,rgba(28,26,21,.12));box-shadow:0 10px 28px rgba(24,21,16,.07);overflow:visible;min-height:132px}
.q-card .tag{align-self:flex-start;font-size:.7rem;padding:3px 11px;border-radius:999px;background:var(--paper2,#F7E8FF);color:#6B4E9E;border:1px solid rgba(107,78,158,.16)}
.q-card p{margin:0;font-family:'Noto Serif TC','Songti TC','PMingLiU',serif;font-size:1.02rem;line-height:1.95;color:#2A251E;font-weight:600}
.q-card img,.q-card .ovl{display:none}
@media(max-width:900px){.q-wall{grid-template-columns:repeat(2,1fr)}}
@media(max-width:640px){
  .q-hero{min-height:78vh}
  .q-hero__inner{padding:76px 18px 60px}
  .q-hero__today{padding:20px 18px;border-radius:16px}
  .q-wall{grid-template-columns:1fr;gap:12px}
}
'''
with io.open(css, 'a', encoding='utf-8') as f:
    f.write(block)
print('CSS 已追加')
