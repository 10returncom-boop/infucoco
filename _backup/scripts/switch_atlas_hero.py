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
    # 1) 移除先前插入的 <img class="atlas-hero-banner" ...>
    t2 = re.sub(r'[ \t]*<img class="atlas-hero-banner".*?>\n', '', t, flags=re.S)
    # 2) hero div 加上主題 class
    t2 = t2.replace('<div class="hero hero-clean">', f'<div class="hero hero-clean hero-atlas-{slug}">', 1)
    if t2 != t:
        p.write_text(t2, encoding="utf-8")
        print(f"改寫 {fn} → hero-atlas-{slug} / {theme}")
    else:
        print(f"無變化 {fn}")
