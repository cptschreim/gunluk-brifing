# Shared Briefing Fetch Engine (Pure ASCII PowerShell 5.1; all Turkish strings loaded from UTF-8 config/sources.json)
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
Add-Type -AssemblyName System.Web

$Script:EngineRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$Script:ConfigPath = Join-Path (Join-Path $Script:EngineRoot "config") "sources.json"
$Script:Config = ([System.IO.File]::ReadAllText($Script:ConfigPath, [System.Text.Encoding]::UTF8)) | ConvertFrom-Json
$Script:Strings = $Script:Config.uiStrings

$Script:StopWords = @(
    "bir", "ve", "ile", "icin", "gibi", "daha", "sonra", "once", "olan", "olarak", "kadar", "gore", "ama", "fakat", "ancak", "hem", "yada", "veya", "bu", "su", "o", "da", "de", "ki", "mi", "mu", "ne", "nasil", "neden", "kim", "nerede", "var", "yok", "cok", "az", "en", "her", "tum", "bazi", "oldu", "oldugu", "etti", "yapti", "dedi", "acikladi", "haber", "haberler", "turkiye", "dunya", "gun", "yeni", "son",
    "the", "and", "for", "with", "from", "that", "this", "after", "amid", "over", "into", "about", "says", "said", "new", "news", "will", "are", "was", "were", "has", "have", "had", "not", "but", "its", "his", "her", "their", "they", "who", "what", "when", "where", "why", "how", "more", "than", "also", "could", "would", "may", "can", "out", "off", "all", "one", "two"
)

$Script:Acronyms = @("TBMM", "NATO", "ABD", "AB", "BM", "TCMB", "IMF", "BIST", "CHP", "MHP", "AK", "DEM", "IYI", "BBC", "DW", "AA", "TRT", "UEFA", "FIFA", "VAR", "G20", "BRICS", "AI", "US", "UK", "EU", "UN", "ECB", "FED", "SEC", "GDP", "CPI", "TUBITAK", "NASA")

function Fetch-UrlText([string]$Url, [int]$TimeoutMs = 8000, [string]$CustomUserAgent = "") {
    $ua = if ($CustomUserAgent) {
        $CustomUserAgent
    }
    elseif ($Url -like "*wikipedia.org*" -or $Url -like "*wikimedia.org*") {
        "GunlukBrifingDashboard/1.0 (https://localhost; personal-reader)"
    }
    else {
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36"
    }

    try {
        $req = [System.Net.HttpWebRequest]::Create($Url)
        $req.Method = "GET"
        $req.Timeout = $TimeoutMs
        $req.ReadWriteTimeout = $TimeoutMs
        $req.UserAgent = $ua
        $req.Accept = "application/rss+xml, application/xml, application/json, text/xml, */*"
        $req.AutomaticDecompression = [System.Net.DecompressionMethods]::GZip -bor [System.Net.DecompressionMethods]::Deflate

        $resp = $req.GetResponse()
        try {
            $stream = $resp.GetResponseStream()
            $ms = New-Object System.IO.MemoryStream
            $stream.CopyTo($ms)
            $bytes = $ms.ToArray()
            $ms.Close()

            $enc = [System.Text.Encoding]::UTF8
            $cs = if ($resp.CharacterSet) { $resp.CharacterSet.Trim().Trim('"').ToLowerInvariant() } else { "" }
            if ($cs -eq "iso-8859-9" -or $cs -eq "windows-1254" -or $cs -eq "latin5") {
                $enc = [System.Text.Encoding]::GetEncoding(1254)
            }
            else {
                $headAscii = [System.Text.Encoding]::ASCII.GetString($bytes, 0, [Math]::Min(250, $bytes.Length)).ToLowerInvariant()
                if ($headAscii -match 'encoding=["''](iso-8859-9|windows-1254)["'']') {
                    $enc = [System.Text.Encoding]::GetEncoding(1254)
                }
            }
            return $enc.GetString($bytes)
        }
        finally {
            $resp.Close()
        }
    }
    catch {
        $curl = Get-Command curl.exe -ErrorAction SilentlyContinue
        if ($curl) {
            $tmpOut = [System.IO.Path]::GetTempFileName()
            try {
                $sec = [Math]::Max(3, [Math]::Ceiling($TimeoutMs / 1000))
                $psi = New-Object System.Diagnostics.ProcessStartInfo
                $psi.FileName = $curl.Source
                $psi.Arguments = "-sSLf --max-time $sec -A `"$ua`" -o `"$tmpOut`" `"$Url`""
                $psi.UseShellExecute = $false
                $psi.CreateNoWindow = $true
                $proc = [System.Diagnostics.Process]::Start($psi)
                $proc.WaitForExit()
                if ($proc.ExitCode -eq 0 -and (Test-Path $tmpOut)) {
                    return [System.IO.File]::ReadAllText($tmpOut, [System.Text.Encoding]::UTF8)
                }
            }
            finally {
                Remove-Item $tmpOut -Force -ErrorAction SilentlyContinue
            }
        }
        throw
    }
}

function Clean-BriefingText([string]$Raw) {
    if ([string]::IsNullOrWhiteSpace($Raw)) { return "" }
    $decoded = [System.Web.HttpUtility]::HtmlDecode($Raw)
    $stripped = [System.Text.RegularExpressions.Regex]::Replace($decoded, "<[^>]+>", " ")
    $collapsed = [System.Text.RegularExpressions.Regex]::Replace($stripped, "\s+", " ")
    return $collapsed.Trim()
}

function Fold-Turkish([string]$Text) {
    if ([string]::IsNullOrWhiteSpace($Text)) { return "" }
    $s = $Text.ToLowerInvariant()
    $map = @{
        [char]0x00E7 = 'c'; [char]0x011F = 'g'; [char]0x0131 = 'i'; [char]0x00F6 = 'o';
        [char]0x015F = 's'; [char]0x00FC = 'u'; [char]0x00E2 = 'a'; [char]0x00EE = 'i';
        [char]0x00FB = 'u'; [char]0x0130 = 'i'
    }
    $sb = New-Object System.Text.StringBuilder
    foreach ($ch in $s.ToCharArray()) {
        if ($map.ContainsKey($ch)) { [void]$sb.Append($map[$ch]) }
        else { [void]$sb.Append($ch) }
    }
    return $sb.ToString()
}

