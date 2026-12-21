import pathlib
p = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas\story-atlas.html")
t = p.read_text(encoding="utf-8")
probe = """
<script>
window.addEventListener('load',function(){
 var h=document.querySelector('.hero.hero-clean');var c=getComputedStyle(h);var r=h.getBoundingClientRect();
 var d=document.createElement('div');d.id='PROBE';
 d.textContent='SIZE='+c.backgroundSize+' |POS='+c.backgroundPosition+' |IMG='+c.backgroundImage+' |H='+c.height+' |W='+Math.round(r.width)+' |RATIO='+Math.round(r.height)+' |AR='+c.aspectRatio;
 document.body.appendChild(d);
});
</script>
"""
t = t.replace("</body>", probe + "</body>")
pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\ai-prompt-atlas\_probe.html").write_text(t, encoding="utf-8")
print("ok")
