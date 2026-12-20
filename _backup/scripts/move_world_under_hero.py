# -*- coding: utf-8 -*-
"""把「走進異想世界」整段搬到 hero 圖正下方（INTRO 之前）"""
import io, re

P = r"D:\_____325WWW______21站\infucoco.com\index-v2.html"
t = io.open(P, encoding="utf-8").read()

START = "<!-- ============ 走進異想世界 ============ -->"
i = t.find(START)
assert i > 0, "找不到異想世界區塊"
j = t.find("</section>", i)
assert j > 0
j += len("</section>")
block = t[i:j].rstrip() + "\n\n"

rest = (t[:i] + t[j:]).replace("\n\n\n\n", "\n\n\n")

anchor = "<!-- ============ INTRO：文字下移後的新面板 ============ -->"
k = rest.find(anchor)
assert k > 0, "找不到 INTRO 錨點"
out = rest[:k] + block + rest[k:]

io.open(P, "w", encoding="utf-8", newline="").write(out)

# 驗證順序
order = [m.group(0) for m in re.finditer(r'<section class="v2-(hero|intro|sec|atlas)"[^>]*>', out)]
print("新順序：", " → ".join(order[:8]))
print("異想世界位置：", out.find(START), " / INTRO 位置：", out.find(anchor))
