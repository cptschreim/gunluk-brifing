# Gunluk Otomatik Brifing Veri Cekici (Cron / Task Scheduler uyumlu)
$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RootDir = Split-Path -Parent $ScriptDir
$DataDir = Join-Path $RootDir "data"
$PublicDataDir = Join-Path (Join-Path $RootDir "public") "data"
$CachePath = Join-Path $DataDir "daily-briefing.json"
$PublicCachePath = Join-Path $PublicDataDir "daily-briefing.json"
$Utf8NoBom = New-Object System.Text.UTF8Encoding($false)

if (-not (Test-Path $DataDir)) { New-Item -ItemType Directory -Force -Path $DataDir | Out-Null }
if (-not (Test-Path $PublicDataDir)) { New-Item -ItemType Directory -Force -Path $PublicDataDir | Out-Null }

. (Join-Path $ScriptDir "fetch-engine.ps1")

Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Gunluk brifing verileri resmi kaynaklardan cekiliyor..." -ForegroundColor Cyan
$snapshot = Build-DailyBriefingSnapshot
$json = $snapshot | ConvertTo-Json -Depth 10 -Compress
[System.IO.File]::WriteAllText($CachePath, $json, $Utf8NoBom)
[System.IO.File]::WriteAllText($PublicCachePath, $json, $Utf8NoBom)
Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Tamamlandi! Kayit: $CachePath" -ForegroundColor Green
