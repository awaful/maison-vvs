$port = 18080
$root = $PSScriptRoot
$dataDir = Join-Path $root "data"
$uploadsDir = Join-Path $root "uploads"
$dbPath = Join-Path $dataDir "db.json"
$sessionsPath = Join-Path $dataDir "sessions.json"

if (-not (Test-Path $dataDir)) { New-Item -ItemType Directory -Path $dataDir -Force | Out-Null }
if (-not (Test-Path $uploadsDir)) { New-Item -ItemType Directory -Path $uploadsDir -Force | Out-Null }

function New-RandomToken([int]$bytesLen = 32) {
  $bytes = New-Object byte[] $bytesLen
  $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
  $rng.GetBytes($bytes)
  $rng.Dispose()
  return ([BitConverter]::ToString($bytes) -replace "-", "").ToLower()
}

function Get-PasswordHash([string]$password, [string]$salt) {
  $pbkdf2 = New-Object System.Security.Cryptography.Rfc2898DeriveBytes($password, [System.Text.Encoding]::UTF8.GetBytes($salt), 10000)
  $hash = $pbkdf2.GetBytes(32)
  $pbkdf2.Dispose()
  return [Convert]::ToBase64String($hash)
}

function Ensure-Database {
  if (-not (Test-Path $dbPath)) {
    $salt = New-RandomToken 16
    $passHash = Get-PasswordHash "GLStudio2026!" $salt
    $now = (Get-Date).ToUniversalTime().ToString("o")
    $seed = @{
      admin = @{
        username = "admin"
        displayName = "CJ The Jeweler Owner"
        salt = $salt
        passwordHash = $passHash
      }
      categories = @(
        @{ id = "grillz"; name = "Grillz" },
        @{ id = "watches"; name = "Timepieces" },
        @{ id = "rings"; name = "Rings" },
        @{ id = "chains"; name = "Chains" },
        @{ id = "bracelets"; name = "Bracelets" },
        @{ id = "earrings"; name = "Earrings" }
      )
      products = @(
        @{
          id = "prod-01"
          sku = "CJJ-GRZ-01"
          slug = "grillz"
          category = "grillz"
          jewelryType = "Other"
          edition = "BESPOKE ALLOCATION"
          name = "Diamond Grillz · 8-on-8"
          metal = "18K White Gold"
          stoneType = "Moissanite"
          carats = 14.5
          clarity = "D · VVS1"
          stoneCount = "420+ Hand-Set Stones"
          weightGrams = "48g Solid 18K"
          certId = "GRA-2026-88412"
          dispatch = "Bespoke 3D Mold · 5 Days"
          sizes = "Custom 3D Dental Mold"
          desc = "Hand-cast 18K white gold dental architecture set with 420+ hand-selected D-color VVS1 Moissanite stones for mirror-grade brilliance."
          spec = "18K White Gold + 14.5ct VVS1 Moissanite"
          price = 7400
          stock = 2
          status = "available"
          img = "assets/grillz.png"
          images = @("assets/grillz.png")
          variantIndex = 0
          createdAt = "2026-11-01T10:00:00Z"
          updatedAt = $now
        },
        @{
          id = "prod-02"
          sku = "CJJ-WTC-02"
          slug = "watch"
          category = "watches"
          jewelryType = "Other"
          edition = "1 OF 1 HOROLOGY"
          name = "Tourbillon Watch · 41mm"
          metal = "950 Platinum"
          stoneType = "Moissanite"
          carats = 38.2
          clarity = "D · VVS1"
          stoneCount = "1,180 Micro-Pavé Facets"
          weightGrams = "214g Platinum"
          certId = "GRA-2026-90104"
          dispatch = "Armored Courier · 24h"
          sizes = "41mm Case"
          desc = "Swiss mechanical tourbillon caliber encased in 950 platinum and micro-pavé Moissanite facets across bracelet, bezel, and dial."
          spec = "950 Platinum + 38.2ct Pavé Moissanite"
          price = 10000
          stock = 1
          status = "available"
          img = "assets/watch.png"
          images = @("assets/watch.png")
          variantIndex = 1
          createdAt = "2026-11-05T12:00:00Z"
          updatedAt = $now
        },
        @{
          id = "prod-03"
          sku = "CJJ-RNG-03"
          slug = "ring"
          category = "rings"
          jewelryType = "Ring"
          edition = "ATELIER SIGNATURE"
          name = "Cushion Signet Ring"
          metal = "950 Platinum"
          stoneType = "Moissanite"
          carats = 12.4
          clarity = "D · VVS1"
          stoneCount = "310+ Pavé Stones"
          weightGrams = "34g Platinum"
          certId = "GRA-2026-77319"
          dispatch = "Armored Courier · 24h"
          sizes = "7, 8, 9, 10, 11"
          desc = "Heavyweight 950 platinum square signet crowned with multi-row D-color VVS1 Moissanite pavé and mirror-polished inner shank."
          spec = "950 Platinum + 12.4ct VVS1 Moissanite"
          price = 8400
          stock = 3
          status = "available"
          img = "assets/ring.png"
          images = @("assets/ring.png")
          variantIndex = 2
          createdAt = "2026-11-10T14:00:00Z"
          updatedAt = $now
        },
        @{
          id = "prod-04"
          sku = "CJJ-CHN-04"
          slug = "cuban-20"
          category = "chains"
          jewelryType = "Necklace"
          edition = "VAULT ARCHIVE"
          name = "Miami Cuban Link · 20`""
          metal = "18K White Gold"
          stoneType = "Moissanite"
          carats = 46.8
          clarity = "D · VVS1"
          stoneCount = "1,420 Hand-Set Stones"
          weightGrams = "188g Solid 18K"
          certId = "GRA-2026-66201"
          dispatch = "Armored Courier · 24h"
          sizes = "20`""
          desc = "18mm heavy-link Miami Cuban crafted in solid 18K white gold with four-prong micro-pavé Moissanite and iced box-lock clasp."
          spec = "18K White Gold · 18mm · 46.8ct VVS1"
          price = 9600
          stock = 2
          status = "available"
          img = "assets/cuban.png"
          images = @("assets/cuban.png")
          variantIndex = $null
          createdAt = "2026-11-14T16:00:00Z"
          updatedAt = $now
        },
        @{
          id = "prod-05"
          sku = "CJJ-GRZ-05"
          slug = "grillz-top6"
          category = "grillz"
          jewelryType = "Other"
          edition = "CUSTOM IMPRESSION"
          name = "Bespoke Top-6 Grillz"
          metal = "950 Platinum"
          stoneType = "Moissanite"
          carats = 7.8
          clarity = "D · VVS1"
          stoneCount = "240+ Honeycomb Stones"
          weightGrams = "26g Platinum"
          certId = "GRA-2026-55190"
          dispatch = "Bespoke 3D Mold · 4 Days"
          sizes = "Custom 3D Dental Mold"
          desc = "Precision-fitted 6-tooth upper set in 950 platinum with tight honeycomb VVS1 setting for seamless light return."
          spec = "950 Platinum + 7.8ct Honeycomb Pavé"
          price = 4900
          stock = 4
          status = "available"
          img = "assets/grillz.png"
          images = @("assets/grillz.png")
          variantIndex = 0
          createdAt = "2026-11-18T11:30:00Z"
          updatedAt = $now
        },
        @{
          id = "prod-06"
          sku = "CJJ-CHN-06"
          slug = "cuban-18"
          category = "chains"
          jewelryType = "Necklace"
          edition = "1 OF 1 ARCHIVE"
          name = "Miami Cuban Choker · 18`""
          metal = "950 Platinum"
          stoneType = "Moissanite"
          carats = 32.0
          clarity = "D · VVS1"
          stoneCount = "960 Hand-Set Stones"
          weightGrams = "152g Platinum"
          certId = "GRA-2026-44088"
          dispatch = "Armored Courier · 24h"
          sizes = "18`""
          desc = "14mm architectural collar-length Cuban link in 950 platinum, hand-burnished and double-safety locked."
          spec = "950 Platinum · 14mm · 32.0ct VVS1"
          price = 7800
          stock = 1
          status = "available"
          img = "assets/cuban.png"
          images = @("assets/cuban.png")
          variantIndex = $null
          createdAt = "2026-11-22T09:15:00Z"
          updatedAt = $now
        }
      )
    }
    $json = $seed | ConvertTo-Json -Depth 10
    [System.IO.File]::WriteAllText($dbPath, $json, (New-Object System.Text.UTF8Encoding $false))
  }
  if (-not (Test-Path $sessionsPath)) {
    [System.IO.File]::WriteAllText($sessionsPath, "{}", (New-Object System.Text.UTF8Encoding $false))
  }
}

