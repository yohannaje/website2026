# website2026

Static site: plain HTML + one CSS file, no framework, no build step.

- Everything that gets published lives in `site/`.
- Same look as the YHNN Shopify store: warm off-white #FBF8F5, ink #1C1A18, Cormorant headings (uppercase, tracked), Instrument Sans text, her signature as the logo (served from the Shopify CDN).
- `site/index.html` (Work) and `site/diary.html` (Visual diary) are loose collages on a 12-column grid. Each `<figure class="piece">` sets `--c` (first column), `--s` (span) and `--m` (top offset); order in the file = order on the page. Work = her own illustration files (ImageKit URLs she chose; `data-crop="top right bottom left"` in % trims paper borders, applied by protect.js) — do NOT swap them for Shopify mockups, she rejected that (16 dic); Diary (`site/diary.html`) copies the shop's /pages/visual-diary exactly (same 9 photos, captions and `.yd` grid positions a–j) — she approved that one (16 dic).
- Show artwork staged (mockups, objects), not flat files, so it is harder to scrape. Artist photos are B&W; artwork stays in colour. Never use the close-up face portrait (DSCF4538) or the 4-frames-on-travertine mockup (exec-4aa1ba7c).
- `site/protect.js` blocks right-click / drag on images (no lightbox).
- `site/bio.html` (About, her own ES/EN text), `site/shop.html` (link to the Shopify store + stockists), `site/privacy-policy/` (needed for the Pinterest API app — keep it).
- Hosted on Cloudflare Pages. `npm run build` just copies `site/` to `dist/`.
- Don't add React, a bundler or components back. Other tools (Riso, Object Builder) live in their own repos.