function Clean-ClickbaitTitle([string]$Title) {
    if ([string]::IsNullOrWhiteSpace($Title)) { return "" }
    $t = $Title.Trim()

    # Use folded matching on leading tokens to strip clickbait prefixes safely
    for ($i = 0; $i -lt 3; $i++) {
        $folded = Fold-Turkish $t
        $m = [System.Text.RegularExpressions.Regex]::Match($folded, '^(son\s+dakika|flas\s+gelisme|flas|sok\s+iddia|sok\s+gelisme|sok|acil|dikkat|bomba|kritik\s+uyari|olay\s+olacak|inanilmaz|gorulmemis|breaking\s+news|breaking|shocking|urgent|exclusive|live\s+updates?|watch)\s*[:!\-\|]*\s*')
        if ($m.Success -and $m.Length -gt 0 -and $m.Length -lt $t.Length) {
            $t = $t.Substring($m.Length).Trim()
        }
        else {
            break
        }
    }

    $t = [System.Text.RegularExpressions.Regex]::Replace($t, '([!?]){2,}', '$1')
    $t = [System.Text.RegularExpressions.Regex]::Replace($t, '\s+', ' ').Trim()

    $letters = [System.Text.RegularExpressions.Regex]::Matches($t, '\p{L}')
    $upperLetters = [System.Text.RegularExpressions.Regex]::Matches($t, '\p{Lu}')
    if ($letters.Count -ge 10 -and ($upperLetters.Count / $letters.Count) -gt 0.78) {
        $trCulture = [System.Globalization.CultureInfo]::GetCultureInfo("tr-TR")
        $words = $t -split '\s+'
        $fixedWords = for ($wIdx = 0; $wIdx -lt $words.Count; $wIdx++) {
            $w = $words[$wIdx]
            $cleanCore = (Fold-Turkish ($w -replace '[^\p{L}0-9]', '')).ToUpperInvariant()
            if ($Script:Acronyms -contains $cleanCore) {
                $w
            }
            elseif ($wIdx -eq 0) {
                $lower = $trCulture.TextInfo.ToLower($w)
                if ($lower.Length -gt 1) { $trCulture.TextInfo.ToUpper($lower.Substring(0, 1)) + $lower.Substring(1) } else { $lower }
            }
            else {
                $trCulture.TextInfo.ToLower($w)
            }
        }
        $t = ($fixedWords -join ' ')
    }
    return $t
}

function Get-EpistemicClassification([string]$Title, [string]$Summary) {
    $folded = Fold-Turkish "$Title $Summary"

    $claimPattern = '(iddia|ileri sur|one sur|kulis|sizdi|sizdiril|iddiasi|konusuluyor|alleged|allegedly|reportedly|rumour|rumor|unconfirmed|sources say|claimed|claims to)'
    $opinionPattern = '(analiz|yorum|gorus|kose|ne anlama geliyor|neden onemli|degerlendirdi|senaryo|tartismasi|opinion|analysis|commentary|editorial|what it means|why\s|how\s|podcast|explainer)'

    if ([System.Text.RegularExpressions.Regex]::IsMatch($folded, $claimPattern)) {
        return @{
            type  = "iddia"
            label = $Script:Strings.claimLabel
            note  = $Script:Strings.claimNote
        }
    }
    if ([System.Text.RegularExpressions.Regex]::IsMatch($folded, $opinionPattern)) {
        return @{
            type  = "yorum"
            label = $Script:Strings.opinionLabel
            note  = $Script:Strings.opinionNote
        }
    }
    return @{
        type  = "olgu"
        label = $Script:Strings.factLabel
        note  = $Script:Strings.factNote
    }
}

function Get-SimilarityTokens([string]$Text) {
    if ([string]::IsNullOrWhiteSpace($Text)) { return @() }
    $s = Fold-Turkish $Text
    $s = $s -replace '\bchina\b', 'cin' -replace '\bchinese\b', 'cin' -replace '\beurope\b', 'avrupa' -replace '\beuropean\b', 'avrupa'
    $s = $s -replace '\brussia\b', 'rusya' -replace '\bukraine\b', 'ukrayna' -replace '\bisrael\b', 'israil'
    $s = $s -replace '\bturkey\b', 'turkiye' -replace '\bturkish\b', 'turkiye' -replace '\binflation\b', 'enflasyon' -replace '\bgold\b', 'altin'
    $s = $s -replace '\bzelenskiy\b', 'zelensky' -replace '\bukrainian\b', 'ukrayna' -replace '\brussian\b', 'rusya'

    $matches = [System.Text.RegularExpressions.Regex]::Matches($s, '[a-z0-9]{3,}')
    $set = New-Object System.Collections.Generic.HashSet[string]
    foreach ($m in $matches) {
        $tok = $m.Value
        if ($Script:StopWords -contains $tok) { continue }
        if ($tok.Length -ge 6) { $tok = $tok.Substring(0, 6) }
        [void]$set.Add($tok)
    }
    return , @($set)
}

function Test-ItemsSimilar($ItemA, $ItemB) {
    $tA = $ItemA.tokens
    $tB = $ItemB.tokens
    if (-not $tA -or -not $tB -or $tA.Count -eq 0 -or $tB.Count -eq 0) { return $false }

    $shared = 0
    foreach ($tok in $tA) {
        if ($tB -contains $tok) { $shared++ }
    }
    if ($shared -lt 3) { return $false }
    $union = ($tA.Count + $tB.Count - $shared)
    $jaccard = if ($union -gt 0) { $shared / $union } else { 0 }
    return ($jaccard -ge 0.25 -or $shared -ge 4)
}

function Test-ValidImageUrl([string]$Url) {
    if ([string]::IsNullOrWhiteSpace($Url)) { return $false }
    $u = $Url.Trim()
    if ($u -notmatch '^https?://') { return $false }
    $low = $u.ToLowerInvariant()
    if ($low -match '(1x1|pixel|spacer|blank\.gif|feedburner|doubleclick|favicon|\.svg(\?|$)|googleusercontent\.com/proxy)') { return $false }
    if ($low -match 'news\.google\.com') { return $false }
    if ($low -match '(flag_of_|coat_of_arms|emblem_of|seal_of|commons-logo|locator_map|map_of|blank_|placeholder|no-image|no_image|default-thumb|avatar|sprite)') { return $false }
    if ($low -match '/ace/ws/(?:1\d\d|2\d\d|3\d\d|4\d\d)/' -or $low -match '/width/(?:1\d\d|2\d\d|3\d\d|4\d\d)/') { return $false }
    if ($low -match '/(?:[1-9]\d|[1-4]\d\d)px-') { return $false }
    $dimMatch = [System.Text.RegularExpressions.Regex]::Match($low, '-(?<w>\d{2,4})x(?<h>\d{2,4})\.(?:jpe?g|png|webp)(?:\?|$)')
    if ($dimMatch.Success) {
        $mw = [int]$dimMatch.Groups["w"].Value
        $mh = [int]$dimMatch.Groups["h"].Value
        if ($mw -lt 500 -or $mh -lt 280) { return $false }
    }
    return $true
}

