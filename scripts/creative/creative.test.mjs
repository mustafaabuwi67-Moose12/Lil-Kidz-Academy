/**
 * Tests for the creative sections (npm run creative:test). Needs Google Chrome for the last ones.
 * The artwork here is plain circles made while the tests run: no drawing is stored in this repository.
 */
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { after, test } from 'node:test'
import { build, PAPERS, practiceSheet, readInput } from './build.mjs'
import { check } from './check.mjs'
import { pdfInfo } from './pdf-info.mjs'
import { makePins, validatePin } from './pins.mjs'
import { prepareSvg } from './svg.mjs'
import { emptyLibrary, filesPath, imageSize, loadLibrary, loadSite, privateDetail, privateDetailInFile, root, rules, searchKey, taxonomy, validate } from './validate.mjs'

const related = await import(`data:text/javascript,${encodeURIComponent(fs.readFileSync(path.join(root, 'lib/creative/related.js'), 'utf8'))}`)
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lka-creative-test-'))
after(() => fs.rmSync(tmp, { recursive: true, force: true }))
const site = await loadSite()

/* ---------- made-up records: every one has different words ---------- */

const NAMES = ['zebra', 'yak', 'walrus', 'vulture', 'urchin', 'toucan', 'squid', 'raccoon', 'quail', 'panther', 'ostrich', 'newt', 'moose', 'lemur']
const ORDINALS = ['oak', 'fern', 'moss', 'reed', 'ivy', 'palm', 'pine', 'elm', 'ash', 'birch', 'cedar', 'larch', 'maple', 'willow']
const fill = (n, seed, text) => { let s = text; let i = 0; while (s.length < n) s += ` ${ORDINALS[(seed + i) % 14]}${seed} ${NAMES[(seed * 3 + i++) % 14]}${seed}.`; return s }
const image = (file, alt) => ({ file, width: 1000, height: 1294, bytes: 1000, alt })
function coloringRecord(i, extra = {}) {
  const n = NAMES[i]
  const slug = `test-${n}`
  return {
    kind: 'coloring-page', slug, subject: n, topics: [], search: `${n} coloring page`, title: `Test ${n} Coloring Page`, seoTitle: `Test ${n} Coloring Page number ${i}`,
    seoDescription: fill(90, i, `A ${n} to color.`), categories: ['animals'], ages: ['3-4', '4-5'], summary: fill(70, i + 20, `One ${n}.`), intro: fill(170, i + 40, `Look at the ${n}.`),
    facts: [1, 2, 3].map((k) => fill(40, i * 7 + k * 100, `${n} fact ${k}.`)), skillNote: fill(80, i + 60, `Practice with a ${n}.`), related: {},
    images: { line: image(`${slug}-coloring-page.webp`, `Outline of a ${n} standing on the grass`), share: { ...image(`${slug}-coloring-page-share.jpg`, `The ${n} page shown as a printed sheet`), width: 1200, height: 630 } },
    files: { letter: { file: `${slug}-coloring-page-us-letter.pdf`, bytes: 900 }, a4: { file: `${slug}-coloring-page-a4.pdf`, bytes: 900 } },
    created: '2026-12-01', published: '2026-12-02', ...extra,
  }
}
function lessonRecord(i, extra = {}) {
  const n = NAMES[i]
  const slug = `how-to-draw-a-${n}`
  const c = coloringRecord(i)
  return {
    kind: 'lesson', slug, subject: n, topics: [], search: `how to draw a ${n}`, title: `How to Draw a ${n}`, seoTitle: `How to Draw a ${n} in four steps`, seoDescription: fill(90, i + 200, `Draw one ${n}.`),
    categories: ['animals'], ages: ['4-5'], summary: fill(70, i + 220, `Draw ${n}.`), intro: fill(170, i + 240, `Begin the ${n}.`), skillNote: fill(80, i + 260, `Drawing a ${n}.`), related: {},
    supplies: ['Pencil'], mistake: { problem: `The ${n} leans over.`, fix: fill(40, i + 280, `Start the ${n} lower.`) },
    steps: [1, 2, 3, 4].map((k) => ({ text: `Draw part ${k} of the ${n}, number ${i * 10 + k}.`, image: image(`${slug}-step-${k}.webp`, `Step ${k}: part ${k} of the ${n} is added`) })),
    images: { finished: image(`${slug}.webp`, `Finished drawing of a ${n} in color`), sheet: image(`${slug}-practice-sheet.webp`, `Practice sheet for the ${n} with empty box`), share: image(`${slug}-share.jpg`, `The ${n} lesson shown on a card`) },
    files: { sheetLetter: { file: `${slug}-practice-sheet-us-letter.pdf`, bytes: 900 }, sheetA4: { file: `${slug}-practice-sheet-a4.pdf`, bytes: 900 } },
    created: '2026-12-01', published: c.published, ...extra,
  }
}
const libraryOf = (coloring, lessons = 0) => ({ version: 1, coloringPages: Array.from({ length: coloring }, (_, i) => coloringRecord(i)), lessons: Array.from({ length: lessons }, (_, i) => lessonRecord(i)) })
const errorsOf = (library, options = {}) => validate(library, { site, today: '2026-12-27', ...options }).errors
const refuse = (record, pattern, options) => assert.match(errorsOf({ version: 1, coloringPages: [record], lessons: [] }, options).join('\n'), pattern)

