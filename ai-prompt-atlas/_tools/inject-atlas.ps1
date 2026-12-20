param(
  [string]$Root = 'D:\_____325WWW',
  [string]$SharedDir = 'D:\_____325WWW\_325_Susi_PMO_Cloudflare_WWW\史上最齊全的 AI 指令索引',
  [int]$Limit = 0,
  [switch]$DryRun,
  [switch]$Revert
)
$ErrorActionPreference = 'Stop'
$entryRel = '_shared/prompt-atlas/entry.js'
$pageRel  = '_shared/prompt-atlas/ai-prompts.html'
$marker   = 'PA-ENTRY:START'

function Read-Doc([string]$p) {
  $bytes = [System.IO.File]::ReadAllBytes($p)
  if ($bytes.Length -ge 2 -and $bytes[0] -eq 0xFF -and $bytes[1] -eq 0xFE) {
    return @{ t = [System.Text.Encoding]::Unicode.GetString($bytes, 2, $bytes.Length - 2); e = (New-Object System.Text.UnicodeEncoding($false, $true)) }
  }
  if ($bytes.Length -ge 2 -and $bytes[0] -eq 0xFE -and $bytes[1] -eq 0xFF) {
    return @{ t = [System.Text.Encoding]::BigEndianUnicode.GetString($bytes, 2, $bytes.Length - 2); e = (New-Object System.Text.UnicodeEncoding($true, $true)) }
  }
  if ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF) {
    return @{ t = [System.Text.Encoding]::UTF8.GetString($bytes, 3, $bytes.Length - 3); e = (New-Object System.Text.UTF8Encoding($true)) }
  }
  try {
    $u = New-Object System.Text.UTF8Encoding($false, $true)
    return @{ t = $u.GetString($bytes); e = (New-Object System.Text.UTF8Encoding($false)) }
  } catch {
    $e950 = [System.Text.Encoding]::GetEncoding(950)
    return @{ t = $e950.GetString($bytes); e = $e950 }
  }
}

$files = Get-ChildItem -LiteralPath $Root -Recurse -Filter index.html -File -ErrorAction SilentlyContinue |
  Where-Object { $_.FullName -notlike "$SharedDir*" }
if ($Limit -gt 0) { $files = $files | Select-Object -First $Limit }

$modeName = if ($Revert) { 'revert' } else { 'add' }
$log = Join-Path $SharedDir ("inject-log-$modeName.csv")
$rows = New-Object System.Collections.Generic.List[string]
$rows.Add('time,action,encoding,size,path')

$ok = 0; $skip = 0; $fail = 0; $i = 0
$total = @($files).Count
Write-Output "TOTAL=$total DRYRUN=$($DryRun.IsPresent) REVERT=$($Revert.IsPresent)"

foreach ($f in $files) {
  $i++
  if ($i % 500 -eq 0) { Write-Output "progress $i / $total (ok=$ok skip=$skip fail=$fail)" }
  try {
    $doc = Read-Doc $f.FullName
    $t = $doc.t
    $has = $t.IndexOf($marker, [System.StringComparison]::OrdinalIgnoreCase) -ge 0

    if ($Revert) {
      if (-not $has) { $skip++; continue }
      $t2 = [regex]::Replace($t, '(?is)\r?\n?<!-- PA-ENTRY:START -->.*?<!-- PA-ENTRY:END -->', '')
      if (-not $DryRun.IsPresent) { [System.IO.File]::WriteAllText($f.FullName, $t2, $doc.e) }
      $ok++
      $rows.Add("$((Get-Date).ToString('s')),revert,$($doc.e.WebName),$($f.Length),$($f.FullName)")
      continue
    }

    if ($has) { $skip++; continue }

    $relEntry = [System.IO.Path]::GetRelativePath($f.DirectoryName, (Join-Path $SharedDir 'entry.js')) -replace '\\', '/'
    $relPage  = [System.IO.Path]::GetRelativePath($f.DirectoryName, (Join-Path $SharedDir 'ai-prompts.html')) -replace '\\', '/'
    $relEntry = [System.Uri]::EscapeUriString($relEntry)
    $relPage  = [System.Uri]::EscapeUriString($relPage)

    $snip = "`r`n<!-- PA-ENTRY:START -->`r`n<script src=`"$relEntry`" data-atlas=`"$relPage`" defer></script>`r`n<!-- PA-ENTRY:END -->`r`n"

    $idx = $t.LastIndexOf('</body>', [System.StringComparison]::OrdinalIgnoreCase)
    if ($idx -lt 0) { $idx = $t.LastIndexOf('</html>', [System.StringComparison]::OrdinalIgnoreCase) }
    if ($idx -lt 0) { $t2 = $t + $snip } else { $t2 = $t.Insert($idx, $snip) }

    if (-not $DryRun.IsPresent) { [System.IO.File]::WriteAllText($f.FullName, $t2, $doc.e) }
    $ok++
    $rows.Add("$((Get-Date).ToString('s')),inject,$($doc.e.WebName),$($f.Length),$($f.FullName)")
  } catch {
    $fail++
    $rows.Add("$((Get-Date).ToString('s')),fail,-,0,$($f.FullName)")
  }
}

if (-not $DryRun.IsPresent) { [System.IO.File]::WriteAllLines($log, $rows, (New-Object System.Text.UTF8Encoding($false))) }
Write-Output "DONE ok=$ok skip=$skip fail=$fail total=$total log=$log"
