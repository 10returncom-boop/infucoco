from PIL import Image
p=r"assets\webp\game_g85.webp"
im=Image.open(p).convert("RGB")
w,h=im.size
print("orig",w,h)
top=int(h*0.30)          # 裁掉上方約 26% 天空
box=(0,top,w,h)
c=im.crop(box)
# 統一成 2048 寬
if c.width!=2048:
    c=c.resize((2048,int(c.height*2048/c.width)),Image.LANCZOS)
c.save(r"assets\webp\hero_atlas_girl.webp","WEBP",quality=88,method=6)
print("new",c.size)


