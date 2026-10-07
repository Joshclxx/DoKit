# DoKit social advertisement

Created: 2026-10-02
Generation: built-in image_gen tool. No CLI/API fallback.
Final production files:
- `dokit-social-ad-v1.png`: native generated PNG, 1122 × 1402 pixels, sRGB.
- `dokit-social-ad-1080x1350.png`: 4:5 social export, 1080 × 1350 pixels, sRGB. Downsampled from the native PNG; no upscaling.

## Creative direction

The supplied reference informed the oversized serif headline, pale mint editorial space, warm lifestyle photography, dimensional product panel, and strong green CTA. The original advertisement uses new campaign copy, a distinct subject, the actual DoKit brand palette, and current tool names.

Headline: **Turn to-dos into done.**

Supporting copy: **41 free tools for documents, code, media and everyday work. Right in your browser.**

Benefit: **No login required.**

CTA: **Explore DoKit →**

## Project evidence and assets

- `lib/tools.ts`: 41 current tools; all six illustrated card names verified against the catalog.
- `app/page.tsx`: browser-native toolkit, free tools, no login required.
- `app/globals.css`: authentic forest, emerald, mint, and dark-theme color tokens.
- `public/dokit_logo_title.svg` and `public/dokit_logo.svg`: original logo references, rasterized unchanged into `assets/`.
- `app/components/tool-card.tsx`, `app/components/tool-grid.tsx`, `app/components/sidebar.tsx`, and `lib/kits.ts`: source for the marketing interface illustration.
- User-supplied reference image: composition and art-direction reference, not treated as factual product authority.

## Verification and limits

Passed: visual review of composition, margins, headline, supporting copy, CTA, and six tool labels; current catalog count and exact tool-name checks; PNG dimensions and sRGB color-space checks; final Git status reviewed with existing user changes preserved.

The product display is an AI-rendered marketing interface illustration, not a live screenshot. Browser capture could not run because its automatic approval review timed out twice without a decision. It was not rejected as unsafe. No further browser attempts or alternative browser automation were used.

Generation has small visual differences from the exact SVG geometry and shipped interface. Supplied authentic logo assets guided the render. The final artwork is a raster image, not an editable layered design file.

Application tests, lint, and build were not run: no application code changed. The temporary local preview server was stopped.

## Final generation prompt

