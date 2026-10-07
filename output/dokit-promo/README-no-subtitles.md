# DoKit promotion — no subtitles

Latest composition: `DoKitPromoV2`, 42 seconds, 1920 × 1080, 30 fps.
Finished export: `dokit-promo-no-subtitles-1080p.mp4`.

The narration subtitles have been removed. The voiceover, speech-ducked music,
sound effects, animated phone mockups, actual app screens, marketing headlines,
feature labels, and branded call to action are preserved.

## Edit and preview

From this folder, with Node.js installed:

```powershell
npm ci
npm run studio
```

Open `http://localhost:3001/DoKitPromoV2`. Edit the eight scenes in `src/v2/`,
their motion and device positions, or the separate prepared WAV tracks in
`public/v2/audio/`. Rendering needs no speech service or API key.

The main timeline is `src/v2/DoKitPromoV2.tsx`. It contains no narration
caption component. Old caption assets remain as unused historical source;
they are not rendered or included as an MP4 subtitle track.

## Export on Windows

```powershell
npm run typecheck
powershell -NoProfile -File scripts/render-no-subtitles.ps1
```

This renders a lossless-audio MKV master, then exports H.264/AAC MP4 with
two-pass audio normalization to −16 LUFS and a −1.5 dBTP target. The helper
uses installed Chrome and the pinned project-local FFmpeg described in
`README-v2.md`. Render tools are excluded from the source ZIP; the preparation
helper downloads the verified vendor build if needed.

On a compatible host, the ordinary command is:

```sh
npx remotion render src/index.ts DoKitPromoV2 dokit-promo-no-subtitles-1080p.mp4 --codec=h264 --crf=17 --pixel-format=yuv420p --image-format=png --color-space=bt709 --audio-codec=aac --concurrency=4
```

For the delivered export, the previously verified final AAC track is copied
unchanged into the new picture. The Windows helper can rebuild the same mix
from the included stems without requiring the earlier MP4.

## Creative and verification

`creative-brief-v2.md` documents the project-based app identity, audience,
script, supported claims, and verified `/tools` call to action. Its historical
caption notes are superseded by this subtitle-removal revision.
`qa-report-no-subtitles.md` records the current export checks.

Earlier finished MP4s and source ZIPs are preserved separately. Package the
current editable cut with:

```powershell
python scripts/package_source_no_subtitles.py
```

The archive includes source, exact dependency lockfile, real app captures,
logos, prepared audio, and documentation. It excludes render tools,
dependencies, masters, MP4s, and QA images. Use this README for the latest
export; earlier README and QA files describe previous delivered versions.