function Read-Db {
  $raw = [System.IO.File]::ReadAllText($dbPath, [System.Text.Encoding]::UTF8)
  return ($raw | ConvertFrom-Json)
}

function Save-Db($db) {
  $json = $db | ConvertTo-Json -Depth 10
  [System.IO.File]::WriteAllText($dbPath, $json, (New-Object System.Text.UTF8Encoding $false))
}

function Read-Sessions {
  try {
    $raw = [System.IO.File]::ReadAllText($sessionsPath, [System.Text.Encoding]::UTF8)
    $obj = $raw | ConvertFrom-Json
    $ht = @{}
    if ($obj) {
      foreach ($p in $obj.PSObject.Properties) {
        $ht[$p.Name] = $p.Value
      }
    }
    return $ht
  } catch {
    return @{}
  }
}

function Save-Sessions($ht) {
  $json = $ht | ConvertTo-Json -Depth 5
  [System.IO.File]::WriteAllText($sessionsPath, $json, (New-Object System.Text.UTF8Encoding $false))
}

function Get-SessionToken($headers) {
  $cookieHeader = $headers["cookie"]
  if (-not $cookieHeader) { return $null }
  foreach ($part in ($cookieHeader -split ";")) {
    $kv = $part.Trim() -split "=", 2
    if ($kv.Length -eq 2 -and $kv[0].Trim() -eq "gl_admin_session") {
      return $kv[1].Trim()
    }
  }
  return $null
}

