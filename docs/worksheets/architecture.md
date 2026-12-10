# Worksheet Library: architecture

The Worksheet Library (`/worksheets`) publishes ready-to-print worksheets made
with the same engine as the Teacher Tools generators. Every worksheet is a
**recipe**: a generator id plus its options. The PDFs and previews are built
from the recipe, so the published file always matches what the generator draws.

## Files in this (public) repository

| Path | What it is |
|---|---|
| `content/worksheets/library.json` | Published recipes and their page content. Only `status: "published"` entries are allowed here. |
| `lib/worksheets/taxonomy.js` | Fixed vocabulary: subjects, objectives, ages, grades, levels, seasons, formats, printing. |
| `lib/worksheets/outputs.generated.json` | Built output per worksheet (pages, file sizes, markup hashes, recipe hash). Generated; do not edit. |
| `public/worksheets/files/` | `<slug>.pdf`, `<slug>-black-and-white.pdf`, `<slug>.webp`. Generated. |
| `scripts/worksheets/validate.mjs` | Rules every recipe must pass (below). |
| `scripts/worksheets/build.mjs` | Renders PDFs and previews in headless Chrome (`npm run worksheets:build`, `--verify` reports drift). |
| `scripts/worksheets/check.mjs` | Runs before every `next build`: validation, outputs match recipes, no missing or orphan files. |
| `lib/worksheets/library.js` | What pages read: published worksheets, filters, related worksheets. |

Drafts, reviews and rejected worksheets never enter this repository. They live
in the private `lka-worksheet-factory` repository (Stage 3b).

## Rules enforced on every build

- Permanent ids `LKW-000123`; unique ids, slugs, titles, file names and recipes.
- No name worksheets and no names in options (names are only ever typed into the Name Tracing tool, on the family's device).
- Taxonomy values must exist; theme must match the recipe.
- Real page content: summary 80–320 characters, objective, 3+ steps, 2+ tips, SEO title ≤ 70, description 70–160.
- Duplicate wording: any two pages sharing more than 35% of their 4-word phrases fail.
- Generator warnings fail the build (except printing advice such as two-sided flashcards).

## Filters and empty categories

A filter appears only if it narrows the list, and lists only values that
published worksheets use. Subjects without a generator (shapes, patterns,
coloring, reading) appear automatically once their first worksheet is published.
With no published worksheets, `/worksheets` returns 404 and is left out of the sitemap and the hub.

## Cost

Static pages only. Previews are pre-sized WebP served with plain `<img>` (no
Vercel Image Optimization). Files under `/worksheets/files/` are cached for 7
days and skip the middleware. A typical worksheet is 25–75 KB per PDF.

## Factory (Stage 3b–3d, planned)

- Registry in the private repo: `LKW` id, slug, status `draft → awaiting-review → approved | rejected → published`, check results (accuracy, answer key, visual), timestamps. Ids are never reused; rejected slugs stay reserved.
- Resumable: each step records its result in the registry, so a re-run continues instead of duplicating.
- Duplicate detection per activity: same recipe hash; same picture or number set for counting/phonics; same letters and size for tracing; same word list for flashcards; plus the text-similarity rule above.
- Publishing: approved entries are copied here as `published`, built with `npm run worksheets:build`, and sent as a pull request for owner approval. Nothing is pushed to `main` without approval.

### Coordinating with the Game Factory

Both factories change this repository. Each one, before it pushes: fetches
`origin/main`, rebases its branch on it, re-runs `npm run build`, and pushes
without force; on rejection it repeats (up to 3 times) and otherwise stops and
reports. The worksheet factory only touches `content/worksheets/`,
`lib/worksheets/outputs.generated.json` and `public/worksheets/files/`, which the
Game Factory never changes, so the two cannot conflict on files.

## Memberships (metadata only)

Every recipe has `access`: `free`, `teacher-pro` or `school-pro`
(`ACCESS_TIERS` in `lib/worksheets/taxonomy.js`). Today only `free` can be
published, and validation refuses the others. Files in `public/` can be
downloaded by anyone, so a paid tier needs, before its first worksheet:

1. Sign-in and membership checks (no accounts exist today), plus Privacy Policy and Terms updates approved by the owner.
2. Private file storage. Paid PDFs are built into a private bucket, not `public/`, and served through short-lived signed links after the membership check.
3. Page rules. Paid worksheet pages can stay public (preview image, objectives, guidance) with a "members" download button; `isAccessibleForFree` already follows `access`.
4. A factory change: the registry already stores `access`, so the factory can propose a tier, and the owner decides it at approval.

All 11 launch worksheets are `free` and stay free.
