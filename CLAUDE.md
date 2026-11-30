# website2026

Static site: plain HTML + one CSS file, no framework, no build step.

- Everything that gets published lives in `site/`.
- `site/index.html` is the Work gallery: two `.gallery-row` blocks (top, bottom), one `<img>` per line, order in each block = order on the site. `data-crop="top right bottom left"` (in %) trims an image's paper border. Keep both rows about the same length (the bottom row is shorter, so it holds more images). `site/gallery.js` applies the crop, scrolls sideways with the wheel, shrinks the logo on scroll and blocks right-click (no lightbox).
- `site/bio.html`, `site/shop.html`, `site/privacy-policy/` (needed for the Pinterest API app — keep it).
- Hosted on Cloudflare Pages. `npm run build` just copies `site/` to `dist/`.
- Don't add React, a bundler or components back. Other tools (Riso, Object Builder) live in their own repos.
