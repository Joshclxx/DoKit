# Normalize the mixed audio in two passes; copy the already encoded video.
param(
    [string]$MasterName = 'build\dokit-v2-master.mkv',
    [string]$OutputName = 'dokit-promo-mobile-voiceover-1080p.mp4',
    [string]$QaFolder = 'qa\v2'
)
$ErrorActionPreference = 'Stop'
$promoRoot = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$encoderExe = Join-Path $promoRoot '.tools\encoder\ffmpeg.exe'
$master = Join-Path $promoRoot $MasterName
$target = Join-Path $promoRoot $OutputName
$qaRoot = Join-Path $promoRoot $QaFolder
New-Item -ItemType Directory -Force -Path $qaRoot | Out-Null
$measureLog = Join-Path $qaRoot 'audio-normalization-pass1.txt'
# Windows PowerShell 5 wraps redirected native stderr as error records, even
# for successful progress messages. Check the native exit code explicitly.
$priorErrorPreference = $ErrorActionPreference
try {
    $ErrorActionPreference = 'Continue'
    & $encoderExe -hide_banner -i $master -vn -af 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json' -f null - 2> $measureLog
    $measureExitCode = $LASTEXITCODE
} finally {
    $ErrorActionPreference = $priorErrorPreference
}
if ($measureExitCode -ne 0) { throw 'Audio loudness measurement failed' }
$measurement = [regex]::Match((Get-Content -Raw -LiteralPath $measureLog), '(?s)\{\s*"input_i".*?\}')
if (-not $measurement.Success) { throw 'Audio loudness statistics are missing' }
$stats = $measurement.Value | ConvertFrom-Json
$audioFilter = 'loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={0}:measured_TP={1}:measured_LRA={2}:measured_thresh={3}:offset={4}:linear=true' -f $stats.input_i,$stats.input_tp,$stats.input_lra,$stats.input_thresh,$stats.target_offset
& $encoderExe -hide_banner -i $master -map 0:v:0 -map 0:a:0 -c:v copy -af $audioFilter -ar 48000 -c:a aac -b:a 320k -movflags +faststart -y $target
if ($LASTEXITCODE -ne 0) { throw 'Final V2 MP4 mux failed' }
Write-Output $target
