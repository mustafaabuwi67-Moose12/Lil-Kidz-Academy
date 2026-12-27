#!/usr/bin/env node
/**
 * Turns a folder of artwork (docs/creative/architecture.md) into everything the
 * website needs: US Letter and A4 PDFs, practice sheets, WebP previews in two sizes,
 * share pictures and library.json.
 *
 *   npm run creative:build -- --in <artwork folder> [--in <another>] --out <folder outside the repository>
 *
 * `--in` can be repeated, so pilot artwork can join the samples. The output folder is
 * a private preview (LKA_CREATIVE_PREVIEW_DIR). It is replaced as a whole, and only when
 * everything passed. This script refuses to write into the repository.
 */
import fs from 'node:fs'
import path from 'node:path'
import { esc, openRenderer, sun } from './render.mjs'
import { prepareSvg, svgUrl } from './svg.mjs'
import { emptyLibrary, filesPath, loadSite, root, rules, validate } from './validate.mjs'

const { SECTIONS } = rules
export const PAPERS = {
  letter: { width: 8.5, height: 11, label: 'us-letter' },
  a4: { width: 8.2677, height: 11.6929, label: 'a4' },
}
const COLORING_BOX = '0 0 850 1100'
const LESSON_BOX = '0 0 1000 1000'
const NOTE = 'Free for home and classroom use'

const footer = (r) => `<div class="foot">${sun(17, { bw: true })}<b>Little Kidz Academy</b><span>littlekidzacademy.com</span><span>${r.sample ? 'SAMPLE ARTWORK, not for release' : NOTE}</span></div>`
const FOOT_CSS = `.foot{position:absolute;left:.5in;right:.5in;bottom:.38in;height:.24in;display:flex;align-items:center;justify-content:center;gap:.12in;font-size:9.5px;color:#444}.foot b{font-size:11px;color:#222;font-weight:600}.foot svg{margin-right:-.06in}`

/** One picture on one page. */
export const coloringSheet = (r, line, paper) => ({
  title: `${r.title}, Little Kidz Academy`,
  size: paper,
  css: `.p{position:relative;width:${paper.width}in;height:${paper.height - 0.01}in;overflow:hidden}.p>img{position:absolute;left:.45in;top:.45in;width:${paper.width - 0.9}in;height:${paper.height - 0.45 - 0.72}in;object-fit:contain}${FOOT_CSS}`,
  body: `<div class="p"><img src="${svgUrl(line)}">${footer(r)}</div>`,
})

/** Small steps on top, a dotted drawing to trace and an empty box to draw alone. */
export const practiceSheet = (r, { steps, trace, last }, paper) => {
  const perRow = Math.ceil(steps.length / 2)
  const rows = Math.ceil(steps.length / perRow)
  const box = Math.min((paper.width - 1 - (perRow - 1) * 0.14) / perRow, 2)
  const drawTop = 1.42 + rows * (box + 0.12) + 0.16
  const drawHeight = paper.height - drawTop - 0.78
  const half = (paper.width - 1 - 0.2) / 2
  return {
    title: `${r.title}: practice sheet, Little Kidz Academy`,
    size: paper,
    css: `.p{position:relative;width:${paper.width}in;height:${paper.height - 0.01}in;overflow:hidden}
h1{position:absolute;left:.5in;top:.42in;margin:0;width:${paper.width - 1}in;height:.45in;font-size:28px;line-height:.45in;font-weight:600;white-space:nowrap}
.name{position:absolute;left:.5in;right:.5in;top:.96in;height:.28in;font-size:13px;display:flex;align-items:flex-end;gap:.08in}.name i{flex:1;border-bottom:1.5px solid #888}
.steps{position:absolute;left:0;right:0;margin:auto;width:${perRow * box + (perRow - 1) * 0.14 + 0.02}in;top:1.42in;display:flex;flex-wrap:wrap;gap:.12in .14in;justify-content:center}
.s{position:relative;width:${box}in;height:${box}in;border:1.5px solid #bbb;border-radius:.12in;overflow:hidden;background:#fff}.s img{position:absolute;inset:.1in .06in .02in;width:calc(100% - .12in);height:calc(100% - .12in);object-fit:contain}
.s b{position:absolute;left:.06in;top:.05in;width:.24in;height:.24in;border-radius:50%;background:#222;color:#fff;font-size:12px;line-height:.24in;text-align:center;z-index:1}
.box{position:absolute;top:${drawTop}in;height:${drawHeight}in;border:2.5px solid #222;border-radius:.2in;overflow:hidden}.box p{position:absolute;left:0;right:0;top:.12in;margin:0;text-align:center;font-size:17px}.box img{position:absolute;left:.12in;right:.12in;top:.48in;width:calc(100% - .24in);height:calc(100% - .62in);object-fit:contain}${FOOT_CSS}`,
    body: `<div class="p"><h1 data-fit="practice sheet title">${esc(r.title)}</h1><div class="name">Name <i></i></div>
<div class="steps">${steps.map((s, i) => `<div class="s"><b>${i + 1}</b><img src="${svgUrl(s)}"></div>`).join('')}</div>
${trace
    ? `<div class="box" style="left:.5in;width:${half}in"><p>Trace it</p><img src="${svgUrl(trace)}"></div><div class="box" style="right:.5in;width:${half}in"><p>Now draw your own</p></div>`
    : `<div class="box" style="left:.5in;right:.5in"><p>Now draw your own</p></div>`}
${footer(r)}</div>`,
  }
}

