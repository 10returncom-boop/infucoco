# -*- coding: utf-8 -*-
"""上線前 SEO：把過短的 meta description 改寫成 70～100 字（含 og/twitter 同步）"""
import io, os, re

ROOT = r'D:\_____325WWW______21站\infucoco.com'

D = {
 'about.html': 'infucoco 是誰：一個把文字、插畫與小工具串成異想世界的台灣創作團隊。看創作理念、角色設定、內容授權與合作方式。',
 'gallery.html': 'infucoco 百寶箱圖庫：原創插畫、角色場景與節慶素材，依主題分類瀏覽，點開就能看大圖，適合當桌布、貼文配圖與卡片。',
 'member.html': '加入 infucoco 會員：收藏喜歡的故事與金句、保存測驗結果，新故事、新工具與限量素材上線時第一時間收到通知。',
 'quiz.html': '七款心靈療癒測驗：情緒溫度、壓力來源、內在角色與關係模式，五分鐘做完得到專屬解析，陪你把自己看得更清楚。',
 'quotes.html': 'infucoco 金句庫：每天一句剛剛好的話，不喊加油、不講大道理，只陪你待在今天的情緒裡，看完可一鍵複製分享。',
 'stories.html': 'infucoco 療癒故事與寓言：關於等待、道別、長大與被接住，睡前十分鐘讀一篇剛剛好，另有六首白話小詩可慢慢讀。',
 'stickers.html': 'infucoco 數位商品：原創貼圖組、手機桌布與插畫包，下載就能用，把異想世界的角色與場景帶進你的日常對話。',
 'ai-prompt-atlas/index.html': 'infucoco AI 指令庫首頁：5,320 條指令，分主題庫 3,000、指令大全 1,300、創作包、商機包、五管包、產業包與資源庫，全部標註 DDC 分類。',
 'ai-prompt-atlas/ai-prompt-atlas.html': 'AI 指令大全 1,300 條：行銷、文案、營運、財務、設計與研究，每條都寫清使用情境、變數與輸出格式，複製就能改用。',
 'ai-prompt-atlas/ai-prompts.html': '主題指令庫：100 個主題 × 30 種任務型態，依 DDC 杜威分類編目，選好任務型態、填完變數，就能產出一段完整可用的指令。',
 'ai-prompt-atlas/ai-resources.html': 'AI 資源庫 320 筆：模型、工具、教學與範本清單，附用途、費用與上手難度，幫你在工具海裡少走冤枉路。',
 'ai-prompt-atlas/all-atlas.html': '全部指令總清單 5,320 條：八個資料庫合併檢索，可用 DDC、難度、變數與收藏篩選，勾選多條還能組成工作流一次匯出。',
 'ai-prompt-atlas/ind-atlas.html': '產業專業包 240 條：製造、醫療、金融、零售、教育等垂直產業的專業指令，直接對應部門任務、法規情境與查核重點。',
 'ai-prompt-atlas/mgmt-atlas.html': '管理五管包 250 條：生產、行銷、人資、研發、財務五大管理職能的指令範本，涵蓋會議、績效、預算與流程改善。',
 'ai-prompt-atlas/product-atlas.html': '商機商品包 110 條：選品、商品頁、定價、廣告與客服話術，從上架到促銷的整段電商流程，指令填完就能跑。',
 'ai-prompt-atlas/story-atlas.html': '創作指令包 100 條：小說、劇本、分鏡、角色設定與世界觀，附題材與風格參數，寫長篇連載或短片腳本都能直接用。',
 'game-hub/index.html': '遊戲追追追：infucoco 的遊戲館，20 款經典小遊戲加上 325 遊樂場，免安裝、點開就玩，五分鐘讓腦袋休息一下。',
 'game-hub/about-infucoco遊戲追追追-brand.html': '關於遊戲追追追：infucoco 為什麼要做這一堆小遊戲、遊戲館怎麼組成，以及品牌合作、素材授權與聯絡方式。',
}

def setmeta(s, name, val):
    pat = r'(<meta name="%s" content=")[^"]*(")' % re.escape(name)
    if re.search(pat, s):
        return re.sub(pat, lambda m: m.group(1) + val + m.group(2), s, count=1)
    return s

def setprop(s, prop, val):
    pat = r'(<meta property="%s" content=")[^"]*(")' % re.escape(prop)
    if re.search(pat, s):
        return re.sub(pat, lambda m: m.group(1) + val + m.group(2), s, count=1)
    return s

for rel, desc in D.items():
    p = os.path.join(ROOT, rel.replace('/', os.sep))
    if not os.path.exists(p):
        print('缺檔：' + rel); continue
    s = io.open(p, encoding='utf-8').read()
    old = re.search(r'<meta name="description" content="([^"]*)"', s)
    s = setmeta(s, 'description', desc)
    s = setprop(s, 'og:description', desc)
    s = setmeta(s, 'twitter:description', desc)
    io.open(p, 'w', encoding='utf-8', newline='').write(s)
    print('%-44s %2d → %2d 字' % (rel, len(old.group(1)) if old else 0, len(desc)))
