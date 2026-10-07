# DoKit mobile + voiceover promotion — editable V2

> The current source omits narration subtitles. See [the latest editing and export guide](README-no-subtitles.md).
> This document describes the previously delivered captioned V2 export.

**Main composition:** `DoKitPromoV2` · 42 seconds · 1920 × 1080 · 30 fps.

**Finished video:** `dokit-promo-mobile-voiceover-1080p.mp4`.

This revision follows the supplied phone-led reference with original DoKit
branding, natural English narration, synchronized captions, smooth mockups,
actual mobile screens, three feature demonstrations, original ducked music,
and subtle effects. V1's finished MP4 and source ZIP are preserved separately.

## Open and edit

Install Node.js, then run from this folder:

```powershell
npm ci
npm run studio
```

Open `http://localhost:3001/DoKitPromoV2`. Each scene is also registered under
**V2-Mobile-Voiceover-Scenes** so its individual timeline can be opened.
Text, device positions, frame-based camera moves, screen assets, result-reveal
frames, captions, and separate audio stems remain editable.

The source project includes both V1 and V2 compositions and their required
assets. Render or edit **DoKitPromoV2** for the latest version.

## Source map

| File or folder | Purpose |
| --- | --- |
| `src/v2/DoKitPromoV2.tsx` | Eight-scene timeline, 12-frame transitions, narration/music/effects tracks. |
| `src/v2/*V2.tsx` | Independently editable scenes and inline motion keyframes. |
| `src/v2/MobilePhone.tsx` | Authored perspective phone chrome around genuine app screenshots. |
| `src/v2/ScreenshotCrop.tsx` | Editable focused close-ups of actual screenshot pixels. |
| `src/v2/NarrationCaptions.tsx` | 77 inline, source-editable, word-timed caption tokens. |
| `public/v2/screens/` | Real mobile app captures with fictional sample data. |
| `public/v2/narration/` | Raw synthesized speech chunks and exact original word timings. |
| `public/v2/audio/` | Assembled narration, speech-ducked original score, separate effects, speech intervals. |
| `public/v2/captions.json` | Standard Remotion Caption JSON. |
| `dokit-promo-v2-captions.srt` | Optional captions for platforms or editors. Captions are also burned into the MP4. |
| `creative-brief-v2.md` | Reference findings, script, claim evidence, copy, and asset provenance. |
| `qa-report-v2.md` | Export and verification evidence. |

The standard BasicCaptions component in `src/v2/vendor/basic-captions.tsx` is
copied unchanged from [Remotion's official element source](https://www.remotion.dev/elements/captions/basic-captions.md).
Its outer scale produces approximately 40 px caption text at 1080p. Brand
headlines use Segoe UI, matching the app on this Windows host; Arial is the
cross-platform fallback and can slightly change text metrics.

## Render on Windows

```powershell
npm run typecheck
npm run render:v2:windows
```

The script uses installed Chrome and a project-local FFmpeg 8.1.2 helper. If
that helper is absent, `prepare-windows-encoder.ps1` downloads the pinned
official-vendor build, verifies its SHA-256, and extracts only under `.tools`.
It changes no system or security settings. Cached tools and executables are
excluded from the editable source ZIP.

The export renders H.264 + lossless PCM into an MKV master, then copies the
video into MP4, normalizes the combined audio in two passes, and encodes AAC.
This handles this host's bundled encoder limitations without patching Remotion.
Master files go in `build/`, and the finished MP4 goes in this folder.

On another compatible host, the ordinary Remotion render command is:

```sh
npx remotion render src/index.ts DoKitPromoV2 dokit-promo-mobile-voiceover-1080p.mp4 --codec=h264 --crf=17 --pixel-format=yuv420p --image-format=png --color-space=bt709 --audio-codec=aac --concurrency=4
```

The prepared WAV files make narration regeneration unnecessary for editing or
rendering. Rendering requires no TTS service, account, or API key.

## Optional: regenerate narration and music

Python 3 + NumPy are needed. For speech regeneration, install edge-tts locally:

```powershell
python -m pip install edge-tts==7.2.8 --target .tools/python
python scripts/make_voiceover_v2.py
python scripts/assemble_voiceover_v2.py
python scripts/write_caption_component_v2.py
python scripts/make_audio_v2.py
```

Speech regeneration sends only the authored promotional sentences to the
public speech service and requires an internet connection. Edit the script,
voice, segment starts, and available durations in `make_voiceover_v2.py`.
Update phrase lengths in `assemble_voiceover_v2.py` if word counts change.
The assembler uses pitch-preserving time fitting for bounded segments and
applies the same scaling to captions. It rejects overlapping or overrun speech.

Running `write_caption_component_v2.py` regenerates the inline caption source
from JSON and intentionally resets any Studio edits to those tokens. Regenerate
the score after changing speech intervals so its ducking remains synchronized.
The synth score and effects use NumPy and require no external music or samples.

## Package the editable project

```powershell
python scripts/package_source_v2.py
```

This creates `dokit-promo-v2-editable-source.zip` with source, exact dependency
lockfile, genuine captures, logos, separate audio, caption files, documentation,
and regeneration scripts. It excludes MP4s, dependencies, caches, binaries,
temporary masters, and QA frame exports. The script tests ZIP integrity before
reporting completion and does not overwrite the original V1 archive.