const SHARE = { width: 1200, height: 630 }
const shareCard = (r, art, kicker) => ({
  ...SHARE,
  css: `.c{position:relative;width:1200px;height:630px;overflow:hidden;background:linear-gradient(120deg,#EAF5FF,#FFF8E1)}.o{position:absolute;border-radius:50%}.k{position:absolute;left:72px;top:150px;font-size:26px;color:#BE123C}.t{position:absolute;left:72px;top:196px;width:600px;height:230px;font-size:66px;line-height:1.1}.b{position:absolute;left:72px;bottom:64px;display:flex;align-items:center;gap:16px;font-size:28px}.a{position:absolute;right:76px;top:45px;width:${art.box === LESSON_BOX ? 470 : 417}px;height:540px;background:#fff;border-radius:28px;box-shadow:0 20px 50px rgba(27,37,89,.18);display:flex;align-items:center;justify-content:center}.a img{width:92%;height:92%;object-fit:contain}`,
  body: `<div class="c"><div class="o" style="width:260px;height:260px;right:-70px;top:-90px;background:#FFD84D"></div><div class="o" style="width:120px;height:120px;left:560px;bottom:-50px;background:#BAE6FD"></div><div class="k">${esc(kicker)}</div><div class="t" data-fit="share title">${esc(r.title)}</div><div class="b">${sun(54)}Little Kidz Academy</div><div class="a"><img src="${svgUrl(art.svg)}"></div></div>`,
  outputs: [{ width: 1200, format: 'jpeg', quality: 80 }],
})
const plain = (svg, box, outputs) => {
  const [, , width, height] = box.split(' ').map(Number)
  return { width, height, css: 'img{display:block;width:100%;height:auto}', body: `<img src="${svgUrl(svg)}">`, outputs }
}

/** Public fields only, named one by one: nothing else is ever copied. */
const PUBLIC = {
  coloring: ['subject', 'topics', 'search', 'title', 'seoTitle', 'seoDescription', 'categories', 'ages', 'summary', 'intro', 'facts', 'colorIdeas', 'skillNote', 'related', 'created', 'published', 'updated', 'sample'],
  lessons: ['subject', 'topics', 'search', 'title', 'seoTitle', 'seoDescription', 'categories', 'ages', 'summary', 'intro', 'supplies', 'mistake', 'newLinesInBlue', 'skillNote', 'related', 'created', 'published', 'updated', 'sample'],
}
const PRIVATE = ['private', 'pin', 'alt', 'steps']