function Get-AuthenticatedUser($headers) {
  $token = Get-SessionToken $headers
  if (-not $token) { return $null }
  $sessions = Read-Sessions
  if (-not $sessions.ContainsKey($token)) { return $null }
  $sess = $sessions[$token]
  try {
    $exp = [DateTime]::Parse($sess.expiresAt).ToUniversalTime()
    if ($exp -lt (Get-Date).ToUniversalTime()) {
      $sessions.Remove($token)
      Save-Sessions $sessions
      return $null
    }
  } catch {
    return $null
  }
  return $sess
}

function Send-JsonResponse($stream, [int]$statusCode, [string]$statusText, $obj, [string]$extraHeader = "") {
  $json = if ($null -eq $obj) { "{}" } else { ($obj | ConvertTo-Json -Depth 10) }
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
  $hdr = "HTTP/1.1 $statusCode $statusText`r`nContent-Type: application/json; charset=utf-8`r`nCache-Control: no-store`r`nContent-Length: $($bytes.Length)`r`n$extraHeader" + "Connection: close`r`n`r`n"
  $hBytes = [System.Text.Encoding]::ASCII.GetBytes($hdr)
  $stream.Write($hBytes, 0, $hBytes.Length)
  $stream.Write($bytes, 0, $bytes.Length)
}

function Send-TextResponse($stream, [int]$statusCode, [string]$statusText, [string]$text) {
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($text)
  $hdr = "HTTP/1.1 $statusCode $statusText`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($bytes.Length)`r`nConnection: close`r`n`r`n"
  $hBytes = [System.Text.Encoding]::ASCII.GetBytes($hdr)
  $stream.Write($hBytes, 0, $hBytes.Length)
  $stream.Write($bytes, 0, $bytes.Length)
}

