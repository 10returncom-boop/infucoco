from PIL import Image, ImageDraw, ImageFont, ImageFilter
import pathlib

SRC = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\_backup\before_pathfix_20261219\assets\webp")
OUT = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\assets\webp")
SANS = r"C:\Windows\Fonts\NotoSansTC-VF.ttf"
W, H = 1920, 820

# 檔名, 主題, 垂直裁切位置（0=最上 1=最下）
jobs = [
 ("game_g13.webp","01-story","故事",0.34),
 ("game_g69.webp","02-pet","寵物",0.00),
 ("game_g73.webp","03-game","遊戲",0.34),
 ("game_g76.webp","04-picturebook","繪本",0.40),
 ("infucoco_afterwork_coffee_sidewalk.webp","05-life","生活",0.55),
 ("infucoco_daisy_spring_walk.webp","06-family","親子",0.40),
 ("infucoco_door_glove_pet_welcome.webp","07-home","家居",0.36),
 ("infucoco_stage_spotlight_crowd_dusk.webp","08-music","音樂",0.40),
 ("game_g01_wrong_backup.webp","09-knowledge","知識",0.36),
 ("2infucoco_rooftop_city_cloud_moon.webp","10-quote","金句",0.40),
 ("game_g85.webp","11-atlas","AI 指令大全",0.52),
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
def detail(im):
    e=im.convert("L").filter(ImageFilter.FIND_EDGES); px=list(e.getdata()); return sum(px)/len(px)
def lum(im):
    px=list(im.convert("L").getdata()); return sum(px)/len(px)

f1=heavy(104); f2=medium(54)
BW,BH=640,300

def make(src,slug,theme,vp):
    im=Image.open(src).convert("RGB"); w,h=im.size
    s=min(w,h); sq=im.crop(((w-s)//2,(h-s)//2,(w-s)//2+s,(h-s)//2+s))
    sc=max(W/sq.width,H/sq.height)
    big=sq.resize((int(sq.width*sc+.5),int(sq.height*sc+.5)),Image.LANCZOS)
    nw,nh=big.size
    x=(nw-W)//2; y=int((nh-H)*vp)
    can=big.crop((x,y,x+W,y+H)).convert("RGBA")

    # 在畫面左 60% 找最乾淨（細節最少、偏暗）的區塊放字，避開人物
    bx,by=72,72


    # 立體感投影（乾淨、非模糊污影）：
    # ① 硬邊擠出影（右下 +4,+5，不模糊）→ 產生厚度
    # ② 遠景柔影（往下放、散開、淡）→ 產生浮起層次
    sh3=Image.new("RGBA",(W,H),(0,0,0,0)); s3=ImageDraw.Draw(sh3)
    tracked(s3,(bx+4,by+5),"infucoco",f1,(0,0,0,205),3)
    tracked(s3,(bx+2,by+157),theme,f2,(0,0,0,190),12)
    can=Image.alpha_composite(can,sh3.filter(ImageFilter.GaussianBlur(1)))
    sh=Image.new("RGBA",(W,H),(0,0,0,0)); sd=ImageDraw.Draw(sh)
    tracked(sd,(bx,by+22),"infucoco",f1,(0,0,0,85),3)
    tracked(sd,(bx-1,by+174),theme,f2,(0,0,0,80),12)
    can=Image.alpha_composite(can,sh.filter(ImageFilter.GaussianBlur(36)))


    d=ImageDraw.Draw(can); ink=(255,255,255,255)
    tracked(d,(bx,by),"infucoco",f1,ink,3)
    tracked(d,(bx-2,by+152),theme,f2,ink,12)
    out=OUT/f"hero-{slug}-infucoco.webp"
    can.convert("RGB").save(out,"WEBP",quality=88,method=6)
    return out.stat().st_size,(bx,by)

for s,slug,t,vp in jobs:
    sz,b=make(find(s),slug,t,vp)
    print(f"hero-{slug:16} {sz/1024:6.1f}KB  {t:10} 字位置 {b}")






