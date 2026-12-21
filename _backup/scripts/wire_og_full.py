import re, pathlib, sys

ROOT = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com")
SKIP = ("_backup", "_deploy", "_存檔", ".git", "__pycache__", "_shots")

files = [p for p in ROOT.rglob("*.html") if not any(s in p.parts for s in SKIP)]
pat_img = re.compile(r'(infucoco-og-\d\d-[a-z-]+)-1x1\.jpg')
n_img = n_wh = 0
changed = []

for p in files:
    t = p.read_text(encoding="utf-8", errors="ignore")
    o = t
    t2, c = pat_img.subn(r'\1-full.jpg', t)
    if c:
        n_img += c
        t = t2
        t = t.replace('property="og:image:width" content="1080"', 'property="og:image:width" content="1200"')
        t = t.replace('property="og:image:height" content="1080"', 'property="og:image:height" content="630"')
        t = t.replace('name="twitter:image:width" content="1080"', 'name="twitter:image:width" content="1200"')
        t = t.replace('name="twitter:image:height" content="1080"', 'name="twitter:image:height" content="630"')
        n_wh += 1
    if t != o:
        p.write_text(t, encoding="utf-8")
        changed.append(p)

print(f"處理頁面 {len(files)}")
print(f"改寫檔案 {len(changed)}，og/twitter 圖檔替換 {n_img} 處")
left = [p for p in files if '-1x1.jpg' in p.read_text(encoding='utf-8', errors='ignore')]
print(f"仍指向 1x1 的頁面: {len(left)}")
full = [p for p in files if '-full.jpg' in p.read_text(encoding='utf-8', errors='ignore')]
print(f"已指向 full 的頁面: {len(full)}")
