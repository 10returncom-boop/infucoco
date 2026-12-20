import io, os
D = r"D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas"
n = 0
for fn in os.listdir(D):
    if not fn.endswith(".html"):
        continue
    p = os.path.join(D, fn)
    t = io.open(p, encoding="utf-8").read()
    if "infu-atlas.css" in t and "infu-atlas.css?v=3" not in t:
        t = t.replace('href="./infu-atlas.css"', 'href="./infu-atlas.css?v=3"')
        io.open(p, "w", encoding="utf-8", newline="").write(t)
        n += 1
print("cache-bust 更新頁數：", n)
