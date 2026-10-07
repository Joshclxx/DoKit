# DoKit — “Less switching. More doing.”

**Finished revision:** 42 seconds · 1920 × 1080 · 16:9 · 30 fps.

## Identity, audience, and problem

DoKit is a browser-native productivity toolkit for freelancers, developers,
students, and creators. Its focused tools cover documents, text, data, media,
development, and business tasks. The audience problem is the accumulation of
small jobs across different tabs and utilities: notes to format, patterns to
test, and client paperwork to finish.

The advertising concept turns that friction into everyday momentum. The first
three seconds state the problem. DoKit then brings the tasks together, with
real demonstrations on its responsive mobile layout and a desktop companion.
The closing message is **“Turn to-dos into done.”**

## Reference investigation and visual direction

The supplied [Facebook reference](https://www.facebook.com/share/v/1VTHiJ3zzr/)
opened as a public, approximately 50-second SnapScript promotion. I inspected
its player, several feature shots, phone reveal, multi-phone finale, and public
transcript without signing in or downloading its media.

The revision adopts the reference's visual grammar: brief bold headlines,
floating phone mockups, smooth perspective turns, feature-focused screen
close-ups, narration and short captions, and a fan of phones near the end.
DoKit retains its own forest, mint, jade, and light neutral palette, original
logo, product screens, script, and original music. The reference's scanning,
offline code execution, and “coming soon” claims do not appear in this ad.

## Script and shot progression

| Time | Narration | Principal visual and copy |
| --- | --- | --- |
| 0–4s | Too many tabs. Too many small tasks. | Three floating task cards; **Too many tabs. Too little done.** |
| 4–9s | Meet DoKit. Forty-one free tools, together in your browser. | Phone turns from an angled edge to the actual mobile home; **One place. More momentum.** |
| 9–15s | On your phone or your laptop. Find your tool. No login required. | Actual mobile catalogue and home, with an actual desktop catalogue in a laptop; **Your phone. Your laptop.** |
| 15–22s | Turn Markdown notes into a clear document. Write, preview, and export to PDF. | Actual editing → Preview state on mobile, with an enlarged document detail; **Notes in. Clarity out.** |
| 22–28s | Test patterns and see exactly what matches, with the Regex Builder. | Actual Email preset and three highlighted matches, with a focused detail; **Test it. Match it.** |
| 28–34s | Build client paperwork with line items and totals you can preview. | Actual Invoice Builder edit → Receipt preview and calculated USD 1,200.00 sample total; **Client work. Made clear.** |
| 34–38s | Less switching. More doing. Wherever you work. | Five real mobile states spread into a phone fan; **Less switching. More doing.** |
| 38–42s | DoKit. Browse all tools, and keep moving. | Original logo, home phone, and **Browse All Tools** CTA with the verified **/tools** destination. |

The neural narrator pronounces the brand as “Do Kit”; captions retain the
official “DoKit” spelling. Captions use 77 exact synthesizer word boundaries,
grouped into 25 readable phrases. They remain source-editable in Studio.

## Product evidence and claim limits

| Claim or demonstration | Evidence in this project |
| --- | --- |
| DoKit name and branding | README; app metadata and home; `public/dokit_logo.svg`, `public/dokit_logo_title.svg`; app theme styles. |
| 41 free tools | Current `lib/tools.ts` catalogue and live home/catalogue counts. The README's older count of 40 was not used. |
| No login required | Accessible home, catalogue, and tool routes without authentication; home UI. |
| Phone and laptop use | Captured actual responsive home, catalogue, and tool routes at a phone viewport; existing actual desktop captures. |
| Markdown preview and PDF export | `app/components/tools/markdown-editor.tsx`, its Export A4 PDF control, and `lib/utils/pdf-download.ts`; live editing and preview captures. |
| Live Regex matches | `app/components/tools/regex-builder.tsx`; Email preset produced three matches for fictional example.com addresses. |
| Itemized client paperwork and totals | `app/components/tools/invoice-builder.tsx`; fictional Mint Studio / Northstar Co. sample, line item and live total, and actual Receipt preview. |
| Browse All Tools → /tools | Existing home CTA and catalogue route. No production domain or store link was verified, so neither was added. |

DoKit is presented as a mobile browser experience. The mockups do not imply an
iOS store listing or a native download. The script does not claim every tool is
offline or network-free. Invoice Builder's catalogue describes six templates,
but its current component exposes one Receipt preview; the ad makes no template
count claim. All entered example data is fictional.

## Assets and sound

- Original app logos, unchanged; existing project rasterizations are reused.
- Nine new real mobile captures (eight used in the film): home, catalogue, Markdown edit and preview,
  Regex input and result states, and Invoice Builder edit and preview. The
  close-ups magnify the existing pixels; their text and results are not redrawn.
- Segoe UI, the app's Windows system font; the original logo preserves its
  original serif wordmark. No external font download is required on this host.
- Original deterministic 120 BPM score and interface effects, regenerated for
  42 seconds. Transition swells, interface clicks, and a short outro sonic logo
  align with visual cues. The music ducks by about 7.4 dB during speech.
- Original English promotional narration synthesized with en-US-GuyNeural
  through edge-tts 7.2.8. Only the promotional sentences were sent for synthesis.
  No reference narrator recording, personal data, or credentials were used.
- The editable source contains the raw narration chunks, timings, assembled
  WAV, Caption JSON, SRT, separate score and sound-effect stems, and scripts.

## Promotional text

**Headline:** Less switching. More doing.

**Primary text:** Too many tabs for too many small tasks? Meet DoKit: 41 free
tools together in your browser. Format Markdown, test Regex patterns, and build
client paperwork from your phone or laptop. No login required. Pick a tool,
do the job, and keep moving.

**Short caption:** Small tasks. Everyday momentum. Explore DoKit's 41 free
browser tools—no login required.

**CTA:** Browse All Tools → `/tools`.

**Brand colors:** `#061713`, `#085041`, `#9fe1cb`, `#5dcaa5`, `#1d9e75`,
`#f4f9f7`, `#ecf8f4`.
