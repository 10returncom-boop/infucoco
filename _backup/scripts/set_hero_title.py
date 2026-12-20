import re, pathlib
root = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas")
pages = ["ind-atlas.html","ai-prompt-atlas.html","ai-prompts.html","all-atlas.html",
         "mgmt-atlas.html","story-atlas.html","product-atlas.html","ai-resources.html"]
TITLE = "神奇的指令"
for name in pages:
    p = root/name
    s = p.read_text(encoding="utf-8")
    m = re.search(r'(<div class="hero hero-clean">)(.*?)(</div>\s*\n)', s, re.S)
    if not m:
        print("skip(no hero)", name); continue
    block = m.group(2)
    h = re.search(r'<h1[^>]*>.*?</h1>', block, re.S)
    if not h:
        print("skip(no h1)", name); continue
    old = h.group(0)
    new = f'<h1 class="hero-title">{TITLE}</h1>'
    block2 = block.replace(old, new, 1)
    if 'hero-title' in s:
        pass
    s2 = s[:m.start(2)] + block2 + s[m.end(2):]
    p.write_text(s2, encoding="utf-8")
    print("ok", name)
