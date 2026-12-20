# ===== 把 13,656 站的膠囊連結，從 _shared\prompt-atlas\ 改指部署包 =====
# 用法：
#   pwsh -File rewire-sites.ps1            # 依 inject-log-add.csv 改寫
#   pwsh -File rewire-sites.ps1 -DryRun    # 只統計不動檔
#   pwsh -File rewire-sites.ps1 -Revert    # 用 rewire-log.csv 還原

param(
  [string]$Root   = 'D:\_____325WWW',
  [string]$Deploy = 'D:\_____325WWW\_325_Susi_PMO_Cloudflare_WWW\史上最齊全的 AI 指令索引',
  [string]$Shared = 'D:\_____325WWW\_shared\prompt-atlas',
  [switch]$Revert,
  [switch]$DryRun
)

$ErrorActionPreference = 'Stop'
$Old = '_shared/prompt-atlas/'
$New = '_325_Susi_PMO_Cloudflare_WWW/史上最齊全的 AI 指令索引/'
$OutLog = Join-Path $Deploy '_tools\rewire-log.csv'

function Read-Doc([string]$p) {
  $bytes = [IO.File]::ReadAllBytes($p)
  if ($bytes.Length -ge 2 -and $bytes[0] -eq 0xFF -and $bytes[1] -eq 0xFE) {
    return @{ t = [Text.Encoding]::Unicode.GetString($bytes, 2, $bytes.Length - 2); e = (New-Object Text.UnicodeEncoding($false, $true)) }
  }
  if ($bytes.Length -ge 2 -and $bytes[0] -eq 0xFE -and $bytes[1] -eq 0xFF) {
    return @{ t = [Text.Encoding]::BigEndianUnicode.GetString($bytes, 2, $bytes.Length - 2); e = (New-Object Text.UnicodeEncoding($true, $true)) }
  }
  if ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF) {
    return @{ t = [Text.Encoding]::UTF8.GetString($bytes, 3, $bytes.Length - 3); e = (New-Object Text.UTF8Encoding($true)) }
  }
  return @{ t = [Text.Encoding]::UTF8.GetString($bytes); e = (New-Object Text.UTF8Encoding($false)) }
}

if ($Revert) {
  if (-not (Test-Path -LiteralPath $OutLog)) { throw "找不到 $OutLog，無法還原" }
  $rows = Import-Csv $OutLog
  $n = 0
  foreach ($r in $rows) {
    if ($r.status -ne 'rewritten') { continue }
    if (-not (Test-Path -LiteralPath $r.path)) { continue }
    $d = Read-Doc $r.path
    if ($d.t.Contains($New)) {
      if (-not $DryRun) { [IO.File]::WriteAllText($r.path, $d.t.Replace($New, $Old), $d.e) }
      $n++
    }
  }
  Write-Host "已還原 $n 個檔案（-DryRun=$DryRun）"
  exit
}

$logPath = Join-Path $Shared 'inject-log-add.csv'
if (-not (Test-Path -LiteralPath $logPath)) { throw "找不到注入清單 $logPath" }
$paths = (Import-Csv $logPath | Select-Object -ExpandProperty path) | Where-Object { $_ } | Select-Object -Unique

$rows = New-Object System.Collections.Generic.List[object]
$ok = 0; $skip = 0; $miss = 0; $hasOld = 0
foreach ($p in $paths) {
  if (-not (Test-Path -LiteralPath $p)) { $miss++; $rows.Add([pscustomobject]@{ path=$p; status='missing'; encoding='' }); continue }
  $d = Read-Doc $p
  if ($d.t.Contains($Old)) { $hasOld++ }
  if (-not $d.t.Contains($Old)) { $skip++; $rows.Add([pscustomobject]@{ path=$p; status='no-old-path'; encoding='' }); continue }
  if ($DryRun) { $ok++; $rows.Add([pscustomobject]@{ path=$p; status='would-rewrite'; encoding='' }); continue }
  [IO.File]::WriteAllText($p, $d.t.Replace($Old, $New), $d.e)
  $ok++
  $rows.Add([pscustomobject]@{ path=$p; status='rewritten'; encoding=$d.e.WebName })
}

if (-not $DryRun) {
  New-Item -ItemType Directory -Force -Path (Split-Path $OutLog) | Out-Null
  $rows | Export-Csv -LiteralPath $OutLog -NoTypeInformation -Encoding UTF8
}

Write-Host ("清單 {0} 筆｜含舊路徑 {1}｜改寫 {2}｜無舊路徑 {3}｜檔案不存在 {4}" -f $paths.Count, $hasOld, $ok, $skip, $miss)
if (-not $DryRun) { Write-Host "記錄：$OutLog" }
