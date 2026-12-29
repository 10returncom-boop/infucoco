# infucoco.com｜RUNBOOK（自動初稿，待校對）

更新：2026-12-26

## 0. 環境

Windows 本機、PowerShell 7（**無 Bash、無 heredoc**）。多行 Python 先存成 `.py` 再 `python -u`。
專案根：`D:\_____325WWW______21站\infucoco.com`

## 1. 重建

```powershell
cd "D:\_____325WWW______21站\infucoco.com\."
python -u build.py
```
預期：最後印出頁數；請把實際數字填回 `_專案狀態.md`。

## 2. 驗收

```powershell
python -u verify.py
```
預期：`broken`、`img_missing`、`no_title`、`no_desc`、`no_robots`、`no_alt`、`simpl` 全為 0。
（若本站沒有 `verify.py`，先確認 `_tools` 內的檢查腳本名稱再補上。）

## 3. 測試

（待補）若有 `_qa\test_search.py` 之類的測試，補上指令與預期輸出。

## 4. 截圖

（待補）樣板：Playwright + `channel="msedge"`，走 `file://` 絕對路徑，量 `document.documentElement.scrollWidth` 是否等於視窗寬、收集 `pageerror`。

## 5. 交付前七項

1. 頁數與 `_專案狀態.md` 相符
2. verify 全 0
3. 測試全 PASS
4. 1440／390 無橫向溢出、JS 錯誤 0
5. 全圖有 alt、檔名符合 `slug-NN-sem`
6. 每頁有 title／description／canonical／robots
7. 抽 10 張圖確認來源標註

## 6. 收尾

更新 `_專案狀態.md` → 新坑寫 `_已知坑.md` → 決策寫 `_決策紀錄.md` → 快照 `D:\_325_豆包\` 並同步 G 槽。
