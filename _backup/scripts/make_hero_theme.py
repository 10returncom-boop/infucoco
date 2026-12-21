from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
import pathlib

SRC = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\_backup\before_pathfix_20261219\assets\webp")
OUT = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\assets\webp")
SANS = r"C:\Windows\Fonts\NotoSansTC-VF.ttf"
W, H = 1920, 820

jobs = [
 ("game_g13.webp","01-story","故事"),
 ("game_g69.webp","02-pet","寵物"),
 ("game_g73.webp","03-game","遊戲"),
 ("game_g76.webp","04-picturebook","繪本"),
 ("infucoco_afterwork_coffee_sidewalk.webp","05-life","生活"),
 ("infucoco_daisy_spring_walk.webp","06-family","親子"),
 ("infucoco_door_glove_pet_welcome.webp","07-home","家居"),
 ("infucoco_stage_spotlight_crowd_dusk.webp","08-music","音樂"),
 ("game_g01_wrong_backup.webp","09-knowledge","知識"),
 ("2infucoco_rooftop_city_cloud_moon.webp","10-quote","金句"),
 ("game_g85.webp","11-atlas","AI 指令大全"),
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

f1=heavy(104); f2=medium(54)
FG=H            # 前景方形邊長

def make(src,slug,theme):
    im=Image.open(src).convert("RGB"); w,h=im.size
    s=min(w,h); sq=im.crop(((w-s)//2,(h-s)//2,(w-s)//2+s,(h-s)//2+s))

    # 背景：整張圖鋪滿後極重模糊（70px）壓暗 → 只剩色調氛圍，人物化成色塊不會被誤認
    sc=max(W/sq.width,H/sq.height)
    big=sq.resize((int(sq.width*sc+.5),int(sq.height*sc+.5)),Image.LANCZOS)
    nw,nh=big.size
    bg=big.crop(((nw-W)//2,(nh-H)//2,(nw-W)//2+W,(nh-H)//2+H)).filter(ImageFilter.GaussianBlur(70))
    bg=ImageEnhance.Color(ImageEnhance.Brightness(bg).enhance(0.66)).enhance(1.15).convert("RGBA")
    ov=Image.new("RGBA",(W,H),(0,0,0,0)); od=ImageDraw.Draw(ov)
    for x in range(1150):
        a=int(132*(1-x/1150))
        if a>0: od.line([(x,0),(x,H)],fill=(0,0,0,a))
    bg=Image.alpha_composite(bg,ov)

    # 前景：完整插畫，等比放滿高度 → 人物一定完整、不被字壓到
    fg=sq.resize((FG,FG),Image.LANCZOS).convert("RGBA")
    mask=Image.new("L",(FG,FG),255); md=ImageDraw.Draw(mask); fe=90
    for i in range(fe): md.line([(i,0),(i,FG)],fill=int(255*i/fe))
    fg.putalpha(mask)
    x0=W-FG
    bg.alpha_composite(fg,(x0,0))

    bx,by=96,104
    sh=Image.new("RGBA",(W,H),(0,0,0,0)); sd=ImageDraw.Draw(sh)
    tracked(sd,(bx+4,by+6),"infucoco",f1,(0,0,0,214),3)
    sd.line([(bx+2,by+128),(bx+252,by+128)],fill=(0,0,0,205),width=5)
    tracked(sd,(bx+2,by+156),theme,f2,(0,0,0,205),12)
    bg=Image.alpha_composite(bg,sh.filter(ImageFilter.GaussianBlur(12)))

    d=ImageDraw.Draw(bg); ink=(255,255,255,255)
    tracked(d,(bx,by),"infucoco",f1,ink,3)
    d.line([(bx-2,by+124),(bx+248,by+124)],fill=ink,width=5)
    tracked(d,(bx-2,by+152),theme,f2,ink,12)
    out=OUT/f"hero-{slug}-infucoco.webp"
    bg.convert("RGB").save(out,"WEBP",quality=88,method=6)
    return out.stat().st_size

for s,slug,t in jobs:
    print(f"hero-{slug:16} {make(find(s),slug,t)/1024:6.1f}KB  {t}")