function Extract-RssImage($ItemNode, [string]$RawHtml) {
    # 1. media:content (prefer largest width or image medium)
    $mediaNodes = $ItemNode.SelectNodes("*[local-name()='content' and @url]")
    if ($mediaNodes) {
        $bestUrl = ""
        $bestW = -1
        foreach ($mn in $mediaNodes) {
            $u = $mn.Attributes["url"].Value
            $med = if ($mn.Attributes["medium"]) { $mn.Attributes["medium"].Value } else { "" }
            $tp = if ($mn.Attributes["type"]) { $mn.Attributes["type"].Value } else { "" }
            $mw = 0
            if ($mn.Attributes["width"]) { [void][int]::TryParse($mn.Attributes["width"].Value, [ref]$mw) }
            if ($mw -gt 0 -and $mw -lt 500) { continue }
            if (($med -eq "image" -or $tp -like "image/*" -or $u -match '\.(jpe?g|png|webp)(\?|$)') -and (Test-ValidImageUrl $u)) {
                if ($mw -gt $bestW) {
                    $bestW = $mw
                    $bestUrl = $u.Trim()
                }
            }
        }
        if ($bestUrl) { return $bestUrl }
    }

    # 2. media:thumbnail (only if width >= 500 or valid HD url)
    $thumbNode = $ItemNode.SelectSingleNode("*[local-name()='thumbnail' and @url]")
    if ($thumbNode) {
        $tw = 0
        if ($thumbNode.Attributes["width"]) { [void][int]::TryParse($thumbNode.Attributes["width"].Value, [ref]$tw) }
        $u = $thumbNode.Attributes["url"].Value
        if (($tw -eq 0 -or $tw -ge 500) -and (Test-ValidImageUrl $u)) { return $u.Trim() }
    }

    # 3. RSS enclosure
    $encNodes = $ItemNode.SelectNodes("enclosure[@url]")
    if ($encNodes) {
        foreach ($en in $encNodes) {
            $u = $en.Attributes["url"].Value
            $tp = if ($en.Attributes["type"]) { $en.Attributes["type"].Value } else { "" }
            if (($tp -like "image/*" -or $u -match '\.(jpe?g|png|webp)(\?|$)') -and (Test-ValidImageUrl $u)) {
                return $u.Trim()
            }
        }
    }

    # 4. <image><url> or <image>
    $imgTagNode = $ItemNode.SelectSingleNode("image/url | image | *[local-name()='image']")
    if ($imgTagNode -and (Test-ValidImageUrl $imgTagNode.InnerText)) {
        return $imgTagNode.InnerText.Trim()
    }

    # 5. Embedded <img src="..."> inside description or content:encoded
    $encHtmlNode = $ItemNode.SelectSingleNode("*[local-name()='encoded']")
    $htmlBlob = if ($encHtmlNode -and $encHtmlNode.InnerText) { "$RawHtml `n $($encHtmlNode.InnerText)" } else { $RawHtml }
    if ($htmlBlob) {
        $m = [System.Text.RegularExpressions.Regex]::Matches($htmlBlob, '<img[^>]+src=["'']([^"'']+)["'']', 'IgnoreCase')
        foreach ($hit in $m) {
            $u = [System.Web.HttpUtility]::HtmlDecode($hit.Groups[1].Value).Trim()
            if (Test-ValidImageUrl $u) { return $u }
        }
    }
    return ""
}

function Fetch-OgImage([string]$ArticleUrl) {
    if ([string]::IsNullOrWhiteSpace($ArticleUrl)) { return "" }
    if ($ArticleUrl -like "*news.google.com*") { return "" }
    try {
        $req = [System.Net.HttpWebRequest]::Create($ArticleUrl)
        $req.Method = "GET"
        $req.Timeout = 1800
        $req.ReadWriteTimeout = 1800
        $req.UserAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125.0.0.0 Safari/537.36"
        $req.AutomaticDecompression = [System.Net.DecompressionMethods]::GZip -bor [System.Net.DecompressionMethods]::Deflate
        $resp = $req.GetResponse()
        try {
            $stream = $resp.GetResponseStream()
            $buf = New-Object byte[] 32768
            $total = 0
            while ($total -lt 32768) {
                $r = $stream.Read($buf, $total, (32768 - $total))
                if ($r -le 0) { break }
                $total += $r
            }
            $headHtml = [System.Text.Encoding]::UTF8.GetString($buf, 0, $total)
            $patterns = @(
                '<meta[^>]+property=["'']og:image["''][^>]+content=["'']([^"'']+)["'']',
                '<meta[^>]+content=["'']([^"'']+)["''][^>]+property=["'']og:image["'']',
                '<meta[^>]+name=["'']twitter:image["''][^>]+content=["'']([^"'']+)["'']',
                '<meta[^>]+content=["'']([^"'']+)["''][^>]+name=["'']twitter:image["'']'
            )
            foreach ($pat in $patterns) {
                $m = [System.Text.RegularExpressions.Regex]::Match($headHtml, $pat, 'IgnoreCase')
                if ($m.Success) {
                    $u = [System.Web.HttpUtility]::HtmlDecode($m.Groups[1].Value).Trim()
                    if (Test-ValidImageUrl $u) { return $u }
                }
            }
        }
        finally {
            $resp.Close()
        }
    }
    catch {}
    return ""
}

function Parse-BriefingRss([string]$XmlText, [string]$SourceName, [string]$CategoryLabel, [int]$MaxAgeHours = 0, [int]$Limit = 12) {
    $list = New-Object System.Collections.ArrayList
    if ([string]::IsNullOrWhiteSpace($XmlText)) { return @() }
    $XmlText = $XmlText.TrimStart([char]0xFEFF).Trim()
    [xml]$doc = $XmlText

    $items = $doc.SelectNodes("//item")
    if (-not $items -or $items.Count -eq 0) {
        $items = $doc.SelectNodes("//*[local-name()='entry']")
    }

    $cutoff = if ($MaxAgeHours -gt 0) { (Get-Date).AddHours(-$MaxAgeHours) } else { [DateTime]::MinValue }

    foreach ($item in $items) {
        $titleNode = $item.SelectSingleNode("title | *[local-name()='title']")
        $rawTitle = if ($titleNode) { Clean-BriefingText $titleNode.InnerText } else { "" }
        if ([string]::IsNullOrWhiteSpace($rawTitle)) { continue }

        # Extract real outlet name if Google News <source> exists
        $itemSource = $SourceName
        $srcNode = $item.SelectSingleNode("source")
        if ($srcNode -and -not [string]::IsNullOrWhiteSpace($srcNode.InnerText)) {
            $pubSrc = Clean-BriefingText $srcNode.InnerText
            $sfx = " - $pubSrc"
            if ($rawTitle.EndsWith($sfx)) {
                $rawTitle = $rawTitle.Substring(0, $rawTitle.Length - $sfx.Length).Trim()
            }
            # Keep specific brand name if source is an aggregator bucket
            if ($SourceName -like "*(*)*" -or $SourceName -like "*Bas*") {
                $itemSource = $pubSrc
            }
        }
        foreach ($sfx in @(" - $SourceName", " - Reuters", " - DW.com", " - Investopedia")) {
            if ($rawTitle.EndsWith($sfx)) {
                $rawTitle = $rawTitle.Substring(0, $rawTitle.Length - $sfx.Length).Trim()
            }
        }

        $title = Clean-ClickbaitTitle $rawTitle
        if ([string]::IsNullOrWhiteSpace($title)) { continue }

        $linkNode = $item.SelectSingleNode("link | *[local-name()='link']")
        $link = ""
        if ($linkNode) {
            if ($linkNode.Attributes["href"]) { $link = $linkNode.Attributes["href"].Value.Trim() }
            else { $link = $linkNode.InnerText.Trim() }
        }
        if ([string]::IsNullOrWhiteSpace($link)) { continue }

        $pubNode = $item.SelectSingleNode("pubDate | *[local-name()='published'] | *[local-name()='updated'] | *[local-name()='date']")
        $pubRaw = if ($pubNode) { $pubNode.InnerText.Trim() } else { "" }
        $pubIso = ""
        $pubDisplay = $Script:Strings.noDate
        $pubLocal = $null
        try {
            if ($pubRaw) {
                $dto = [DateTimeOffset]::Parse($pubRaw).ToLocalTime()
                $pubLocal = $dto.DateTime
                $pubIso = $dto.UtcDateTime.ToString("o")
                $pubDisplay = $dto.ToString("dd.MM.yyyy HH:mm")
            }
        }
        catch {}

        if ($MaxAgeHours -gt 0) {
            if (-not $pubLocal -or $pubLocal -lt $cutoff) { continue }
        }

        $descNode = $item.SelectSingleNode("description | *[local-name()='summary'] | *[local-name()='content']")
        $rawDesc = if ($descNode) { $descNode.InnerText } else { "" }
        $imageUrl = Extract-RssImage $item $rawDesc
        if (-not $imageUrl -and $Script:OgFetchCount -lt 48) {
            if ($link -notlike "*news.google.com*") {
                $Script:OgFetchCount++
                $imageUrl = Fetch-OgImage $link
            }
        }
        $desc = Clean-BriefingText $rawDesc
        if ($desc -eq $rawTitle -or $desc -eq $title -or $desc.StartsWith($rawTitle)) {
            $desc = ($desc -replace [regex]::Escape($rawTitle), "").Trim()
        }
        if ($desc.Length -gt 240) { $desc = $desc.Substring(0, 237) + "..." }
        if ([string]::IsNullOrWhiteSpace($desc)) {
            $desc = $Script:Strings.noSummary
        }

        $ep = Get-EpistemicClassification $title $desc
        $tokens = Get-SimilarityTokens $title

        $candidate = @{
            category   = $CategoryLabel
            title      = $title
            summary    = $desc
            source     = $itemSource
            pubIso     = $pubIso
            pubDisplay = $pubDisplay
            url        = $link
            imageUrl   = $imageUrl
            epistemic  = $ep
            tokens     = $tokens
        }

        $isDup = $false
        foreach ($existing in $list) {
            if (Test-ItemsSimilar $existing $candidate) {
                $isDup = $true
                break
            }
        }
        if ($isDup) { continue }

        [void]$list.Add($candidate)
        if ($list.Count -ge $Limit) { break }
    }

    $sorted = @($list | Sort-Object -Property pubIso -Descending)
    return , $sorted
}

