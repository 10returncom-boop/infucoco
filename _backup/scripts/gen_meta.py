# -*- coding: utf-8 -*-
"""
infucoco 全站 head 標籤統一器
為每一頁寫入：title / description / canonical / og / twitter / favicon（分區專屬）
執行：python gen_meta.py [--dry]
"""
import os, re, sys, io

ROOT = os.path.dirname(os.path.abspath(__file__))
SITE = "https://infucoco.com"
BRAND = "infucoco 文創數字的異想世界"

# og: bronze-home / bronze-stories / bronze-games / bronze-tools / bronze-atlas / bronze-shop / bronze-brand
# icon 前綴對應 assets/icons/<key>
P = []  # (相對路徑, canonical 路徑, title, description, og, icon, theme, type)

def add(path, url, title, desc, og, icon, theme="#5F3FA8", typ="website"):
    P.append(dict(path=path, url=url, title=title, desc=desc, og=og, icon=icon, theme=theme, typ=typ))

# ---------- 首頁與公用 ----------
add("index.html", "/", "infucoco 文創數字的異想世界｜故事・遊戲・文字工具",
    "把數字變成故事的文創品牌：療癒故事、心靈金句、療癒小遊戲、符號與文字工具，還有 5,320 條 AI 指令庫，一站慢慢逛。",
    "bronze-home", "home", "#E36B00")
add("index-v2.html", "/index-v2", "infucoco 整合首頁 V2｜故事・遊戲・工具 × AI 指令庫",
    "infucoco 新版整合首頁：文創宇宙與指令宇宙雙引擎，故事、遊戲、文字工具與 5,320 條 AI 指令，一頁走完。",
    "bronze-home", "home", "#E36B00")
add("404.html", "/404", "找不到這個頁面｜infucoco",
    "這一頁離家出走了。回首頁，或看網站地圖，都能找到你要的故事、遊戲與工具。",
    "bronze-home", "home", "#E36B00")

# ---------- 關於 / 會員 / 藝廊 ----------
add("about.html", "/about", "關於 infucoco｜把數字變成故事的文創品牌",
    "infucoco 是誰、為什麼叫異想世界：從數字、故事到視覺創作，一個人在台中慢慢做起來的文創品牌。",
    "bronze-brand", "brand", "#E36B00")
add("member.html", "/member", "會員專區｜解鎖 infucoco 的療癒內容",
    "加入 infucoco 會員：收藏喜歡的故事與金句、保存測驗結果，第一時間收到新故事與新工具。",
    "bronze-brand", "brand", "#E36B00")
add("gallery.html", "/gallery", "藝廊｜黏土女孩與異想場景",
    "infucoco 藝廊：3D 黏土質感女孩、月牙、蘋果屋與飛天白鯨，一張張看得到的異想世界。",
    "bronze-brand", "brand", "#E36B00")

# ---------- 故事與寓言 ----------
add("stories.html", "/stories", "療癒故事｜走進 infucoco 的異想世界",
    "一篇篇短故事與寓言：關於等待、道別、長大與被接住。睡前十分鐘讀一篇，剛剛好。",
    "bronze-stories", "stories", "#6B3FA8")
for slug, name, blurb in [
    ("fable-bridge-stars", "星星橋", "一座只在夜裡出現的橋，載著想念的人走到對岸。"),
    ("fable-cosmic-cafe", "宇宙咖啡館", "營業到天亮的小咖啡館，專門招待睡不著的人。"),
    ("fable-fireworks", "煙火", "把沒說出口的話，交給一場煙火。"),
    ("fable-library-stars", "圖書館的星星", "書架最上層那本書，會自己發光。"),
    ("fable-rain-umbrella", "雨天與傘", "下雨那天，傘下多了一個人的位置。"),
    ("fable-star-seed", "星星種子", "把一顆星星種進土裡，會長出什麼？"),
    ("hide-and-seek", "捉迷藏", "數到十張開眼，世界換了一個樣子。"),
    ("puppy-cuddle", "抱抱小狗", "需要被安慰的時候，先抱一下再說。"),
    ("star-blanket", "星星被子", "睡不著的時候，把整片星空蓋在身上。"),
    ("welcome-home", "歡迎回家", "不管多晚，家裡的燈都留一盞給你。"),
]:
    add(slug + ".html", "/" + slug, "寓言故事：%s｜infucoco 療癒故事" % name,
        blurb + "一篇五分鐘的短篇寓言，適合睡前慢慢讀。", "bronze-stories", "stories", "#6B3FA8", "article")

# ---------- 遊戲 ----------
add("play.html", "/play", "療癒小遊戲｜infucoco",
    "不用讀規則，點開就能玩：翻牌、找不同、猜心測驗。五分鐘，把腦子清空一次。",
    "bronze-games", "games", "#3E9B6F")
add("quiz.html", "/quiz", "心靈測驗｜今天需要哪種療癒",
    "12 道小題，測出此刻最需要的安慰方式：是被理解、被陪伴，還是被放過一馬。",
    "bronze-games", "games", "#3E9B6F", "article")
