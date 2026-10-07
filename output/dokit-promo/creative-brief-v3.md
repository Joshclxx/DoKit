# DoKit / Kit / 38-second release promotion

Production date: 4 October 2026 (Asia/Manila). The supplied pasted brief owns the script, formats and release announcement. No launch date was supplied or added.

## Product evidence

The [live homepage](https://do-kit.vercel.app/) says “41 free tools · No login required” and qualifies the processing claim: most processing stays on the device, with online tools marked. The [tool directory](https://do-kit.vercel.app/tools) presents 41 tools. Local `lib/tools.ts` also contains 41 records and identifies network-enabled tools.

The three demonstrations were performed in the live browser, with fictional sample data:

- [Invoice Builder](https://do-kit.vercel.app/tools/invoice-builder): Studio North / Sample Client; Website design USD 650; Social graphics USD 180; preview total USD 830. The live preview calls its document “Receipt”; its actual pixels were retained in the result close-up.
- [Image Compressor](https://do-kit.vercel.app/tools/image-compressor): the existing `output/marketing/dokit-social-ad-v1.png`, 1122 × 1402; JPEG output at 70% quality; measured 1.8 MB → 178.1 KB, 90.3% reduction. This is a labelled sample, not a performance promise. The interface confirms canvas processing in the tab.
- [QR Code Builder](https://do-kit.vercel.app/tools/qr-code-builder): `https://do-kit.vercel.app`. The real QR image finished loading with 300 × 300 natural dimensions. Its online service and privacy notice remain visible during input; the graphic caption identifies QR Server rendering.

Full captures and viewport captures are preserved under `public/v3/screens/`. Focus crops preserve screenshot pixels. Actual cards were filtered into view before capture to avoid unpainted offscreen areas. UI window chrome and the animated cursor are promotional framing, not recreated product screens.

## Logo and character

The [official icon](https://do-kit.vercel.app/dokit_logo.svg) and [official full logo](https://do-kit.vercel.app/dokit_logo_title.svg) were downloaded directly, compared against the project originals, and composited as SVG image assets. SHA-256 values:

- Icon: `7c683bd769752d12a30d68d69f00fe39a3b3f0bd1c17d515be357278be60c167`.
- Full logo: `e59ec0da74b86984d5f0e36f65de7dd9ababda94009fef6b4799d19e725a00e0`.

Kit is an original vector rig: a rounded teal toolkit body, mint handle, mint hands and feet, separate expressive eyes and mouth, and the original icon as a separate chest badge. The same rig and proportions appear throughout. Blinking, worried reactions, thinking, pointing, waving and celebration are frame-driven. The character was drawn in code so its features can be animated and reused without regenerated visual variations.

Brand colors: deep teal `#085041`, mint `#5DCAA5`, pale mint `#9FE1CB`, green `#1D9E75`. Warm cream `#F6F4E9` supports the pastel layout.

## Reference findings and limits

The [supplied Facebook link](https://www.facebook.com/share/v/1DLsK9MVbq/) initially timed out and displayed a login overlay. Dismissing the overlay exposed a public group feed with a playing 90-second app promotion. A visible portion used a phone close-up, mint-to-cream background, large dark typography and spacious framing. Navigating its enlargement control reached another recommended video, so exact reference identity, the complete story, character performance, transitions and sound design could not be reliably verified. No reference media or audio was downloaded or copied.

The brief's described thumbnail—rounded green mascot, pastel background, readable type, soft shadows and spacing—was treated as user-supplied creative direction. Kit's design, performances, music and sound effects are original.

## Timeline

| Time | Picture | Narration |
| --- | --- | --- |
| 0–5 | Crowded tabs, invoice/image/document tasks; worried Kit notices the original icon. | Small tasks piling up? |
| 5–10 | Logo reveal, actual homepage, helpful Kit. | Meet DoKit—your everyday browser toolkit. |
| 10–14.5 | Empty items, entered sample items, genuine preview and USD 830 total. | Build invoices, |
| 14.5–18.83 | Image input and the real compression result. | compress images, |
| 18.83–23 | Public link input, visible online notice and real generated QR. | and create QR codes—all in one place. |
| 23–29 | Four actual cards around Kit; count, account claim and qualified device-processing caption. | Forty-one free tools. No account required. |
| 29–35 | Tool cards gather into a toolkit; slogan and original full logo. | Your everyday tasks, together in one toolkit. |
| 35–38 | Brand-color release card, original full logo and waving Kit. | DoKit. Coming soon. |

Both compositions contain exactly 1140 frames at 30 fps. Ten-frame incoming overlaps precede the storyboard boundaries. The release headline reaches full opacity before frame 1050 and has no exit fade. It reads “DoKit is coming soon.” with “Your everyday toolkit. Launching soon.” throughout the final three seconds.

Landscape and portrait share timing and character design, with separately positioned, sized and arranged content. Portrait uses stacked typography and demonstrations, wider safe margins, a centered final character and essential content above the lower social controls. It is not a crop of the landscape export.

## Audio and optional caption resources

Friendly English narration: Microsoft `en-US-JennyNeural`; authored sentences only were sent to the public speech service. “Do Kit” in synthesis ensures pronunciation; captions preserve “DoKit.” Original raw chunks, word boundaries and the prepared 48 kHz WAV are included.

The instrumental score, clicks, transition swells and completion tones were synthesized locally with deterministic NumPy scripts. They use no commercial music or reference audio. Music ducks below each measured speech interval. Final AAC audio uses two-pass normalization targeting −16 LUFS and −1.5 dBTP.

The current revision removes narration subtitles at the user's request. `DoKit38.tsx` does not import or mount `PromoCaptions`; both format exports have no subtitle overlay. Storyboard headlines, product explanations, tool labels and the final release announcement remain.

Prepared caption JSON, SRT and source-editable literal tokens are retained as optional editing resources. Their unchanged Basic Captions element is not used in the current video timeline.