function Fetch-SourceBlock($SourceDef, [string]$CategoryLabel, [int]$MaxAgeHours = 0, [int]$Limit = 12) {
    try {
        $txt = Fetch-UrlText $SourceDef.url 8000
        $items = Parse-BriefingRss $txt $SourceDef.name $CategoryLabel $MaxAgeHours $Limit
        if ($items.Count -eq 0) {
            $msg = if ($MaxAgeHours -gt 0) { $Script:Strings.noData24h } else { $Script:Strings.noData }
            return @{
                id        = $SourceDef.id
                name      = $SourceDef.name
                siteUrl   = $SourceDef.siteUrl
                ok        = $false
                message   = $msg
                fetchedAt = (Get-Date).ToString("dd.MM.yyyy HH:mm")
                items     = @()
            }
        }
        return @{
            id        = $SourceDef.id
            name      = $SourceDef.name
            siteUrl   = $SourceDef.siteUrl
            ok        = $true
            message   = ""
            fetchedAt = (Get-Date).ToString("dd.MM.yyyy HH:mm")
            items     = @($items)
        }
    }
    catch {
        return @{
            id          = $SourceDef.id
            name        = $SourceDef.name
            siteUrl     = $SourceDef.siteUrl
            ok          = $false
            message     = $Script:Strings.noData
            errorDetail = $_.Exception.Message
            fetchedAt   = (Get-Date).ToString("dd.MM.yyyy HH:mm")
            items       = @()
        }
    }
}

function Build-CrossSourceClusters($SourceBlocks) {
    $clusters = New-Object System.Collections.ArrayList
    if ($SourceBlocks.Count -lt 2) { return , @() }

    # Track removed indices per block so nothing is duplicated
    $removed = @{}
    for ($b = 0; $b -lt $SourceBlocks.Count; $b++) { $removed[$b] = @{} }

    for ($b1 = 0; $b1 -lt ($SourceBlocks.Count - 1); $b1++) {
        if (-not $SourceBlocks[$b1].ok) { continue }
        for ($b2 = ($b1 + 1); $b2 -lt $SourceBlocks.Count; $b2++) {
            if (-not $SourceBlocks[$b2].ok) { continue }
            $items1 = $SourceBlocks[$b1].items
            $items2 = $SourceBlocks[$b2].items
            for ($i = 0; $i -lt $items1.Count; $i++) {
                if ($removed[$b1].ContainsKey($i)) { continue }
                for ($j = 0; $j -lt $items2.Count; $j++) {
                    if ($removed[$b2].ContainsKey($j)) { continue }
                    if (Test-ItemsSimilar $items1[$i] $items2[$j]) {
                        $removed[$b1][$i] = $true
                        $removed[$b2][$j] = $true
                        [void]$clusters.Add(@{
                                category   = $items1[$i].category
                                pubDisplay = $items1[$i].pubDisplay
                                angles     = @($items1[$i], $items2[$j])
                            })
                        break
                    }
                }
            }
        }
    }

    if ($clusters.Count -gt 0) {
        for ($b = 0; $b -lt $SourceBlocks.Count; $b++) {
            if (-not $SourceBlocks[$b].ok) { continue }
            $remain = New-Object System.Collections.ArrayList
            for ($idx = 0; $idx -lt $SourceBlocks[$b].items.Count; $idx++) {
                if (-not $removed[$b].ContainsKey($idx)) { [void]$remain.Add($SourceBlocks[$b].items[$idx]) }
            }
            $SourceBlocks[$b].items = @($remain)
        }
    }

    return , @($clusters)
}

