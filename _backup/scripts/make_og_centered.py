from PIL import Image, ImageDraw, ImageFont, ImageFilter
import pathlib

SRC = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\_backup\before_pathfix_20261219\assets\webp")
OUT = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\assets\og")
SANS = r"C:\Windows\Fonts\NotoSansTC-VF.ttf"
W,H = 1200,630

jobs = [
 ("game_g13.webp","infucoco-og-01-girl-rainbow-easel.jpg","星星月亮"),
 ("game_g69.webp","infucoco-og-02-girl-studio-sky.jpg","桌上小世界"),
 ("game_g73.webp","infucoco-og-03-girl-spring-field.jpg","摩天輪之夜"),
 ("game_g76.webp","infucoco-og-04-girl-drawing-day.jpg","夜釣月亮"),
 ("infucoco_afterwork_coffee_sidewalk.webp","infucoco-og-05-coffee-sidewalk-dusk.jpg","雪夜窗景"),
 ("infucoco_daisy_spring_walk.webp","infucoco-og-06-daisy-spring-walk.jpg","春日彩虹"),
 ("infucoco_door_glove_pet_welcome.webp","infucoco-og-07-door-pet-welcome.jpg","蘋果小屋"),
 ("infucoco_stage_spotlight_crowd_dusk.webp","infucoco-og-08-stage-spotlight-dusk.jpg","舞台聚光"),
 ("game_g01_wrong_backup.webp","infucoco-og-09-girl-paint-brush.jpg","時光沙漏"),
 ("2infucoco_rooftop_city_cloud_moon.webp","infucoco-og-10-rooftop-city-moon.jpg","月亮茶匙"),
]
def find(name):
    hits=list(SRC.rglob(name)); hits.sort(key=lambda p:(0 if "16x9" in str(p) else 1,-p.stat().st_size)); return hits[0]

def heavy(px):
    f=ImageFont.truetype(SANS,px); f.set_variation_by_name("Black"); return f
def medium(px):
    f=ImageFont.truetype(SANS,px); f.set_variation_by_name("Medium"); return f

def draw_tracked(d, xy, text, font, fill, tracking, anchor_center_x=None):
    widths=[d.textlength(c,font=font) for c in text]
    total=sum(widths)+tracking*(len(text)-1)
    x = xy[0]-total/2 if anchor_center_x else xy[0]
    for c,w in zip(text,widths):
        d.text((x,xy[1]),c,font=font,fill=fill); x+=w+tracking
    return total

def measure(d,text,font,tracking):
    widths=[d.textlength(c,font=font) for c in text]
    return sum(widths)+tracking*(len(text)-1)

def make(src,dst,theme):
    im=Image.open(src).convert("RGB"); w,h=im.size
    sc=max(W/w,H/h); im=im.resize((int(w*sc+.5),int(h*sc+.5)),Image.LANCZOS)
    nw,nh=im.size; ox,oy=(nw-W)//2,int((nh-H)*0.45)
    im=im.crop((ox,oy,ox+W,oy+H)).convert("RGBA")

    # 中央柔和暗霧（橢圓 + 大模糊），只為壓字可讀
    m=Image.new("L",(W,H),0)
    ImageDraw.Draw(m).ellipse([W*0.10,H*0.28,W*0.90,H*0.86],fill=138)
    m=m.filter(ImageFilter.GaussianBlur(90))
    scrim=Image.new("RGBA",(W,H),(10,9,8,0)); scrim.putalpha(m)
    im=Image.alpha_composite(im,scrim)

    f1=heavy(92); f2=medium(30)
    d=ImageDraw.Draw(im)
    t1,t2="infucoco",theme
    tr1,tr2=3,10
    w1=measure(d,t1,f1,tr1); w2=measure(d,t2,f2,tr2)
    b1,b2=f1.getbbox(t1),f2.getbbox(t2)
    h1=b1[3]-b1[1]; h2=b2[3]-b2[1]
    gap=26
    block=h1+gap+h2
    top=(H-block)//2
    y1=top-b1[1]; y2=top+h1+gap-b2[1]

    # 陰影
    sh=Image.new("RGBA",(W,H),(0,0,0,0)); sd=ImageDraw.Draw(sh)
    draw_tracked(sd,(W/2+3,y1+4),t1,f1,(0,0,0,170),tr1,True)
    draw_tracked(sd,(W/2+2,y2+3),t2,f2,(0,0,0,150),tr2,True)
    sh=sh.filter(ImageFilter.GaussianBlur(8))
    im=Image.alpha_composite(im,sh)

    d=ImageDraw.Draw(im)
    draw_tracked(d,(W/2,y1),t1,f1,(255,255,255,255),tr1,True)
    d.line([(W/2-34,y2-22),(W/2+34,y2-22)],fill=(255,255,255,190),width=2)
    draw_tracked(d,(W/2,y2),t2,f2,(255,255,255,255),tr2,True)

    im.convert("RGB").save(OUT/dst,"JPEG",quality=88,optimize=True,progressive=True)
    return (OUT/dst).stat().st_size

for s,o,th in jobs:
    print(f"{o:48} {make(find(s),o,th)/1024:6.1f}KB  {th}")
