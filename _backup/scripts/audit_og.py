import pathlib, re, collections
ROOT = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com")
SKIP = ('_backup', '_deploy', '_存檔', '.git', '__pycache__', '_shots')
files = [p for p in ROOT.rglob('*.html') if not any(s in p.parts for s in SKIP)]
PAT = re.compile(r'og:image" content="https://infucoco\.com/(.*?)"')
bad = []
missing = set()
names = collections.Counter()
wh = collections.Counter()
for p in files:
    t = p.read_text(encoding='utf-8', errors='ignore')
    m = PAT.findall(t)
    if len(m) != 1:
        bad.append((p.name, len(m)))
    for n in m:
        names[n] += 1
        if not (ROOT / n).exists():
            missing.add(n)
    w = re.findall(r'og:image:width" content="(\d+)"', t)
    h = re.findall(r'og:image:height" content="(\d+)"', t)
    wh[(w[0] if w else '-', h[0] if h else '-')] += 1
print('頁面數', len(files))
print('og:image 數量異常頁', len(bad), bad[:3])
print('缺檔', len(missing), sorted(missing)[:5])
print('尺寸分布', dict(wh))
for k, v in names.most_common():
    print(f'  {k:42} {v}')
