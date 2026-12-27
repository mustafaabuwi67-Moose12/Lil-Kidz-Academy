/**
 * Worksheet Library rules, shared by `check.mjs` (runs before every website
 * build) and `build.mjs` (makes the PDFs and previews). Plain Node, no
 * dependencies. The private Worksheet Factory applies the same rules before
 * anything reaches this repository.
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
export const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..')

// These website modules use ES module syntax in .js files; load them the same
// way next.config.js loads lib/games.js, so this works on every Node version.
const loadModule = (rel) => import(`data:text/javascript,${encodeURIComponent(fs.readFileSync(path.join(root, rel), 'utf8'))}`)
const { TAXONOMY, LIBRARY_TOOLS } = await loadModule('lib/worksheets/taxonomy.js')
const { DRAWINGS } = await loadModule('lib/teacher-tools/drawing.js')
const { THEMES } = await loadModule('lib/teacher-tools/themes.js')
export const LIBRARY = path.join(root, 'content', 'worksheets', 'library.json')
export const OUTPUTS = path.join(root, 'lib', 'worksheets', 'outputs.generated.json')
export const FILES_DIR = path.join(root, 'public', 'worksheets', 'files')

/** Bump when generator output changes on purpose, so every library file is re-made. */
export const RENDER_VERSION = 1
const TOOLS = new Set(LIBRARY_TOOLS.map((t) => t.id))

const stable = (v) => (Array.isArray(v) ? `[${v.map(stable).join(',')}]` : v && typeof v === 'object' ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${stable(v[k])}`).join(',')}}` : JSON.stringify(v))
export const recipeHash = (w) => crypto.createHash('sha256').update(stable({ tool: w.tool, options: w.options, printModes: w.printModes, v: RENDER_VERSION })).digest('hex').slice(0, 16)

export const fileNames = (w) => ({
  color: w.printModes.includes('color') ? `${w.slug}.pdf` : null,
  bw: w.printModes.includes('bw') ? `${w.slug}-black-and-white.pdf` : null,
  preview: `${w.slug}.webp`,
})

const words = (t) => String(t).toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean)
function shingles(text, n = 4) {
  const w = words(text)
  const out = new Set()
  for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(' '))
  return out
}
const jaccard = (a, b) => {
  if (!a.size || !b.size) return 0
  let inter = 0
  for (const x of a) if (b.has(x)) inter++
  return inter / (a.size + b.size - inter)
}
const pageText = (w) => [w.summary, w.content?.objective, ...(w.content?.instructions || []), ...(w.content?.tips || [])].join(' ')

export function loadLibrary() {
  return JSON.parse(fs.readFileSync(LIBRARY, 'utf8'))
}

const ASSET_VERSIONS = (JSON.parse(fs.readFileSync(path.join(root, 'learning-assets/manifest.json'), 'utf8')).versions || []).map((v) => v.version)

/** What each worksheet maker needs to open a published worksheet exactly as printed (no page text). */
export const STARTS = path.join(root, 'lib', 'worksheets', 'starts.generated.json')
export const startsOf = (library) => `${JSON.stringify(Object.fromEntries(library.worksheets.map((w) => [w.id, { tool: w.tool, title: w.title, version: w.version || 1, options: w.options }])), null, 2)}\n`

/** The worksheet's version (1 unless it has been corrected) and the date of its latest change. */
export const versionOf = (w) => w.version || 1
export const updatedOf = (w) => (w.changes || []).map((c) => c.date).sort().at(-1) || w.published