function Fetch-MarketSummary {
    $currencies = New-Object System.Collections.ArrayList
    $gold = $null
    $bist = $null
    $btc = $null
    $usdTryRef = 0.0

    try {
        $ffText = Fetch-UrlText "https://api.frankfurter.app/latest?from=USD&to=TRY,EUR,GBP" 5000
        $ff = $ffText | ConvertFrom-Json
        if ($ff.rates -and $ff.rates.TRY) {
            $usdTry = [double]$ff.rates.TRY
            $usdTryRef = $usdTry
            $eurTry = $usdTry / [double]$ff.rates.EUR
            $gbpTry = $usdTry / [double]$ff.rates.GBP
            [void]$currencies.Add(@{ code = "USD/TRY"; price = [Math]::Round($usdTry, 4); source = "ECB / Frankfurter"; url = "https://www.frankfurter.app" })
            [void]$currencies.Add(@{ code = "EUR/TRY"; price = [Math]::Round($eurTry, 4); source = "ECB / Frankfurter"; url = "https://www.frankfurter.app" })
            [void]$currencies.Add(@{ code = "GBP/TRY"; price = [Math]::Round($gbpTry, 4); source = "ECB / Frankfurter"; url = "https://www.frankfurter.app" })
        }
    }
    catch {}

    $fetchYahoo = {
        param([string]$Sym)
        $u = "https://query1.finance.yahoo.com/v8/finance/chart/$Sym`?interval=1d&range=1d"
        $txt = Fetch-UrlText $u 5000
        $obj = $txt | ConvertFrom-Json
        return $obj.chart.result[0].meta
    }

    try {
        $gm = & $fetchYahoo "GC=F"
        if ($gm -and $gm.regularMarketPrice -and $usdTryRef -gt 0) {
            $ons = [double]$gm.regularMarketPrice
            $gram = ($ons * $usdTryRef) / 31.1034768
            $gold = @{
                onsUsd  = [Math]::Round($ons, 2)
                gramTry = [Math]::Round($gram, 2)
                change  = [Math]::Round([double]$gm.regularMarketChangePercent, 2)
                source  = "COMEX (GC=F)"
                url     = "https://finance.yahoo.com/quote/GC=F"
            }
        }
    }
    catch {}

    try {
        $bm = & $fetchYahoo "XU100.IS"
        if ($bm -and $bm.regularMarketPrice) {
            $bist = @{
                price  = [Math]::Round([double]$bm.regularMarketPrice, 2)
                change = [Math]::Round([double]$bm.regularMarketChangePercent, 2)
                source = "Yahoo Finance (XU100.IS)"
                url    = "https://finance.yahoo.com/quote/XU100.IS"
            }
        }
    }
    catch {}

    try {
        $cm = & $fetchYahoo "BTC-USD"
        if ($cm -and $cm.regularMarketPrice) {
            $btc = @{
                usd    = [Math]::Round([double]$cm.regularMarketPrice, 2)
                change = [Math]::Round([double]$cm.regularMarketChangePercent, 2)
                source = "Yahoo Finance (BTC-USD)"
                url    = "https://finance.yahoo.com/quote/BTC-USD"
            }
        }
    }
    catch {}

    $hasAny = ($currencies.Count -gt 0) -or ($null -ne $gold) -or ($null -ne $bist) -or ($null -ne $btc)
    return @{
        ok         = $hasAny
        message    = if ($hasAny) { "" } else { $Script:Strings.noData }
        currencies = @($currencies)
        gold       = $gold
        bist       = $bist
        btc        = $btc
        fetchedAt  = (Get-Date).ToString("dd.MM.yyyy HH:mm")
    }
}

function Fetch-WikipediaOnThisDayAndQuiz {
    $now = Get-Date
    $mm = $now.Month.ToString().PadLeft(2, '0')
    $dd = $now.Day.ToString().PadLeft(2, '0')
    try {
        $url = "https://tr.wikipedia.org/api/rest_v1/feed/onthisday/all/$mm/$dd"
        $txt = Fetch-UrlText $url 8000
        $raw = $txt | ConvertFrom-Json
        $events = New-Object System.Collections.ArrayList
        $wikiQuiz = New-Object System.Collections.ArrayList

        $rawPool = New-Object System.Collections.ArrayList
        $seenPages = @{}
        $addList = {
            param($arr, [string]$kindLabel, [bool]$isSelectedList)
            if (-not $arr) { return }
            foreach ($el in $arr) {
                $evText = [string]$el.text
                if ([string]::IsNullOrWhiteSpace($evText)) { continue }
                $folded = Fold-Turkish $evText
                if ($folded -match '\b(futbol|basketbol|voleybol|tenis|sampiyona|turnuva|kupasi|maci|eurovision|album|sarki|sarkici|dizi|sinema|bolum|sezonu|transfer|madalya|twitter|tiktok|instagram|youtube)\b') { continue }
                $yrCheck = 0
                if (-not $isSelectedList -and [int]::TryParse([string]$el.year, [ref]$yrCheck) -and $yrCheck -gt 2016) { continue }

                $pageUrl = "https://tr.wikipedia.org/wiki/Tarihte_bug%C3%BCn"
                $pageTitle = "Wikipedia"
                $extract = ""
                $thumbUrl = ""
                $origUrl = ""
                $caption = ""
                if ($el.pages -and $el.pages.Count -gt 0) {
                    $p = $el.pages[0]
                    if ($p.normalizedtitle) { $pageTitle = $p.normalizedtitle }
                    if ($p.content_urls -and $p.content_urls.desktop) { $pageUrl = $p.content_urls.desktop.page }
                    if ($p.extract) { $extract = $p.extract }
                    foreach ($pg in $el.pages) {
                        if ($pg.originalimage -and $pg.originalimage.source) {
                            $candUrl = [string]$pg.originalimage.source
                            $cw = 0; $ch = 0
                            if ($pg.originalimage.width) { $cw = [int]$pg.originalimage.width }
                            if ($pg.originalimage.height) { $ch = [int]$pg.originalimage.height }
                            if ((Test-ValidImageUrl $candUrl) -and $cw -ge 560 -and $cw -le 3600 -and $ch -ge 340) {
                                $thumbUrl = $candUrl
                                $origUrl = $candUrl
                                $caption = if ($pg.description) { "$($pg.normalizedtitle) - $($pg.description)" } elseif ($pg.normalizedtitle) { $pg.normalizedtitle } else { "" }
                                break
                            }
                        }
                        if (-not $thumbUrl -and $pg.thumbnail -and $pg.thumbnail.source) {
                            $tUrl = [string]$pg.thumbnail.source
                            $tw = 0; $th = 0
                            if ($pg.thumbnail.width) { $tw = [int]$pg.thumbnail.width }
                            if ($pg.thumbnail.height) { $th = [int]$pg.thumbnail.height }
                            if ((Test-ValidImageUrl $tUrl) -and $tw -ge 540 -and $th -ge 320) {
                                $thumbUrl = $tUrl
                                $origUrl = $tUrl
                                $caption = if ($pg.description) { "$($pg.normalizedtitle) - $($pg.description)" } elseif ($pg.normalizedtitle) { $pg.normalizedtitle } else { "" }
                                break
                            }
                        }
                    }
                }
                $dedupKey = "$($el.year)::$pageTitle"
                if ($seenPages.ContainsKey($dedupKey)) { continue }
                $seenPages[$dedupKey] = $true
                $summary = if ($extract) { $extract } else { $Script:Strings.historyWikiSummary }
                if ($summary.Length -lt 45) { continue }
                if ($summary.Length -gt 240) { $summary = $summary.Substring(0, 237) + "..." }
                [void]$rawPool.Add([PSCustomObject]@{
                        isSelected = $isSelectedList
                        hasImg     = [bool]$thumbUrl
                        itemObj    = @{
                            category      = $Script:Strings.historyCategory
                            historyKind   = $kindLabel
                            title         = "$($el.year) - $($el.text)"
                            summary       = $summary
                            source        = "Wikipedia ($kindLabel)"
                            pubDisplay    = "$dd.$mm.$($el.year)"
                            url           = $pageUrl
                            imageUrl      = $thumbUrl
                            largeImageUrl = $origUrl
                            imageCaption  = $caption
                            year          = $el.year
                            pageTitle     = $pageTitle
                        }
                        rawEl     = $el
                        pageTitle = $pageTitle
                        pageUrl   = $pageUrl
                        summary   = $summary
                    })
            }
        }

        & $addList $raw.selected "Tarihte Bugun" $true
        & $addList $raw.events "Tarihte Bugun" $false

        $prioritized = @($rawPool | Sort-Object -Property @{ Expression = { if ($_.hasImg -and $_.isSelected) { 0 } elseif ($_.hasImg) { 1 } elseif ($_.isSelected) { 2 } else { 3 } } } | Select-Object -First 28)
        foreach ($entry in $prioritized) {
            [void]$events.Add($entry.itemObj)
            $el = $entry.rawEl
            $yr = 0
            if ($wikiQuiz.Count -lt 6 -and [int]::TryParse([string]$el.year, [ref]$yr) -and $yr -ge 1000 -and $yr -le 2023) {
                if (-not ($el.text -like "*$yr*")) {
                    $offsets = @(-14, 9, 23, -7, 16, -21)
                    $opts = New-Object System.Collections.ArrayList
                    [void]$opts.Add("$yr")
                    foreach ($off in $offsets) {
                        $cand = $yr + $off
                        if ($cand -le 2024 -and $cand -gt 500 -and -not ($opts -contains "$cand")) {
                            [void]$opts.Add("$cand")
                        }
                        if ($opts.Count -ge 4) { break }
                    }
                    $sortedOpts = @($opts | Sort-Object)
                    $ansIdx = [Array]::IndexOf($sortedOpts, "$yr")
                    [void]$wikiQuiz.Add(@{
                            id             = "wq_$mm`_$dd`_$($wikiQuiz.Count)"
                            category       = "$($Script:Strings.onThisDayQuizCat) ($dd.$mm)"
                            q              = "$($el.text)"
                            isYearQuestion = $true
                            dayLabel       = "$dd.$mm"
                            options        = $sortedOpts
                            answer         = $ansIdx
                            exp            = $entry.summary
                            source         = "Wikipedia TR: $($entry.pageTitle)"
                            sourceUrl      = $entry.pageUrl
                        })
                }
            }
        }

        return @{
            ok        = ($events.Count -gt 0)
            message   = if ($events.Count -gt 0) { "" } else { $Script:Strings.noData }
            items     = @($events)
            wikiQuiz  = @($wikiQuiz)
            fetchedAt = (Get-Date).ToString("dd.MM.yyyy HH:mm")
        }
    }
    catch {
        return @{
            ok        = $false
            message   = $Script:Strings.noData
            items     = @()
            wikiQuiz  = @()
            fetchedAt = (Get-Date).ToString("dd.MM.yyyy HH:mm")
        }
    }
}

