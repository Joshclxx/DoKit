# DoKit 38-second promotion: delivery QA

Completed 4 October 2026. Technical evidence is in `qa/v3/verification.json`; final-export review sheets are in `qa/v3/landscape-export-review.jpg` and `qa/v3/vertical-export-review.jpg`.

## Passed

| Check | Evidence |
| --- | --- |
| Landscape export | 1920 × 1080, H.264 High / YUV420p / BT.709, 30 fps, 1140 frames, exactly 38.000 seconds; 6,603,860 bytes. |
| Vertical export | 1080 × 1920, H.264 High / YUV420p / BT.709, 30 fps, 1140 frames, exactly 38.000 seconds; 6,877,714 bytes. |
| Complete playback data | Both MP4s decoded from beginning to end without FFmpeg errors. AAC stereo is 48 kHz and exactly 38.000 seconds. Fast-start metadata is included. |
| Final release hold | All 90 frames from 35.0 through 38.0 seconds were decoded and checked. Headline-mask similarity stays above 99.85%; the full release announcement is present without an exit fade. |
| Audio balance | Final audio measures −16.17 LUFS integrated, −1.49 dBTP and 5.70 LU loudness range in both formats. Voice averages 17.82–22.28 dB above music during the eight spoken windows. Stems are unclipped and exactly 38 seconds. |
| Official logo identity | Both direct SVG files match the project's originals byte for byte. Verified SHA-256 values appear in the creative brief and machine report. Logos remain separate image assets, with their original proportions, lettering and details. |
| Mascot transparency and consistency | PNG is 1080 × 1080 RGBA with alpha values spanning 0–255. Every scene uses the same original vector rig and unchanged chest badge. Worried, thinking, blinking, pointing, waving and celebrating performances share the same features and proportions. |
| Live product claims | Homepage rechecked immediately before export: 41 free tools, no account required, most processing on the device, with online tools clearly identified. Public claim evidence is saved in `qa/v3/product-claims.txt`. |
| Genuine demonstrations | Real captured input/result states show two invoice items totaling USD 830, a measured 1.8 MB → 178.1 KB compression sample, and the generated QR for the public homepage. QR input retains the live online-service notice and the overlay identifies QR Server rendering. |
| Visual review | Reviewed full-resolution preflight frames and 15 checkpoints from each final MP4: opening, homepage, input/results for each tool, value, anticipation, first release frame, late release frame and final frame. Spelling, headline readability, caption placement, card captures and completed QR framing passed. |
| Separate portrait layout | Verified stacked demonstrations and typography, larger caption placement above lower social controls, and a portrait-specific release arrangement. Essential overlays fit inside the composition margins. |
| Captions and timing | Prepared word boundaries align with the speech windows. Caption pages clear outside speech; the fixed release headline captions the final narration. Editable JSON, literal source tokens and SRT are included. |
| Production code | `npm.cmd run typecheck` passed in the production project. Targeted root ESLint passed for `src/v3` and the two-line registration addition in `src/Root.tsx`. All new scene code and the final assets were inspected. |

## Packaging

The source ZIP contains the v3 entry and scenes, unchanged Basic Captions dependency, exact npm lockfile, strict TypeScript configuration, official SVGs, original captures and focus crops, speech chunks and timing, separate prepared audio stems, caption sidecar, mascot, render helpers, creative brief and QA evidence. Binaries, `node_modules`, earlier advertisements and unrelated app files are excluded.

The packager checks every included file against its SHA-256 manifest and checks ZIP integrity. Its result is recorded in `qa/v3/source-package.json`. An extracted copy is typechecked against the same installed dependency versions as the production.

## Resolved checks

Earlier preflights exposed unpainted offscreen card captures, a cropped QR top edge, overlapping introduction elements and a mispositioned QR cursor. Those captures and layouts were repaired, rerendered and visually checked before final export. The initial loudness verifier rejected trailing FFmpeg progress text after valid JSON; its parser was repaired and the complete verification run passed.

Webpack reported a nonfatal dependency-cache snapshot warning. Bundling, still rendering and both complete video renders exited successfully.

## Not run and remaining limitations

- Full Facebook reference playback, original identity, complete character performance and sound design were not reliably accessible. Only a visible portion and the brief's described thumbnail informed the creative direction. No reference audio or media was copied.
- A human listening session and continuous perceptual review of every moving frame were not performed. Audio balance, duration, clipping, decoding and caption boundaries were checked technically; visual review used the live Studio and representative export frames.
- A fresh network install of the archived npm dependencies was not performed. The lockfile and installed versions were used for production and extracted-source typechecking.
- The main Next.js app's full test/build suite was not run: the work is isolated to the production files under `output/dokit-promo`; existing app changes were preserved.
- The source captures reflect the live site at production time. Its invoice preview labels the document “Receipt”; authentic result-table pixels were preserved. The promotion uses the actual tool name “Invoice Builder.”

No unresolved export or verification failure remains. Release copy announces the platform's upcoming release exactly as requested, even though the current demonstration website is publicly reachable.
