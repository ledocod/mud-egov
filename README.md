# mud.egov.md — Modelul Unitar de Design

Static rebuild of the Figma Sites landing page. No framework, no build step.

```
index.html        page markup (Romanian, semantic, accessible)
styles.css        all styles (design tokens at the top in :root)
main.js           pause/play for the hero video; honours reduced motion
favicon.png
assets/
  fonts/          Onest variable font (SIL OFL, self-hosted)
  img/            logos (SVG), card images, og-image
  video/hero.mp4  hero background video
```

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

Paths are relative, so the page also works when opened directly from disk.

## Edit content

All text and links live in `index.html`. Key links:

- **Solicită acces** → Microsoft Form `https://forms.office.com/e/SyztBkksH0` (appears twice)
- Card links → the four Figma files (Purpose & Principles, Foundations, Components, Layouts & Patterns)

## Deploy

Any static host works: the agency's own web server (nginx/Apache), GitHub Pages
(e.g. alongside `egov-moldova/egov4dev`), Cloudflare Pages, etc.

1. Upload the folder contents as-is.
2. Point the DNS record for `mud.egov.md` to the new host and enable HTTPS.
3. Verify, then unpublish the Figma Sites version (Figma Sites is shut down on 1 Feb 2027).

Recommended server headers: long cache (`Cache-Control: max-age=31536000, immutable`) for
`/assets/*`, short cache for `index.html`, plus HSTS and a basic Content-Security-Policy.

## Notes / to-do

- `<meta name="robots" content="noindex">` was carried over from the original. Remove it if
  the page should appear in search results.
- `assets/video/hero.mp4` is ~12.8 MB. Re-encode it for the web, e.g.
  `ffmpeg -i hero.mp4 -an -vf scale=1280:-2 -c:v libx264 -crf 28 -preset slow -movflags +faststart hero-web.mp4`
  (likely < 2 MB), and add a `poster` image.
