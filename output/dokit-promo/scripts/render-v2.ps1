# Render the editable V2 composition and mux a broadly compatible 1080p MP4.
$ErrorActionPreference = 'Stop'
$promoRoot = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$encoderRoot = Join-Path $promoRoot '.tools\encoder'
$encoderExe = Join-Path $encoderRoot 'ffmpeg.exe'
$chromeExe = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
if (-not (Test-Path -LiteralPath $chromeExe)) { throw 'Chrome is required; update $chromeExe to its installed path.' }
if (-not (Test-Path -LiteralPath $encoderExe)) {
    & (Join-Path $PSScriptRoot 'prepare-windows-encoder.ps1')
}
Push-Location -LiteralPath $promoRoot
try {
    New-Item -ItemType Directory -Force -Path 'build' | Out-Null
    & npx.cmd remotion render src/index.ts DoKitPromoV2 build/dokit-v2-master.mkv --codec=h264-mkv --crf=17 --pixel-format=yuv420p --image-format=png --color-space=bt709 --audio-codec=pcm-16 --concurrency=4 --browser-executable=$chromeExe --binaries-directory=$encoderRoot
    if ($LASTEXITCODE -ne 0) { throw 'V2 master render failed' }
    & (Join-Path $PSScriptRoot 'finish-v2.ps1')
} finally {
    Pop-Location
}