add("game-hub/index.html", "/game-hub/", "遊戲追追追｜infucoco 遊戲入口",
    "infucoco 遊戲館：翻牌、找不同、記憶配對與電玩產業鏈觀察，打開就能玩的小遊戲集合。",
    "bronze-games", "games", "#3E9B6F")
add("game-hub/about-infucoco遊戲追追追-brand.html", "/game-hub/about-infucoco%E9%81%8A%E6%88%B2%E8%BF%BD%E8%BF%BD%E8%BF%BD-brand",
    "關於遊戲追追追｜infucoco 的遊戲館",
    "遊戲追追追是 infucoco 的遊戲與電玩觀察單元：自製小遊戲、產業鏈拆解，還有玩完會笑的東西。",
    "bronze-games", "games", "#3E9B6F", "article")

# ---------- 文字與符號工具 ----------
add("stickers.html", "/stickers", "數位商品｜貼圖與插畫",
    "infucoco 數位商品：貼圖組、手機桌布、插畫包，下載就能用，把異想世界帶進日常。",
    "bronze-tools", "tools", "#D64B7A")
add("quotes.html", "/quotes", "心靈金句｜每日一句療癒",
    "每天一句剛剛好的話：不喊加油、不講大道理，只陪你待在今天的情緒裡。",
    "bronze-tools", "tools", "#D64B7A")
add("sitemap.html", "/sitemap", "網站地圖｜infucoco 全站導覽",
    "infucoco 全站目錄：故事、遊戲、金句、文字工具、AI 指令庫與選物，一次看清所有入口。",
    "bronze-tools", "tools", "#D64B7A")
add("infucoco-iconlib/index.html", "/infucoco-iconlib/", "符號與文字工具百寶箱｜infucoco",
    "特殊符號、Emoji、顏文字、空白字元、花式字體與暱稱產生器，全部在瀏覽器本機完成，一鍵複製。",
    "bronze-tools", "tools", "#D64B7A")
add("infucoco-iconlib/404.html", "/infucoco-iconlib/404", "找不到這個工具頁｜infucoco 工具百寶箱",
    "這個工具頁不存在。回到工具百寶箱首頁，特殊符號、Emoji 與顏文字都在那裡。",
    "bronze-tools", "tools", "#D64B7A")

# ---------- AI 指令庫 ----------
add("ai-prompt-atlas/index.html", "/ai-prompt-atlas/", "AI 主題指令庫｜100 主題 × 30 任務型態",
    "5,320 條可直接複製的中文 AI 指令：100 個主題、30 種任務型態，依杜威十進分類整理，貼上就能用。",
    "bronze-atlas", "atlas", "#2D1B69")
add("ai-prompt-atlas/ai-prompts.html", "/ai-prompt-atlas/ai-prompts", "AI 指令索引 3,000 條｜infucoco 指令庫",
    "主題指令庫 3,000 條：100 個主題 × 30 種任務型態，行銷、教學、簡報、營運都能直接套用。",
    "bronze-atlas", "atlas", "#2D1B69")
add("ai-prompt-atlas/ai-prompt-atlas.html", "/ai-prompt-atlas/ai-prompt-atlas", "AI 指令庫導覽｜八個資料庫怎麼用",
    "八個資料庫的分工與用法：先用分類索引找到主題，再挑任務型態，三步拿到能貼進 AI 的指令。",
    "bronze-atlas", "atlas", "#2D1B69")
add("ai-prompt-atlas/story-atlas.html", "/ai-prompt-atlas/story-atlas", "故事指令庫 100 條｜infucoco AI 指令庫",
    "寫故事用的 100 條指令：選角色、選場景、選情緒，貼進 AI 就能生出短篇與分鏡。",
    "bronze-atlas", "atlas", "#2D1B69")
add("ai-prompt-atlas/product-atlas.html", "/ai-prompt-atlas/product-atlas", "產品指令庫 110 條｜infucoco AI 指令庫",
    "商品定位、賣點拆解、文案與 Landing Page 的 110 條指令，從能賣的東西開始想。",
    "bronze-atlas", "atlas", "#2D1B69")
add("ai-prompt-atlas/mgmt-atlas.html", "/ai-prompt-atlas/mgmt-atlas", "經營管理指令庫 250 條｜infucoco AI 指令庫",
    "定價、庫存、客訴、會議與 SOP 的 250 條指令，把每天的雜事交給 AI 先起草。",
    "bronze-atlas", "atlas", "#2D1B69")
add("ai-prompt-atlas/ind-atlas.html", "/ai-prompt-atlas/ind-atlas", "產業指令庫 240 條｜infucoco AI 指令庫",
    "八個產業、240 組能直接上工的指令：從現場流程到客戶溝通，照著填就能用。",
    "bronze-atlas", "atlas", "#2D1B69")
add("ai-prompt-atlas/all-atlas.html", "/ai-prompt-atlas/all-atlas", "全站指令總覽 5,320 條｜infucoco AI 指令庫",
    "八個資料庫、一張清單看完：5,320 條指令可搜尋、可分類篩選，含社群 322 條。",
    "bronze-atlas", "atlas", "#2D1B69")
