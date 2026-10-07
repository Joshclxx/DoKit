# DoKit 38-second promotion: subtitles removed

The narration subtitle layer was removed from both current compositions. Storyboard text, tool labels, product explanations and the 35–38-second release announcement remain. New MP4s use the `-no-subtitles` filename suffix; previous exports remain available.

## Passed

- Both complete MP4 renders finished successfully: landscape 1920 × 1080 and portrait 1080 × 1920, H.264 / YUV420p / BT.709, 30 fps, 1140 frames and exactly 38.000 seconds.
- Both videos decoded from beginning to end without errors. Audio is AAC stereo at 48 kHz. Final loudness and peak levels passed the existing −16 LUFS / −1.5 dBTP normalization checks.
- The AAC audio streams are byte-identical to the previous exports. Narration, original music and interface sounds were preserved. Evidence: `qa/v3/no-subtitles-audio-identity.json`.
- All 90 frames of the final release hold passed headline-presence and stability checks. The closing announcement remains fully visible throughout 35–38 seconds.
- Reviewed 15 checkpoints from each delivered MP4, including spoken portions of the introduction, three tool demonstrations, value and anticipation scenes. The former gray subtitle boxes and narration text are absent; storyboard overlays and interface captures remain intact.
- Studio preview at frame 230 shows the introduction without the subtitle layer, and its current error overlay is null.
- Original SVG hashes, 38-second audio stems and mascot transparency passed the existing asset checks.
- Production TypeScript and targeted ESLint checks passed. The complete changed composition was inspected: only the caption import and rendered caption node were removed. Existing strict compiler settings and lint configuration govern the change; no project-specific TypeScript override or new manual-review finding applies.

Machine verification: `qa/v3/no-subtitles-verification.json`. Visual sheets: `qa/v3/landscape-no-subtitles-review.jpg` and `qa/v3/vertical-no-subtitles-review.jpg`.

The current source package includes this composition, matching render and verification filenames, assets and updated production notes. Optional SRT/JSON caption resources remain archived for editing; they are not applied to the new MP4s. ZIP integrity and file hashes are checked by the packager and recorded in `qa/v3/no-subtitles-source-package.json`.

## Not run and remaining limitations

- Main Next.js app tests/build were not run; the edit is confined to the separate video production.
- A new human listening session, continuous perceptual review of every moving frame and fresh network dependency installation were not performed. Complete decoding, unchanged audio hashes, representative visual checks and production TypeScript/lint checks passed.
- Full Facebook reference playback and sound-design review were not repeated. The original creative brief records the partial-access limitation; this revision changes only the narration subtitle overlay.

No failed or blocked check remains.
