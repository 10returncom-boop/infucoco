import re, pathlib
m = {
 "aesthetics-art-gallery.html":"美學藝術畫廊",
 "ai-visual-hub.html":"AI 視覺中樞",
 "creative-journal-log.html":"創作日誌",
 "visual-knowledge-guide.html":"視覺知識指南",
 "zootecture-pet-architecture.html":"寵物建築學 ZooTecture",
}
d = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\game-hub\pages")
for fn, name in m.items():
    p = d/fn
    s = p.read_text(encoding="utf-8", errors="ignore")
    s2 = re.sub(r"<title>.*?</title>", f"<title>infucoco｜遊戲追追追｜{name}</title>", s, count=1, flags=re.S)
    p.write_text(s2, encoding="utf-8")
    print(fn, "->", f"infucoco｜遊戲追追追｜{name}")
