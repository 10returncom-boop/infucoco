# infucoco 首頁 OG 圖版本留存清單

留存位置：`D:\_____325WWW______21站\infucoco.com\_standby\og-versions\`
（原 `_standy` 已依 2026-12-22 指示更名為 `_standby`）
用途：每一版改動都留檔，可隨時回退或比對，不覆蓋舊版。

## 目前採用的版本

**v06 `infucoco-og-v06-bigger-3layer-shadow-1200x630-CHOSEN.jpg`（水平）＋ `infucoco-og-v06-bigger-3layer-shadow-1x1.jpg`（方形）**
＝字級 118、三層疊字黑影（實心黑影向右下偏移 5px／11px、8px 柔化）＋5 層 3px 黑邊外擴＋最後壓白字。
已覆寫站內 `assets/og/infucoco-og-main-1200x630.jpg`（SHA 前 16：`BF6B1B91D70B5EE8`）與 `assets/og/infucoco-og-main-1x1.jpg`（`5BEDBC2E2BB1E78A`），尚未 push／部署。

## 一、共同素材
| 檔案 | 說明 |
| --- | --- |
| `infucoco-og-base-apple-house-1200x1239.png` | 底圖：蘋果屋插畫 1200×1239 |
| `infucoco-og-font-fredoka-700.ttf` | 字標字型：Fredoka wght=700 靜態實例（與 hero h1 同字型） |
| `_pre-deploy\` | 部署前還原點：換版前線上的 v05 兩檔 |

## 二、版本一覽

| 版本 | 檔名（含尺寸） | 內容重點 |
| --- | --- | --- |
| v01 | `...-v01-georgia-center-1200x630.jpg` | Georgia Bold 置中、帶前導冒號「: infucoco」 |
| v02 | `...-v02-georgia-center-tuned-1200x630.jpg` / `-1x1.jpg` | Georgia 微調字級位置，加入方形版 |
| v03 | `...-v03-fredoka700-leftshift-1200x630.jpg` | 改 Fredoka 700（hero 同字型），字標左移 |
| v04 | `...-v04-fredoka700-nocolon-leftshift-1200x630.jpg` / `-1x1.jpg` | 去前導冒號，只留 infucoco |
| v05 | `...-v05-shoulder-align-1200x630.jpg` / `-1x1.jpg` | 右端對齊女孩左肩（換版前的線上版本） |
| **v06** | `...-v06-bigger-3layer-shadow-1200x630-CHOSEN.jpg` / `-1x1.jpg` | **採用版**：字級 118＋三層黑影＋5 層 3px 外擴 |
| v07 | `...-v07-3d-mild-rightslant-1200x630.jpg` / `-1x1.jpg` | 3D 收斂版：右斜 16 層 |
| v08 | `...-v08-3d-strong-rightslant-1200x630.jpg` / `-1x1.jpg` | 3D 強化版：右斜 24 層＋上方 9 層加厚＋5px 描邊 |
| v09 | `...-v09-3d-topleft-gradient-light-1200x630.jpg` / `-1x1.jpg` | v08＋左上漸層陰影（淡） |
| v10 | `...-v10-3d-topleft-gradient-strong-1200x630.jpg` / `-1x1.jpg` | v08＋左上漸層陰影（濃） |
| v11 | `...-v11-thin-bottom-top-shadow-1200x630.jpg` / `-1x1.jpg` | 下方黑邊減薄（12 層）＋上方三層柔影 |

## 三、技術參數（可重現）

- 工具：ffmpeg 9.0.2，`drawtext` + `gblur` + `colorchannelmixer` + `overlay`，未使用生成模型（不耗額度）。
- 水平版基準：字級 118、右端 `x=656-text_w`、垂直 `y=402-text_h/2`。
- 方形版基準：字級 64、右端 `x=352-text_w`、垂直 `y=304-text_h/2`。
- 裁切：水平 `scale=1200:1239,crop=1200:630:0:230`；方形 `crop=1100:1100:50:150,scale=630:630`。
- 3D 版本深度換算：每層 `dx=i*1.55`、`dy=i*0.95`（v08 為 24 層，v11 為 12 層）。
- 輸出：JPEG `-q:v 3`，必須加 `-frames:v 1`（否則 image2 muxer 會因多影格報 `Invalid argument`）。
- PowerShell 拼 ffmpeg 字串時 `$var:` 會被當成 scope 變數（`fontsize=$size:fontcolor` 會壞掉），務必用字串串接。

## 四、部署流程（需用戶明確同意才執行）

1. 覆寫 `assets/og/infucoco-og-main-1200x630.jpg`、`-1x1.jpg`（本次已完成，待命）
2. 把 `_standby`、`_backup` 加入 `.assetsignore`，避免備份檔被公開
3. `git commit` → `git push origin main`（`github.com/10returncom-boop/infucoco`）
4. `wrangler pages deploy "." --project-name infucoco --branch main --commit-dirty=true`
5. 驗證：抓線上 OG 圖比對 SHA（應為 `BF6B1B91D70B5EE8`）
