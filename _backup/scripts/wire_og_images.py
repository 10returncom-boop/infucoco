import re, pathlib
root = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com")
skip = {"_backup","_deploy","_存檔","_shots",".git",".wrangler","__pycache__"}
BASE = "https://infucoco.com/assets/og/"

IMGS = {
 "story":  "infucoco-og-01-story-1x1.jpg",
 "pet":    "infucoco-og-02-pet-1x1.jpg",
 "game":   "infucoco-og-03-game-1x1.jpg",
 "book":   "infucoco-og-04-picturebook-1x1.jpg",
 "life":   "infucoco-og-05-life-1x1.jpg",
 "family": "infucoco-og-06-family-1x1.jpg",
 "home":   "infucoco-og-07-home-1x1.jpg",
 "music":  "infucoco-og-08-music-1x1.jpg",
 "know":   "infucoco-og-09-knowledge-1x1.jpg",
 "quote":  "infucoco-og-10-quote-1x1.jpg",
}

# 明確指定（優先）
overrides = {
 "index.html": "know",
 "quotes.html": "quote",
 "404.html": "story",
 "sitemap.html": "know",
}

def pick(rel: str, title: str) -> str:
    p = rel.replace("\\","/").lower()
    if p in overrides: return overrides[p]
    if p.startswith("ai-prompt-atlas/"): return "know"
    if p.startswith("game-hub/"): return "game"
    seg = p.split("/")[0].replace(".html","")
    key_map = {
      "about":"story","gallery":"life","member":"family","play":"game",
      "tools":"know","fable":"book","star-blanket":"book","puppy-cuddle":"pet",
      "hide-and-seek":"game","welcome-home":"home","quotes":"quote",
    }
    for k,v in key_map.items():
        if k in p: return v
    # 依標題關鍵字
    rules = [("金句","quote"),("故事","story"),("寓言","book"),("寵物","pet"),("狗","pet"),
             ("貓","pet"),("遊戲","game"),("音樂","music"),("鋼琴","music"),("二胡","music"),
             ("指令","know"),("工具","know"),("知識","know"),("家","home"),("親子","family"),
             ("生活","life"),("繪本","book"),("床邊","book")]
    for kw,v in rules:
        if kw in title: return v
    return "story"

def set_meta(s, key_attr, key_val, content):
    # 取代既有 og:image / twitter:image
    pat = re.compile(r'(<meta\s+[^>]*' + key_attr + r'=["\']' + re.escape(key_val) + r'["\'][^>]*content=["\'])([^"\']*)(["\'])', re.I)
    if pat.search(s):
        return pat.sub(lambda m: m.group(1)+content+m.group(3), s, count=1), True
    return s, False

count=0; miss=[]
stats={}
for p in root.rglob("*.html"):
    if any(part in skip or part.startswith("_ud") for part in p.parts): continue
    s = p.read_text(encoding="utf-8", errors="ignore")
    m = re.search(r"<title>(.*?)</title>", s, re.S)
    title = m.group(1) if m else ""
    rel = str(p.relative_to(root))
    key = pick(rel, title)
    url = BASE + IMGS[key]
    s2, ok1 = set_meta(s, "property", "og:image", url)
    s2, ok2 = set_meta(s2, "name", "twitter:image", url)
    if not ok1 and not ok2:
        miss.append(rel); continue
    # 補 og:image:width / height / type（若缺）
    if "og:image:width" not in s2 and ok1:
        s2 = s2.replace(f'content="{url}"', f'content="{url}"', 1)
        s2 = re.sub(r'(<meta[^>]*property=["\']og:image["\'][^>]*>)',
                    r'\1\n<meta property="og:image:width" content="1080">\n<meta property="og:image:height" content="1080">\n<meta property="og:image:type" content="image/jpeg">', s2, count=1, flags=re.I)
    if s2 != s:
        p.write_text(s2, encoding="utf-8"); count += 1
    stats[key] = stats.get(key,0)+1
print("改寫頁數:", count, "略過(無OG):", len(miss))
print("分配:", stats)
print("無 OG 範例:", miss[:6])