/** Reads one input folder. Problems are collected, so one run shows them all. */
export function readInput(folder) {
  const errors = []
  const warnings = []
  const items = []
  if (!fs.existsSync(folder)) return { errors: [`input folder not found: ${folder}`], warnings, items }
  for (const sectionId of Object.keys(SECTIONS)) {
    const base = path.join(folder, SECTIONS[sectionId].path.slice(1))
    if (!fs.existsSync(base)) continue
    for (const slug of fs.readdirSync(base).filter((d) => !d.startsWith('.') && fs.statSync(path.join(base, d)).isDirectory()).sort()) {
      const at = `${SECTIONS[sectionId].path.slice(1)}/${slug}`
      const err = (m) => errors.push(`${at}: ${m}`)
      const dir = path.join(base, slug)
      let record
      try {
        record = JSON.parse(fs.readFileSync(path.join(dir, 'record.json'), 'utf8'))
      } catch (e) {
        err(`record.json could not be read (${e.message})`)
        continue
      }
      for (const k of Object.keys(record)) if (![...PUBLIC[sectionId], ...PRIVATE].includes(k)) err(`unknown field "${k}" (put private notes under "private")`)
      if (sectionId === 'coloring' && record.steps) err('steps belong to lessons')
      const art = {}
      const read = (name, options, required) => {
        const file = path.join(dir, name)
        if (!fs.existsSync(file)) { if (required) err(`${name} is missing`); return null }
        const r = prepareSvg(fs.readFileSync(file, 'utf8'), options)
        r.errors.forEach((m) => err(`${name} ${m}`))
        r.warnings.forEach((m) => warnings.push(`${at}: ${name} ${m}`))
        return r.svg
      }
      if (sectionId === 'coloring') {
        art.line = read('line.svg', { viewBox: COLORING_BOX, lineArt: true }, true)
        art.color = read('color.svg', { viewBox: COLORING_BOX }, false)
        if (art.color && !record.alt?.color) err('alt.color is needed for color.svg')
      } else {
        const found = fs.readdirSync(dir).filter((f) => /^step-\d+\.svg$/.test(f)).length
        if (found !== (record.steps || []).length) err(`${found} step files but ${(record.steps || []).length} steps in record.json`)
        art.steps = (record.steps || []).map((_, i) => read(`step-${i + 1}.svg`, { viewBox: LESSON_BOX }, true))
        art.color = read('color.svg', { viewBox: LESSON_BOX }, true)
        art.line = read('line.svg', { viewBox: LESSON_BOX, lineArt: true }, false)
        art.trace = read('trace.svg', { viewBox: LESSON_BOX, lineArt: true }, false)
      }
      items.push({ sectionId, slug, record, art, dir })
    }
  }
  return { errors, warnings, items }
}

async function make(item, renderer, outDir) {
  const { sectionId, slug, record, art } = item
  const r = { kind: sectionId === 'coloring' ? 'coloring-page' : 'lesson', slug }
  for (const k of PUBLIC[sectionId]) if (record[k] !== undefined) r[k] = record[k]
  r.topics ||= []
  if (r.related) r.related = Object.fromEntries(Object.entries(r.related).filter(([, v]) => v))
  const save = (file, data) => {
    fs.writeFileSync(path.join(outDir, file), data)
    return { file, bytes: data.length }
  }
  const picture = async (name, alt, job) => {
    const [big, small] = await renderer.images(job)
    const ext = job.outputs[0].format === 'jpeg' ? 'jpg' : 'webp'
    const image = { ...save(`${name}.${ext}`, big.data), width: big.width, height: big.height, alt }
    if (small) image.small = { ...save(`${name}-${small.width}.${ext}`, small.data), width: small.width, height: small.height }
    return image
  }
  if (sectionId === 'coloring') {
    const name = `${slug}-coloring-page`
    r.images = { line: await picture(name, record.alt?.line, plain(art.line, COLORING_BOX, [{ width: 1000 }, { width: 480 }])) }
    if (art.color) r.images.color = await picture(`${slug}-colored-example`, record.alt.color, plain(art.color, COLORING_BOX, [{ width: 800 }, { width: 480 }]))
    r.images.share = await picture(`${name}-share`, `${r.title} from Little Kidz Academy, shown as a printable sheet`, shareCard(r, { svg: art.color || art.line, box: COLORING_BOX }, 'Free printable'))
    r.files = {}
    for (const [key, paper] of Object.entries(PAPERS)) r.files[key] = save(`${name}-${paper.label}.pdf`, await renderer.pdf(coloringSheet(r, art.line, paper)))
  } else {
    r.images = { finished: await picture(slug, record.alt?.color, plain(art.color, LESSON_BOX, [{ width: 900 }, { width: 450 }])) }
    r.steps = []
    for (const [i, s] of record.steps.entries()) r.steps.push({ text: s.text, image: await picture(`${slug}-step-${i + 1}`, s.alt, plain(art.steps[i], LESSON_BOX, [{ width: 800 }, { width: 400 }])) })
    r.images.share = await picture(`${slug}-share`, `${r.title}: the finished drawing from the Little Kidz Academy lesson`, shareCard(r, { svg: art.color, box: LESSON_BOX }, 'Easy drawing lesson'))
    r.files = {}
    const sheet = { steps: art.steps, trace: art.trace }
    for (const [key, paper] of Object.entries(PAPERS)) r.files[key === 'letter' ? 'sheetLetter' : 'sheetA4'] = save(`${slug}-practice-sheet-${paper.label}.pdf`, await renderer.pdf(practiceSheet(r, sheet, paper)))
    const page = practiceSheet(r, sheet, PAPERS.letter)
    r.images.sheet = await picture(`${slug}-practice-sheet`, `Practice sheet: ${r.steps.length} small steps${art.trace ? ', a dotted drawing to trace' : ''} and an empty box to draw in`, { width: 816, height: 1056, css: page.css, body: page.body, outputs: [{ width: 816 }, { width: 408 }] })
  }
  return r
}

