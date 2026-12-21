import re, pathlib
root = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com")
skip = {"_backup","_deploy","_存檔","_shots",".git",".wrangler","__pycache__"}
BASE = "https://infucoco.com/assets/og/"
IMGS = {
 "story":"infucoco-og-01-story-1x1.jpg","pet":"infucoco-og-02-pet-1x1.jpg",
 "game":"infucoco-og-03-game-1x1.jpg","book":"infucoco-og-04-picturebook-1x1.jpg",
 "life":"infucoco-og-05-life-1x1.jpg","family":"infucoco-og-06-family-1x1.jpg",
 "home":"infucoco-og-07-home-1x1.jpg","music":"infucoco-og-08-music-1x1.jpg",
 "know":"infucoco-og-09-knowledge-1x1.jpg","quote":"infucoco-og-10-quote-1x1.jpg",
}
def pick(rel,title):
    p=rel.replace("\\","/").lower()
    if p.startswith("game-hub/"): return "game"
    if p.startswith("ai-prompt-atlas/"): return "know"
    if "index-v2" in p: return "know"
    for kw,v in [("金句","quote"),("故事","story"),("寓言","book"),("繪本","book"),
                 ("寵物","pet"),("遊戲","game"),("音樂","music"),("指令","know"),("工具","know")]:
        if kw in title: return v
    return "story"

fixed=0
for p in root.rglob("*.html"):
    if any(part in skip or part.startswith("_ud") for part in p.parts): continue
    s=p.read_text(encoding="utf-8",errors="ignore")
    if 'property="og:image"' in s.lower() or 'og:image' in s.lower(): continue
    m=re.search(r"<title>(.*?)</title>",s,re.S)
    title=m.group(1) if m else ""
    rel=str(p.relative_to(root))
    url=BASE+IMGS[pick(rel,title)]
    t=re.search(r"<title>.*?</title>",s,re.S)
    if not t: continue
    block=(f'\n<meta property="og:image" content="{url}">'
           f'\n<meta property="og:image:width" content="1080">'
           f'\n<meta property="og:image:height" content="1080">'
           f'\n<meta property="og:image:type" content="image/jpeg">'
           f'\n<meta name="twitter:card" content="summary_large_image">'
           f'\n<meta name="twitter:image" content="{url}">')
    s2=s[:t.end()]+block+s[t.end():]
    p.write_text(s2,encoding="utf-8"); fixed+=1
print("補上 OG 頁數:",fixed)
