# DoKit mobile + voiceover V2 — verification

**Result:** finished MP4 successfully rendered and verified on this Windows host.

## Export

- File: `dokit-promo-mobile-voiceover-1080p.mp4`.
- Duration: **42.000 seconds**, video and audio both start at 0.
- Video: **1920 × 1080**, **30 fps**, **1,260 frames**, H.264 High, yuv420p,
  progressive, TV-range BT.709 color space/transfer/primaries.
- Audio: AAC LC, **48 kHz stereo**, 320 kb/s encoder target, approximately
  292 kb/s measured average. Combined mix normalized in two passes.
- Measured final loudness: **−16.0 LUFS** integrated; **−1.5 dBFS true peak**;
  3.8 LU loudness range. No clipping was detected.
- Size: **8,973,822 bytes**; fast-start MP4 with metadata moved to the front.
- SHA-256: `39b03f72acc0287e1c4dcf3f1f8e5829fbb1d5b53e2699ca2bfdaa96c6d8113b`.

The render used PNG source frames, CRF 17, installed Chrome, and the existing
project-local FFmpeg 8.1.2 helper. The H.264 video was copied from the PCM master
into MP4 without a second video encode. No system security settings changed.

## Passed checks

- Strict standalone TypeScript: `npm run typecheck`.
- Live repository ESLint on the entire editable `output/dokit-promo/src` tree,
  including all V2 source and the official caption component.
- Full final MP4 video and audio decode with FFmpeg `-v error -xerror`:
  successful exit, no decode errors.
- FFprobe confirmed stream format, dimensions, frame rate, frame count,
  color properties, audio channels/rate, and exact 42-second duration.
- Final AAC audio measured with FFmpeg EBU R128, including true peaks.
- Studio opened the latest composition successfully and reported no error
  overlay during the hero check or at the final outro frame.
- Data verification confirmed 77 Caption tokens in order, 25 phrase breaks,
  non-overlapping word intervals, no token outside its corresponding speech
  interval, and no voice segment overrun or overlap.
- Narration, score, and effects are exactly 42 seconds of 48 kHz PCM16.
  Narration is mono; score/effects are stereo. The score's gain changes from
  0.42 to 0.18 under speech, a reduction of about 7.4 dB, with smooth ramps.
- Brand spellings in captions use **DoKit** while the narrator's source script
  separates the syllables for pronunciation.
- BasicCaptions source compared equal to the code block retrieved from the
  official Remotion element page. Its source was not modified.
- The original V1 MP4 and source ZIP are unchanged by SHA-256 comparison.
- The final audio/mux helper was executed successfully under both this host's
  PowerShell 7 shell and Windows PowerShell 5. Its outputs are byte-identical.
- Root Git diff remains empty. Work is scoped to the standalone video folder;
  existing app source, app dependency files, and user-owned untracked assets
  were preserved.

## Visual review

I inspected rendered 1080p stills of the toolkit reveal, mobile/desktop pairing,
three demonstrations, phone fan, and outro. I corrected the Markdown crop to
show all three bullets and reduced the Regex close-up to show only its complete
highlighted result panel. Caption phrases were revised to end at natural
boundaries rather than splitting “your laptop” or “export to PDF.”

I then extracted and inspected 23 frames from the **finished encoded MP4**:
0, 30, 75, 115, 126, 240, 276, 398, 456, 548, 629, 666, 720, 798, 846, 888,
997, 1026, 1073, 1137, 1146, 1230, and 1259. These cover the opening three
seconds, feature inputs and results, all seven transition regions, captions,
phone fan, call to action, and final frame. No unintended clipping, missing
assets, developer badges, or blank frames appeared. Crossfade transition
midpoints intentionally blend the outgoing and incoming scenes for 12 frames.

The new source contains nine real mobile captures, eight used in the video,
recorded from the actual local responsive app. No product UI or result text was
fabricated. Device frames and close-up borders are authored motion graphics.
All demonstration inputs are fictional. The reference media was neither
downloaded nor included in the source package.

## Packaging

V2 source ZIP integrity: **passed** — 87 packaged files, all CRCs verified.

The source package includes exact dependency versions/lockfile, both editable
composition versions, separate V2 scenes, genuine images and logos, original
speech chunks and timing metadata, WAV stems, editable Caption JSON and inline
caption source, SRT, script/brief, rendering helpers, and regeneration scripts.
Dependencies, cached tools, executables, temporary masters, QA frames, and
finished MP4s are excluded.

## Failed attempts, warnings, and unrun checks

- The web reader initially could not retrieve the Facebook share page. The
  public reference was successfully inspected through the browser player and
  transcript instead.
- Normal sandbox reads of the newly installed local TTS package were denied;
  the API inspection and speech generation succeeded through approved scoped
  execution. No filesystem permissions were broadened.
- Webpack emitted an optional cache snapshot warning during still/render
  bundling. All bundles, stills, and the complete render succeeded.
- An initial Windows PowerShell 5 helper check stopped on FFmpeg's normal
  redirected stderr. The helper now checks the native exit code explicitly;
  the repeat execution passed and reproduced the same MP4 SHA-256.
- No app unit tests, production Next.js build, Android build, or native device
  installation check was run: app code was unchanged and the video demonstrates
  the responsive browser app.
- PDF download completion was not exercised in this revision. The PDF-export
  claim is supported by the source implementation and actual Export A4 PDF
  control; no invented download success state appears.
- No public production domain or store listing was verified in the project.
  The outro uses the project's actual **Browse All Tools → /tools** destination.
- Cross-platform font rendering was not tested. Segoe UI matches the app on
  this host; fallback fonts can change metrics on another host.
- Human speaker listening and external advertising-platform upload were not
  performed. Audio was verified through the exact synthesis timings, media
  decode, separate speech/music stems, loudness, and true-peak measurements.

No unresolved blocker prevents delivery of the finished video or editable
source. Local QA files under `qa/v2` retain the stream data, loudness readings,
caption/stem verification, and encoded contact sheet.