add("ai-prompt-atlas/ai-resources.html", "/ai-prompt-atlas/ai-resources", "AI 資源庫 320 個｜infucoco",
    "從模型、工具到算力與學習資源，320 個整理好的 AI 入口，少走一點冤枉路。",
    "bronze-atlas", "atlas", "#2D1B69")
add("ai-prompt-atlas/404.html", "/ai-prompt-atlas/404", "找不到這個指令頁｜infucoco AI 指令庫",
    "這個指令頁不存在。回到指令庫首頁，用搜尋或分類重新找一次。",
    "bronze-atlas", "atlas", "#2D1B69")

# ---------- 選物 ----------
add("shop.html", "/shop", "茶與香・線上選物｜infucoco",
    "infucoco 線上選物：茶、香與日常小物，一杯茶的時間，把日子過得慢一點。",
    "bronze-shop", "shop", "#96602F")
add("shop/index.html", "/shop/", "茶與香・線上選物｜infucoco",
    "infucoco 線上選物：商品分類、購物車、詢價單與訂單查詢，同一頁完成。",
    "bronze-shop", "shop", "#96602F")


def esc(s):
    return s.replace('"', "&quot;")


def build_block(m):
    icon = "/assets/icons/%s" % m["icon"]
    og = "%s/assets/og/%s.jpg" % (SITE, m["og"])
    canon = SITE + m["url"]
    return "\n".join([
        '<link rel="icon" type="image/png" sizes="32x32" href="%s-32.png">' % icon,
        '<link rel="icon" type="image/png" sizes="16x16" href="%s-16.png">' % icon,
        '<link rel="alternate icon" href="%s.ico">' % icon,
        '<link rel="apple-touch-icon" sizes="180x180" href="%s-180.png">' % icon,
        '<meta name="theme-color" content="%s">' % m["theme"],
        "<title>%s</title>" % esc(m["title"]),
        '<meta name="description" content="%s">' % esc(m["desc"]),
        '<meta name="author" content="infucoco">',
        '<link rel="canonical" href="%s">' % canon,
        '<link rel="alternate" hreflang="zh-TW" href="%s">' % canon,
        '<meta property="og:locale" content="zh_TW">',
        '<meta property="og:type" content="%s">' % m["typ"],
        '<meta property="og:site_name" content="%s">' % BRAND,
        '<meta property="og:title" content="%s">' % esc(m["title"]),
        '<meta property="og:description" content="%s">' % esc(m["desc"]),
        '<meta property="og:url" content="%s">' % canon,
        '<meta property="og:image" content="%s">' % og,
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        '<meta property="og:image:alt" content="%s">' % esc(m["title"]),
        '<meta name="twitter:card" content="summary_large_image">',
        '<meta name="twitter:title" content="%s">' % esc(m["title"]),
        '<meta name="twitter:description" content="%s">' % esc(m["desc"]),
        '<meta name="twitter:image" content="%s">' % og,
    ])


STRIP = [
    r'<title>[\s\S]*?</title>',
    r'<meta\s+name="description"[^>]*>',
    r'<meta\s+property="og:[^"]*"[^>]*>',
    r'<meta\s+name="twitter:[^"]*"[^>]*>',
    r'<link\s+rel="(?:icon|shortcut icon|alternate icon|apple-touch-icon)"[^>]*>',
    r'<link\s+rel="canonical"[^>]*>',
    r'<link\s+rel="alternate"\s+hreflang="zh-TW"[^>]*>',
    r'<meta\s+name="theme-color"[^>]*>',
]


def process(m, dry=False):
    path = os.path.join(ROOT, m["path"])
    if not os.path.exists(path):
        return "缺少檔案：" + m["path"]
    with io.open(path, "r", encoding="utf-8") as f:
        html = f.read()
    orig = html
    for pat in STRIP:
        html = re.sub(pat, "", html, flags=re.I)
    block = build_block(m)
    mch = re.search(r'<meta\s+charset="[^"]*"\s*/?>', html, flags=re.I)
    if mch:
        html = html[:mch.end()] + "\n" + block + html[mch.end():]
    elif "<head>" in html:
        html = html.replace("<head>", "<head>\n" + block, 1)
    else:
        return "找不到 <head>：" + m["path"]
    # 整理空行
    html = re.sub(r"\n{3,}", "\n\n", html)
    if not dry and html != orig:
        with io.open(path, "w", encoding="utf-8", newline="") as f:
            f.write(html)
    changed = "更新" if html != orig else "未變"
    return "%s  %s" % (changed, m["path"])


if __name__ == "__main__":
    dry = "--dry" in sys.argv
    ok = 0
    for m in P:
        r = process(m, dry)
        print(r)
        if not r.startswith("缺少") and not r.startswith("找不到"):
            ok += 1
    print("---- 完成 %d / %d 頁 %s" % (ok, len(P), "(dry run)" if dry else ""))