```text
Use case: ads-marketing.
Asset type: finished premium digital/social advertisement for DoKit, portrait 4:5, target 2160 x 2700 pixels or higher native resolution, sharp PNG.

Primary request: Create a professional finished advertisement for DoKit, a browser-native productivity toolkit. The supplied advertisement is the PRIMARY DESIGN REFERENCE for editorial hierarchy, confident oversized serif headline, elegant spacing, refined mint/forest palette, warm photographic depth, large dimensional product display, and clearly separated brand/CTA. Adapt these principles into an ORIGINAL campaign composition. Do not reproduce the reference person's identity, headline, false tool names, simplified logo, or exact scene.

Input images:
Image 1 = PRIMARY STYLE/COMPOSITION REFERENCE ONLY, the supplied green DoKit advertisement.
Image 2 = AUTHENTIC PROJECT LOGO LOCKUP, rasterized directly from public/dokit_logo_title.svg. Preserve its artwork and spelling: bordered rounded-square D mark with three dots, mint "Do", jade "Kit", and the exact small tagline. Use this logo as provided; do not redesign it.
Image 3 = AUTHENTIC PROJECT ICON, rasterized from public/dokit_logo.svg; same icon shape and colors. Supporting fidelity reference for any UI branding.

Brand:
Deep forest #085041, ink #0b2f28, emerald #1d9e75, jade #5dcaa5, pale mint #9fe1cb, off-white #f4f9f7. Source typography is Georgia for the brand wordmark and Segoe UI/system sans-serif for product copy.
Audience: freelancers, students, developers, and creators who need focused everyday tools.

Exact main advertising text, render verbatim with perfect readable typography:
Headline, huge bold refined Georgia-style serif, upper left, dark forest on a clean pale background, two lines:
"Turn to-dos"
"into done."
Supporting text below, professional sans-serif, considerably smaller but still instantly legible, two or three short lines:
"41 free tools for documents, code,"
"media and everyday work."
"Right in your browser."
Secondary benefit line, restrained elegant pill or small plain line:
"No login required."
Call-to-action, contrasting pill, easy to notice and read:
"Explore DoKit" with a simple right arrow.

Composition:
Keep generous safe margins of at least 5%. Upper roughly 34% of canvas is a spacious clean mint-ivory editorial zone with headline and supporting copy LEFT and supplied authentic logo RIGHT. The logo lockup should sit on a compact elegant dark forest rounded rectangular plaque so the original pale logo colors remain readable. Put the CTA just below the logo plaque in a dark forest pill with white lettering and a subtle rim highlight. No invented website/domain or QR code.

The PRIMARY product focal point in the lower roughly 60% is a very large, premium floating browser window, three-quarter angle with only mild perspective so all labels remain clearly readable. It overlaps a natural sunlit workspace photo, with a subtle glass edge, soft mint rim light, and credible contact shadows. Its face is solid and readable, not excessively transparent. The display should be dominant, occupy about 68% width, starting at lower left and extending toward center. A smaller naturally relaxed adult creative professional with short dark hair, a cream linen overshirt and a subtle warm smile sits at the desk to the RIGHT, looking toward the product/laptop. Their hands rest naturally on the laptop keyboard or desk, not pointing at a hologram. Make the person distinct from Image 1. Photo has realistic skin texture, natural hands, soft daylight, quiet plants and warm oak, with shallow depth of field and uncluttered background. Laptop, simple ceramic cup, tasteful notebook are sufficient; avoid busy foreground foliage. Seamlessly transition the pale upper background into the warm lower photo.

Product visual accuracy:
No captured product screenshot is available. Create a faithful MARKETING INTERFACE ILLUSTRATION grounded in the shipped DoKit component design, not a fabricated feature set. Real app uses a narrow left sidebar, search field, category filter pills, rounded rectangular text-based tool cards with thin green borders and small category badges. It does NOT use the large pictogram tool icons from the reference. Use the actual DARK theme: app background #061713, sidebar/card surfaces #0d261f, thin borders #20473b, text #ecf8f4, muted text #9db7ad, mint accents #5dcaa5. Keep UI clean and restrained.

Sidebar: real DoKit icon/wordmark, tiny label "KITS", authentic nav names "Freelance & Business", "Developer Tools", "Data & Text", "Media & Assets", and an active mint "All tools" row. Omit long secondary nav if too small; never invent category names.
Main panel heading: "All Tools"
Search placeholder: "Search 41 tools..."
Small filter pills: "All (41)", "Text", "Planning", "Numbers", "Developer", "Media", "PDF".
Show six large cards, 3 columns x 2 rows. Each title must be readable and match exactly; put small authentic category pill in its top-right. Titles and badges:
"Invoice Builder" — "Numbers"
"Markdown to PDF Converter" — "PDF" (wrap title naturally over two lines)
"Image Compressor" — "Media"
"Regex Builder" — "Developer"
"FocusFlow" — "Planning"
"Data Cleanup Suite" — "Text"
Short descriptions, only if enough readable space:
Invoice Builder: "Create professional invoices"
Markdown to PDF Converter: "Preview and export Markdown as PDF"
Image Compressor: "Compress images in your browser"
Regex Builder: "Build and test regular expressions"
FocusFlow: "Pomodoro timer and task manager"
Data Cleanup Suite: "Clean and reformat text lists"
Do not add other tool names. These are real shipped tools. Do not add AI chat, unsupported JSON Formatter, cloud sync, PDF-to-Word promises, statistics, prices, testimonials, endorsements, awards, brands, partner logos, or other claims.

Style/quality:
A sophisticated real advertising campaign with art-directed typography and sharp product details. Polished editorial photography combined with an elegant 3D browser frame. High contrast, ample negative space, balanced alignment and rhythm. Product is the central focal point, human warmth is supporting. No poster border, watermark, mockup label, fake URL, decorative gibberish, or extra slogan. DoKit is spelled capital D, lower o, capital K, lower i, lower t. Prioritize exact branding and legible text at social media size. Final image is fully composed and ready to publish.
```

