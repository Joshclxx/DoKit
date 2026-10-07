# DoKit audience advertisement — 38 seconds

The audience is students, freelancers and developers. This revision makes their everyday friction visible immediately, shortens the tool reveals and adds a genuine developer demonstration. The opening is **“Deadline mode: ON.”** The payoff is **“Less tab chaos. More done.”**

The user's later request to remove subtitles still applies. Neither composition mounts narration captions or writes a subtitle stream. Short graphic headlines, actual interface text and the release card communicate the story with the sound muted.

## Story and narration

| Time | Visual and purpose | English narration |
| --- | --- | --- |
| 0–5 s | Deadline headline; assignment, client and code tabs arrive with notification notes. Kit reacts, thinks and spots the unchanged DoKit icon. | “Assignments, clients, code. Tab overload?” |
| 5–10 s | Official logo and actual homepage; clear product payoff. Kit welcomes the viewer and presents the toolkit. | “Meet DoKit. Less tab chaos. More done.” |
| 10–13 s | Invoice Builder: empty item fields, two entered sample items, actual preview. “Client work. Handled.” | “Invoice your work.” |
| 13–16 s | Image Compressor: actual input/settings and result. “Uploads. Lightened.” | “Lighten your uploads.” |
| 16–19 s | QR Code Builder: empty link, entered public DoKit URL and actual generated code. “Your project. One scan.” | “Share your project.” |
| 19–23 s | Regex Builder: genuine sample text and three highlighted email matches. “Regex. Less guesswork.” | “Test patterns as you type.” |
| 23–29 s | “41 free tools / No account required.” Actual Markdown Editor, Invoice Builder and Regex Builder cards are grouped for the three audiences. Qualified local-processing statement. | “Forty-one free tools. No account required.” |
| 29–35 s | “Study. Create. Build.” Kit celebrates and presents the official logo. “Pick a tool. Get it done.” | “Study. Create. Build. Focus on the work that matters.” |
| 35–38 s | Fully visible official logo, waving Kit, “DoKit is coming soon.” and “Your everyday toolkit. Launching soon.” No release date. | “DoKit. Coming soon.” |

Main scene boundaries are 0, 5, 10, 13, 16, 19, 23, 29 and 35 seconds. Ten-frame incoming crossfades start before each boundary. The release card is fully visible at frame 1050 and holds through frame 1139. Each scene remains a separate editable Studio sequence.

Landscape and portrait are separately arranged at 1920 × 1080 and 1080 × 1920. Landscape pairs text and product windows; portrait stacks them and keeps essential copy inside side and bottom margins. Bigger true-pixel close-ups show input and result. Motion and sound mark the reveals without changing interface content.

## Verified product evidence

The public homepage was inspected and rechecked immediately before export on 2026-10-04. It still states 41 free tools, no account required, most processing on-device and clearly marked online tools. Snapshots are saved in `qa/v4/product-claims.txt` and `qa/v4/product-claims-before-export.txt`. Current project tool definitions also support these claims.

- Invoice sample: fictional Website design USD 650 and Social graphics USD 180; actual preview total USD 830. These are demonstration amounts, not pricing claims. The actual application preview's own wording and formatting remain intact.
- Compression sample: 1.8 MB input → 178.1 KB at JPEG 70% quality. This is one actual example, not a promise of a universal compression rate.
- QR sample: `https://do-kit.vercel.app`. The real online-tool notice, input and generated code were captured. The ad explicitly identifies QR Server rendering; it does not claim this tool is offline.
- Regex sample: the built-in Email preset applied to `Project contacts`, `alex@example.com`, `sam@example.org` and `hello@example.net`. The real interface reports three matches and highlights all three. These are reserved example domains. Full unaltered captures and a DOM snapshot accompany the focus crops in `public/v4/screens` and `qa/v4/regex-demo.txt`.
- The three audience cards are actual DoKit card captures. Markdown Editor is shown as a useful writing tool for students; the ad does not invent a student-only feature.

## Assets, character and sound

Official SVGs are imported directly from `public/v3/brand`, retained byte-for-byte from the project's originals. Their lettering, details, proportions and palette remain intact. Kit's unchanged chest badge is a separate SVG image. Kit uses the same original vector rig in every scene, with separate eyes, face, handle, arms and feet and frame-driven blinking, breathing, pointing, waving and celebration.

Colors: deep teal `#085041`, mint `#5DCAA5`, pale mint `#9FE1CB`, green `#1D9E75` and cream `#F6F4E9`.

The new instrumental score and interface effects are deterministic local synthesis, authored for this ad. A 124 BPM pluck/bass/percussion pattern gives the cut more momentum; notification notes, clicks, reveal chimes and soft transition swishes follow the scene actions. Music ducks beneath narration and resolves at the release card. No reference soundtrack was copied.

Narration is Microsoft `en-US-JennyNeural` at +5% rate. Only the authored public ad sentences were sent to the same speech service used previously. Two longer phrases have mild local timing fits, bounded below 1.18×. Prepared speech chunks, word timing, 38-second WAV stems and synthesis scripts are included for editing and rerendering.

## Reference limitation

The supplied Facebook share reference could only be partially inspected in earlier production. Complete, reliable playback of its exact character animation and soundtrack was unavailable. This revision preserves the brief's visible qualities—friendly rounded green mascot, pastel palette, large typography, shadows and generous spacing—and uses original performances and sound. No full-reference playback or listening analysis is claimed.
