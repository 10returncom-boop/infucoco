from PIL import Image, ImageDraw, ImageFont
import pathlib

SRC = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\_backup\before_pathfix_20261219\assets\webp")
OUT = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\assets\og")
SANS = r"C:\Windows\Fonts\NotoSansTC-VF.ttf"
S = 1080

jobs = [
 ("game_g13.webp","infucoco-og-01-story-1x1.jpg","故事"),
 ("game_g69.webp","infucoco-og-02-pet-1x1.jpg","寵物"),
 ("game_g73.webp","infucoco-og-03-game-1x1.jpg","遊戲"),
 ("game_g76.webp","infucoco-og-04-picturebook-1x1.jpg","繪本"),
 ("infucoco_afterwork_coffee_sidewalk.webp","infucoco-og-05-life-1x1.jpg","生活"),
 ("infucoco_daisy_spring_walk.webp","infucoco-og-06-family-1x1.jpg","親子"),
 ("infucoco_door_glove_pet_welcome.webp","infucoco-og-07-home-1x1.jpg","家居"),
 ("infucoco_stage_spotlight_crowd_dusk.webp","infucoco-og-08-music-1x1.jpg","音樂"),
 ("game_g01_wrong_backup.webp","infucoco-og-09-knowledge-1x1.jpg","知識"),
 ("2infucoco_rooftop_city_cloud_moon.webp","infucoco-og-10-quote-1x1.jpg","金句"),
 ("game_g85.webp","infucoco-og-11-atlas-1x1.jpg","AI 指令大全"),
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

def lum(im,box):
    r=im.convert("RGB").crop(box).resize((30,15))
    px=list(r.getdata())
    return sum(0.299*p[0]+0.587*p[1]+0.114*p[2] for p in px)/len(px)

def make(src,dst,theme):
    im=Image.open(src).convert("RGB"); w,h=im.size
    sc=max(S/w,S/h); im=im.resize((int(w*sc+.5),int(h*sc+.5)),Image.LANCZOS)
    nw,nh=im.size
    left=int((nw-S)*0.62); top=int((nh-S)*0.34)
    im=im.crop((left,top,left+S,top+S))

    f2=medium(30); f1=heavy(84)
    d=ImageDraw.Draw(im)
    x=72
    y1=78
    y2=y1+96
    ink=(27,24,19) if lum(im,(30,40,620,260))>150 else (255,255,255)
    tracked(d,(x,y1),"infucoco",f1,ink,2)
    tracked(d,(x+4,y2),theme,f2,ink,10)
    im.save(OUT/dst,"JPEG",quality=88,optimize=True,progressive=True)
    return (OUT/dst).stat().st_size, ink

for s,o,t in jobs:
    sz,ink=make(find(s),o,t)
    print(f"{o:42} {sz/1024:6.1f}KB  {t}  ink={'dark' if ink[0]<100 else 'white'}")

