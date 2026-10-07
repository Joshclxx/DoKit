# DoKit — Turn to-dos into done

## Identity and audience

DoKit is a browser-native productivity toolkit. The current source and running
app contain **41 tools in 5 kits**. Its audience is freelancers, developers,
students, and creators: people whose main work is interrupted by small document,
coding, data, media, and business tasks. The advertising insight is the friction
of juggling separate tool sites for each small job.

The visual identity comes directly from the project: forest `#085041`, dark
`#061713`, mint `#9fe1cb`, jade `#5dcaa5`, emerald `#1d9e75`, and light `#f4f9f7`.
The original DoKit icon and wordmark are used unchanged. Georgia matches the
wordmark; Segoe UI matches the app interface. No new raster illustrations were
needed: the product captures, dimensional devices, and typography carry the ad.

## Advertising concept

**Turn to-dos into done.** Start with scattered task cards and a concise problem,
resolve them into one toolkit, demonstrate three different real tasks, then
finish with the access and local-processing benefits. Alternating forest and
mint-white scenes provides contrast and visual rhythm. The 40-second landscape
spot uses animated device frames, camera pushes, real before/after app states,
a focused document close-up, and original music with synchronized interface
sounds. There is no voiceover; the authored text is the script and remains
understandable with sound off.

## Final script and shot list

The cut points below include 0.4-second transitions. The complete composition is
1,200 frames at 30 fps: exactly 40 seconds, 1920 × 1080.

| Time | Script / screen text | Product evidence and action |
| --- | --- | --- |
| 0–4 s | **Too many tabs. Too little done.** Your next task deserves a simpler start. | Illustrative task cards: notes, a coding check, an invoice. Both hook lines appear within the first second. |
| 4–9 s | **One toolkit. 41 ways forward.** Free tools. No login required. Documents, code, media, and more. | Real `/tools` catalog inside an animated laptop. |
| 9–16 s | **Notes in. Clarity out.** Markdown to PDF Converter. Write. Preview. Export. | Real short draft becomes a richer Markdown document; the formatted preview is shown in a close-up. Export is supported by the shipped code and visible control. No download-success claim is shown. |
| 16–22 s | **Test it. Match it.** Regex Builder. Test patterns. See live match highlighting. **3 matches.** | Actual example-domain test text, then the built-in Email pattern; three matches were visibly verified. |
| 22–28 s | **Client work. Made clear.** Invoice Builder. Add line items. Preview clear totals. | Actual form for fictional Mint Studio / Northstar Co.; USD 1,200 line item and generated preview. |
| 28–34 s | **Less friction. More doing.** No login required. 41 free tools. Most processing stays on your device. Online tools are clearly marked. | Real desktop home and responsive mobile home inside laptop and phone mockups. |
| 34–40 s | **DoKit. Turn to-dos into done. Browse All Tools →** 41 free tools · No login required. | Authentic brand lockup, clean CTA, final original sonic-logo cue. |

## Promotional text

**Headline:** Turn to-dos into done.

**Primary text:** Notes to format. Patterns to test. Client paperwork to finish.
DoKit brings 41 free tools together in your browser, with no login required.
Most processing stays on your device; online tools are clearly marked.

**Short caption:** Small tasks, forward momentum. Explore 41 free tools with
DoKit. Pick a tool. Do the job. Keep moving.

**CTA:** Browse All Tools.

The CTA resolves to the verified in-app route **`/tools`**, used by the actual
home page. No public domain, store listing, QR link, or production download
destination is invented. The repository's Android artifact is a debug APK, so
the spot favors the browser toolkit.

## Claim and asset provenance

| Claim / asset | Source |
| --- | --- |
| Name, audience, browser-native purpose | `README.md`, `app/layout.tsx`, actual home screen |
| 41 tools, free access, no login | `lib/tools.ts`, `app/page.tsx`, actual home and tool catalog |
| 5 kits | `lib/kits.ts`, actual sidebar and mobile home |
| Markdown preview and PDF export capability | `app/components/tools/markdown-editor.tsx`, `lib/utils/pdf-download.ts`, `/tools/markdown-to-pdf` |
| Live regex highlighting | `app/components/tools/regex-builder.tsx`, actual three-match capture |
| Invoice line items and calculated preview | `app/components/tools/invoice-builder.tsx`, actual form and preview |
| Qualified local-processing statement | `README.md`, `app/page.tsx`, `networkNote` entries in `lib/tools.ts` |
| Colors and interface font | `app/globals.css` |
| Original logos | `public/dokit_logo.svg`, `public/dokit_logo_title.svg`; existing unchanged rasterizations in `output/marketing/assets` |
| Screens | Captured directly from the locally running project with sample content only; `public/screens/` |
| Music and sound effects | Original, deterministic NumPy synthesis in `scripts/make_audio.py`; no external tracks or samples |

## Product limitations preserved in the advertising

- The README's count of 40 is stale; the live catalog and UI both show 41.
- The Invoice Builder's catalog description mentions six templates, but the
  implementation shown has one preview, titled “Receipt.” The ad promises line
  items and preview totals, and does not advertise six templates.
- A PDF download event was not returned by the browser capture API
  within its timeout. Export capability is supported by source; a successful
  downloaded file was not independently verified. The video shows no fabricated
  download toast or saved-file result.
- No universal offline, complete privacy, speed, AI, OCR, cloud sync, legal
  validity, testimonials, or quantified productivity claims are added.

## Standards and verification receipt

The video is a separate Remotion source project. No application source or root
manifest was modified. Strict TypeScript and the repository's existing ESLint
configuration cover the authored TS/TSX. Visual animation calls stay inline;
each substantial scene has its own source and registered editable composition.
The JSX rendering functions remain cohesive visual declarations; their line
counts do not represent complex branching or hidden side effects.

Final render, visual QA, media validation, packaging, and check outcomes are
recorded in `qa-report.md`.
