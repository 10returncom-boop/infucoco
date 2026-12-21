import re, pathlib
root = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com")
skip = {"_backup","_deploy","_存檔","_shots",".git",".wrangler","__pycache__"}
fixed = 0; samples=[]
for p in root.rglob("*.html"):
    if any(part in skip or part.startswith("_ud") for part in p.parts): continue
    s = p.read_text(encoding="utf-8", errors="ignore")
    m = re.search(r"<title>(.*?)</title>", s, re.S|re.I)
    if not m: continue
    old = m.group(1).strip()
    parts = re.split(r"\s*[｜|]\s*", old)
    # 去掉重複的 infucoco 段（保留第一個）
    seen=False; out=[]
    for seg in parts:
        if "infucoco" in seg.lower():
            if seen: continue
            seen=True
        out.append(seg.strip())
    new = "｜".join([x for x in out if x])
    if new != old:
        s2 = s[:m.start()] + f"<title>{new}</title>" + s[m.end():]
        p.write_text(s2, encoding="utf-8")
        fixed += 1
        if len(samples)<8: samples.append(f"{p.relative_to(root)}: {old}  ->  {new}")
print("去重:", fixed)
print("\n".join(samples))
