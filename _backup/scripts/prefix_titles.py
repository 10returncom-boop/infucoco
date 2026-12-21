import re, pathlib
root = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com")
skip = {"_backup","_deploy","_存檔","_shots",".git",".wrangler","__pycache__"}
PREFIX = "infucoco｜"
changed = same = noTitle = 0
samples = []
for p in root.rglob("*.html"):
    if any(part in skip or part.startswith("_ud") for part in p.parts):
        continue
    s = p.read_text(encoding="utf-8", errors="ignore")
    m = re.search(r"<title>(.*?)</title>", s, re.S|re.I)
    if not m:
        noTitle += 1
        continue
    old = m.group(1).strip()
    if old.lower().startswith("infucoco"):
        same += 1
        continue
    new = f"<title>{PREFIX}{old}</title>"
    s2 = s[:m.start()] + new + s[m.end():]
    p.write_text(s2, encoding="utf-8")
    changed += 1
    if len(samples) < 6:
        samples.append(f"{p.relative_to(root)}  ->  {PREFIX}{old}")
print("改寫:", changed, "已前綴略過:", same, "無title:", noTitle)
print("\n".join(samples))
