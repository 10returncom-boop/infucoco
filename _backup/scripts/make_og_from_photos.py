from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
import pathlib

SRC = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\_backup\before_pathfix_20261219\assets\webp")
OUT = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\assets\og")
SERIF = r"C:\Windows\Fonts\NotoSerifTC-VF.ttf"
SANS  = r"C:\Windows\Fonts\NotoSansTC-VF.ttf"
W,H = 1200,630

jobs = [
 ("game_g13.webp", "infucoco-og-01-girl-rainbow-easel.jpg"),
 ("game_g69.webp", "infucoco-og-02-girl-studio-sky.jpg"),
 ("game_g73.webp", "infucoco-og-03-girl-spring-field.jpg"),
 ("game_g76.webp", "infucoco-og-04-girl-drawing-day.jpg"),
 ("infucoco_afterwork_coffee_sidewalk.webp","infucoco-og-05-coffee-sidewalk-dusk.jpg"),
 ("infucoco_daisy_spring_walk.webp","infucoco-og-06-daisy-spring-walk.jpg"),
 ("infucoco_door_glove_pet_welcome.webp","infucoco-og-07-door-pet-welcome.jpg"),
 ("infucoco_stage_spotlight_crowd_dusk.webp","infucoco-og-08-stage-spotlight-dusk.jpg"),
 ("game_g01_wrong_backup.webp","infucoco-og-09-girl-paint-brush.jpg"),
 ("2infucoco_rooftop_city_cloud_moon.webp","infucoco-og-10-rooftop-city-moon.jpg"),
]
def find(name):
    hits = list(SRC.rglob(name))
    hits.sort(key=lambda p: (0 if "16x9" in str(p) else 1, -p.stat().st_size))
    return hits[0]

f = ImageFont.truetype(SERIF, 92)
fs = ImageFont.truetype(SANS, 22)

def luminance(im, box):
    r = im.crop(box).resize((40,20))
    px = list(r.getdata())
    return sum(0.299*p[0]+0.587*p[1]+0.114*p[2] for p in px)/len(px)

def make(src, dst):
    im = Image.open(src).convert("RGB")
    w,h = im.size
    sc = max(W/w, H/h)
    im = im.resize((int(w*sc+.5), int(h*sc+.5)), Image.LANCZOS)
    nw,nh = im.size
    im = im.crop(((nw-W)//2, int((nh-H)*0.42), (nw-W)//2+W, int((nh-H)*0.42)+H))

    # 底部整體漸層
    ov = Image.new("L",(W,H),0); d=ImageDraw.Draw(ov)
    for y in range(H-280,H):
        d.line([(0,y),(W,y)], fill=int(150*((y-(H-280))/280)**1.2))
    # 文字區局部霧面（橢圓 + 模糊）
    lo = Image.new("L",(W,H),0)
    ImageDraw.Draw(lo).ellipse([20, H-210, 760, H+40], fill=150)
    lo = lo.filter(ImageFilter.GaussianBlur(70))
    ov = ImageChops.lighter(ov, lo)
    dark = Image.new("RGBA",(W,H),(14,12,10,0)); dark.putalpha(ov)
    im = Image.alpha_composite(im.convert("RGBA"), dark)

    bright = luminance(im.convert("RGB"), (40, H-190, 700, H-20)) > 150
    ink = (27,24,19,255) if bright else (255,255,255,255)

    text="infucoco"; spacing=4
    dr=ImageDraw.Draw(im)
    widths=[dr.textlength(c,font=f) for c in text]
    x,y=64,H-152
    sh=Image.new("RGBA",(W,H),(0,0,0,0)); sd=ImageDraw.Draw(sh); cx=x
    for c,wd in zip(text,widths):
        sd.text((cx+2,y+3),c,font=f,fill=(0,0,0,160) if not bright else (255,255,255,120)); cx+=wd+spacing
    sh=sh.filter(ImageFilter.GaussianBlur(7))
    im=Image.alpha_composite(im,sh); dr=ImageDraw.Draw(im); cx=x
    for c,wd in zip(text,widths):
        dr.text((cx,y),c,font=f,fill=ink); cx+=wd+spacing
    dr.text((x+5,y+120),"STORY · GAME · AI PROMPT ATLAS",font=fs,fill=ink)
    im.convert("RGB").save(OUT/dst,"JPEG",quality=88,optimize=True,progressive=True)
    return (OUT/dst).stat().st_size, bright

for s,o in jobs:
    p=find(s); sz,b=make(p,o)
    print(f"{o:50} {sz/1024:6.1f}KB  亮底反黑:{b}")

