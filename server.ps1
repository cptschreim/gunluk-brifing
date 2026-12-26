# Gunluk Brifing Dashboard - Yerel & LAN HTTP Sunucusu (TcpListener - Admin gerektirmez)
param(
    [int]$Port = 8765,
    [switch]$NoBrowser
)

$ErrorActionPreference = "Stop"
$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$PublicDir = Join-Path $RootDir "public"
$PublicDataDir = Join-Path $PublicDir "data"
$DataDir = Join-Path $RootDir "data"
$ScriptsDir = Join-Path $RootDir "scripts"
$CachePath = Join-Path $DataDir "daily-briefing.json"
$PublicCachePath = Join-Path $PublicDataDir "daily-briefing.json"
$UserDataPath = Join-Path $DataDir "user-data.json"
$EnvPath = Join-Path $RootDir ".env"
$Utf8NoBom = New-Object System.Text.UTF8Encoding($false)

# Server-only .env loader (never exposed to frontend)
$Script:ServerEnv = @{}
if (Test-Path $EnvPath) {
    foreach ($line in (Get-Content $EnvPath -Encoding UTF8)) {
        $trim = $line.Trim()
        if (-not $trim -or $trim.StartsWith("#")) { continue }
        $idx = $trim.IndexOf("=")
        if ($idx -gt 0) {
            $k = $trim.Substring(0, $idx).Trim()
            $v = $trim.Substring($idx + 1).Trim().Trim('"').Trim("'")
            $Script:ServerEnv[$k] = $v
        }
    }
    if ($Port -eq 8765 -and $Script:ServerEnv.ContainsKey("PORT")) {
        $parsedPort = 0
        if ([int]::TryParse($Script:ServerEnv["PORT"], [ref]$parsedPort)) { $Port = $parsedPort }
    }
}

if (-not (Test-Path $DataDir)) { New-Item -ItemType Directory -Force -Path $DataDir | Out-Null }
if (-not (Test-Path $PublicDataDir)) { New-Item -ItemType Directory -Force -Path $PublicDataDir | Out-Null }

. (Join-Path $ScriptsDir "fetch-engine.ps1")

if (-not (Test-Path $UserDataPath)) {
    $initUser = @{
        streak = @{ count = 0; activeDays = @() }
        dailyChecklist = @{}
        readCards = @{}
        dailyQuiz = @{}
        bottomMiniQuiz = @{}
        savedItems = @()
        savedDossiers = @()
        notes = @()
        vocabNotebook = @()
        conceptNotebook = @()
    } | ConvertTo-Json -Depth 6
    [System.IO.File]::WriteAllText($UserDataPath, $initUser, $Utf8NoBom)
}

function Get-OrRefreshBriefing([bool]$ForceRefresh) {
    $todayKey = (Get-Date).ToString("yyyy-MM-dd")
    if (-not $ForceRefresh -and (Test-Path $CachePath)) {
        try {
            $raw = [System.IO.File]::ReadAllText($CachePath, $Utf8NoBom)
            $obj = $raw | ConvertFrom-Json
            if ($obj.dateKey -eq $todayKey -and $obj.sections -and $null -ne $obj.clusters -and $null -ne $obj.englishSources -and $null -ne $obj.weeklyBigPicture -and $null -ne $obj.dossierImages -and $null -ne $obj.gundem) {
                $obj | Add-Member -NotePropertyName "servedFromCache" -NotePropertyValue $true -Force
                return ($obj | ConvertTo-Json -Depth 10 -Compress)
            }
        } catch {}
    }

    $snapshot = Build-DailyBriefingSnapshot
    $snapshot.servedFromCache = $false
    $json = $snapshot | ConvertTo-Json -Depth 10 -Compress
    [System.IO.File]::WriteAllText($CachePath, $json, $Utf8NoBom)
    [System.IO.File]::WriteAllText($PublicCachePath, $json, $Utf8NoBom)
    return $json
}

function Handle-WikiLookup([string]$Query) {
    if ([string]::IsNullOrWhiteSpace($Query)) { return (@{ ok = $true; results = @() } | ConvertTo-Json -Compress) }
    $encoded = [System.Web.HttpUtility]::UrlEncode($Query.Trim())
    $url = "https://tr.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=$encoded&gsrlimit=6&prop=extracts|info|pageimages&exintro=1&explaintext=1&exchars=450&inprop=url&piprop=thumbnail|original&pithumbsize=640&format=json"
    try {
        $txt = Fetch-UrlText $url 7000
        $raw = $txt | ConvertFrom-Json
        $list = New-Object System.Collections.ArrayList
        if ($raw.query -and $raw.query.pages) {
            foreach ($prop in $raw.query.pages.PSObject.Properties) {
                $p = $prop.Value
                $thumb = if ($p.thumbnail -and $p.thumbnail.source) { $p.thumbnail.source } else { "" }
                $orig = if ($p.original -and $p.original.source) { $p.original.source } else { $thumb }
                [void]$list.Add(@{
                    title = $p.title
                    extract = $p.extract
                    url = $p.fullurl
                    imageUrl = $thumb
                    largeImageUrl = $orig
                    imageCaption = $p.title
                    source = "Wikipedia TR"
                })
            }
        }
        return (@{ ok = $true; results = @($list) } | ConvertTo-Json -Depth 6 -Compress)
    } catch {
        return (@{ ok = $false; error = $_.Exception.Message; results = @() } | ConvertTo-Json -Depth 6 -Compress)
    }
}

