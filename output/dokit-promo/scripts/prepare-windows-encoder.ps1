# Optional fallback for Windows hosts where Remotion's bundled encoder cannot launch.
# Run from the editable video project's root. No system settings are changed.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$promoRoot = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$toolsRoot = Join-Path $promoRoot '.tools'
New-Item -ItemType Directory -Path $toolsRoot -Force | Out-Null
$archive = Join-Path $toolsRoot 'ffmpeg-8.1.2-essentials_build.7z'
$expected = 'e25b682664025d49034c981afb4bae36238a40f29a3cc1c713ad9a8b5b3528f6'
if (-not (Test-Path -LiteralPath $archive)) {
    curl.exe --location --fail --max-time 180 --retry 0 --silent --show-error 'https://github.com/GyanD/codexffmpeg/releases/download/8.1.2/ffmpeg-8.1.2-essentials_build.7z' --output $archive
    if ($LASTEXITCODE -ne 0) { throw 'Encoder download failed' }
}
if ((Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash.ToLowerInvariant() -ne $expected) {
    throw 'Encoder archive checksum mismatch; extraction stopped'
}
$entries = @(tar.exe -tf $archive)
if ($LASTEXITCODE -ne 0) { throw 'Cannot inspect encoder archive' }
foreach ($entry in $entries) {
    if (-not $entry.StartsWith('ffmpeg-8.1.2-essentials_build/') -or $entry.Split('/') -contains '..') {
        throw ('Unsafe archive path: ' + $entry)
    }
}
$staticRoot = Join-Path $toolsRoot 'static'
New-Item -ItemType Directory -Path $staticRoot -Force | Out-Null
tar.exe -xf $archive -C $staticRoot
if ($LASTEXITCODE -ne 0) { throw 'Encoder extraction failed' }
$encoderRoot = Join-Path $toolsRoot 'encoder'
New-Item -ItemType Directory -Path $encoderRoot -Force | Out-Null
$compositorRoot = Join-Path $promoRoot 'node_modules\@remotion\compositor-win32-x64-msvc'
Copy-Item -LiteralPath (Join-Path $compositorRoot 'remotion.exe') -Destination $encoderRoot -Force
Get-ChildItem -LiteralPath $compositorRoot -Filter '*.dll' -File | Copy-Item -Destination $encoderRoot -Force
$staticBin = Join-Path $staticRoot 'ffmpeg-8.1.2-essentials_build\bin'
Copy-Item -LiteralPath (Join-Path $staticBin 'ffmpeg.exe'),(Join-Path $staticBin 'ffprobe.exe') -Destination $encoderRoot -Force
& (Join-Path $encoderRoot 'ffmpeg.exe') -hide_banner -version
if ($LASTEXITCODE -ne 0) { throw 'The fallback encoder cannot launch on this host' }
Write-Output ('Ready. Render the master with: npm run render:master -- --binaries-directory="' + $encoderRoot + '"')
Write-Output 'Then use the native AAC mux command in README.md to produce the final MP4.'
