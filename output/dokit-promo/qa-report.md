# DoKit promo — verification receipt

Delivery date: 2 October 2026. Scope: a separate video project in
`output/dokit-promo`; no application code or root dependency manifest edits.

## Completed checks

- **Passed:** strict TypeScript (`npm run typecheck`).
- **Passed:** the repository's existing ESLint configuration on
  `output/dokit-promo/src`.
- **Passed:** Remotion Studio loaded the 1,200-frame, 1920 × 1080, 30 fps
  composition without a reported runtime error. Seven scenes are separately
  registered and editable; music and sound effects are separate tracks.
- **Passed:** eight representative full-resolution rendered frames, including
  all seven scenes and the closing frame, were visually inspected for readable
  copy, screen crops, alignment, contrast, and logo presentation. Longer initial
  headlines were shortened before final export to preserve device clearance.
- **Passed:** real app captures show the tool catalog, Markdown before/after and
  preview, Regex Builder before/after with three matches, Invoice Builder form
  and calculated preview, and responsive desktop/mobile home screens.
- **Passed:** catalog evidence supports 41 live tools. Claims and limitations
  are recorded in `creative-brief.md`; the CTA uses the verified `/tools` route.
- **Passed:** encoder helper archive checksum matched the official publisher's
  GitHub release metadata. FFmpeg 8.1.2 archive SHA256:
  `e25b682664025d49034c981afb4bae36238a40f29a3cc1c713ad9a8b5b3528f6`.
- **Passed:** original stereo 48 kHz music master measured −18.9 LUFS and
  −4.7 dBFS true peak before the authored timeline volume adjustment.
- **Passed:** local Git inspection shows no tracked application changes. Existing
  untracked user assets and promotional drafts were preserved.

## Final media and packaging

- **Passed:** complete final render and MP4 mux. Picture and audio both run for
  exactly 40.000 seconds. The opening task card was refined after encoded-frame
  review, then the complete cut was re-rendered and rechecked.
- **Passed:** FFprobe confirms 1,200 frames, 1920 × 1080, 30 fps, H.264 High,
  `yuv420p`, BT.709 color/range metadata, AAC LC, stereo, and 48 kHz audio.
- **Passed:** FFmpeg decoded the entire final video and audio with `-xerror`
  and no reported errors.
- **Passed:** 15 encoded review frames cover the opening, all seven scenes,
  six transition midpoints, and the final frame. Both hook lines are readable
  at 1 second. The final CTA holds until the closing frame. Representative
  frames and transition sheets are retained locally under `qa/`.
- **Passed:** final audio measured −19.7 LUFS integrated, 1.5 LU loudness range,
  and −5.6 dBFS true peak. The score and synchronized sound effects are present
  with no clipping. Music fades at the end; there is no voiceover.
- **Passed:** all four included logo files match their project originals by
  SHA256. Asset paths are self-contained in the editable source.
- **Passed:** the source ZIP contains 38 explicitly selected source, asset,
  script, and documentation files, with CRC integrity checked by the packaging
  script. Dependencies, caches, temporary encoders, and render intermediates
  are excluded.

Final MP4: `dokit-promo-1080p.mp4` (8,136,440 bytes).

SHA256: `b405590b2473ffe26bb84a50d51fbddaac621e293bb90fed1aa880d8cf03225c`.

Editable source: `dokit-promo-editable-source.zip`. Editing and exact Windows
export instructions are in `README.md`; the full script, promotional copy,
and claim evidence are in `creative-brief.md`.

## Export recovery

The first full render produced all 1,200 visual frames, then failed because the
bundled FFmpeg executable could not launch on this Windows host. A static
FFmpeg 9.0.2 build launched successfully but had removed the
`filter_complex_script` option used by Remotion's audio mixer. The selected
fallback is FFmpeg 8.1.2, which retains that option. The optional
`scripts/prepare-windows-encoder.ps1` downloads and verifies this build locally;
the installed Remotion package and Windows security settings are preserved.

Short export checks also caught a relative encoder-directory path and the
publisher build's absence of `libfdk_aac`. The final pipeline uses an absolute
encoder directory, renders H.264 plus lossless PCM audio into an MKV master, and
muxes a standard native AAC track into the MP4 without re-encoding the picture.
The one-second end-to-end export check passed before the final full render.
Final render settings use PNG frames, CRF 17, and explicit BT.709 color.

Publisher provenance: [FFmpeg download page](https://ffmpeg.org/download.html),
[Gyan build publisher](https://www.gyan.dev/ffmpeg/builds/), and
[8.1.2 release](https://github.com/GyanD/codexffmpeg/releases/tag/8.1.2).

## Unrun checks and limitations

- Application tests and production build were not run: application behavior and
  dependencies were not edited. Existing feature evidence and the actual running
  app were inspected for the advertising claims.
- A PDF download event did not complete through the browser capture API within
  its timeout. Source supports export; downloaded PDF validity was not verified.
  The video presents the real preview and makes no download-success claim.
- Font rendering on other operating systems was not verified. This Windows
  render uses Georgia and Segoe UI; fallbacks can alter text metrics. The source
  README explains font portability.
- No verified public production domain or app-store link was found. The outro
  says **Browse All Tools**, matching the existing in-app destination.
- No narration is used, so there is no speech ducking or caption track. The
  script is concise on-screen text and is understandable without sound.
- The deliverable is local. No deployment, publishing, Git commits, or remote
  repository actions were performed.
