# -*- coding: utf-8 -*-
"""
infucoco 各區塊 OG 分享圖 + favicon 產生器
- OG：1200x630，Noto Sans TC（思源黑體）粗體，文字由 PIL 實繪（不靠 AI 生字，避免缺字/亂碼）
- favicon：512 / 180 / 32 / 16 px，圓角方形 + 單字標記
執行：python gen_og.py
"""
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OG_DIR = os.path.join(ROOT, "assets", "og")
ICON_DIR = os.path.join(ROOT, "assets", "icons")
os.makedirs(OG_DIR, exist_ok=True)
os.makedirs(ICON_DIR, exist_ok=True)

W, H = 1200, 630
NOTO = r"C:\Windows\Fonts\NotoSansTC-VF.ttf"
FALLBACK = r"C:\Windows\Fonts\msjhbd.ttc"


def font(size, bold=True):
    for path in (NOTO, FALLBACK):
        if not os.path.exists(path):
            continue
        try:
            f = ImageFont.truetype(path, size)
            if path == NOTO:
                try:
                    axes = f.get_variation_axes()
                    f.set_variation_by_axes([700 if bold else 400 if len(axes) == 1 else 700])
                except Exception:
                    pass
            return f
        except Exception:
            continue
    return ImageFont.load_default()


def cover(path, w, h, pos="center"):
    im = Image.open(path).convert("RGB")
    iw, ih = im.size
    s = max(w / iw, h / ih)
    im = im.resize((max(w, int(iw * s + 0.5)), max(h, int(ih * s + 0.5))), Image.LANCZOS)
    iw, ih = im.size
    if pos == "right":
        left = iw - w
    elif pos == "left":
        left = 0
    else:
        left = (iw - w) // 2
    top = (ih - h) // 2
    return im.crop((left, top, left + w, top + h))


def vertical_gradient(w, h, top_a, bottom_a, color=(0, 0, 0)):
    g = Image.linear_gradient("L").resize((w, h))
    g = g.point(lambda v: int(top_a + (bottom_a - top_a) * v / 255))
    layer = Image.new("RGB", (w, h), color)
    return layer, g


def horizontal_gradient(w, h, left_a, right_a, color=(0, 0, 0)):
    g = Image.linear_gradient("L").rotate(-90, expand=True).resize((w, h))
    g = g.point(lambda v: int(left_a + (right_a - left_a) * v / 255))
    layer = Image.new("RGB", (w, h), color)
    return layer, g


def apply_overlay(base, w, h):
    l1, m1 = vertical_gradient(w, h, 70, 215)
    base.paste(l1, (0, 0), m1)
    l2, m2 = horizontal_gradient(w, h, 205, 20)
    base.paste(l2, (0, 0), m2)
    return base


def diag_gradient(w, h, c1, c2):
    base = Image.new("RGB", (w, h), c1)
    top = Image.new("RGB", (w, h), c2)
    mask = Image.linear_gradient("L").rotate(35, expand=False, fillcolor=0).resize((w, h))
    mask = mask.filter(ImageFilter.GaussianBlur(0.5))
    base.paste(top, (0, 0), mask)
    return base


def wrap_chars(draw, text, f, maxw):
    lines, cur = [], ""
    for ch in text:
        trial = cur + ch
        if draw.textlength(trial, font=f) <= maxw:
            cur = trial
        else:
            lines.append(cur)
            cur = ch
    if cur:
        lines.append(cur)
    return lines


def balanced_lines(draw, text, f, maxw):
    """優先單行；需折行時做左右等寬的平衡斷行，避免孤字。"""
    if draw.textlength(text, font=f) <= maxw:
        return [text]
    best, best_diff = None, None
    for k in range(1, len(text)):
        a, b = text[:k], text[k:]
        wa, wb = draw.textlength(a, font=f), draw.textlength(b, font=f)
        if wa <= maxw and wb <= maxw:
            diff = abs(wa - wb)
            if best_diff is None or diff < best_diff:
                best, best_diff = [a, b], diff
    return best if best else wrap_chars(draw, text, f, maxw)


def draw_text(draw, xy, text, f, fill, shadow=True, anchor=None, spacing=0):
    x, y = xy
    if shadow:
        draw.text((x + 2, y + 3), text, font=f, fill=(0, 0, 0, 120), anchor=anchor)
    draw.text((x, y), text, font=f, fill=fill, anchor=anchor)