function Update-WeeklyArchive($Snapshot) {
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    $dataDir = Join-Path $Script:EngineRoot "data"
    $publicDataDir = Join-Path (Join-Path $Script:EngineRoot "public") "data"
    if (-not (Test-Path $dataDir)) { New-Item -ItemType Directory -Force -Path $dataDir | Out-Null }
    if (-not (Test-Path $publicDataDir)) { New-Item -ItemType Directory -Force -Path $publicDataDir | Out-Null }

    $archivePath = Join-Path $dataDir "weekly-archive.json"
    $publicArchivePath = Join-Path $publicDataDir "weekly-archive.json"

    $daysList = New-Object System.Collections.ArrayList
    if (Test-Path $archivePath) {
        try {
            $rawArchive = [System.IO.File]::ReadAllText($archivePath, $utf8NoBom) | ConvertFrom-Json
            if ($rawArchive -and $rawArchive.days) {
                foreach ($d in $rawArchive.days) {
                    if ($d.dateKey -and ($d.dateKey -ne $Snapshot.dateKey)) {
                        [void]$daysList.Add($d)
                    }
                }
            }
        }
        catch {}
    }

    $todayCandidates = New-Object System.Collections.ArrayList
    $priorityCats = @("dunya_siyaset", "finans", "tr_siyaset", "bilim", "futbol")
    foreach ($catKey in $priorityCats) {
        $catWeight = switch ($catKey) {
            "dunya_siyaset" { 20 }
            "finans" { 18 }
            "tr_siyaset" { 16 }
            "bilim" { 12 }
            default { 6 }
        }

        if ($Snapshot.clusters.ContainsKey($catKey)) {
            foreach ($c in ($Snapshot.clusters[$catKey] | Select-Object -First 3)) {
                if ($c.angles -and $c.angles.Count -ge 2) {
                    $a1 = $c.angles[0]
                    $a2 = $c.angles[1]
                    if (-not $a1.title -or $a1.title.Trim().Length -lt 18) { continue }
                    [void]$todayCandidates.Add([PSCustomObject]@{
                            dateKey       = $Snapshot.dateKey
                            catKey        = $catKey
                            category      = $a1.category
                            title         = $a1.title
                            summary       = $a1.summary
                            source        = "$($a1.source) + $($a2.source)"
                            url           = $a1.url
                            secondUrl     = $a2.url
                            imageUrl      = if ($a1.imageUrl) { $a1.imageUrl } elseif ($a2.imageUrl) { $a2.imageUrl } else { "" }
                            pubDisplay    = $a1.pubDisplay
                            isMultiSource = $true
                            epistemicType = "fact"
                            score         = (100 + $catWeight)
                        })
                }
            }
        }

        if ($Snapshot.sections.ContainsKey($catKey)) {
            $catItems = New-Object System.Collections.ArrayList
            foreach ($blk in $Snapshot.sections[$catKey]) {
                if ($blk.ok -and $blk.items) {
                    foreach ($it in $blk.items) {
                        if ($it.title -and $it.title.Trim().Length -ge 18) {
                            [void]$catItems.Add($it)
                            if ($catItems.Count -ge 8) { break }
                        }
                    }
                }
            }
            foreach ($it in ($catItems | Select-Object -First 6)) {
                $factBonus = if ($it.epistemicType -eq "fact") { 15 } else { 0 }
                [void]$todayCandidates.Add([PSCustomObject]@{
                        dateKey       = $Snapshot.dateKey
                        catKey        = $catKey
                        category      = $it.category
                        title         = $it.title
                        summary       = $it.summary
                        source        = $it.source
                        url           = $it.url
                        secondUrl     = ""
                        imageUrl      = if ($it.imageUrl) { $it.imageUrl } else { "" }
                        pubDisplay    = $it.pubDisplay
                        isMultiSource = $false
                        epistemicType = $it.epistemicType
                        score         = (50 + $catWeight + $factBonus)
                    })
            }
        }
    }

    $topToday = @($todayCandidates | Sort-Object -Property score -Descending | Select-Object -First 22)
    $todayEntry = @{
        dateKey   = $Snapshot.dateKey
        updatedAt = $Snapshot.updatedAt
        items     = @($topToday)
    }
    [void]$daysList.Add($todayEntry)

    $sortedDays = @($daysList | Sort-Object -Property dateKey)
    if ($sortedDays.Count -gt 7) {
        $sortedDays = @($sortedDays | Select-Object -Last 7)
    }

    $archiveObj = @{
        updatedAt = $Snapshot.updatedAt
        days      = @($sortedDays)
    }
    $archiveJson = $archiveObj | ConvertTo-Json -Depth 8 -Compress
    [System.IO.File]::WriteAllText($archivePath, $archiveJson, $utf8NoBom)
    [System.IO.File]::WriteAllText($publicArchivePath, $archiveJson, $utf8NoBom)

    return , $sortedDays
}

