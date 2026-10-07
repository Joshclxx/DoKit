# DoKit: students, freelancers and developers

An audience-focused 38-second advertisement with a deadline hook, four real product demonstrations, friendly narration and original upbeat music. Subtitles remain removed. Graphic headlines, interface labels and the coming-soon announcement remain visible.

## Deliverables

- `dokit-audience-38s-landscape.mp4`: 1920 × 1080, 30 fps, 1140 frames.
- `dokit-audience-38s-vertical.mp4`: separately arranged 1080 × 1920, 30 fps, 1140 frames.
- `dokit-audience-38s-editable-source.zip`: this cut's source, actual UI captures, audio stems, editable mascot rig, original SVGs and verification evidence.
- `kit-transparent.png`: reusable 1080 × 1080 RGBA Kit mascot.

The unchanged release announcement holds throughout 35–38 seconds: “DoKit is coming soon.” / “Your everyday toolkit. Launching soon.” No release date is included.

## Preview and edit

Node.js and npm are required. From an extracted source package:

```powershell
npm.cmd ci
npm.cmd run studio
npm.cmd run typecheck
```

From the original production folder, earlier videos remain available. Use the new entry directly:

```powershell
npx.cmd remotion studio src/v4/index.ts --port=3001
```

Choose `DoKitAudience38-Landscape` or `DoKitAudience38-Vertical`. The `Audience-Editable-Scenes` folder exposes nine independent scenes. The main timeline shows their names and editable timing. `Audience-Kit-Transparent` exposes the reusable character still.

`src/v4/DoKitAudience38.tsx` owns the scene timing and three audio layers. Each scene exposes its headline through Remotion interactivity. Layouts respond to the chosen composition dimensions. `src/v4/DemoScenes.tsx` maps actual captures to the four demonstrations; `ToolDemo.tsx` stages each input and result. None of these files mounts a subtitle component.

Shared `src/v3/Kit.tsx`, `Canvas.tsx`, `Screen.tsx` and `ReleaseScene.tsx` preserve the existing original mascot, brand framing and ending. This source package includes those exact dependencies. Original brand SVGs live in `public/v3/brand`; the retained genuine product captures are in `public/v3/screens` and `public/v4/screens`. Regenerate only the new Regex/card crops with `python scripts/prepare_assets_v4.py`.

## Export

On Windows with Chrome installed:

```powershell
powershell -NoProfile -File scripts/render-v4.ps1 -Format Both -Concurrency 3
```

Use `-BrowserExecutable 'C:\path\to\chrome.exe'` for another Chrome path. The helper renders high-quality H.264/PCM masters, then `finish-v2.ps1` normalizes mixed audio in two passes and writes H.264/AAC MP4s with fast-start metadata. Its normalization target is −16 LUFS / −1.5 dBTP.

When the project-local encoder is absent, `prepare-windows-encoder.ps1` prepares a checksum-verified FFmpeg archive and Remotion's installed helper without changing system settings. Executables, dependencies and master files are excluded from the source package. Other operating systems can use the ordinary Remotion CLI with equivalent audio normalization.

To rerender Kit's transparent still:

```powershell
npx.cmd remotion still src/v4/index.ts Audience-Kit-Transparent kit-transparent.png --image-format=png --browser-executable='C:\Program Files\Google\Chrome\Application\chrome.exe' --binaries-directory='.tools/encoder'
```

## Audio

All three 38-second 48 kHz WAV stems are included in `public/v4/audio`. Rendering from prepared stems needs no speech service. The raw narration chunks and word timings are in `public/v4/narration`; no SRT is applied to the video.

With Python and NumPy, assemble the included speech and regenerate the original score/effects:

```powershell
python scripts/make_audio_v4.py
```

Optional new narration requires `edge-tts==7.2.8`. `python scripts/make_audio_v4.py speech` sends the authored public sentences to Microsoft's speech endpoint; then run the assembly command. The script imports audio helpers from the included `make_audio_v3.py`. Editing graphic text alone does not change speech.

## Verify

With Python, NumPy and Pillow:

```powershell
python scripts/verify_v4.py
python scripts/review_exports_v4.py
```

The verifier checks exact dimensions, duration, codecs, full decoding, two-stream/no-subtitle format, audio balance, original SVG hashes, mascot alpha and all 90 frames of the final release hold. The review helper extracts actual MP4 checkpoints for visual inspection.

`creative-brief-v4.md` records the storyboard, public sample data, assets and reference limitations. `qa-report-v4.md` records passed checks, unrun checks and remaining limitations. Machine evidence is in `qa/v4/verification.json`. The archive manifest records every included file's SHA-256 hash.
