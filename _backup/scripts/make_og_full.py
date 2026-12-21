from PIL import Image, ImageDraw, ImageFont, ImageFilter
import pathlib

SRC = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\_backup\before_pathfix_20261219\assets\webp")
OUT = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\assets\og")
SANS = r"C:\Windows\Fonts\NotoSansTC-VF.ttf"
W, H = 1200, 630

# 全圖滿版（無漸層、無遮罩）＋ 白字 ＋ 立體擠出影 + 模糊投影
# 參數：來源, 輸出, 主題, 垂直裁切, 文字錨點, 字級倍率, 額外放大
jobs = [
 ("game_g13.webp","infucoco-og-01-story-full.jpg","故事",0.34,"lt",1.00,1.00),
 ("game_g69.webp","infucoco-og-02-pet-full.jpg","寵物",0.00,"lt",0.66,1.10),
 ("game_g73.webp","infucoco-og-03-game-full.jpg","遊戲",0.34,"lt",1.00,1.00),
 ("game_g76.webp","infucoco-og-04-picturebook-full.jpg","繪本",0.40,"rt",1.00,1.00),
 ("infucoco_afterwork_coffee_sidewalk.webp","infucoco-og-05-life-full.jpg","生活",0.55,"lt",1.00,1.00),
 ("infucoco_daisy_spring_walk.webp","infucoco-og-06-family-full.jpg","親子",0.40,"lt",1.00,1.00),
 ("infucoco_door_glove_pet_welcome.webp","infucoco-og-07-home-full.jpg","家居",0.36,"lt",1.00,1.00),
 ("infucoco_stage_spotlight_crowd_dusk.webp","infucoco-og-08-music-full.jpg","音樂",0.40,"lt",1.00,1.00),
 ("game_g01_wrong_backup.webp","infucoco-og-09-knowledge-full.jpg","知識",0.36,"lt",1.00,1.00),
 ("2infucoco_rooftop_city_cloud_moon.webp","infucoco-og-10-quote-full.jpg","金句",0.40,"lt",1.00,1.00),
 ("game_g85.webp","infucoco-og-11-atlas-full.jpg","AI 指令大全",0.52,"lt",1.00,1.00),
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

meas=ImageDraw.Draw(Image.new("RGBA",(8,8)))

def make(src,dst,theme,vp,anchor="lt",fs=1.0,z=1.0):
    im=Image.open(src).convert("RGB"); w,h=im.size
    s=min(w,h); sq=im.crop(((w-s)//2,(h-s)//2,(w-s)//2+s,(h-s)//2+s))
    sc=max(W/sq.width,H/sq.height)*z
    big=sq.resize((int(sq.width*sc+.5),int(sq.height*sc+.5)),Image.LANCZOS)
    nw,nh=big.size
    x=(nw-W)//2; y=int((nh-H)*vp)
    can=big.crop((x,y,x+W,y+H)).convert("RGBA")

    f1=heavy(int(112*fs)); f2=medium(int(58*fs))
    m=56
    bw=int(sum(meas.textlength(c,font=f1)+3 for c in "infucoco"))-3
    lh=int(f1.size*1.12)
    th=lh+int(f1.size*0.26)
    bh=th+f2.size+20
    bx = m if anchor in ("lt","lb") else W-m-bw
    by = m if anchor in ("lt","rt") else H-m-bh

    # ① 立體擠出影（右下 +4,+5，幾乎不模糊）
    sh3=Image.new("RGBA",(W,H),(0,0,0,0)); s3=ImageDraw.Draw(sh3)
    tracked(s3,(bx+4,by+5),"infucoco",f1,(0,0,0,205),3)
    tracked(s3,(bx+2,by+th),theme,f2,(0,0,0,190),int(12*fs))
    can=Image.alpha_composite(can,sh3.filter(ImageFilter.GaussianBlur(1)))
    # ② 模糊投影
    sh=Image.new("RGBA",(W,H),(0,0,0,0)); sd=ImageDraw.Draw(sh)
    tracked(sd,(bx,by+20),"infucoco",f1,(0,0,0,85),3)
    tracked(sd,(bx-1,by+th+15),theme,f2,(0,0,0,80),int(12*fs))
    can=Image.alpha_composite(can,sh.filter(ImageFilter.GaussianBlur(32)))

    d=ImageDraw.Draw(can); ink=(255,255,255,255)
    tracked(d,(bx,by),"infucoco",f1,ink,3)
    tracked(d,(bx-2,by+th),theme,f2,ink,int(12*fs))
    can.convert("RGB").save(OUT/dst,"JPEG",quality=88,optimize=True,progressive=True)
    return (OUT/dst).stat().st_size

for j in jobs:
    s,o,t,vp=j[0],j[1],j[2],j[3]
    an=j[4] if len(j)>4 else "lt"; fs=j[5] if len(j)>5 else 1.0; z=j[6] if len(j)>6 else 1.0
    print(f"{o:40} {make(find(s),o,t,vp,an,fs,z)/1024:6.1f}KB  {t:10} {an} fs={fs} z={z}")