export function validate(library) {
  const errors = []
  const list = library.worksheets || []
  const seen = { id: new Map(), slug: new Map(), title: new Map(), file: new Map(), recipe: new Map() }
  const themeIds = new Set(THEMES.map((t) => t.id))
  const isDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d || '')
  for (const w of list) {
    const at = w.id || w.slug || '(no id)'
    const err = (m) => errors.push(`${at}: ${m}`)
    if (!/^LKW-\d{6}$/.test(w.id || '')) err('id must look like LKW-000123')
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(w.slug || '') || w.slug.length > 80) err('slug must be lowercase words joined by hyphens (max 80 characters)')
    for (const [kind, key] of [['id', w.id], ['slug', w.slug], ['title', String(w.title || '').toLowerCase()]]) {
      if (seen[kind].has(key)) err(`duplicate ${kind} (also ${seen[kind].get(key)})`)
      seen[kind].set(key, at)
    }
    if (w.status !== 'published') err('only published worksheets belong in the website library')
    if (w.tool !== 'name-tracing' && !TOOLS.has(w.tool)) err(`unknown tool ${w.tool} (not in LIBRARY_TOOLS, lib/worksheets/taxonomy.js)`)
    if (w.tool === 'name-tracing') err('name worksheets are made by families in the Name Tracing tool; the library never contains names')
    if (!w.options || typeof w.options !== 'object') err('options missing')
    if (w.options && JSON.stringify(w.options).match(/"names"\s*:\s*"[^"]/)) err('options must not contain names')
    if (!TAXONOMY.access[w.access]) err(`access must be one of ${Object.keys(TAXONOMY.access).join(', ')}`)
    else if (!TAXONOMY.access[w.access].public) err(`${w.access} worksheets need sign-in and private file storage, which do not exist yet; only free worksheets can be published`)
    if (!TAXONOMY.subject[w.subject]) err(`unknown subject ${w.subject}`)
    const objs = w.objectives || []
    if (!objs.length) err('at least one learning objective')
    for (const o of objs) if (!TAXONOMY.objective[o]) err(`unknown objective ${o}`)
    for (const a of w.ages || []) if (!TAXONOMY.age[a]) err(`unknown age ${a}`)
    for (const g of w.grades || []) if (!TAXONOMY.grade[g]) err(`unknown grade ${g}`)
    for (const s of w.seasons || []) if (!TAXONOMY.season[s]) err(`unknown season ${s}`)
    if (!(w.ages || []).length || !(w.grades || []).length) err('ages and grades are required')
    if (!TAXONOMY.difficulty[w.difficulty]) err(`unknown difficulty ${w.difficulty}`)
    if (!TAXONOMY.format[w.format]) err(`unknown format ${w.format}`)
    if (!themeIds.has(w.theme)) err(`unknown theme ${w.theme}`)
    if (w.options?.theme && w.options.theme !== w.theme) err('theme must match options.theme')
    if (!(w.printModes || []).length || w.printModes.some((m) => !TAXONOMY.print[m])) err('printModes must list color and/or bw')
    if (w.options?.mode) err('options.mode is set per file; leave it out')
    // Published worksheets pin the picture library version they were made with, so new
    // illustrations never change them (and the maker can reproduce them exactly).
    if (!ASSET_VERSIONS.includes(w.options?.assets)) err(`options.assets must pin a picture library version (${ASSET_VERSIONS.join(', ')})`)
    // Drawing revision: left out means the first edition (lib/teacher-tools/drawing.js).
    if (w.options?.drawing !== undefined && !DRAWINGS.includes(w.options.drawing)) err(`options.drawing must be one of ${DRAWINGS.join(', ')}`)
    // Intentional corrections are versioned: version 2, 3... each with a dated note.
    const ver = versionOf(w)
    if (!Number.isInteger(ver) || ver < 1) err('version must be a whole number (1 for the first edition)')
    const changes = w.changes || []
    for (let n = 2; n <= ver; n++) {
      const c = changes.find((x) => x.version === n)
      if (!c || !isDate(c.date) || String(c.note || '').length < 20) err(`changes must describe version ${n} (version, date, note of 20+ characters)`)
    }
    if (changes.some((c) => c.version > ver)) err('changes lists a version newer than version')
    if (!isDate(w.created) || !isDate(w.published)) err('created and published dates (YYYY-MM-DD) are required')
    // Page content must be real, specific guidance (no thin pages).
    const s = String(w.summary || '')
    if (s.length < 80 || s.length > 320) err('summary must be 80–320 characters')
    if (String(w.content?.objective || '').length < 60) err('content.objective must explain what children practice (60+ characters)')
    if ((w.content?.instructions || []).length < 3) err('content.instructions needs at least 3 steps')
    if ((w.content?.tips || []).length < 2) err('content.tips needs at least 2 tips')
    if (!String(w.seoTitle || '').length || w.seoTitle.length > 70) err('seoTitle is required (max 70 characters)')
    if (String(w.seoDescription || '').length < 70 || w.seoDescription.length > 160) err('seoDescription must be 70–160 characters')
    if (w.printModes) {
      for (const f of Object.values(fileNames(w)).filter(Boolean)) {
        if (seen.file.has(f)) err(`duplicate file name ${f}`)
        seen.file.set(f, at)
      }
    }
    const rh = recipeHash(w)
    if (seen.recipe.has(rh)) err(`same worksheet recipe as ${seen.recipe.get(rh)}`)
    seen.recipe.set(rh, at)
  }
  // Repetitive text: no two pages may share most of their wording.
  const texts = list.map((w) => [w.id, shingles(pageText(w))])
  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      const sim = jaccard(texts[i][1], texts[j][1])
      if (sim > 0.35) errors.push(`${texts[i][0]} and ${texts[j][0]}: page text is too similar (${Math.round(sim * 100)}% shared phrases); write specific guidance for each`)
    }
  }
  return errors
}