/* ---------- the committed library ---------- */

test('the committed library passes its own check', async () => {
  const { errors } = await check({ env: {} })
  assert.deepEqual(errors, [])
})

test('no artwork file is tracked or waiting anywhere in this repository', () => {
  const library = loadLibrary()
  const listed = new Set([...library.coloringPages, ...library.lessons].flatMap((r) => JSON.stringify(r).match(/[a-z0-9-]+\.(?:webp|jpg|pdf)/g) || []))
  const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { cwd: root, encoding: 'utf8' }).split('\n')
  const creative = files.filter((f) => /(coloring|creative|draw)/i.test(f) && /\.(svg|webp|png|jpe?g|pdf|gif|avif)$/i.test(f) && !listed.has(path.basename(f)))
  assert.deepEqual(creative.filter((f) => !/^public\/(images\/books|worksheets|games)\//.test(f)), [])
})

/* ---------- validator ---------- */

test('complete records pass', () => {
  assert.deepEqual(errorsOf(libraryOf(14, 12)), [])
})

test('internal IDs, creators, rights details and unknown fields are refused', () => {
  for (const id of ['LKI-000012', 'LKD-000001', 'LKP-000001', 'LKS-000004', 'PIN-000009', 'LKE-000002']) {
    assert.equal(privateDetail(`Page ${id} here`), 'an internal ID')
    refuse(coloringRecord(0, { summary: fill(70, 1, `Made from ${id}.`) }), /summary contains an internal ID/)
  }
  refuse(coloringRecord(0, { intro: fill(170, 1, 'Illustrated by Somebody.') }), /creator credit/)
  refuse(coloringRecord(0, { intro: fill(170, 1, 'Licensed until next year.') }), /rights details/)
  refuse(coloringRecord(0, { skillNote: fill(80, 1, 'Write to someone@example.com.') }), /email address/)
  for (const k of ['id', 'creator', 'rights', 'private', 'artwork', 'permissions']) refuse(coloringRecord(0, { [k]: 'x' }), new RegExp(`unknown field "${k}"`))
  const deep = coloringRecord(0)
  deep.images.line.source = 'x'
  refuse(deep, /unknown field "source" in images.line/)
})

test('private details are also found inside files', () => {
  assert.equal(privateDetailInFile(Buffer.from('%PDF-1.4 /Title (LKI-000012)'), 'a.pdf'), 'an internal ID')
  assert.equal(privateDetailInFile(Buffer.from('RIFF....WEBP /Users/someone/art'), 'a.webp'), 'a path on a private computer')
  assert.equal(privateDetailInFile(Buffer.from('RIFF....WEBP nothing'), 'a.webp'), null)
})

test('sample artwork and missing or future dates are refused for the public', () => {
  refuse(coloringRecord(0, { sample: true }), /sample artwork can never be/)
  refuse(coloringRecord(0, { published: undefined }), /published date/)
  refuse(coloringRecord(0, { published: '2027-01-05' }), /in the future/)
  assert.deepEqual(errorsOf({ version: 1, coloringPages: [coloringRecord(0, { sample: true, published: undefined })], lessons: [] }, { mode: 'preview' }), [])
})

test('slugs: format, reserved addresses, categories and duplicates', () => {
  for (const slug of ['cute', 'animals', 'files', ...taxonomy.CATEGORIES.map((c) => c.id)]) refuse(coloringRecord(0, { slug }), /slug is reserved/)
  refuse(coloringRecord(0, { slug: 'Bad_Slug' }), /slug must be lowercase/)
  refuse(coloringRecord(0, { slug: 'cat-coloring-page' }), /must not repeat/)
  assert.match(errorsOf({ version: 1, coloringPages: [], lessons: [lessonRecord(0, { slug: 'draw-a-cat' })] }).join(), /start with how-to-draw-/)
  assert.match(errorsOf({ version: 1, coloringPages: [coloringRecord(0), coloringRecord(1, { slug: 'test-zebra' })], lessons: [] }).join(), /same slug/)
})

test('one search, one page: across coloring pages, lessons, worksheets and games', () => {
  assert.equal(searchKey('Cute Kittens Coloring Pages (free)'), searchKey('kitten coloring page'))
  assert.notEqual(searchKey('kitten coloring page'), searchKey('how to draw a kitten'))
  const pair = (extra) => errorsOf({ version: 1, coloringPages: [coloringRecord(0), coloringRecord(1, extra)], lessons: [] }).join('\n')
  assert.match(pair({ search: 'cute zebras coloring page', title: 'Zebra Friends Coloring Page' }), /same search subject/)
  assert.match(pair({ title: coloringRecord(0).title.toUpperCase() }), /same title/)
  assert.match(pair({ seoDescription: coloringRecord(0).seoDescription }), /same seoDescription/)
  const w = site.worksheets[0]
  const g = site.games[0]
  refuse(coloringRecord(0, { title: w.title }), /same title as worksheet/)
  refuse(coloringRecord(0, { seoDescription: w.seoDescription }), /same seoDescription as worksheet/)
  refuse(coloringRecord(0, { search: g.title, title: `${g.title} Picture` }), /same search subject as game/)
  refuse(coloringRecord(0, { search: 'walrus coloring page' }), /must contain the words of its search/)
})

test('near-duplicate text is refused, also against worksheets', () => {
  const a = coloringRecord(0)
  assert.match(errorsOf({ version: 1, coloringPages: [a, coloringRecord(1, { intro: a.intro, facts: a.facts, summary: `${a.summary}!` })], lessons: [] }).join(), /text is too similar/)
  const w = site.worksheets[0]
  refuse(coloringRecord(0, { summary: w.summary.slice(0, 200).trim(), intro: w.content.instructions.join(' ').slice(0, 690).trim(), skillNote: w.content.objective, facts: w.content.tips.map((t) => t.slice(0, 220).trim()).concat('One more line of thirty characters.') }), /worksheet .* text is too similar/)
})

test('lengths, alt text, file names, weight and steps', () => {
  refuse(coloringRecord(0, { seoDescription: 'Too short' }), /70–160/)
  refuse(coloringRecord(0, { seoTitle: 'x'.repeat(61) }), /15–60/)
  refuse(coloringRecord(0, { facts: ['Only one fact, thirty characters long.'] }), /at least 3 facts/)
  const change = (fn) => { const r = coloringRecord(0); fn(r); return r }
  refuse(change((r) => { r.images.line.alt = 'A cat' }), /alt text must be/)
  refuse(change((r) => { r.images.line.alt = 'Image of a zebra standing in the grass' }), /without "picture of"/)
  refuse(change((r) => { r.images.line.file = 'IMG_0012.webp' }), /must be descriptive/)
  refuse(change((r) => { r.images.line.bytes = 160 * 1024 }), /stay under 150 KB/)
  refuse(change((r) => { delete r.files.a4 }), /files.a4/)
  const l = lessonRecord(0)
  assert.match(errorsOf({ version: 1, coloringPages: [], lessons: [{ ...l, steps: l.steps.slice(0, 3) }] }).join(), /4 to 8 steps/)
  assert.match(errorsOf({ version: 1, coloringPages: [], lessons: [{ ...l, steps: [...l.steps, ...l.steps, l.steps[0]] }] }).join(), /4 to 8 steps/)
  assert.match(errorsOf({ version: 1, coloringPages: [], lessons: [{ ...l, steps: l.steps.map((s, i) => (i === 1 ? { ...s, text: l.steps[0].text } : s)) }] }).join(), /repeats the words/)
})

test('links to unpublished pages are refused', () => {
  refuse(coloringRecord(0, { related: { lesson: 'how-to-draw-a-ghost' } }), /related.lesson/)
  refuse(coloringRecord(0, { related: { worksheet: 'no-such-worksheet' } }), /related.worksheet/)
  refuse(coloringRecord(0, { related: { game: 'no-such-game' } }), /related.game/)
  refuse(coloringRecord(0, { related: { tool: 'no-such-tool' } }), /related.tool/)
  refuse(coloringRecord(0, { related: { book: 'how-to-draw-300-cute-easy-things' } }), /related.book/)
  assert.equal(site.tools.length, 11)
})

/* ---------- opening rules ---------- */

test('a section opens at 10, a category page at 12 with its own introduction', () => {
  const { CATEGORIES } = taxonomy
  assert.equal(rules.sectionOpen(emptyLibrary(), 'coloring'), false)
  assert.equal(rules.sectionOpen(libraryOf(9), 'coloring'), false)
  assert.equal(rules.sectionOpen(libraryOf(10), 'coloring'), true)
  assert.equal(rules.sectionOpen(libraryOf(14), 'lessons'), false)
  assert.deepEqual(rules.categoryPages(libraryOf(11), 'coloring', CATEGORIES), [])
  assert.deepEqual(rules.categoryPages(libraryOf(12), 'coloring', CATEGORIES).map((c) => c.id), ['animals'])
  const pets = libraryOf(12)
  pets.coloringPages.forEach((r) => { r.categories = ['pets'] })
  assert.deepEqual(rules.categoryPages(pets, 'coloring', CATEGORIES), [], 'no introduction, no page')
  assert.equal(CATEGORIES.some((c) => c.id === 'cute'), false)
})

test('the preview folder is ignored on every hosted or automated computer', () => {
  const dir = { LKA_CREATIVE_PREVIEW_DIR: '/somewhere' }
  assert.equal(rules.previewDir({}), null)
  assert.equal(rules.previewDir(dir), '/somewhere')
  for (const name of ['VERCEL', 'VERCEL_ENV', 'CI', 'GITHUB_ACTIONS', 'NETLIFY']) assert.equal(rules.previewDir({ ...dir, [name]: '1' }), null, name)
})

test('a stray file in public/, or a preview aimed at .next, stops the build', async () => {
  const base = path.join(tmp, 'repo')
  fs.mkdirSync(path.join(base, 'content/creative'), { recursive: true })
  fs.writeFileSync(path.join(base, 'content/creative/library.json'), JSON.stringify(emptyLibrary()))
  assert.deepEqual((await check({ base, env: {}, site })).errors, [])
  fs.mkdirSync(path.join(base, 'public/coloring-pages/files'), { recursive: true })
  fs.writeFileSync(path.join(base, 'public/coloring-pages/files/draft.webp'), 'x')
  assert.match((await check({ base, env: {}, site })).errors.join(), /draft\.webp belongs to no published resource/)
  assert.match((await check({ base, env: { LKA_CREATIVE_PREVIEW_DIR: tmp }, site })).errors.join(), /must not be built into \.next/)
  assert.match((await check({ base, env: { LKA_CREATIVE_PREVIEW_DIR: path.join(base, 'inside'), NEXT_DIST_DIR: 'x' }, site })).errors.join(), /must be outside/)
})

/* ---------- related pages ---------- */

test('related pages need a reason and are only ever published ones', () => {
  const frog = { kind: 'lesson', slug: 'how-to-draw-a-frog', subject: 'frog', topics: ['lily pad'], categories: ['animals'], related: {} }
  assert.equal(related.matchGame(frog, site.games).item.slug, 'lily-pad-hops')
  assert.equal(related.matchTool(frog, site.tools).item.slug, 'shapes-worksheets')
  assert.equal(related.matchWorksheet(frog, site.worksheets), null, 'nothing fits, so nothing is shown')
  const goat = { ...frog, kind: 'coloring-page', subject: 'goat', topics: [] }
  assert.equal(related.matchWorksheet(goat, site.worksheets).item.slug.includes('goat'), true)
  assert.equal(related.matchTool(goat, site.tools).reason, 'Trace the letter G, for goat')
  assert.equal(related.partner({ subject: 'cat' }, [{ slug: 'a', subject: 'dog' }, { slug: 'b', subject: 'cat' }]).slug, 'b')
  assert.equal(related.partner({ subject: 'cat' }, [{ slug: 'a', subject: 'dog' }]), null)
  const list = libraryOf(12).coloringPages
  const counts = new Map(list.map((r) => [r.slug, 0]))
  for (const r of list) for (const s of related.siblings(r, list)) { assert.notEqual(s.slug, r.slug); counts.set(s.slug, counts.get(s.slug) + 1) }
  assert.ok([...counts.values()].every((n) => n > 0), 'every page is linked from another one')
})

/* ---------- artwork input ---------- */

const LINE = (r) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 850 1100"><circle cx="425" cy="550" r="${r}" fill="none" stroke="#000" stroke-width="10"/></svg>`
const STEP = (r) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><circle cx="500" cy="500" r="${r}" fill="white" stroke="black" stroke-width="10"/></svg>`

test('artwork: wrong size, gray, scripts, links and private notes', () => {
  const box = { viewBox: '0 0 850 1100', lineArt: true }
  assert.deepEqual(prepareSvg(LINE(300), box).errors, [])
  assert.match(prepareSvg(LINE(300), { viewBox: '0 0 1000 1000' }).errors.join(), /viewBox/)
  assert.match(prepareSvg(LINE(300).replace('#000', '#888'), box).errors.join(), /black and white/)
  assert.match(prepareSvg(LINE(300).replace('fill="none"', 'style="fill:#f00"'), box).errors.join(), /black and white/)
  assert.match(prepareSvg(LINE(300).replace('<circle', '<script>1</script><circle'), box).errors.join(), /<script>/)
  assert.match(prepareSvg(LINE(300).replace('<circle', '<use href="https://example.com/a.svg#x"/><circle'), box).errors.join(), /links to another file/)
  assert.match(prepareSvg(LINE(300).replace('width="10"', 'width="3"'), box).warnings.join(), /3 units/)
  const clean = prepareSvg(LINE(300).replace('<circle', '<!-- LKI-000001 --><title>LKI-000001</title><metadata>someone</metadata><circle'), box)
  assert.deepEqual(clean.errors, [])
  assert.doesNotMatch(clean.svg, /LKI|someone/)
})

function writeInput(folder, n, { sample = true, pinterest = false } = {}) {
  const input = (r) => Object.fromEntries(Object.entries(r).filter(([k]) => !['kind', 'slug', 'images', 'files', 'steps', 'published'].includes(k)))
  for (let i = 0; i < n; i++) {
    const c = coloringRecord(i)
    const dir = path.join(folder, 'coloring-pages', c.slug)
    fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(path.join(dir, 'line.svg'), LINE(200 + i * 10))
    fs.writeFileSync(path.join(dir, 'record.json'), JSON.stringify({ ...input(c), sample: sample || undefined, alt: { line: c.images.line.alt }, private: { id: 'LKI-000001', creator: 'Somebody', permissions: { pinterest } } }))
    const l = lessonRecord(i)
    const lesson = path.join(folder, 'learn-to-draw', l.slug)
    fs.mkdirSync(lesson, { recursive: true })
    l.steps.forEach((_, k) => fs.writeFileSync(path.join(lesson, `step-${k + 1}.svg`), STEP(100 + k * 60 + i)))
    fs.writeFileSync(path.join(lesson, 'color.svg'), STEP(420 + i).replace('white', '#8ED081'))
    fs.writeFileSync(path.join(lesson, 'record.json'), JSON.stringify({ ...input(l), sample: sample || undefined, steps: l.steps.map((s) => ({ text: s.text, alt: s.image.alt })), alt: { color: l.images.finished.alt }, private: { permissions: { pinterest } } }))
  }
}

test('building: one-page PDFs in both sizes, light pictures, nothing private, never into the repository', { timeout: 180_000 }, async () => {
  const input = path.join(tmp, 'input')
  const out = path.join(tmp, 'out')
  writeInput(input, 2)
  assert.deepEqual(readInput(input).errors, [])
  await assert.rejects(build({ inputs: [input], out: path.join(root, 'public', 'x') }), /outside this repository/)
  const link = path.join(tmp, 'link')
  fs.symlinkSync(root, link)
  await assert.rejects(build({ inputs: [input], out: path.join(link, 'x') }), /outside this repository/)
  const library = await build({ inputs: [input], out, log: () => {} })
  assert.deepEqual([library.coloringPages.length, library.lessons.length], [2, 2])
  assert.doesNotMatch(fs.readFileSync(path.join(out, 'library.json'), 'utf8'), /LKI|Somebody|private|permissions|creator/)
  let pdfs = 0
  for (const id of ['coloring', 'lessons']) {
    const folder = path.join(out, filesPath(id))
    for (const f of fs.readdirSync(folder)) {
      const data = fs.readFileSync(path.join(folder, f))
      assert.equal(privateDetailInFile(data, f), null, f)
      if (!f.endsWith('.pdf')) { assert.ok(imageSize(data), f); assert.ok(data.length < 150 * 1024, f); continue }
      pdfs++
      const info = pdfInfo(data)
      const paper = f.endsWith('-a4.pdf') ? PAPERS.a4 : PAPERS.letter
      assert.equal(info.pages, 1, f)
      assert.ok(Math.abs(info.width - paper.width * 72) < 1 && Math.abs(info.height - paper.height * 72) < 1, `${f}: ${info.width} × ${info.height}`)
      assert.equal(info.pictures, 0, `${f} is drawn with lines, not pixels`)
    }
  }
  assert.equal(pdfs, 8)
  // A bad file leaves the previous result alone.
  fs.writeFileSync(path.join(input, 'coloring-pages', 'test-zebra', 'line.svg'), LINE(300).replace('#000', '#999'))
  await assert.rejects(build({ inputs: [input], out, log: () => {} }), /black and white/)
  assert.ok(fs.existsSync(path.join(out, 'library.json')))
})

test('practice sheets fit for 4 to 8 steps on both papers', () => {
  for (const paper of Object.values(PAPERS)) for (let n = 4; n <= 8; n++) {
    const { css } = practiceSheet({ title: 'T' }, { steps: Array(n).fill('<svg/>'), trace: null }, paper)
    const [, top, height] = css.match(/\.box\{position:absolute;top:([\d.]+)in;height:([\d.]+)in/)
    assert.ok(Number(height) > 3.5, `${n} steps leave room to draw (${height} in)`)
    assert.ok(Number(top) + Number(height) < paper.height - 0.7)
  }
})

/* ---------- Pinterest ---------- */

test('Pins: refused unless live and permitted; previews are marked', { timeout: 180_000 }, async () => {
  const input = path.join(tmp, 'pin-input')
  writeInput(input, 1, { sample: false, pinterest: true })
  const quiet = { inputs: [input], slugs: ['test-zebra'] }
  const open = libraryOf(10, 10)
  const log = []
  const run = (o) => makePins({ ...quiet, out: path.join(tmp, 'pins'), library: open, isLive: async () => true, log: (m) => log.push(m), ...o })
  assert.equal((await run({ library: emptyLibrary() })).pins.length, 0)
  assert.match(log.join(), /not in the public library; Coloring Pages is not open/)
  assert.equal((await run({ isLive: async () => false })).pins.length, 0)
  assert.match(log.join(), /page is not live/)
  const no = path.join(tmp, 'pin-no')
  writeInput(no, 1, { sample: false })
  assert.equal((await run({ inputs: [no] })).pins.length, 0)
  assert.match(log.join(), /does not permit Pinterest/)
  assert.equal(fs.existsSync(path.join(tmp, 'pins')), false, 'nothing is written for refused resources')
  await assert.rejects(run({ out: path.join(root, 'pins') }), /outside this repository/)

  const { pins } = await run({})
  assert.equal(pins.length, 1)
  assert.equal(pins[0].link, 'https://littlekidzacademy.com/coloring-pages/test-zebra')
  assert.deepEqual(imageSize(fs.readFileSync(path.join(tmp, 'pins', pins[0].file))), { width: 1000, height: 1500 })
  assert.deepEqual(validatePin(pins[0]), [])
  assert.match(validatePin({ ...pins[0], link: 'https://example.com/x' }).join(), /link/)
  assert.match(validatePin({ ...pins[0], description: `${'x'.repeat(60)} PIN-000001` }).join(), /internal ID/)
  const preview = await run({ inputs: [no], preview: true, library: emptyLibrary(), out: path.join(tmp, 'pins-preview') })
  assert.match(preview.pins[0].file, /^PREVIEW-/)
  assert.match(preview.pins[0].status, /do not post/)
})

test('nothing on the website mentions the Pin tools or loads anything from Pinterest', () => {
  const found = spawnSync('grep', ['-rnE', 'pinit|pinterest\\.com/js|assets\\.pinterest|creative/pins', 'app', 'components', 'lib'], { cwd: root, encoding: 'utf8' }).stdout
  assert.equal(found, '')
})

test('middleware: only file names of published resources pass; games and all other addresses are as before', async () => {
  const src = (slugs) => fs.readFileSync(path.join(root, 'middleware.js'), 'utf8')
    .replace("import { NextResponse } from 'next/server'", 'const NextResponse = class { constructor(b, o) { this.status = o.status } static next() { return { status: 200 } } }')
    .replace("import { games } from './lib/games'", "const games = [{ slug: 'open-game', status: 'published' }, { slug: 'draft-game', status: 'draft' }]")
    .replaceAll('__LKA_CREATIVE_SLUGS__', JSON.stringify(slugs))
  const load = async (slugs) => { const { middleware } = await import(`data:text/javascript,${encodeURIComponent(src(slugs))}`); return (p) => middleware({ nextUrl: { pathname: p } }).status }
  const open = await load({ 'coloring-pages': ['frog'], 'learn-to-draw': ['how-to-draw-a-cat'] })
  const closed = await load({})
  const color = ['frog-coloring-page.webp', 'frog-coloring-page-480.webp', 'frog-coloring-page-share.jpg', 'frog-coloring-page-us-letter.pdf', 'frog-coloring-page-a4.pdf', 'frog-colored-example.webp', 'frog-colored-example-480.webp'].map((f) => `/coloring-pages/files/${f}`)
  const cat = ['.webp', '-450.webp', '-step-1.webp', '-step-8-400.webp', '-share.jpg', '-practice-sheet.webp', '-practice-sheet-408.webp', '-practice-sheet-us-letter.pdf', '-practice-sheet-a4.pdf'].map((f) => `/learn-to-draw/files/how-to-draw-a-cat${f}`)
  for (const p of [...color, ...cat]) { assert.equal(open(p), 200, p); assert.equal(closed(p), 404, p) }
  for (const p of ['/coloring-pages/files/toad-coloring-page.webp', '/coloring-pages/files/frog-coloring-page-draft.pdf', '/coloring-pages/files/frog.ai', '/coloring-pages/files/', '/coloring-pages/files/a/frog-coloring-page.webp', '/coloring-pages%2Ffiles%2Ffrog-source.svg', '/COLORING-PAGES/files/toad-coloring-page.webp', '/learn-to-draw/files/how-to-draw-a-cat-step-9.webp', '/learn-to-draw/files/record.json', '/coloring-pages/files/%E0%A4%A']) assert.equal(open(p), 404, p)
  for (const f of [open, closed]) {
    for (const p of ['/', '/coloring-pages', '/coloring-pages/frog', '/learn-to-draw/how-to-draw-a-cat', '/worksheets', '/games/open-game', '/games/open-game/index.html', '/games/draft-game', '/images/x.png']) assert.equal(f(p), 200, p)
    assert.equal(f('/games/draft-game/index.html'), 404)
  }
  // Every file name the build tool makes is one the middleware knows.
  const make = fs.readFileSync(path.join(root, 'scripts/creative/build.mjs'), 'utf8')
  for (const part of ['-coloring-page`', '-colored-example`', '-share`', '-step-${i + 1}`', '-practice-sheet-${paper.label}.pdf`', '-practice-sheet`']) assert.ok(make.includes(part), part)
})
