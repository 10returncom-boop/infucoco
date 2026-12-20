import pathlib, re
p = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas\ai-prompt-atlas.html")
s = p.read_text(encoding="utf-8")
s = s.replace('<span style="margin-left:auto;font-family:var(--mono);font-size:9px;color:var(--txt3)">4,820</span>', '')
p.write_text(s, encoding="utf-8")
print("820 removed:", '4,820' not in s)
