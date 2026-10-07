# DoKit marketing video — editable source

**Latest revision:** [Mobile + voiceover, no subtitles](README-no-subtitles.md).
Open `DoKitPromoV2` for the new 42-second cut. The documentation below describes
the preserved original version.

40 seconds · 1920 × 1080 · 30 fps · landscape · H.264 MP4 + AAC stereo audio.

## Open and edit

Requires Node.js 22.6 or newer. Dependencies are pinned in the lockfile.

```sh
npm ci
npm run studio
```

Open `http://localhost:3001/DoKitPromo`. Each of the seven scenes is also a
separate composition under **Editable-Scenes**. Copy and keyframes are authored
in their individual `src/scenes/` files; screenshot crops are exposed on the
`Capture` component in the Studio. The main timing and transitions are in
`src/DoKitPromo.tsx`.

The project uses the app's system fonts, Georgia and Segoe UI. Windows supplies
both. On other systems, install fonts you are licensed to use or update the
font-family declarations; Arial/serif fallbacks can change text metrics.

## Render

```sh
npm run typecheck
npm run render
```

On Windows with Chrome already installed, the renderer can use it:

```sh
npm run render -- --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"
```

The render script writes `dokit-promo-1080p.mp4`. Remotion otherwise manages its
own headless browser. Existing app code is not required to reproduce this video;
all screen captures, original logos, and audio stems are included in `public/`.

On this Windows host, the bundled FFmpeg executable did not launch. The final
export used a checksum-verified static FFmpeg 8.1.2 build from the publisher
linked on [FFmpeg's download page](https://ffmpeg.org/download.html). To reproduce
that setup, the optional helper downloads it into this project's `.tools/`:

```powershell
./scripts/prepare-windows-encoder.ps1
$encoderFolder = (Resolve-Path -LiteralPath '.tools\encoder').Path
npm run render:master -- --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe" --binaries-directory=$encoderFolder
& (Join-Path $encoderFolder 'ffmpeg.exe') -hide_banner -i './build/dokit-master.mkv' -map 0:v:0 -map 0:a:0 -c:v copy -c:a aac -b:a 320k -movflags +faststart -y './dokit-promo-1080p.mp4'
```

The helper uses Windows `curl` and `tar`, verifies the published SHA256 before
extraction, and preserves the installed Remotion package. It requires network
access on its first run. The fallback encoder is omitted from the source ZIP.
Use an absolute binaries directory, as above, because audio mixing uses a
temporary working directory.
This fallback renders H.264 with lossless PCM audio to an intermediate MKV,
then encodes the audio with FFmpeg's native AAC encoder and copies the video
into the final MP4. It avoids Remotion's dependency on `libfdk_aac`, which the
static publisher build does not include. The video is encoded only once.

## Edit the soundtrack

The music and interface sounds are separate timeline tracks. Their WAV masters
are stereo, 48 kHz. Change their volume in `src/DoKitPromo.tsx`. To regenerate or
alter the original score, use Python 3 with NumPy:

```sh
python scripts/make_audio.py
```

The cue times in that script align with the authored scene changes and captured
before/after demonstrations. No voiceover was used. All promotional copy is
visible in the video and recorded in `creative-brief.md`.

## Assets and provenance

`public/brand/` contains authentic project logo assets, `public/screens/`
contains genuine local app captures, and `public/audio/` contains the original
score and sound stem. The brief records feature evidence, qualified claims,
sample content, and the `/tools` CTA destination. No public website address or
store listing is assumed.

The source ZIP omits dependencies, temporary package cache, rendered videos,
encoder binaries, and QA frame images. Install the locked dependencies to edit
or render it. `python scripts/package_source.py` rebuilds the delivery ZIP after
edits; it checks the archive's integrity before reporting success.