function Get-LanUrls([int]$ActivePort) {
    $urls = New-Object System.Collections.ArrayList
    try {
        $ips = [System.Net.Dns]::GetHostAddresses([System.Net.Dns]::GetHostName()) |
            Where-Object {
                $_.AddressFamily -eq [System.Net.Sockets.AddressFamily]::InterNetwork -and
                $_.ToString() -notlike "127.*" -and
                $_.ToString() -notlike "169.254.*"
            }
        foreach ($ip in $ips) {
            [void]$urls.Add("http://$($ip.ToString()):$ActivePort/")
        }
    } catch {}
    return ,@($urls)
}

function Get-MimeType([string]$FilePath) {
    switch ([System.IO.Path]::GetExtension($FilePath).ToLowerInvariant()) {
        ".html" { return "text/html; charset=utf-8" }
        ".css"  { return "text/css; charset=utf-8" }
        ".js"   { return "application/javascript; charset=utf-8" }
        ".json" { return "application/json; charset=utf-8" }
        ".svg"  { return "image/svg+xml" }
        ".png"  { return "image/png" }
        ".ico"  { return "image/x-icon" }
        default { return "application/octet-stream" }
    }
}

function Send-TcpResponse($Stream, [int]$StatusCode, [string]$StatusText, [string]$ContentType, [byte[]]$BodyBytes) {
    if (-not $BodyBytes) { $BodyBytes = [byte[]]@() }
    $header = "HTTP/1.1 $StatusCode $StatusText`r`nContent-Type: $ContentType`r`nContent-Length: $($BodyBytes.Length)`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
    $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
    $Stream.Write($headerBytes, 0, $headerBytes.Length)
    if ($BodyBytes.Length -gt 0) {
        $Stream.Write($BodyBytes, 0, $BodyBytes.Length)
    }
    $Stream.Flush()
}

$listener = $null
$activePort = $Port
for ($p = $Port; $p -lt ($Port + 10); $p++) {
    try {
        $tryTcp = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Any, $p)
        $tryTcp.Start()
        $listener = $tryTcp
        $activePort = $p
        break
    } catch {
        $tryTcp = $null
    }
}

if (-not $listener) {
    Write-Host "HATA: $Port - $($Port+9) portlari kullanilamiyor." -ForegroundColor Red
    exit 1
}

$AppUrl = "http://localhost:$activePort/"
$lanList = Get-LanUrls $activePort
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "  Gunluk Brifing Dashboard calisiyor!" -ForegroundColor Green
Write-Host "  Bilgisayar: $AppUrl" -ForegroundColor Yellow
foreach ($lu in $lanList) {
    Write-Host "  iPhone / Telefon (Ayni Wi-Fi / Hotspot): $lu" -ForegroundColor Magenta
}
Write-Host "  Durdurmak icin bu pencereyi kapatin veya Ctrl+C" -ForegroundColor Gray
Write-Host "==================================================" -ForegroundColor Cyan

if (-not $NoBrowser) {
    Start-Process $AppUrl
}

