import pathlib
src = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas\all-atlas.html")
t = src.read_text(encoding="utf-8")
inject = """
<script>
setTimeout(function(){location.hash='tab=soc';},400);
</script>
"""
t = t.replace("</body>", inject + "</body>")
pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas\_hashtest.html").write_text(t, encoding="utf-8")
print("ok")
