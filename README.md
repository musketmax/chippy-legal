# chippy-legal

Privacy Policy and Terms of Use for the **Chippy** iOS app, served at
[chippy.mediokr.uk](https://chippy.mediokr.uk).

Static [Astro](https://astro.build) site — Markdown in, HTML out, zero JavaScript.
Same setup as `cubby-legal`.

## Pages

| File | Route |
|------|-------|
| `src/pages/index.md` | `/` |
| `src/pages/privacy.md` | `/privacy` |
| `src/pages/terms.md` | `/terms` |

Edit the Markdown; everything else (header, footer, styling) comes from
`src/layouts/Legal.astro` + `src/styles/global.css`.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serve the built dist/
```