function Read-HttpRequest($stream) {
  $ms = New-Object System.IO.MemoryStream
  $buf = New-Object byte[] 8192
  $headerEnd = -1
  while ($true) {
    $read = $stream.Read($buf, 0, $buf.Length)
    if ($read -le 0) { break }
    $ms.Write($buf, 0, $read)
    $arr = $ms.ToArray()
    $str = [System.Text.Encoding]::ASCII.GetString($arr, 0, [Math]::Min($arr.Length, 16384))
    $idx = $str.IndexOf("`r`n`r`n")
    if ($idx -ge 0) {
      $headerEnd = $idx + 4
      break
    }
    if ($arr.Length -gt 65536) { break }
  }
  if ($headerEnd -lt 0) { $ms.Dispose(); return $null }

  $allBytes = $ms.ToArray()
  $headerText = [System.Text.Encoding]::ASCII.GetString($allBytes, 0, $headerEnd - 4)
  $lines = $headerText -split "`r`n"
  $reqParts = $lines[0].Split(" ")
  $method = $reqParts[0].ToUpper()
  $rawUrl = if ($reqParts.Length -ge 2) { $reqParts[1] } else { "/" }
  $headers = @{}
  for ($i = 1; $i -lt $lines.Length; $i++) {
    $colon = $lines[$i].IndexOf(":")
    if ($colon -gt 0) {
      $k = $lines[$i].Substring(0, $colon).Trim().ToLower()
      $v = $lines[$i].Substring($colon + 1).Trim()
      $headers[$k] = $v
    }
  }

  $contentLength = 0
  if ($headers.ContainsKey("content-length")) {
    [int]::TryParse($headers["content-length"], [ref]$contentLength) | Out-Null
  }

  $bodyStream = New-Object System.IO.MemoryStream
  $already = $allBytes.Length - $headerEnd
  if ($already -gt 0) {
    $toCopy = [Math]::Min($already, $contentLength)
    if ($toCopy -gt 0) { $bodyStream.Write($allBytes, $headerEnd, $toCopy) }
  }
  while ($bodyStream.Length -lt $contentLength) {
    $need = [Math]::Min($buf.Length, $contentLength - [int]$bodyStream.Length)
    $read = $stream.Read($buf, 0, $need)
    if ($read -le 0) { break }
    $bodyStream.Write($buf, 0, $read)
  }
  $bodyBytes = $bodyStream.ToArray()
  $bodyStream.Dispose()
  $ms.Dispose()

  $urlParts = $rawUrl.Split("?", 2)
  $path = $urlParts[0]
  $query = @{}
  if ($urlParts.Length -eq 2 -and $urlParts[1]) {
    foreach ($pair in ($urlParts[1] -split "&")) {
      $kv = $pair -split "=", 2
      if ($kv[0]) {
        $k = [Uri]::UnescapeDataString($kv[0])
        $v = if ($kv.Length -eq 2) { [Uri]::UnescapeDataString($kv[1]) } else { "" }
        $query[$k] = $v
      }
    }
  }

  return @{
    method = $method
    path = $path
    query = $query
    headers = $headers
    bodyText = if ($bodyBytes.Length -gt 0) { [System.Text.Encoding]::UTF8.GetString($bodyBytes) } else { "" }
  }
}

Ensure-Database

$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $port)
$listener.Start()
Write-Host "CJ The Jeweler Server + API running at http://127.0.0.1:$port/"

$mimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".webp" = "image/webp"
  ".gif"  = "image/gif"
  ".woff2"= "font/woff2"
}

