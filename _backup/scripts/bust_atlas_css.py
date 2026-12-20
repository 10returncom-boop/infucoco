import io, os, re, sys
D = r"D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas"
VER = "?v=" + (sys.argv[1] if len(sys.argv) > 1 else "12")
n = 0
for fn in os.listdir(D):
    if not fn.endswith(".html"):
        continue
    p = os.path.join(D, fn)
    t = io.open(p, encoding="utf-8").read()
    if "infu-atlas.css" not in t:
        continue
    nt = re.sub(r"infu-atlas\.css(\?v=\d+)?", "infu-atlas.css" + VER, t)
    if nt != t:
        io.open(p, "w", encoding="utf-8", newline="").write(nt)
        n += 1
print("更新頁數：", n, "版本：", VER)