SECTIONS = [
    dict(key="home", file="bronze-home", bg="assets/webp/infucoco_night_redapple_house_stand.webp",
         label="INFUCOCO", title="文創數字的異想世界",
         sub="故事・遊戲・文字工具，加上 5,320 條 AI 指令庫",
         icon="i", c1=(227, 107, 0), c2=(95, 63, 168), accent=(255, 226, 122)),
    dict(key="stories", file="bronze-stories", bg="assets/webp/infucoco_heart_fireworks_gazing_night.webp", pos="left",
         label="STORIES", title="療癒故事與寓言",
         sub="睡前十分鐘，跟著小女孩走進會呼吸的異想世界",
         icon="語", c1=(107, 63, 168), c2=(226, 110, 150), accent=(255, 226, 122)),
    dict(key="games", file="bronze-games", bg="assets/webp/game_g42.webp",
         label="MINI GAMES", title="療癒小遊戲",
         sub="猜心測驗、捉迷藏、睡前小遊戲，玩完心就軟了",
         icon="遊", c1=(62, 155, 111), c2=(45, 27, 105), accent=(255, 226, 122)),
    dict(key="tools", file="bronze-tools", bg=None,
         label="TOOLBOX", title="文字與符號工具",
         sub="特殊符號・Emoji・顏文字・花式字體，一鍵複製",
         icon="符", c1=(227, 107, 0), c2=(214, 75, 122), accent=(255, 226, 122)),
    dict(key="atlas", file="bronze-atlas", bg="assets/og/_bg-atlas.jpg",
         label="AI PROMPT ATLAS", title="AI 主題指令庫",
         sub="100 主題 × 30 任務型態，5,320 條可直接複製的指令",
         icon="AI", c1=(20, 26, 60), c2=(60, 50, 140), accent=(150, 200, 255)),
    dict(key="shop", file="bronze-shop", bg="assets/og/_bg-shop.jpg", pos="right",
         label="SHOP", title="茶與香・線上選物",
         sub="一杯茶的時間，把日子過得慢一點",
         icon="茶", c1=(150, 96, 52), c2=(74, 46, 30), accent=(255, 226, 150)),
    dict(key="brand", file="bronze-brand", bg="assets/webp/infucoco_bench_cherry_petals.webp", pos="left",
         label="ABOUT", title="關於 infucoco",
         sub="一個把數字、故事與手感溫度揉在一起的文創品牌",
         icon="關", c1=(227, 107, 0), c2=(95, 63, 168), accent=(255, 226, 122)),
]


