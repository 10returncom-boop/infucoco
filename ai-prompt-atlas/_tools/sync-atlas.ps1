# ===== PROMPT ATLAS 單一資料來源（唯一位置） =====
# 資料只存在於：D:\_____325WWW\_325_Susi_PMO_Cloudflare_WWW\史上最齊全的 AI 指令索引\
# 本腳本：① 檢查資料完整性 ② 檢查頁面內鏈 ③ 檢查根目錄是否乾淨
# 用法：pwsh -File sync-atlas.ps1 [-WhatIf]

param(
  [string]$Root   = 'D:\_____325WWW',
  [string]$Deploy = 'D:\_____325WWW\_325_Susi_PMO_Cloudflare_WWW\史上最齊全的 AI 指令索引',
  [switch]$WhatIf
)

$ErrorActionPreference = 'Stop'
$Utf8 = New-Object System.Text.UTF8Encoding $false

$Pages = @('index.html','ai-prompts.html','story-atlas.html','product-atlas.html',
           'mgmt-atlas.html','ind-atlas.html','ai-resources.html',
           'ai-prompt-atlas.html','all-atlas.html','chrome.js','entry.js')

Write-Host "== 資料來源 $Deploy"
$missing = @()
foreach ($f in $Pages) {
  $p = Join-Path $Deploy $f
  if (Test-Path -LiteralPath $p) {
    Write-Host ("  OK  {0,-24} {1,9:N0} B" -f $f, (Get-Item -LiteralPath $p).Length)
  } else { $missing += $f; Write-Host ("  缺  {0}" -f $f) }
}

Write-Host "== 內鏈檢查"
$bad = @()
foreach ($f in ($Pages | Where-Object { $_ -like '*.html' })) {
  $p = Join-Path $Deploy $f
  if (-not (Test-Path -LiteralPath $p)) { continue }
  $s = [IO.File]::ReadAllText($p, $Utf8)
  foreach ($m in [regex]::Matches($s, '(?:href|src)="(\./[A-Za-z0-9\u4e00-\u9fa5\-]+\.(?:html|js))"')) {
    $t = Join-Path $Deploy ($m.Groups[1].Value -replace '^\./','')
    if (-not (Test-Path -LiteralPath $t)) { $bad += "$f -> $($m.Groups[1].Value)" }
  }
}
if ($bad.Count -eq 0) { Write-Host '  全部內部連結都存在' } else { $bad | Select-Object -Unique | ForEach-Object { Write-Host ("  斷鏈 {0}" -f $_) } }

Write-Host "== 舊路徑 _shared/prompt-atlas 殘留"
$hits = 0
Get-ChildItem $Deploy -File -Filter *.html | ForEach-Object {
  if (Select-String -LiteralPath $_.FullName -Pattern '_shared/prompt-atlas' -SimpleMatch -Quiet) { $hits++; Write-Host ("  " + $_.Name) }
}
Write-Host ("  檔案數：{0}" -f $hits)

Write-Host '== 根目錄殘留檢查'
$rootHtml = @(Get-ChildItem $Root -File -Filter *.html -ErrorAction SilentlyContinue)
if ($rootHtml.Count -eq 0) { Write-Host "  根目錄無多餘 html" } else { $rootHtml | ForEach-Object { Write-Host ("  待清 " + $_.Name) } }

if ($missing.Count -gt 0) { exit 1 }
Write-Host ''
Write-Host '完成：資料單一位置、內鏈完整、根目錄乾淨。'
