# Portfolio rules

## Typography: no hanging short words
Never leave a single letter, a short word (1–3 characters, e.g. I, a, to, of, in, the, and) or a number at the end of a line. Applies to every page, every screen width, static and script-generated text.

How it is enforced:
- `no-orphans.js` is included on every page (`<script src="no-orphans.js" defer></script>` before `</head>`). It joins short words and numbers to the next word with a non-breaking space, including text inserted later by scripts.
- Static HTML text also uses `&nbsp;` after short words.
- CSS on every page: `h1,h2,h3,h4{text-wrap:balance}` and `p,li,figcaption,blockquote,dd{text-wrap:pretty}`.
- Any new page must include both the script and the CSS rule.

## Content
- Do not name clients (NDA). No real estate domain on the site.
- Positioning: Senior Product Designer, B2B and B2C products in fintech and healthcare.

## Visual
- Calm neutral palette, no orange. Glass surfaces, soft ambient light that follows the cursor.
- No dividers, no meta labels or tags on cards, no section descriptions under headings.
- Motion: subtle and elegant only.

## Tool icons
"Daily tools" pills look for icons in `img/tools/` (figma.svg, framer.svg, adobe.svg, claude.svg, cursor.svg). Use only official icons from each company's brand/press kit, added by the owner. A missing file hides its icon slot automatically.

## Case study pages
Redesigned case pages use the shared `case.css` and `case.js` (same tokens, glass, ambient light and nav as the homepage). case-1.html is the reference layout: nav starts with a glass "← All work" button instead of the name; hero with facts panel and cover, Problem/Outcome, My role, process, problem, research, insights, vision statement, principles, design system, product features, flow, impact, reflection, next case.

All three case pages (case-1, case-2, florence-case-study) use this template. Agreed details:
- Body text is black; grey only for inactive nav links, footer copyright and small labels inside cards.
- Product screens: original mockups, no panel behind them, border-radius 44px, soft shadow, max 300px wide.
- Product feature text uses three styles only: title, one paragraph with key ideas in bold, then "Guided by: ..." in black.
- Impact numbers: no cards; large light numbers with bold labels (original style).
- Closing thought sits in one glass `.reflect` block; "Back to top" is a plain black arrow.
- Products with a dark UI show their design system in `.ds-dark`.
