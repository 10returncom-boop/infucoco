import re, pathlib
root = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com")
skip = {"_backup","_deploy","_存檔","_shots",".git",".wrangler","__pycache__"}
changed=0; samples=[]
for p in root.rglob("*.html"):
    if any(part in skip or part.startswith("_ud") for part in p.parts): continue
    s=p.read_text(encoding="utf-8",errors="ignore")
    m=re.search(r"<title>(.*?)</title>",s,re.S|re.I)
    if not m: continue
    old=m.group(1).strip()
    body=old
    # 去掉開頭的 infucoco（含各種分隔）
    body=re.sub(r"(?i)^infucoco\s*[｜|﹕:：·\-–—]*\s*","",body).strip()
    if not body: continue
    # 內文其他位置重複的 infucoco 段一併移除
    parts=re.split(r"\s*[｜|]\s*",body)
    body="｜".join([x.strip() for x in parts if x.strip()])
    new="infucoco｜"+body
    if new!=old:
        s2=s[:m.start()]+f"<title>{new}</title>"+s[m.end():]
        p.write_text(s2,encoding="utf-8")
        changed+=1
        if len(samples)<6: samples.append(f"{p.relative_to(root)}: {old}  ->  {new}")
print("統一改寫:",changed)
print("\n".join(samples))
