# Coloring Pages and Learn to Draw

Both sections are closed: no page, menu link or sitemap entry exists until a section has ten approved resources.
This repository holds code only, and never artwork that is not approved for the public website.

## The one rule

**No artwork that is not approved for the public website may enter this repository**, on any branch: not a sample, a
draft or a pilot, and not a script that draws one.

| | Where | Read when |
|---|---|---|
| Approved resources | `content/creative/library.json`, files in `public/coloring-pages/files/` and `public/learn-to-draw/files/` | always |
| Samples, drafts, pilots | a folder outside the repository | only with `LKA_CREATIVE_PREVIEW_DIR`, never on Vercel or in CI |

## Input format (one folder per picture)

```
<input>/
  coloring-pages/<slug>/
    record.json      required
    line.svg         required   viewBox="0 0 850 1100", black lines, white or no fill
    color.svg        optional   the same drawing in color, same viewBox
  learn-to-draw/<slug>/
    record.json      required
    step-1.svg …     required   4 to 8 files, viewBox="0 0 1000 1000", each showing everything drawn so far
    color.svg        required   the finished drawing in color, viewBox="0 0 1000 1000"
    line.svg         optional   the finished drawing in black; otherwise the last step is used on the practice sheet
    trace.svg        optional   the finished drawing in dotted lines; without it the sheet has no tracing box
```

**SVG rules** (the build refuses anything else): the exact `viewBox`; one self-contained file; no `<script>`,
`<foreignObject>`, `<image>`, `<text>`, event attributes or links to other files; `line.svg` uses only black (or nearly
black) and white. Lines of 6 units or more print well; the build warns below 5. `<style>`, `<defs>`, clip paths and
transforms are fine. Comments, `<title>`, `<desc>` and `<metadata>` are removed.
The drawing may touch the edge of the viewBox: the printable adds its own margins and footer. Leave the footer out.

**The folder name is the page address**: `coloring-pages/cute-kitten` becomes `/coloring-pages/cute-kitten`. Lowercase
words with hyphens, without "coloring-page" at the end. Lesson folders start with `how-to-draw-`.

### `record.json` for a coloring page

```json
{
  "subject": "cat",
  "topics": ["kitten", "pet"],
  "search": "kitten coloring page",
  "title": "Kitten Coloring Page",
  "seoTitle": "Kitten Coloring Page: Free Printable for Kids",
  "seoDescription": "70 to 160 characters, written for this page only.",
  "categories": ["animals", "pets"],
  "ages": ["3-4", "4-5", "5-6"],
  "summary": "60 to 200 characters. Shown under the title and on cards.",
  "intro": "150 to 700 characters. What is in the picture and how to enjoy it.",
  "facts": ["At least 3 facts and color ideas together. 30 to 220 characters each."],
  "colorIdeas": [{ "name": "Orange tabby", "colors": ["#F59E42", "#FFE3C2", "#F28CA5"] }],
  "skillNote": "60 to 400 characters for grown-ups: what the picture practices.",
  "alt": { "line": "What the line picture shows, 25 to 180 characters.", "color": "What the colored picture shows (with color.svg)." },
  "related": { "lesson": "how-to-draw-a-cat", "worksheet": "", "game": "", "tool": "", "book": "" },
  "pin": { "title": "Optional, up to 100", "description": "Optional, up to 500" },
  "created": "2026-12-27",
  "sample": false,
  "private": { "permissions": { "pinterest": false }, "anything": "never copied to the website data" }
}
```

