from PIL import Image, ImageDraw, ImageFont, ImageFilter
import pathlib

SRC = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\_backup\before_pathfix_20261219\assets\webp")
OUT = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\assets\webp")
PRE = pathlib.Path(r"D:\_____325WWW______21站\infucoco.com\_shots\atlas-hero")
SANS = r"C:\Windows\Fonts\NotoSansTC-VF.ttf"
W, H = 2048, 620

# 來源, slug, 主題, 垂直位置, 水平位移(-0.5~0.5，正=往右取景)
jobs = [
    ("game_g85.webp", "atlas-ai", "AI 指令大全", 0.45, 0.0),
    ("infucoco_stage_spotlight_crowd_dusk.webp", "atlas-prompts", "AI 指令索引", 0.40, 0.0),
    ("2infucoco_rooftop_city_cloud_moon.webp", "atlas-resources", "AI 資源庫", 0.42, 0.0),
    ("infucoco_daisy_spring_walk.webp", "atlas-all", "全站指令總覽", 0.40, 0.0),
    ("game_g73.webp", "atlas-ind", "產業指令", 0.36, 0.0),
    ("game_g01_wrong_backup.webp", "atlas-mgmt", "經營管理", 0.36, 0.0),
    ("infucoco_door_glove_pet_welcome.webp", "atlas-product", "產品指令", 0.36, 0.0),
    ("game_g13.webp", "atlas-story", "故事指令", 0.30, 0.0),
]

def find(n):
    h = list(SRC.rglob(n)); h.sort(key=lambda p: (0 if "16x9" in str(p) else 1, -p.stat().st_size)); return h[0]

def heavy(px):
    f = ImageFont.truetype(SANS, px); f.set_variation_by_name("Black"); return f

def tracked(d, xy, text, font, fill, tr):
    x = xy[0]
    for c in text:
        d.text((x, xy[1]), c, font=font, fill=fill); x += d.textlength(c, font=font) + tr

f1 = heavy(76)
f2 = heavy(108)
BX, BY = 112, 150

def make(src, slug, theme, vp, hx):
    im = Image.open(src).convert("RGB"); w, h = im.size
    s = min(w, h); sq = im.crop(((w - s) // 2, (h - s) // 2, (w - s) // 2 + s, (h - s) // 2 + s))
    sc = max(W / sq.width, H / sq.height)
    big = sq.resize((int(sq.width * sc + .5), int(sq.height * sc + .5)), Image.LANCZOS)
    nw, nh = big.size
    x = int((nw - W) * (0.5 + hx)); y = int((nh - H) * vp)
    x = max(0, min(x, nw - W)); y = max(0, min(y, nh - H))
    can = big.crop((x, y, x + W, y + H)).convert("RGBA")

    sh3 = Image.new("RGBA", (W, H), (0, 0, 0, 0)); s3 = ImageDraw.Draw(sh3)
    tracked(s3, (BX + 5, BY + 6), "infucoco", f1, (0, 0, 0, 210), 3)
    tracked(s3, (BX + 5, BY + 104), theme, f2, (0, 0, 0, 210), 8)
    can = Image.alpha_composite(can, sh3.filter(ImageFilter.GaussianBlur(1)))

    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(sh)
    tracked(sd, (BX, BY + 24), "infucoco", f1, (0, 0, 0, 90), 3)
    tracked(sd, (BX, BY + 126), theme, f2, (0, 0, 0, 95), 8)
    can = Image.alpha_composite(can, sh.filter(ImageFilter.GaussianBlur(34)))

    d = ImageDraw.Draw(can); ink = (255, 255, 255, 255)
    tracked(d, (BX, BY), "infucoco", f1, ink, 3)
    tracked(d, (BX, BY + 98), theme, f2, ink, 8)

    out = OUT / f"hero-{slug}-infucoco.webp"
    can.convert("RGB").save(out, "WEBP", quality=88, method=6)
    PRE.mkdir(parents=True, exist_ok=True)
    can.convert("RGB").save(PRE / f"hero-{slug}-infucoco.jpg", "JPEG", quality=90)
    return out.stat().st_size

for s, slug, t, vp, hx in jobs:
    print(f"hero-{slug:16} {make(find(s), slug, t, vp, hx)/1024:6.1f}KB  {t}")
