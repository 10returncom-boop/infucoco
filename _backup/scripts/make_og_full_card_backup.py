from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
import pathlib

SRC = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\_backup\before_pathfix_20261219\assets\webp")
OUT = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\assets\og")
SANS = r"C:\Windows\Fonts\NotoSansTC-VF.ttf"
W, H = 1200, 630

jobs = [
 ("game_g13.webp","infucoco-og-01-story-full.jpg","故事"),
 ("game_g69.webp","infucoco-og-02-pet-full.jpg","寵物"),
 ("game_g73.webp","infucoco-og-03-game-full.jpg","遊戲"),
 ("game_g76.webp","infucoco-og-04-picturebook-full.jpg","繪本"),
 ("infucoco_afterwork_coffee_sidewalk.webp","infucoco-og-05-life-full.jpg","生活"),
 ("infucoco_daisy_spring_walk.webp","infucoco-og-06-family-full.jpg","親子"),
 ("infucoco_door_glove_pet_welcome.webp","infucoco-og-07-home-full.jpg","家居"),
 ("infucoco_stage_spotlight_crowd_dusk.webp","infucoco-og-08-music-full.jpg","音樂"),
 ("game_g01_wrong_backup.webp","infucoco-og-09-knowledge-full.jpg","知識"),
 ("2infucoco_rooftop_city_cloud_moon.webp","infucoco-og-10-quote-full.jpg","金句"),
 ("game_g85.webp","infucoco-og-11-atlas-full.jpg","AI 指令大全"),
]

def find(n):
    h=list(SRC.rglob(n)); h.sort(key=lambda p:(0 if "16x9" in str(p) else 1,-p.stat().st_size)); return h[0]
def heavy(px):
    f=ImageFont.truetype(SANS,px); f.set_variation_by_name("Black"); return f
def medium(px):
    f=ImageFont.truetype(SANS,px); f.set_variation_by_name("Medium"); return f
def tracked(d,xy,text,font,fill,tr):
    x=xy[0]
    for c in text:
        d.text((x,xy[1]),c,font=font,fill=fill); x+=d.textlength(c,font=font)+tr

def make(src,dst,theme):
    im=Image.open(src).convert("RGB"); w,h=im.size
    s=min(w,h); left=(w-s)//2; top=(h-s)//2
    sq=im.crop((left,top,left+s,top+s))

    # 背景：同一張圖鋪滿再模糊壓暗（全滿版、不露白邊）
    sc=max(W/sq.width,H/sq.height)
    bg=sq.resize((int(sq.width*sc+.5),int(sq.height*sc+.5)),Image.LANCZOS)
    nw,nh=bg.size
    bg=bg.crop(((nw-W)//2,(nh-H)//2,(nw-W)//2+W,(nh-H)//2+H))
    bg=bg.filter(ImageFilter.GaussianBlur(16))
    bg=ImageEnhance.Brightness(bg).enhance(0.52).convert("RGBA")
    # 左側壓暗漸層，確保白字對比
    ov=Image.new("RGBA",(W,H),(0,0,0,0)); od=ImageDraw.Draw(ov)
    for x in range(700):
        a=int(96*(1-x/700))
        if a>0: od.line([(x,0),(x,H)],fill=(0,0,0,a))
    bg=Image.alpha_composite(bg,ov)

    # 前景：完整方形插畫，等比縮到高度 630 → 人物一個都不切
    fg=sq.resize((H,H),Image.LANCZOS).convert("RGBA")
    mask=Image.new("L",(H,H),255)
    md=ImageDraw.Draw(mask); feather=70
    for i in range(feather):
        md.line([(i,0),(i,H)],fill=int(255*i/feather))
    fg.putalpha(mask)
    x0=W-H
    bg.alpha_composite(fg,(x0,0))

    f1=heavy(112); f2=medium(58); ink=(255,255,255,255)

    sh=Image.new("RGBA",(W,H),(0,0,0,0)); sd=ImageDraw.Draw(sh)
    tracked(sd,(66+4,54+6),"infucoco",f1,(0,0,0,215),3)
    sd.line([(72,222),(268,222)],fill=(0,0,0,205),width=5)
    tracked(sd,(72+4,252+6),theme,f2,(0,0,0,205),12)
    sh=sh.filter(ImageFilter.GaussianBlur(12))
    bg=Image.alpha_composite(bg,sh)

    d=ImageDraw.Draw(bg)
    tracked(d,(66,54),"infucoco",f1,ink,3)
    d.line([(72,222),(268,222)],fill=ink,width=5)
    tracked(d,(72,252),theme,f2,ink,12)
    bg.convert("RGB").save(OUT/dst,"JPEG",quality=88,optimize=True,progressive=True)
    return (OUT/dst).stat().st_size

for s,o,t in jobs:
    print(f"{o:42} {make(find(s),o,t)/1024:6.1f}KB  {t}")