/** The full path of an output folder, refused when it is inside this repository (also through a link). */
export function outside(out) {
  const target = path.resolve(out)
  const repo = fs.realpathSync(root)
  let at = target
  while (!fs.existsSync(at)) at = path.dirname(at)
  const real = fs.realpathSync(at)
  if (real === repo || real.startsWith(repo + path.sep)) throw new Error('The output folder must be outside this repository: artwork never enters it before it is approved.')
  return target
}

export async function build({ inputs, out, log = console.log }) {
  const target = outside(out)
  const read = inputs.map(readInput)
  const items = read.flatMap((x) => x.items)
  const errors = read.flatMap((x) => x.errors)
  read.flatMap((x) => x.warnings).forEach((w) => log(`Note: ${w}`))
  if (!items.length) errors.push('no artwork found')
  if (errors.length) throw new Error(`Fix the input first:\n  ${errors.join('\n  ')}`)

  const tmp = `${target}.building`
  fs.rmSync(tmp, { recursive: true, force: true })
  for (const id of Object.keys(SECTIONS)) fs.mkdirSync(path.join(tmp, filesPath(id)), { recursive: true })
  const library = emptyLibrary()
  const renderer = await openRenderer()
  try {
    for (const item of items) {
      const r = await make(item, renderer, path.join(tmp, filesPath(item.sectionId)))
      library[SECTIONS[item.sectionId].key].push(r)
      log(`${SECTIONS[item.sectionId].path}/${r.slug}`)
    }
  } finally {
    await renderer.close()
  }
  const result = validate(library, { filesFor: (id) => path.join(tmp, filesPath(id)), site: await loadSite(), mode: 'preview' })
  result.warnings.forEach((w) => log(`Note: ${w}`))
  if (result.errors.length) {
    fs.rmSync(tmp, { recursive: true, force: true })
    throw new Error(`The result did not pass, nothing was replaced:\n  ${result.errors.join('\n  ')}`)
  }
  fs.writeFileSync(path.join(tmp, 'library.json'), `${JSON.stringify(library, null, 2)}\n`)
  // Replace only what this script makes; anything else in the folder (such as the source art) stays.
  fs.mkdirSync(target, { recursive: true })
  for (const entry of ['library.json', ...Object.values(SECTIONS).map((s) => s.path.slice(1))]) {
    fs.rmSync(path.join(target, entry), { recursive: true, force: true })
    fs.renameSync(path.join(tmp, entry), path.join(target, entry))
  }
  fs.rmSync(tmp, { recursive: true, force: true })
  return library
}

export function options(argv) {
  const all = (name) => argv.flatMap((a, i) => (a === `--${name}` ? [argv[i + 1]] : [])).filter(Boolean)
  return { all, one: (name) => all(name).at(-1), has: (name) => argv.includes(`--${name}`) }
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(new URL(import.meta.url))) {
  const o = options(process.argv.slice(2))
  if (!o.all('in').length || !o.one('out')) {
    console.error('Use: npm run creative:build -- --in <artwork folder> --out <folder outside the repository>')
    process.exit(1)
  }
  try {
    const lib = await build({ inputs: o.all('in'), out: o.one('out') })
    console.log(`Done: ${lib.coloringPages.length} coloring pages and ${lib.lessons.length} lessons in ${path.resolve(o.one('out'))}`)
  } catch (e) {
    console.error(e.message)
    process.exit(1)
  }
}