def build_og(s):
    PW = 566               # 左側紙面板寬
    IW = W - PW            # 右側圖片寬
    PAPER = (251, 246, 236)
    INK = (28, 26, 21)
    SOFT = (110, 103, 87)

    canvas = Image.new("RGB", (W, H), PAPER)

    # ---------- 右側圖片 ----------
    if s["bg"] and os.path.exists(os.path.join(ROOT, s["bg"])):
        img = cover(os.path.join(ROOT, s["bg"]), IW, H, s.get("pos", "center"))
    else:
        img = diag_gradient(IW, H, s["c1"], s["c2"])
        wm = Image.new("RGBA", (IW, H), (0, 0, 0, 0))
        wd = ImageDraw.Draw(wm)
        for i, ch in enumerate(["★", "♥", "A", "#", "@", "%"]):
            wd.text((IW / 2 - 130 + (i % 3) * 130, 250 + (i // 3) * 200), ch,
                    font=font(150), fill=(255, 255, 255, 34), anchor="mm")
        img = Image.alpha_composite(img.convert("RGBA"), wm).convert("RGB")
    # 圖片下緣暗角，增加層次
    l1, m1 = vertical_gradient(IW, H, 0, 110)
    img.paste(l1, (0, 0), m1)
    canvas.paste(img, (PW, 0))

    # ---------- 紙面板與接縫陰影 ----------
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    ld.rectangle([0, 0, PW, H], fill=PAPER + (255,))
    canvas = Image.alpha_composite(canvas.convert("RGBA"), layer)
    seam = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    g = Image.linear_gradient("L").rotate(-90, expand=True).resize((70, H))
    g = g.point(lambda v: int(95 - v * 95 / 255))
    seam.paste(Image.new("RGB", (70, H), (0, 0, 0)), (PW, 0), g)
    canvas = Image.alpha_composite(canvas, seam)

    d = ImageDraw.Draw(canvas)

    # 頂部色條
    d.rectangle([0, 0, W, 8], fill=s["c1"] + (255,))

    # 品牌列
    d.text((56, 52), "infucoco", font=font(36), fill=INK + (255,))
    d.text((57, 104), "文創數字的異想世界", font=font(24, False), fill=SOFT + (255,))

    # 分類藥丸
    fpill = font(24)
    label = s["label"]
    pw = d.textlength(label, font=fpill)
    d.rounded_rectangle([56, 172, 56 + pw + 44, 172 + 46], radius=23, fill=s["c1"] + (255,))
    d.text((56 + 22, 172 + 23), label, font=fpill, fill=(255, 255, 255, 255), anchor="lm")

    # 主標（自動換行 / 縮字，最多兩行）
    lines, fsize = [], 66
    for size in range(66, 40, -2):
        f = font(size)
        lines = balanced_lines(d, s["title"], f, PW - 112)
        if len(lines) <= 2:
            fsize = size
            break
    ft = font(fsize)
    y = 172 + 46 + 46
    for line in lines:
        d.text((56, y), line, font=ft, fill=INK + (255,))
        y += fsize + 12

    # 副標
    fs = font(26, False)
    y += 14
    for line in wrap_chars(d, s["sub"], fs, PW - 112):
        d.text((56, y), line, font=fs, fill=SOFT + (255,))
        y += 38

    # 底部署名
    d.rectangle([56, H - 92, 112, H - 88], fill=s["c1"] + (255,))
    d.text((130, H - 90), "infucoco.com", font=font(24, False), fill=SOFT + (255,), anchor="lm")

    out = os.path.join(OG_DIR, s["file"] + ".png")
    canvas.convert("RGB").save(out, "PNG", optimize=True)
    canvas.convert("RGB").save(os.path.join(OG_DIR, s["file"] + ".jpg"), "JPEG", quality=88, optimize=True)
    return out


def rounded_mask(size, radius):
    m = Image.new("L", (size, size), 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=255)
    return m


def build_favicon(key, icon, c1, c2, accent):
    S = 1024
    base = Image.new("RGB", (S, S), c1)
    top = Image.new("RGB", (S, S), c2)
    grad = Image.linear_gradient("L").resize((S, S)).point(lambda v: int(v * 0.9))
    base.paste(top, (0, 0), grad)
    # 左上柔光
    glow = Image.new("L", (S, S), 0)
    ImageDraw.Draw(glow).ellipse([-S * 0.35, -S * 0.45, S * 0.75, S * 0.55], fill=70)
    glow = glow.filter(ImageFilter.GaussianBlur(S * 0.12))
    base = Image.composite(Image.new("RGB", (S, S), (255, 255, 255)), base, glow.point(lambda v: v // 3))
    base = base.convert("RGBA")
    d = ImageDraw.Draw(base)
    # 內圈亮邊
    d.rounded_rectangle([24, 24, S - 24, S - 24], radius=210, outline=(255, 255, 255, 60), width=10)

    f = font(540 if len(icon) <= 1 else 400)
    d.text((S / 2, S / 2 + 6), icon, font=f, fill=(0, 0, 0, 40), anchor="mm")
    d.text((S / 2, S / 2), icon, font=f, fill=(255, 255, 255, 255), anchor="mm")

    m = rounded_mask(S, 210)
    out = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    out.paste(base, (0, 0), m)
    paths = {}
    for size, name in ((512, "512.png"), (180, "180.png"), (32, "32.png"), (16, "16.png")):
        p = os.path.join(ICON_DIR, "%s-%s" % (key, name))
        out.resize((size, size), Image.LANCZOS).save(p, "PNG", optimize=True)
        paths[size] = p
    # ico（多尺寸）
    ico = os.path.join(ICON_DIR, "%s.ico" % key)
    out.resize((256, 256), Image.LANCZOS).save(
        ico, sizes=[(16, 16), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
    paths["ico"] = ico
    return paths


if __name__ == "__main__":
    for s in SECTIONS:
        p = build_og(s)
        print("OG  ", os.path.relpath(p, ROOT), os.path.getsize(p) // 1024, "KB")
    for s in SECTIONS:
        build_favicon(s["key"], s["icon"], s["c1"], s["c2"], s["accent"])
        print("ICON", s["key"])