try {
  while ($true) {
    $client = $listener.AcceptTcpClient()
    $stream = $client.GetStream()
    try {
      $req = Read-HttpRequest $stream
      if (-not $req) { $client.Close(); continue }

      $method = $req.method
      $reqPath = $req.path

      # API ROUTES
      if ($reqPath.StartsWith("/api/")) {
        # Public inventory endpoint (excludes drafts)
        if ($method -eq "GET" -and $reqPath -eq "/api/inventory") {
          $db = Read-Db
          $pubProducts = @($db.products | Where-Object { $_.status -ne "draft" })
          $cats = @($db.categories)
          Send-JsonResponse $stream 200 "OK" @{ products = $pubProducts; categories = $cats }
          $client.Close(); continue
        }

        # Auth: Login
        if ($method -eq "POST" -and $reqPath -eq "/api/auth/login") {
          $body = $req.bodyText | ConvertFrom-Json
          $db = Read-Db
          $u = if ($body.username) { $body.username.Trim() } else { "" }
          $p = if ($body.password) { $body.password } else { "" }
          if ($u -eq $db.admin.username) {
            $checkHash = Get-PasswordHash $p $db.admin.salt
            if ($checkHash -eq $db.admin.passwordHash) {
              $token = New-RandomToken 32
              $sessions = Read-Sessions
              $sessions[$token] = @{
                username = $db.admin.username
                displayName = $db.admin.displayName
                expiresAt = (Get-Date).ToUniversalTime().AddDays(7).ToString("o")
              }
              Save-Sessions $sessions
              $cookie = "Set-Cookie: gl_admin_session=$token; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`r`n"
              Send-JsonResponse $stream 200 "OK" @{ authenticated = $true; user = @{ username = $db.admin.username; displayName = $db.admin.displayName } } $cookie
              $client.Close(); continue
            }
          }
          Send-JsonResponse $stream 401 "Unauthorized" @{ error = "Invalid username or password." }
          $client.Close(); continue
        }

        # Auth: Me
        if ($method -eq "GET" -and $reqPath -eq "/api/auth/me") {
          $sess = Get-AuthenticatedUser $req.headers
          if (-not $sess) {
            Send-JsonResponse $stream 401 "Unauthorized" @{ authenticated = $false }
          } else {
            Send-JsonResponse $stream 200 "OK" @{ authenticated = $true; user = @{ username = $sess.username; displayName = $sess.displayName } }
          }
          $client.Close(); continue
        }

        # Auth: Logout
        if ($method -eq "POST" -and $reqPath -eq "/api/auth/logout") {
          $token = Get-SessionToken $req.headers
          if ($token) {
            $sessions = Read-Sessions
            if ($sessions.ContainsKey($token)) { $sessions.Remove($token); Save-Sessions $sessions }
          }
          $cookie = "Set-Cookie: gl_admin_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`r`n"
          Send-JsonResponse $stream 200 "OK" @{ ok = $true } $cookie
          $client.Close(); continue
        }

        # Protected Admin Routes
        $authSess = Get-AuthenticatedUser $req.headers
        if (-not $authSess) {
          Send-JsonResponse $stream 401 "Unauthorized" @{ error = "Authentication required." }
          $client.Close(); continue
        }

        # Change Password
        if ($method -eq "POST" -and $reqPath -eq "/api/auth/password") {
          $body = $req.bodyText | ConvertFrom-Json
          $db = Read-Db
          $currHash = Get-PasswordHash ([string]$body.currentPassword) $db.admin.salt
          if ($currHash -ne $db.admin.passwordHash) {
            Send-JsonResponse $stream 400 "Bad Request" @{ error = "Current password is incorrect." }
            $client.Close(); continue
          }
          if (-not $body.newPassword -or $body.newPassword.Length -lt 6) {
            Send-JsonResponse $stream 400 "Bad Request" @{ error = "New password must be at least 6 characters." }
            $client.Close(); continue
          }
          $newSalt = New-RandomToken 16
          $db.admin.salt = $newSalt
          $db.admin.passwordHash = Get-PasswordHash ([string]$body.newPassword) $newSalt
          Save-Db $db
          Send-JsonResponse $stream 200 "OK" @{ ok = $true }
          $client.Close(); continue
        }

        # Admin: Get full inventory & categories
        if ($method -eq "GET" -and $reqPath -eq "/api/admin/inventory") {
          $db = Read-Db
          Send-JsonResponse $stream 200 "OK" @{ products = @($db.products); categories = @($db.categories) }
          $client.Close(); continue
        }

        # Admin: Upload image (base64 JSON)
        if ($method -eq "POST" -and $reqPath -eq "/api/admin/upload") {
          $body = $req.bodyText | ConvertFrom-Json
          $ext = [System.IO.Path]::GetExtension([string]$body.filename).ToLower()
          if ($ext -notin @(".png", ".jpg", ".jpeg", ".webp", ".gif")) {
            Send-JsonResponse $stream 400 "Bad Request" @{ error = "Unsupported image format." }
            $client.Close(); continue
          }
          $b64 = [string]$body.data
          if ($b64 -match "^data:[^;]+;base64,(.*)$") { $b64 = $Matches[1] }
          $imgBytes = [Convert]::FromBase64String($b64)
          $newName = "img-" + (New-RandomToken 8) + $ext
          $dest = Join-Path $uploadsDir $newName
          [System.IO.File]::WriteAllBytes($dest, $imgBytes)
          Send-JsonResponse $stream 201 "Created" @{ url = "uploads/$newName" }
          $client.Close(); continue
        }

        # Admin: Create Product
        if ($method -eq "POST" -and $reqPath -eq "/api/admin/products") {
          $body = $req.bodyText | ConvertFrom-Json
          if (-not $body.name -or $null -eq $body.price) {
            Send-JsonResponse $stream 400 "Bad Request" @{ error = "Product name and price are required." }
            $client.Close(); continue
          }
          $db = Read-Db
          $now = (Get-Date).ToUniversalTime().ToString("o")
          $newId = "prod-" + (New-RandomToken 6)
          $cat = if ($body.category) { [string]$body.category } else { "rings" }
          $sku = if ($body.sku -and $body.sku.Trim()) { $body.sku.Trim() } else { "CJJ-" + $cat.Substring(0, [Math]::Min(3, $cat.Length)).ToUpper() + "-" + (Get-Random -Minimum 100 -Maximum 999) }
          $imgs = if ($body.images -and $body.images.Count -gt 0) { @($body.images) } else { @("assets/ring.png") }
          $primaryImg = if ($body.img) { [string]$body.img } else { $imgs[0] }
          $status = if ($body.status -in @("available", "sold", "draft")) { [string]$body.status } else { "available" }
          $stock = if ($status -eq "sold") { 0 } elseif ($null -ne $body.stock -and [int]$body.stock -gt 0) { [int]$body.stock } else { 1 }
          $metal = if ($body.metal) { [string]$body.metal } else { "18K Gold" }
          $carats = if ($null -ne $body.carats -and "$($body.carats)" -ne "") { [double]$body.carats } else { 0 }
          $clarity = if ($body.clarity) { [string]$body.clarity } else { "D · VVS1" }
          $stoneType = if ($body.stoneType) { [string]$body.stoneType } else { "Moissanite" }
          $specText = if ($body.spec) { [string]$body.spec } else { "$metal · $stoneType" }

          $newProd = @{
            id = $newId
            sku = $sku
            slug = $newId
            category = $cat
            jewelryType = if ($body.jewelryType) { [string]$body.jewelryType } else { "Other" }
            edition = if ($body.edition) { [string]$body.edition } else { "BESPOKE ALLOCATION" }
            name = [string]$body.name
            metal = $metal
            stoneType = $stoneType
            carats = $carats
            clarity = $clarity
            stoneCount = if ($body.stoneCount) { [string]$body.stoneCount } else { "Hand-Set Stones" }
            weightGrams = if ($body.weightGrams) { [string]$body.weightGrams } else { "Bespoke Weight" }
            certId = if ($body.certId) { [string]$body.certId } else { "GRA-2026-" + (Get-Random -Minimum 10000 -Maximum 99999) }
            dispatch = if ($body.dispatch) { [string]$body.dispatch } else { "Armored Courier · 24h" }
            sizes = if ($body.sizes) { [string]$body.sizes } else { "" }
            desc = if ($body.desc) { [string]$body.desc } else { "" }
            spec = $specText
            price = [double]$body.price
            stock = $stock
            status = $status
            img = $primaryImg
            images = $imgs
            variantIndex = $null
            createdAt = $now
            updatedAt = $now
          }

          $list = New-Object System.Collections.ArrayList
          foreach ($p in $db.products) { [void]$list.Add($p) }
          $list.Insert(0, $newProd)
          $db.products = @($list)
          Save-Db $db
          Send-JsonResponse $stream 201 "Created" @{ product = $newProd }
          $client.Close(); continue
        }

        # Admin: Update / Patch / Delete Product
        if ($reqPath -match "^/api/admin/products/([^/]+)(/status)?$") {
          $prodId = [Uri]::UnescapeDataString($Matches[1])
          $isStatusPatch = [bool]$Matches[2]
          $db = Read-Db
          $idx = -1
          for ($i = 0; $i -lt $db.products.Count; $i++) {
            if ($db.products[$i].id -eq $prodId) { $idx = $i; break }
          }
          if ($idx -lt 0) {
            Send-JsonResponse $stream 404 "Not Found" @{ error = "Product not found." }
            $client.Close(); continue
          }

          if ($method -eq "PATCH" -and $isStatusPatch) {
            $body = $req.bodyText | ConvertFrom-Json
            $newStatus = [string]$body.status
            if ($newStatus -notin @("available", "sold", "draft")) {
              Send-JsonResponse $stream 400 "Bad Request" @{ error = "Invalid status." }
              $client.Close(); continue
            }
            $db.products[$idx].status = $newStatus
            $db.products[$idx].stock = if ($newStatus -eq "sold") { 0 } else { [Math]::Max(1, [int]$db.products[$idx].stock) }
            $db.products[$idx].updatedAt = (Get-Date).ToUniversalTime().ToString("o")
            Save-Db $db
            Send-JsonResponse $stream 200 "OK" @{ product = $db.products[$idx] }
            $client.Close(); continue
          }

          if ($method -eq "PUT" -and -not $isStatusPatch) {
            $body = $req.bodyText | ConvertFrom-Json
            $existing = $db.products[$idx]
            $now = (Get-Date).ToUniversalTime().ToString("o")
            $fields = @("name","sku","category","jewelryType","edition","metal","stoneType","clarity","stoneCount","weightGrams","certId","dispatch","sizes","desc","spec","img")
            foreach ($f in $fields) {
              if ($null -ne $body.$f) { $existing.$f = [string]$body.$f }
            }
            if ($null -ne $body.price) { $existing.price = [double]$body.price }
            if ($null -ne $body.carats -and "$($body.carats)" -ne "") { $existing.carats = [double]$body.carats }
            if ($body.images) { $existing.images = @($body.images); if (-not $body.img -and $existing.images.Count -gt 0) { $existing.img = $existing.images[0] } }
            if ($body.status -in @("available", "sold", "draft")) {
              $existing.status = [string]$body.status
              $existing.stock = if ($existing.status -eq "sold") { 0 } elseif ($null -ne $body.stock -and [int]$body.stock -gt 0) { [int]$body.stock } else { [Math]::Max(1, [int]$existing.stock) }
            }
            $existing.updatedAt = $now
            $db.products[$idx] = $existing
            Save-Db $db
            Send-JsonResponse $stream 200 "OK" @{ product = $existing }
            $client.Close(); continue
          }

          if ($method -eq "DELETE" -and -not $isStatusPatch) {
            $list = New-Object System.Collections.ArrayList
            for ($i = 0; $i -lt $db.products.Count; $i++) {
              if ($i -ne $idx) { [void]$list.Add($db.products[$i]) }
            }
            $db.products = @($list)
            Save-Db $db
            Send-JsonResponse $stream 200 "OK" @{ ok = $true }
            $client.Close(); continue
          }
        }

        # Admin: Categories CRUD
        if ($reqPath -eq "/api/admin/categories" -and $method -eq "GET") {
          $db = Read-Db
          Send-JsonResponse $stream 200 "OK" @{ categories = @($db.categories) }
          $client.Close(); continue
        }

        if ($reqPath -eq "/api/admin/categories" -and $method -eq "POST") {
          $body = $req.bodyText | ConvertFrom-Json
          $name = if ($body.name) { $body.name.Trim() } else { "" }
          if (-not $name) {
            Send-JsonResponse $stream 400 "Bad Request" @{ error = "Category name is required." }
            $client.Close(); continue
          }
          $id = ($name.ToLower() -replace "[^a-z0-9]+", "-").Trim("-")
          if (-not $id) { $id = "cat-" + (New-RandomToken 3) }
          $db = Read-Db
          if ($db.categories | Where-Object { $_.id -eq $id }) {
            Send-JsonResponse $stream 409 "Conflict" @{ error = "Category already exists." }
            $client.Close(); continue
          }
          $newCat = @{ id = $id; name = $name }
          $list = New-Object System.Collections.ArrayList
          foreach ($c in $db.categories) { [void]$list.Add($c) }
          [void]$list.Add($newCat)
          $db.categories = @($list)
          Save-Db $db
          Send-JsonResponse $stream 201 "Created" @{ category = $newCat }
          $client.Close(); continue
        }

        if ($reqPath -match "^/api/admin/categories/([^/]+)$") {
          $catId = [Uri]::UnescapeDataString($Matches[1])
          $db = Read-Db
          $catObj = $db.categories | Where-Object { $_.id -eq $catId } | Select-Object -First 1
          if (-not $catObj) {
            Send-JsonResponse $stream 404 "Not Found" @{ error = "Category not found." }
            $client.Close(); continue
          }

          if ($method -eq "PUT") {
            $body = $req.bodyText | ConvertFrom-Json
            $newName = if ($body.name) { $body.name.Trim() } else { "" }
            if (-not $newName) {
              Send-JsonResponse $stream 400 "Bad Request" @{ error = "Category name is required." }
              $client.Close(); continue
            }
            $catObj.name = $newName
            Save-Db $db
            Send-JsonResponse $stream 200 "OK" @{ category = $catObj }
            $client.Close(); continue
          }

          if ($method -eq "DELETE") {
            $count = @($db.products | Where-Object { $_.category -eq $catId }).Count
            $reassignTo = $req.query["reassignTo"]
            if ($count -gt 0 -and -not $reassignTo) {
              Send-JsonResponse $stream 409 "Conflict" @{ error = "Category contains $count product(s). Reassign them before deleting."; count = $count }
              $client.Close(); continue
            }
            if ($count -gt 0 -and $reassignTo) {
              if ($reassignTo -eq $catId -or -not ($db.categories | Where-Object { $_.id -eq $reassignTo })) {
                Send-JsonResponse $stream 400 "Bad Request" @{ error = "Invalid target category for reassignment." }
                $client.Close(); continue
              }
              foreach ($p in $db.products) {
                if ($p.category -eq $catId) { $p.category = $reassignTo }
              }
            }
            $db.categories = @($db.categories | Where-Object { $_.id -ne $catId })
            Save-Db $db
            Send-JsonResponse $stream 200 "OK" @{ ok = $true }
            $client.Close(); continue
          }
        }

        Send-JsonResponse $stream 404 "Not Found" @{ error = "API endpoint not found." }
        $client.Close(); continue
      }

      # STATIC FILE SERVING (Block /data and serve.ps1)
      if ($reqPath.StartsWith("/data") -or $reqPath -eq "/serve.ps1") {
        Send-TextResponse $stream 403 "Forbidden" "403 Forbidden"
        $client.Close(); continue
      }

      if ($reqPath -eq "/" -or $reqPath -eq "") { $reqPath = "/index.html" }
      elseif ($reqPath -eq "/admin" -or $reqPath -eq "/admin/") { $reqPath = "/admin/index.html" }

      $rel = $reqPath.TrimStart("/").Replace("/", "\")
      $fullPath = [System.IO.Path]::GetFullPath((Join-Path $root $rel))
      if (-not $fullPath.StartsWith([System.IO.Path]::GetFullPath($root), [System.StringComparison]::OrdinalIgnoreCase)) {
        Send-TextResponse $stream 403 "Forbidden" "403 Forbidden"
        $client.Close(); continue
      }

      if (Test-Path $fullPath -PathType Leaf) {
        $ext = [System.IO.Path]::GetExtension($fullPath).ToLower()
        $ctype = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
        $bytes = [System.IO.File]::ReadAllBytes($fullPath)
        $header = "HTTP/1.1 200 OK`r`nContent-Type: $ctype`r`nContent-Length: $($bytes.Length)`r`nConnection: close`r`n`r`n"
        $hBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
        $stream.Write($hBytes, 0, $hBytes.Length)
        $stream.Write($bytes, 0, $bytes.Length)
      } else {
        Send-TextResponse $stream 404 "Not Found" "404 Not Found"
      }
    } catch {
      try { Send-TextResponse $stream 500 "Internal Server Error" "Server Error" } catch {}
    } finally {
      try { $client.Close() } catch {}
    }
  }
} finally {
  $listener.Stop()
}
