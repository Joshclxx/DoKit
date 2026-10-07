# DoKit: Kit / 38-second release promotion

Two separately arranged advertisements with English narration, original instrumental music and interface sounds. Narration subtitles are removed from the current exports; storyboard headlines, tool labels and the release announcement remain.

- `dokit-38s-landscape-no-subtitles.mp4`: 1920 × 1080, 30 fps, 1140 frames.
- `dokit-38s-vertical-no-subtitles.mp4`: 1080 × 1920, 30 fps, 1140 frames.
- `kit-transparent.png`: 1080 × 1080 RGBA mascot with real transparency.
- `dokit-38s-captions.srt`: optional archived subtitle sidecar, not applied to the current videos.
- `dokit-38s-no-subtitles-editable-source.zip`: self-contained production source and assets; dependencies install from the included lockfile.

Both videos last exactly 38 seconds. The fully visible “DoKit is coming soon.” announcement holds from 35.0 through 38.0 seconds. No release date is included.

## Preview and edit

The original production directory retains earlier advertisements. Open the v3 entry directly:

```powershell
npm.cmd ci
npx.cmd remotion studio src/v3/index.ts --port=3001
npm.cmd run typecheck
```

In the extracted source ZIP, `npm.cmd run studio` already points to this entry. Choose `DoKit38-Landscape` or `DoKit38-Vertical`. The `Editable-Kit-Scenes` folder exposes each scene independently, and `Kit-Transparent` exposes the reusable mascot still. Main compositions also display the eight named scenes on the Studio timeline.

`src/v3/DoKit38.tsx` controls timing and the three audio layers. It does not import or render the narration-caption component. Individual scene files contain text, layouts and transitions. Each scene responds to the composition dimensions: landscape has paired columns; portrait has stacked content and larger margins. `src/v3/Kit.tsx` is the original vector character rig; its face, arms, feet, handle and original logo badge remain independently editable.

The unchanged official logos are in `public/v3/brand`. The live-interface source captures, focus crops and actual tool cards are in `public/v3/screens`. To update an interface, replace its capture and adjust `scripts/prepare_assets_v3.py` crop bounds. Do not redraw the brand SVGs.

## Re-render on Windows

Node.js, Chrome and the installed npm dependencies are required. Run from the production root:

```powershell
powershell -NoProfile -File scripts/render-v3.ps1 -Format Both -Concurrency 3
```

Override an alternate Chrome path with `-BrowserExecutable 'C:\path\to\chrome.exe'`. The helper produces H.264 masters with PCM audio, then uses `finish-v2.ps1` for two-pass audio normalization and final H.264/AAC MP4s with fast-start metadata. Masters stay under `build/`.

The included `prepare-windows-encoder.ps1` downloads a checksum-verified FFmpeg archive into the project when `.tools/encoder` is absent and copies Remotion's installed helper. It changes no system settings. Executables and dependencies are excluded from the ZIP. To use another platform, render with the normal Remotion CLI and apply equivalent audio normalization.

Render the transparent character separately:

```powershell
npx.cmd remotion still src/v3/index.ts Kit-Transparent kit-transparent.png --image-format=png --browser-executable='C:\Program Files\Google\Chrome\Application\chrome.exe' --binaries-directory='.tools/encoder'
```

## Audio and captions

Prepared WAV stems are included; editing and rendering need no speech service. They are 38 seconds at 48 kHz. Narration was synthesized with Microsoft `en-US-JennyNeural`. Music and effects were authored locally with deterministic NumPy synthesis.

`public/v3/narration` retains raw speech chunks and word boundaries. `public/v3/audio/speech-windows.json`, the optional caption JSON, SRT and literal source tokens describe their alignment. These subtitle resources are retained for editing and are not mounted in the current compositions. The fixed release headline remains visible.

With Python, NumPy and Pillow installed, regenerate music, effects and aligned captions from the included speech chunks:

```powershell
python scripts/make_audio_v3.py
```

Optional new narration requires `edge-tts==7.2.8`; `python scripts/make_audio_v3.py speech` sends the authored sentences to Microsoft's public speech endpoint. Then run the command above to assemble the stems. Changing spoken wording requires new chunks and timing; changing only the headline does not change the voiceover.

## Verification and provenance

```powershell
python scripts/verify_v3.py
python scripts/review_exports_v3.py
```

The verifier checks original SVG hashes, audio-stem duration and voice/music margins, both export dimensions/codecs/frame counts, complete decoding, normalized audio, every frame of the final three-second headline hold and mascot alpha. The second command extracts actual export checkpoints for visual inspection.

`creative-brief-v3.md` records the storyboard, real demonstration data, asset sources and reference limitations. `qa-report-no-subtitles.md` records this revision's passed checks, checks not run and remaining limitations; machine evidence is in `qa/v3/no-subtitles-verification.json`.

The public Facebook reference could only be partially inspected. Its complete animation and sound design were not reliably accessible, so the production follows the brief's visible creative direction with an original character, score and performances.