try {
    while ($true) {
        $client = $listener.AcceptTcpClient()
        try {
            $client.ReceiveTimeout = 5000
            $client.SendTimeout = 10000
            $stream = $client.GetStream()

            # Read HTTP headers until \r\n\r\n
            $buf = New-Object byte[] 8192
            $ms = New-Object System.IO.MemoryStream
            $headerEnd = -1
            while ($headerEnd -lt 0) {
                $read = $stream.Read($buf, 0, $buf.Length)
                if ($read -le 0) { break }
                $ms.Write($buf, 0, $read)
                $soFar = [System.Text.Encoding]::ASCII.GetString($ms.GetBuffer(), 0, [int]$ms.Length)
                $headerEnd = $soFar.IndexOf("`r`n`r`n")
                if ($ms.Length -gt 65536) { break }
            }
            if ($headerEnd -lt 0) { $client.Close(); continue }

            $allBytes = $ms.ToArray()
            $ms.Close()
            $headerText = [System.Text.Encoding]::ASCII.GetString($allBytes, 0, $headerEnd)
            $lines = $headerText -split "`r`n"
            if ($lines.Count -eq 0) { $client.Close(); continue }

            $reqParts = $lines[0] -split " "
            if ($reqParts.Count -lt 2) { $client.Close(); continue }
            $method = $reqParts[0].ToUpperInvariant()
            $rawTarget = $reqParts[1]

            $contentLength = 0
            for ($li = 1; $li -lt $lines.Count; $li++) {
                if ($lines[$li] -match '^\s*Content-Length\s*:\s*(\d+)') {
                    $contentLength = [int]$Matches[1]
                }
            }

            $bodyBytes = [byte[]]@()
            if ($contentLength -gt 0) {
                $bodyOffset = $headerEnd + 4
                $already = $allBytes.Length - $bodyOffset
                $bodyMs = New-Object System.IO.MemoryStream
                if ($already -gt 0) {
                    $take = [Math]::Min($already, $contentLength)
                    $bodyMs.Write($allBytes, $bodyOffset, $take)
                }
                while ($bodyMs.Length -lt $contentLength) {
                    $need = [Math]::Min($buf.Length, ($contentLength - [int]$bodyMs.Length))
                    $r2 = $stream.Read($buf, 0, $need)
                    if ($r2 -le 0) { break }
                    $bodyMs.Write($buf, 0, $r2)
                }
                $bodyBytes = $bodyMs.ToArray()
                $bodyMs.Close()
            }

            $qIdx = $rawTarget.IndexOf("?")
            $path = if ($qIdx -ge 0) { $rawTarget.Substring(0, $qIdx) } else { $rawTarget }
            $queryString = if ($qIdx -ge 0) { $rawTarget.Substring($qIdx + 1) } else { "" }
            $query = [System.Web.HttpUtility]::ParseQueryString($queryString)

            if ($path -eq "/api/health") {
                $h = @{ ok = $true; port = $activePort; time = (Get-Date).ToString("o") } | ConvertTo-Json -Compress
                Send-TcpResponse $stream 200 "OK" "application/json; charset=utf-8" ($Utf8NoBom.GetBytes($h))
            }
            elseif ($path -eq "/api/network") {
                $n = @{ ok = $true; port = $activePort; lanUrls = (Get-LanUrls $activePort) } | ConvertTo-Json -Compress
                Send-TcpResponse $stream 200 "OK" "application/json; charset=utf-8" ($Utf8NoBom.GetBytes($n))
            }
            elseif ($path -eq "/api/briefing") {
                $refresh = ($query["refresh"] -eq "1")
                $jsonStr = Get-OrRefreshBriefing $refresh
                Send-TcpResponse $stream 200 "OK" "application/json; charset=utf-8" ($Utf8NoBom.GetBytes($jsonStr))
            }
            elseif ($path -eq "/api/wiki") {
                $q = if ($query["q"]) { $query["q"] } else { "" }
                $wJson = Handle-WikiLookup $q
                Send-TcpResponse $stream 200 "OK" "application/json; charset=utf-8" ($Utf8NoBom.GetBytes($wJson))
            }
            elseif ($path -eq "/api/user" -and $method -eq "GET") {
                $rawJson = [System.IO.File]::ReadAllText($UserDataPath, $Utf8NoBom)
                Send-TcpResponse $stream 200 "OK" "application/json; charset=utf-8" ($Utf8NoBom.GetBytes($rawJson))
            }
            elseif ($path -eq "/api/user" -and $method -eq "POST") {
                $bodyStr = $Utf8NoBom.GetString($bodyBytes)
                $null = $bodyStr | ConvertFrom-Json
                [System.IO.File]::WriteAllText($UserDataPath, $bodyStr, $Utf8NoBom)
                $okRes = @{ ok = $true } | ConvertTo-Json -Compress
                Send-TcpResponse $stream 200 "OK" "application/json; charset=utf-8" ($Utf8NoBom.GetBytes($okRes))
            }
            else {
                $relPath = if ($path -eq "/") { "index.html" } else { $path.TrimStart('/') -replace '/', '\' }
                $safePath = [System.IO.Path]::GetFullPath((Join-Path $PublicDir $relPath))
                if (-not $safePath.StartsWith($PublicDir) -or -not (Test-Path $safePath -PathType Leaf)) {
                    $notFound = $Utf8NoBom.GetBytes("404 Not Found")
                    Send-TcpResponse $stream 404 "Not Found" "text/plain; charset=utf-8" $notFound
                    continue
                }
                $fileBytes = [System.IO.File]::ReadAllBytes($safePath)
                Send-TcpResponse $stream 200 "OK" (Get-MimeType $safePath) $fileBytes
            }
        } catch {
            try {
                $errJson = @{ ok = $false; error = $_.Exception.Message } | ConvertTo-Json -Compress
                Send-TcpResponse $stream 500 "Internal Server Error" "application/json; charset=utf-8" ($Utf8NoBom.GetBytes($errJson))
            } catch {}
        } finally {
            try { $client.Close() } catch {}
        }
    }
} finally {
    if ($listener) { $listener.Stop() }
}