function Build-WeeklyBigPicture($ArchiveDays, $Snapshot) {
    $allPool = New-Object System.Collections.ArrayList
    $daysArr = @($ArchiveDays)
    $latestDate = $Snapshot.dateKey
    for ($dIdx = $daysArr.Count - 1; $dIdx -ge 0; $dIdx--) {
        $dayObj = $daysArr[$dIdx]
        if (-not $dayObj.items) { continue }
        $recencyBonus = ($dIdx - ($daysArr.Count - 1)) * 2
        foreach ($it in $dayObj.items) {
            if (-not $it.title -or -not $it.url) { continue }
            $baseScore = if ($null -ne $it.score) { [int]$it.score } else { 50 }
            [void]$allPool.Add([PSCustomObject]@{
                    dateKey       = if ($it.dateKey) { $it.dateKey } else { $dayObj.dateKey }
                    catKey        = $it.catKey
                    category      = $it.category
                    title         = $it.title
                    summary       = $it.summary
                    source        = $it.source
                    url           = $it.url
                    secondUrl     = $it.secondUrl
                    imageUrl      = if ($it.imageUrl) { $it.imageUrl } else { "" }
                    pubDisplay    = $it.pubDisplay
                    isMultiSource = [bool]$it.isMultiSource
                    epistemicType = $it.epistemicType
                    rankScore     = ($baseScore + $recencyBonus)
                })
        }
    }

    $ranked = @($allPool | Sort-Object -Property rankScore -Descending)
    $deduped = New-Object System.Collections.ArrayList
    foreach ($cand in $ranked) {
        $dup = $false
        foreach ($kept in $deduped) {
            if ($cand.url -eq $kept.url -or (Test-ItemsSimilar $cand $kept)) {
                $dup = $true
                break
            }
        }
        if (-not $dup) {
            [void]$deduped.Add($cand)
        }
    }

    $selected = New-Object System.Collections.ArrayList
    $usedUrls = @{}
    foreach ($coreCat in @("dunya_siyaset", "finans", "tr_siyaset", "bilim")) {
        foreach ($cand in $deduped) {
            if ($cand.catKey -eq $coreCat -and -not $usedUrls.ContainsKey($cand.url)) {
                [void]$selected.Add($cand)
                $usedUrls[$cand.url] = $true
                break
            }
        }
        if ($selected.Count -ge 5) { break }
    }

    foreach ($cand in $deduped) {
        if ($selected.Count -ge 5) { break }
        if (-not $usedUrls.ContainsKey($cand.url)) {
            [void]$selected.Add($cand)
            $usedUrls[$cand.url] = $true
        }
    }

    $finalItems = New-Object System.Collections.ArrayList
    foreach ($s in ($selected | Select-Object -First 5)) {
        [void]$finalItems.Add(@{
                dateKey       = $s.dateKey
                catKey        = $s.catKey
                category      = $s.category
                title         = $s.title
                summary       = $s.summary
                source        = $s.source
                url           = $s.url
                secondUrl     = $s.secondUrl
                imageUrl      = if ($s.imageUrl) { $s.imageUrl } else { "" }
                pubDisplay    = $s.pubDisplay
                isMultiSource = $s.isMultiSource
            })
    }

    $firstDate = if ($daysArr.Count -gt 0 -and $daysArr[0].dateKey) { $daysArr[0].dateKey } else { $latestDate }
    $lastDate = if ($daysArr.Count -gt 0 -and $daysArr[$daysArr.Count - 1].dateKey) { $daysArr[$daysArr.Count - 1].dateKey } else { $latestDate }

    return @{
        dayCount    = $daysArr.Count
        rangeLabel  = if ($firstDate -eq $lastDate) { $firstDate } else { "$firstDate - $lastDate" }
        generatedAt = $Snapshot.updatedAt
        items       = @($finalItems)
    }
}

function Fetch-DossierWikiImages {
    $map = @{
        "hist-timur"            = "Timur"
        "hist-fetih1453"        = "%C4%B0stanbul%27un_Fethi"
        "hist-malazgirt"        = "Malazgirt_Meydan_Muharebesi"
        "hist-fransiz-ihtilali" = "Frans%C4%B1z_Devrimi"
        "hist-kurtulus"         = "T%C3%BCrk_Kurtulu%C5%9F_Sava%C5%9F%C4%B1"
        "hist-soguksavas"       = "So%C4%9Fuk_Sava%C5%9F"
        "hist-cengiz"           = "Cengiz_Han"
        "hist-kanuni"           = "I._S%C3%BCleyman"
        "hist-selahaddin"       = "Selahaddin_Eyyubi"
        "hist-sanayi"           = "Sanayi_Devrimi"
        "hist-ronesans"         = "R%C3%B6nesans"
        "hist-tanzimat"         = "Tanzimat"
        "hist-ww1"              = "I._D%C3%BCnya_Sava%C5%9F%C4%B1"
        "hist-gobeklitepe"      = "G%C3%B6beklitepe"
    }
    $result = @{}
    foreach ($kv in $map.GetEnumerator()) {
        try {
            $u = "https://tr.wikipedia.org/api/rest_v1/page/summary/$($kv.Value)"
            $txt = Fetch-UrlText $u 3500
            if ($txt) {
                $j = $txt | ConvertFrom-Json
                $thumb = if ($j.thumbnail -and $j.thumbnail.source) { $j.thumbnail.source } else { "" }
                $orig = if ($j.originalimage -and $j.originalimage.source) { $j.originalimage.source } else { $thumb }
                $cap = if ($j.description) { "$($j.title) - $($j.description)" } elseif ($j.title) { $j.title } else { "" }
                if ($thumb) {
                    $result[$kv.Key] = @{
                        imageUrl      = $thumb
                        largeImageUrl = $orig
                        imageCaption  = $cap
                    }
                }
            }
        }
        catch {}
    }
    return $result
}

function Test-IsTurkeyTopic([string]$Title, [string]$Summary) {
    $folded = Fold-Turkish "$Title $Summary"
    $trPattern = '\b(turkiye|turk|ankara|istanbul|izmir|bursa|antalya|adana|konya|diyarbakir|trabzon|tbmm|meclis|erdogan|imamoglu|ozel|chp|ak parti|mhp|dem parti|iyi parti|tcmb|merkez bankasi|bist|lira|enflasyon|anayasa|yargi|yargitay|aym|cezaevi|kahraman|deprem|resmi gazete|bakanlik|milli egitim|icisleri|disisleri|savunma|tsk|msb|mgk|belediye|valilik)\b'
    return [System.Text.RegularExpressions.Regex]::IsMatch($folded, $trPattern)
}

