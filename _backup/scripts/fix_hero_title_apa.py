import re, pathlib
p = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas\ai-prompt-atlas.html")
s = p.read_text(encoding="utf-8")
s2 = re.sub(r'<h1>史上最齊全的.*?</h1>', '<h1 class="hero-title">神奇的指令</h1>', s, count=1, flags=re.S)
print("changed", s2 != s)
p.write_text(s2, encoding="utf-8")
