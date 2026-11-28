$port = 18080
$root = $PSScriptRoot
$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $port)
$listener.Start()
Write-Host "Serving $root at http://127.0.0.1:$port/"

$mimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".woff2"= "font/woff2"
}

try {
  while ($true) {
    $client = $listener.AcceptTcpClient()
    $stream = $client.GetStream()
    $reader = New-Object System.IO.StreamReader($stream)
    $requestLine = $reader.ReadLine()
    if (-not $requestLine) { $client.Close(); continue }
    while ($reader.ReadLine() -ne "") {}

    $parts = $requestLine.Split(" ")
    $reqPath = if ($parts.Length -ge 2) { $parts[1].Split("?")[0] } else { "/" }
    if ($reqPath -eq "/") { $reqPath = "/index.html" }
    $rel = $reqPath.TrimStart("/").Replace("/", "\")
    $fullPath = Join-Path $root $rel

    if (Test-Path $fullPath -PathType Leaf) {
      $ext = [System.IO.Path]::GetExtension($fullPath).ToLower()
      $ctype = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
      $bytes = [System.IO.File]::ReadAllBytes($fullPath)
      $header = "HTTP/1.1 200 OK`r`nContent-Type: $ctype`r`nContent-Length: $($bytes.Length)`r`nConnection: close`r`n`r`n"
      $hBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
      $stream.Write($hBytes, 0, $hBytes.Length)
      $stream.Write($bytes, 0, $bytes.Length)
    } else {
      $body = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
      $header = "HTTP/1.1 404 Not Found`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
      $hBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
      $stream.Write($hBytes, 0, $hBytes.Length)
      $stream.Write($body, 0, $body.Length)
    }
    $client.Close()
  }
} finally {
  $listener.Stop()
}
