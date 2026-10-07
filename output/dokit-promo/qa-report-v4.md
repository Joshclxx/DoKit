# DoKit audience cut — quality verification

The revised advertisement targets students, freelancers and developers through a deadline hook, four genuine product demonstrations and audience-specific tool cards. Both formats retain the no-subtitles instruction and the exact final release announcement.

## Passed

- Both final MP4s contain exactly 1140 frames at 30 fps, with video duration 38.000 seconds. Landscape is 1920 × 1080; portrait is separately arranged at 1080 × 1920. Both use H.264 / YUV420p / BT.709 and AAC stereo at 48 kHz with fast-start MP4 metadata.
- Both files decoded from start to finish with no errors. The video container has exactly one video and one audio stream, and no subtitle stream. Source inspection confirms no narration-caption layer is mounted. The 40 inspected export checkpoints show no subtitle boxes or narration overlays.
- Every final frame from 1050 through 1139 passed release-headline presence and stability checks. The minimum headline-mask similarity is 0.99891 for landscape and 0.99925 for portrait. “DoKit is coming soon.” stays fully visible throughout 35–38 seconds.
- Final measured audio is −16.10 LUFS integrated, −1.49 dBTP true peak, with 3.70 LU loudness range in both formats. All three audio stems are exactly 38 seconds at 48 kHz and contain no clipping. Narration is 16.59–23.97 dB above music across the nine spoken intervals. Speech windows do not overlap or exceed the timeline; the largest local fit is 1.108×.
- Reviewed 20 representative frames from each final MP4, covering the opening, homepage, all four demo inputs and stable results, audience cards, anticipation, and the first/middle/last release frames. Corrected headline wrapping, enlarged the actual Regex result and separated Kit from introduction text before final export.
- Studio checked 12 selected landscape/portrait frames without a runtime error overlay. The main compositions expose nine independent editable scenes; the separately arranged portrait layout preserves the important messages and full QR code.
- The public homepage was rechecked immediately before export. It still confirms 41 free tools, no account required and qualified local processing. The real Regex Builder reports three matches from safe example-domain contacts. Product snapshots and the new demonstration capture are retained in `qa/v4` and `public/v4/screens`.
- Both official SVGs passed their original SHA-256 identity checks and comparison against the project's originals. Kit uses the same original rig and unchanged badge throughout; its reusable PNG is 1080 × 1080 RGBA with genuine 0–255 alpha.
- Production TypeScript and targeted ESLint checks passed after the final source edits. Live strict compiler/lint settings govern the files; no new suppression or unsafe type assertion was added. Functions stay below the length/file-size review triggers. The shared character rig remains unchanged as one cohesive declarative SVG; demo and card components use cohesive typed options rather than positional parameter lists.
- All 71 previous v3 source and asset files match their prior source-package hashes. Earlier videos and unrelated preexisting app changes remain intact. The only existing production-root source edit registers the new compositions.

Machine evidence: `qa/v4/verification.json`. Actual MP4 review sheets: `qa/v4/landscape-review.jpg` and `qa/v4/vertical-review.jpg`. The source ZIP includes this report, the new scene graph, explicit shared components, unchanged brand assets, genuine interface captures, prepared audio and the lockfile. `package_v4.py` verifies ZIP CRC and every included file's SHA-256; package evidence is recorded separately in `qa/v4/source-package.json`.

## Unrun checks and remaining limitations

- A human listening session and continuous perceptual inspection of every moving frame were not performed. Complete decoding, audio-level measurements, timed speech metadata, runtime checks and 40 representative visual checkpoints passed.
- A fresh network dependency installation and the main Next.js app build/tests were not run. Work is confined to the independent video production; installed pinned dependencies were used for its compiler and render checks.
- Full reliable playback and soundtrack review of the supplied Facebook reference remain unavailable. The production uses the original brief's visible creative direction with original character performances, music and effects. No full-reference analysis or guarantee of viewer engagement is claimed.
- The build emitted a nonfatal webpack cache-snapshot warning. Fresh bundles and both exports completed; the resulting files passed the checks above.

No failed or blocked check remains.
