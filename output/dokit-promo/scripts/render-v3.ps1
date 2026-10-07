param(
    [ValidateSet('Landscape','Vertical','Both')][string]$Format = 'Both',
    [string]$BrowserExecutable = 'C:\Program Files\Google\Chrome\Application\chrome.exe',
    [int]$Concurrency = 3
)
$ErrorActionPreference = 'Stop'
$promoRoot = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$encoderRoot = Join-Path $promoRoot '.tools\encoder'
if (-not (Test-Path -LiteralPath $BrowserExecutable)) { throw 'Specify an installed Chrome executable with -BrowserExecutable.' }
if (-not (Test-Path -LiteralPath (Join-Path $encoderRoot 'ffmpeg.exe'))) {
    & (Join-Path $PSScriptRoot 'prepare-windows-encoder.ps1')
}
$formats = if ($Format -eq 'Both') { @('Landscape','Vertical') } else { @($Format) }
Push-Location -LiteralPath $promoRoot
try {
    New-Item -ItemType Directory -Force -Path 'build' | Out-Null
    foreach ($selectedFormat in $formats) {
        $slug = $selectedFormat.ToLowerInvariant()
        $master = "build\dokit-38s-$slug-no-subtitles-master.mkv"
        $outputName = "dokit-38s-$slug-no-subtitles.mp4"
        & npx.cmd remotion render src/v3/index.ts "DoKit38-$selectedFormat" $master --codec=h264-mkv --crf=17 --pixel-format=yuv420p --image-format=png --color-space=bt709 --audio-codec=pcm-16 --concurrency=$Concurrency --browser-executable=$BrowserExecutable --binaries-directory=$encoderRoot
        if ($LASTEXITCODE -ne 0) { throw "$selectedFormat master render failed." }
        & (Join-Path $PSScriptRoot 'finish-v2.ps1') -MasterName $master -OutputName $outputName -QaFolder "qa\v3\$slug-no-subtitles-export"
    }
} finally {
    Pop-Location
}
