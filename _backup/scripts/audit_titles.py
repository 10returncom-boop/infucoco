import re, pathlib
root = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com")
skip = {"_backup","_deploy","_存檔","_shots",".git",".wrangler","__pycache__"}
total=pref=0; bad=[]
for p in root.rglob("*.html"):
    if any(part in skip or part.startswith("_ud") for part in p.parts): continue
    s=p.read_text(encoding="utf-8",errors="ignore")
    m=re.search(r"<title>(.*?)</title>",s,re.S|re.I)
    if not m: continue
    total+=1
    t=m.group(1).strip()
    if t.startswith("infucoco｜"): pref+=1
    else: bad.append(f"{p.relative_to(root)}: {t}")
    if t.lower().count("infucoco")>1: bad.append(f"[重複] {p.relative_to(root)}: {t}")
print("總頁數",total,"已前綴",pref,"異常",len(bad))
for b in bad[:12]: print(b)
for k in ["index.html","ai-prompt-atlas/ai-prompt-atlas.html","ai-prompt-atlas/all-atlas.html","quotes.html","game-hub/index.html"]:
    p=root/k
    if p.exists():
        m=re.search(r"<title>(.*?)</title>",p.read_text(encoding="utf-8",errors="ignore"),re.S)
        print("•",k,"=>",m.group(1).strip())
