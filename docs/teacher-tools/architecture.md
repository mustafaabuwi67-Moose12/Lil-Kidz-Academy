# Teacher Tools: architecture

Teacher Tools are free, printable worksheet makers at `/teacher-tools`. Every
worksheet is generated **in the visitor's browser**. There is no server code,
no database and no external service, so nothing a parent or teacher types
(for example a child's name) can leave their device. A Content-Security-Policy
on every `/teacher-tools` page enforces this: the page may only talk to this
website.

## How a worksheet is made

```
options (plain data)  ->  generator render()  ->  pages (React SVG, in points)
                                                    |-> live preview (scaled)
                                                    |-> PDF (jsPDF + svg2pdf.js, fonts embedded)
                                                    '-> print (@page size, exact paper size)
```

The same page objects feed the preview, the PDF and printing, so what you see
is what prints. Render functions are pure (no browser APIs), so they can also
run in Node for batch generation later.

## Folders

| Path | What it is |
|---|---|
| `lib/teacher-tools/registry.js` | Catalog of tools (status `live` or `planned`). Drives the hub, pages, sitemap and links. |
| `lib/teacher-tools/generators/<id>/` | One folder per tool: `config.js` (options, defaults, age presets, quick starts), `content.js` (educational content), `render.jsx` (pages), `seo.js` (landing page text), `index.js` (browser entry). |
| `components/teacher-tools/generators.js` | Loads each tool's code only on its own page. |
| `components/teacher-tools/GeneratorStudio.jsx` | Shared worksheet maker UI (options, preview, PDF, print). |
| `components/teacher-tools/OptionsPanel.jsx` | Builds the controls from a tool's option list. |
| `components/teacher-tools/exportWorksheet.js` | PDF and print, in the browser. |
| `lib/teacher-tools/render/` | Shared drawing: page frame, banner, footer, guide lines, letters, stroke hints, illustrations, motifs, text measurement. |
| `lib/teacher-tools/handwriting/` | Handwriting styles (single-line letter models with stroke order). |
| `lib/teacher-tools/themes.js` | Themes (colors, decorations, preferred pictures). |
| `lib/teacher-tools/paper.js` | US Letter and A4. |
| `learning-assets/` | Shared illustration library: `manifest.json` + SVG sources (portable, for the Game Factory and other products). |
| `scripts/build-learning-assets.mjs` | Validates the library and generates `lib/learning-assets/illustrations.generated.js` (color and black-and-white versions). |
| `public/teacher-tools/fonts/` | Worksheet fonts (SIL Open Font License) with their licenses. |

## Adding things

- **A generator:** copy `generators/alphabet-tracing/` as a starting point,
  add its loader to `components/teacher-tools/generators.js`, add a registry
  entry with `status: 'planned'`, and switch it to `'live'` when approved.
- **A theme:** add an entry to `lib/teacher-tools/themes.js` (palette, motif,
  group). Tools pick it up automatically. Tag illustrations with the theme id
  in `learning-assets/manifest.json` to use them as that theme's pictures.
- **A handwriting style:** add `handwriting/<style>.js` exporting
  `{ id, name, description, glyphs }` in the same units (top line 0, midline
  50, baseline 100, descender 150) and register it in `handwriting/index.js`.
  The option appears automatically once there are two styles.
- **An illustration:** add the SVG (200 × 200 viewBox, role classes as
  documented in the build script) and a manifest entry with its word,
  beginning letter and sound, categories, themes and provenance, then run
  `node scripts/build-learning-assets.mjs`. The build refuses wrong beginning
  letters, unknown categories, blends used for single-sound tasks, and any
  external reference, script or `<use>` in the SVG.

## Planned expansion (not built yet)

- **Premade worksheet library:** a premade worksheet is data: a generator id,
  an options object, a title and a slug (see `PRESETS` in each generator's
  `config.js`). A collection (`kind: 'collection'` in the registry) can list
  them and pre-render previews; each premade worksheet can get its own
  indexable page because it is a fixed, approved worksheet, unlike
  customized ones.
- **Worksheet Factory:** like the Game Factory, an automated process can
  propose new premade worksheets, activity packs, themes and illustrations
  as data plus SVG files on a branch, with checks (the asset build, render
  without clipping, educational validation), for the owner's approval. It
  never publishes by itself.
- **Bulk generation and activity packs:** render functions already return
  page lists; a pack is several option sets rendered into one PDF.
- **Teacher accounts, school subscriptions, Stripe, admin dashboard:** these
  would add a server and adult accounts. They need a privacy and COPPA
  review first, a commercial hosting plan, and must keep children's
  information out of the system (worksheet personalization stays in the
  browser). Nothing here is built yet.

## Privacy rules for every tool

- No form submissions, no API calls, no cookies or browser storage.
- Options and typed text never go into the URL, the PDF metadata or the file name.
- Customized worksheets have no addresses and are never indexed.
- Only published games and approved resources are linked.
