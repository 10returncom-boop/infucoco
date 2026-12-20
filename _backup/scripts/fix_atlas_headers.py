import io, os
D = r"D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas"

FIX = {
    "mgmt-atlas.html": ("管理五管指令包", "MGMT ATLAS · 250"),
    "product-atlas.html": ("商機商品指令包", "PRODUCT ATLAS · 110"),
}

for fn, (nm, sub) in FIX.items():
    p = os.path.join(D, fn)
    t = io.open(p, encoding="utf-8").read()
    t = t.replace('<div class="nm">小說・電影<em>創作指令包</em></div>',
                  '<div class="nm">' + nm.replace("指令包", "<em>指令包</em>") + '</div>')
    t = t.replace('<div class="nm">小說・電影創作指令包</div>',
                  '<div class="nm">' + nm.replace("指令包", "<em>指令包</em>") + '</div>')
    t = t.replace('<div class="sub">STORY ATLAS · 110 KITS</div>', '<div class="sub">' + sub + '</div>')
    io.open(p, "w", encoding="utf-8", newline="").write(t)
    print("fixed", fn)
