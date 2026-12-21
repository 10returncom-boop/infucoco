from PIL import Image, ImageDraw, ImageFont
import pathlib

SRC = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\_backup\before_pathfix_20261219\assets\webp")
OUT = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\assets\og")
SANS = r"C:\Windows\Fonts\NotoSansTC-VF.ttf"
W,H = 1200,630
CREAM = (251,247,239)
INK = (27,24,19)
IMGSZ = H  # 630 正方形，不裁人物

jobs = [
 ("game_g13.webp","infucoco-og-01-story-16x9.jpg","故事"),
 ("game_g69.webp","infucoco-og-02-pet-16x9.jpg","寵物"),
 ("game_g73.webp","infucoco-og-03-game-16x9.jpg","遊戲"),
 ("game_g76.webp","infucoco-og-04-picturebook-16x9.jpg","繪本"),
 ("infucoco_afterwork_coffee_sidewalk.webp","infucoco-og-05-life-16x9.jpg","生活"),
 ("infucoco_daisy_spring_walk.webp","infucoco-og-06-family-16x9.jpg","親子"),
 ("infucoco_door_glove_pet_welcome.webp","infucoco-og-07-home-16x9.jpg","家居"),
 ("infucoco_stage_spotlight_crowd_dusk.webp","infucoco-og-08-music-16x9.jpg","音樂"),
 ("game_g01_wrong_backup.webp","infucoco-og-09-knowledge-16x9.jpg","知識"),
 ("2infucoco_rooftop_city_cloud_moon.webp","infucoco-og-10-quote-16x9.jpg","金句"),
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
    im=Image.open(src).convert("RGB")
    w,h=im.size; s=min(w,h)
    left=(w-s)//2; top=int((h-s)*0.5)   # 正方形原圖，居中取滿
    sq=im.crop((left,top,left+s,top+s)).resize((IMGSZ,IMGSZ),Image.LANCZOS)

    canvas=Image.new("RGB",(W,H),CREAM)
    x0=W-IMGSZ  # 放最右
    # 左緣漸層淡出（讓圖片溶進奶油紙）
    mask=Image.new("L",(IMGSZ,IMGSZ),255)
    md=ImageDraw.Draw(mask)
    fade=150
    for x in range(fade):
        md.line([(x,0),(x,IMGSZ)], fill=int(255*(x/fade)))
    canvas.paste(sq,(x0,0),mask)

    d=ImageDraw.Draw(canvas)
    f1=heavy(76); f2=medium(27)
    tracked(d,(72,214),"infucoco",f1,INK,2)
    d.line([(76,332),(196,332)],fill=INK,width=3)
    tracked(d,(76,356),theme,f2,INK,10)
    canvas.save(OUT/dst,"JPEG",quality=88,optimize=True,progressive=True)
    return (OUT/dst).stat().st_size

for s,o,t in jobs:
    print(f"{o:44} {make(find(s),o,t)/1024:6.1f}KB  {t}")