- `subject` is what is drawn, in one or two plain words. It pairs a coloring page with its lesson (a kitten and "how to
  draw a cat" both say `cat`). `topics` are extra words for finding a matching worksheet or game.
- `search` is the one search this page answers. Two pages may never share it, even if they add "cute", "easy" or "free".
- Every `related` entry is optional. Leave it out and a match is chosen; see "Related resources".
- `sample: true` marks made-up artwork. It adds a "Sample" mark everywhere, and the public library refuses it.
- `published` is a date, only in approved records. `updated` is optional.
- Everything under `private` stays in the input folder. Unknown fields stop the build, so nothing private slips through.

### `record.json` for a lesson

The same `subject`, `topics`, `search`, `title`, `seoTitle`, `seoDescription`, `categories`, `ages`, `summary`, `intro`,
`skillNote`, `created`, `sample`, `pin` and `private`, plus:

```json
{
  "supplies": ["Pencil", "Eraser", "Paper"],
  "newLinesInBlue": true,
  "steps": [{ "text": "One instruction, 15 to 200 characters.", "alt": "Step 1: a large circle in the middle of the page." }],
  "mistake": { "problem": "The ears look too small.", "fix": "Make each ear as tall as the space between the eyes." },
  "alt": { "color": "What the finished colored drawing shows." },
  "related": { "coloring": "cute-kitten", "worksheet": "", "game": "", "tool": "", "book": "" }
}
```

`steps` has one entry for each `step-N.svg`, in order. Drawing each step's new lines in blue (`#1F6FD6`) helps children;
set `newLinesInBlue` when the artwork does, and the page says so.

## Commands

```
npm run creative:build -- --in "<artwork>" --out "../creative-preview"      make PDFs, previews, share pictures and library.json
npm run creative:preview                                                     private website on http://127.0.0.1:4500
npm run creative:check                                                       runs before every website build
npm run creative:test
npm run creative:pins -- --in "<artwork>" --out "<folder outside the repository>" [--preview]
```

`--in` can be repeated, so a folder of pilot artwork can join the samples:
`--in ../creative-preview/input --in <pilot folder>`. The result replaces the previous preview as a whole, and only when
every check passed. Pictures without `sample: true` are marked "Draft" in a preview.

## When a section opens

`lib/creative/rules.js` is the only place with the numbers: 10 published resources open a section, 12 and an
introduction in `lib/creative/taxonomy.js` give a category its own page. `/coloring-pages/cute` is reserved.

Page files end in `.coloring.js` or `.lessons.js`. `next.config.js` registers an ending only while its section is open, so
a closed section is not in the build: its address is a real 404, and there is no menu link and no sitemap entry. When one
opens, "Worksheets" in the menu becomes "Printables", with the open sections beside Worksheets.

A preview (`LKA_CREATIVE_PREVIEW_DIR`) opens a section with one resource, for this computer only. It builds into
`.next-creative-preview`; aiming it at `.next` stops the build. Vercel and CI ignore the variable. Preview pages carry
`noindex` and a banner, and never enter a sitemap.

## Checks (scripts/creative/validate.mjs)

Only known public fields are accepted. Refused: internal IDs, creator names, rights wording, emails and private paths, also
inside files; samples; repeated titles, descriptions, addresses or searches across coloring pages, lessons, worksheets and
games; more than 20% shared phrases; weak alt text; vague file names; missing or changed files; pictures over 150 KB; files
in `public/` that belong to no resource. Creator credits are found by wording ("drawn by"), not by knowing names, and
look-alike artwork is not compared here: the private publishing guard does that.

## Related resources (lib/creative/related.js)

A link in `related` wins. Otherwise: lesson and coloring page by `subject`; worksheet by subject or topic, then by first
letter, otherwise none; game by subject or topic, then a color game (coloring) or shape game (lessons); tool by first letter
(coloring) or shapes (lessons); book by topic, then one general book. Only published items are considered.

## SEO notes

- Pages name themselves as canonical. Printable PDFs send a canonical `Link` header to their page.
- Next.js 14 cannot put pictures in `sitemap.xml`. When a section is open, `image-sitemap.xml` lists them and `robots.txt` names it.
- Structured data has no license, creator or copyright fields. Add them only when the rights are settled and the Terms of Use cover these printables.

## Opening, changing and closing a section

Done by the private release tool (`npm run creative -- prepare | release` in the Worksheet Factory). It copies only files
and records with all five approvals into `content/creative/library.json` and `public/<section>/files/`, builds and checks
the whole website, and saves a branch. It never pushes. Do not copy files here by hand: the publishing guard refuses them.

Before the first section opens: the Terms of Use must cover these printables (today they cover games). After it opens:
submit `image-sitemap.xml` in Search Console.

## Files in public/<section>/files/

`middleware.js` answers 404 for anything that is not a file name of a published resource, and for every file while the
section is closed. `next.config.js` puts the published addresses into the middleware at build time, so nothing is added
to the scripts sent to visitors. These requests already passed through the middleware; the matcher did not change.
