import pathlib, re

ROOT = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com")
D = ROOT / "ai-prompt-atlas"

jobs = {
    "ai-prompt-atlas.html": ("ai", "AI 指令大全"),
    "ai-prompts.html": ("prompts", "AI 指令索引"),
    "ai-resources.html": ("resources", "AI 資源庫"),
    "all-atlas.html": ("all", "全站指令總覽"),
    "ind-atlas.html": ("ind", "產業指令"),
    "mgmt-atlas.html": ("mgmt", "經營管理"),
    "product-atlas.html": ("product", "產品指令"),
    "story-atlas.html": ("story", "故事指令"),
}

for fn, (slug, theme) in jobs.items():
    p = D / fn
    t = p.read_text(encoding="utf-8")
    t = re.sub(r'[ \t]*<img class="atlas-hero-banner".*?>\n', '', t, flags=re.S)
    m = re.search(r'([ \t]*)<div class="hero hero-clean hero-atlas-' + slug + r'">', t)
    if not m:
        print("!! 找不到 hero", fn); continue
    ind = m.group(1)
    img = (f'{ind}<img class="atlas-hero-banner" src="../assets/webp/hero-{slug}-infucoco.webp" '
           f'alt="infucoco｜{theme}" width="2048" height="620" loading="eager" decoding="async">\n')
    t = t[: m.start()] + img + t[m.start():]
    p.write_text(t, encoding="utf-8")
    print(f"OK {fn} ← hero-{slug}")
