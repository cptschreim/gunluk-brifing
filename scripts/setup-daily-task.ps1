# Windows Gorev Zamanlayicisi (Her gun 07:30 otomatik guncelleme) kurulum betigi
param([string]$Time = "07:30")

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$FetchScript = Join-Path $ScriptDir "daily-fetch.ps1"
$TaskName = "GunlukBrifingOtomatikGuncelleme"

$action = New-ScheduledTaskAction -Execute "powershell.exe" -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$FetchScript`""
$trigger = New-ScheduledTaskTrigger -Daily -At $Time
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable

Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger -Settings $settings -Description "Gunluk Brifing Dashboard verilerini her gun resmi RSS/API kaynaklarindan gunceller." -Force
Write-Host "Gorev '$TaskName' basariyla kuruldu (Her gun $Time)." -ForegroundColor Green
