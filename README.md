# hop.liliumapps.com

The website and documentation for [hop](../hop), by Lilium Apps: the home page
with a hop you can play, the guide at `/docs/<page>/`, and the privacy policy.
Astro, drawn by the shared theme in `../../liliumapps/lilium-web`, which must be
checked out beside it.

```bash
npm install
npm run dev      # http://localhost:4321, on this computer only
npm run check    # build into dist/, then check links, anchors, canonicals, and the sitemap
npm run actions  # rewrite the actions page from ../hop
npm run art      # redraw the icons from the hare
```

- **Home page:** `src/pages/index.astro`; its words are in `src/data/content.ts`.
- **The demo:** `src/demo`. `data.ts` is the made-up workspace, `hop.ts` draws the
  screens and answers keys, and `play.ts` runs it on the page with its tour.
- **Colours:** `src/data/palette.ts`, from hop's `internal/theme/theme.go`.
- **The mark:** a terminal cursor with ears, `src/components/Hare.astro`.
- **Guide:** `src/content/docs/<id>.md`, in the order of `docs` in
  `site.config.ts`. `actions.md` is generated; don't edit it.

## Before it goes live

hop's repository is private and has no release, so the site says it isn't
released yet. When it is, update `src/data/content.ts` (the last question and the
facts), the closing section of the home page, and `src/content/docs/install.md`.
The workflow in
`.github/workflows` only runs by hand until then; turn on GitHub Pages and let it
run on a push to `main`.