function Build-GundemSection {
    $trBlocks = New-Object System.Collections.ArrayList
    $worldBlocks = New-Object System.Collections.ArrayList
    $allRaw = New-Object System.Collections.ArrayList
    $Script:OgFetchCount = 0

    if ($Script:Config.gundemSources -and $Script:Config.gundemSources.turkiye) {
        foreach ($srcDef in $Script:Config.gundemSources.turkiye) {
            $blk = Fetch-SourceBlock $srcDef $Script:Strings.gundemTurkiyeLabel 24 8
            if (-not $blk.ok) { $blk.message = $Script:Strings.noDataGundem }
            [void]$trBlocks.Add($blk)
            if ($blk.ok -and $blk.items) {
                foreach ($it in $blk.items) {
                    $resolvedRegion = if (Test-IsTurkeyTopic $it.title $it.summary) { "turkiye" } else { "dunya" }
                    $resolvedLabel = if ($resolvedRegion -eq "turkiye") { $Script:Strings.gundemTurkiyeLabel } else { $Script:Strings.gundemDunyaLabel }
                    [void]$allRaw.Add([PSCustomObject]@{
                            region      = $resolvedRegion
                            regionLabel = $resolvedLabel
                            category    = $resolvedLabel
                            title       = $it.title
                            summary     = $it.summary
                            source      = $it.source
                            url         = $it.url
                            imageUrl    = $it.imageUrl
                            pubIso      = $it.pubIso
                            pubDisplay  = $it.pubDisplay
                            epistemic   = $it.epistemic
                            tokens      = $it.tokens
                        })
                }
            }
        }
    }

    if ($Script:Config.gundemSources -and $Script:Config.gundemSources.dunya) {
        foreach ($srcDef in $Script:Config.gundemSources.dunya) {
            $blk = Fetch-SourceBlock $srcDef $Script:Strings.gundemDunyaLabel 24 8
            if (-not $blk.ok) { $blk.message = $Script:Strings.noDataGundem }
            [void]$worldBlocks.Add($blk)
            if ($blk.ok -and $blk.items) {
                foreach ($it in $blk.items) {
                    [void]$allRaw.Add([PSCustomObject]@{
                            region      = "dunya"
                            regionLabel = $Script:Strings.gundemDunyaLabel
                            category    = $Script:Strings.gundemDunyaLabel
                            title       = $it.title
                            summary     = $it.summary
                            source      = $it.source
                            url         = $it.url
                            imageUrl    = $it.imageUrl
                            pubIso      = $it.pubIso
                            pubDisplay  = $it.pubDisplay
                            epistemic   = $it.epistemic
                            tokens      = $it.tokens
                        })
                }
            }
        }
    }

    $sortedRaw = @($allRaw | Sort-Object -Property pubIso -Descending)
    $groups = New-Object System.Collections.ArrayList

    foreach ($cand in $sortedRaw) {
        $matchedGroup = $null
        foreach ($grp in $groups) {
            if ($grp.region -eq $cand.region -and (Test-ItemsSimilar $grp.lead $cand)) {
                $matchedGroup = $grp
                break
            }
        }
        if ($null -ne $matchedGroup) {
            $dupSrc = $false
            foreach ($c in $matchedGroup.comparisons) {
                if ($c.source -eq $cand.source) { $dupSrc = $true; break }
            }
            if (-not $dupSrc) {
                [void]$matchedGroup.comparisons.Add(@{
                        source     = $cand.source
                        title      = $cand.title
                        summary    = $cand.summary
                        url        = $cand.url
                        imageUrl   = $cand.imageUrl
                        pubDisplay = $cand.pubDisplay
                    })
                if (-not $matchedGroup.bestImage -and $cand.imageUrl) {
                    $matchedGroup.bestImage = $cand.imageUrl
                }
            }
        }
        else {
            $compList = New-Object System.Collections.ArrayList
            [void]$compList.Add(@{
                    source     = $cand.source
                    title      = $cand.title
                    summary    = $cand.summary
                    url        = $cand.url
                    imageUrl   = $cand.imageUrl
                    pubDisplay = $cand.pubDisplay
                })
            [void]$groups.Add([PSCustomObject]@{
                    region      = $cand.region
                    lead        = $cand
                    bestImage   = $cand.imageUrl
                    comparisons = $compList
                })
        }
    }

    $finalItems = New-Object System.Collections.ArrayList
    foreach ($grp in ($groups | Select-Object -First 32)) {
        $lead = $grp.lead
        $srcNames = @($grp.comparisons | ForEach-Object { $_.source })
        [void]$finalItems.Add(@{
                region        = $grp.region
                regionLabel   = $lead.regionLabel
                category      = $lead.regionLabel
                title         = $lead.title
                summary       = $lead.summary
                source        = ($srcNames -join " + ")
                primarySource = $lead.source
                url           = $lead.url
                imageUrl      = $grp.bestImage
                pubIso        = $lead.pubIso
                pubDisplay    = $lead.pubDisplay
                epistemic     = $lead.epistemic
                isMerged      = ($grp.comparisons.Count -gt 1)
                comparisons   = @($grp.comparisons)
            })
    }

    return @{
        updatedAt      = (Get-Date).ToString("dd.MM.yyyy HH:mm")
        turkiyeSources = @($trBlocks)
        dunyaSources   = @($worldBlocks)
        items          = @($finalItems)
    }
}

function Build-DailyBriefingSnapshot {
    $now = Get-Date
    $Script:OgFetchCount = 0
    $sections = @{}
    $clusters = @{}

    foreach ($catProp in $Script:Config.sources.PSObject.Properties) {
        $catKey = $catProp.Name
        $srcDefs = $catProp.Value
        $catLabel = $Script:Config.categoryLabels.$catKey
        $maxAge = [int]($Script:Config.maxAgeHours.$catKey)

        $srcBlocks = New-Object System.Collections.ArrayList
        foreach ($srcDef in $srcDefs) {
            [void]$srcBlocks.Add((Fetch-SourceBlock $srcDef $catLabel $maxAge 12))
        }
        $clusters[$catKey] = Build-CrossSourceClusters $srcBlocks
        $sections[$catKey] = @($srcBlocks)
    }

    # Dedicated English news fetch for the English Practice 5-word extractor
    $enBlocks = New-Object System.Collections.ArrayList
    foreach ($enDef in $Script:Config.englishSources) {
        [void]$enBlocks.Add((Fetch-SourceBlock $enDef $Script:Strings.englishCategory 48 8))
    }

    $markets = Fetch-MarketSummary
    $history = Fetch-WikipediaOnThisDayAndQuiz
    $dossierImages = Fetch-DossierWikiImages
    $gundem = Build-GundemSection

    $snapshot = @{
        dateKey        = $now.ToString("yyyy-MM-dd")
        updatedAt      = $now.ToString("dd.MM.yyyy HH:mm")
        updatedIso     = $now.ToString("o")
        sections       = $sections
        clusters       = $clusters
        englishSources = @($enBlocks)
        markets        = $markets
        history        = $history
        dossierImages  = $dossierImages
        gundem         = $gundem
    }

    $archiveDays = Update-WeeklyArchive $snapshot
    $snapshot.weeklyBigPicture = Build-WeeklyBigPicture $archiveDays $snapshot

    return $snapshot
}
