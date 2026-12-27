/**
 * Rules for coloring pages and drawing lessons. Plain Node, no dependencies.
 * Used by check.mjs (before every website build), build.mjs and pins.mjs.
 *
 *   validate(library, { filesFor, site, mode, today }) -> { errors, warnings }
 *
 * mode 'published' is the public library; 'preview' is a private folder outside the
 * repository, where sample artwork and missing publishing dates are allowed.
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'

export const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
export const LIBRARY = path.join(root, 'content', 'creative', 'library.json')
const loadModule = (rel) => import(`data:text/javascript,${encodeURIComponent(fs.readFileSync(path.join(root, rel), 'utf8'))}`)
export const rules = await loadModule('lib/creative/rules.js')
export const taxonomy = await loadModule('lib/creative/taxonomy.js')
const { SECTIONS } = rules
const { CATEGORIES, RESERVED_SLUGS, CREATIVE_AGES } = taxonomy

/** Where a section's files live, inside public/ or inside the preview folder. */
export const filesPath = (sectionId) => path.join(SECTIONS[sectionId].path.slice(1), 'files')
export const loadLibrary = (file = LIBRARY) => JSON.parse(fs.readFileSync(file, 'utf8'))
export const emptyLibrary = () => ({ version: 1, coloringPages: [], lessons: [] })

/* ---------- private details that may never be public ---------- */

const PRIVATE_PATTERNS = [
  [/\b(?:LK[A-Z]|PIN)[-_ ]?\d{3,}/i, 'an internal ID'],
  [/\b(?:LKI|LKD|LKP|LKS|LKE|LKC|PIN)-/, 'an internal ID prefix'],
  [/\b(?:drawn|illustrated|painted|created|designed|artwork|art|illustrations?) by\b/i, 'a creator credit'],
  [/\b(?:copyright|licen[cs]e[ds]?|all rights|usage rights|rights (?:holder|status|agreement)|work for hire|assignment of rights)\b|©/i, 'rights details'],
  [/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i, 'an email address'],
  [/\/Users\/|\/home\/|file:\/\//, 'a path on a private computer'],
]
export function privateDetail(text) {
  const hit = PRIVATE_PATTERNS.find(([re]) => re.test(text))
  return hit ? hit[1] : null
}

/** Looks inside a file too: names and IDs can hide in PDF, image or SVG metadata. */
export function privateDetailInFile(buffer, name) {
  // Only IDs and paths are searched for in binary files; ordinary words would give false alarms.
  const scan = (text) => PRIVATE_PATTERNS.filter(([, what]) => !/creator|rights/.test(what)).find(([re, what]) => (what === 'an internal ID' ? /\b(?:LK[A-Z]|PIN)-\d{3,}/ : what === 'an email address' ? /[A-Za-z0-9._%+-]{3,}@[A-Za-z0-9-]{3,}\.(?:com|net|org|io|co)\b/ : re).test(text))?.[1] || null
  const direct = scan(buffer.toString('latin1'))
  if (direct || !name.endsWith('.pdf')) return direct
  let at = 0
  for (;;) {
    const start = buffer.indexOf('stream', at)
    if (start < 0) return null
    const from = start + (buffer[start + 6] === 13 ? 8 : 7)
    const end = buffer.indexOf('endstream', from)
    if (end < 0) return null
    try {
      const hit = scan(zlib.inflateSync(buffer.subarray(from, end), { finishFlush: zlib.constants.Z_SYNC_FLUSH }).toString('latin1'))
      if (hit) return hit
    } catch { /* not a compressed stream */ }
    at = end + 9
  }
}

/* ---------- text comparison ---------- */

const words = (t) => String(t).toLowerCase().normalize('NFKD').replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean)
const FILLER = new Set(['a', 'an', 'the', 'of', 'to', 'for', 'and', 'with', 'in', 'on', 'free', 'printable', 'printables', 'pdf', 'kid', 'kids', 'child', 'children', 'toddler', 'toddlers', 'preschool', 'cute', 'easy', 'simple', 'step', 'steps', 'by', 'little', 'little', 'adorable', 'fun', 'online', 'game', 'page', 'pages', 'sheet', 'sheets', 'worksheet', 'worksheets'])
const singular = (w) => (w.length > 3 && /[^s]s$/.test(w) ? (w.endsWith('ies') ? `${w.slice(0, -3)}y` : /(ch|sh|x)es$/.test(w) ? w.slice(0, -2) : w.slice(0, -1)) : w)
/** "Cute Kittens Coloring Pages (free)" and "kitten coloring page" are the same search. */
export const searchKey = (phrase) => [...new Set(words(phrase).filter((w) => !FILLER.has(w)).map(singular))].sort().join(' ')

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
/** Pages may share up to this much of their wording (4-word phrases). */
export const MAX_SHARED = 0.2
const pageText = (r) => [r.summary, r.intro, ...(r.facts || []), r.skillNote, ...(r.steps || []).map((s) => s.text), r.mistake?.problem, r.mistake?.fix].filter(Boolean).join(' . ')

/* ---------- the schema ---------- */

const isDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d || '') && !Number.isNaN(Date.parse(d))
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/
const HEX = /^#[0-9a-fA-F]{6}$/
export const IMAGE_LIMIT = 150 * 1024
export const PDF_LIMIT = 1.5 * 1024 * 1024

const COMMON = ['kind', 'slug', 'subject', 'topics', 'search', 'title', 'seoTitle', 'seoDescription', 'categories', 'ages', 'summary', 'intro', 'skillNote', 'related', 'images', 'files', 'created', 'published', 'updated', 'sample']
const KEYS = {
  coloring: [...COMMON, 'facts', 'colorIdeas'],
  lessons: [...COMMON, 'supplies', 'steps', 'mistake', 'newLinesInBlue'],
}
const RELATED = { coloring: ['lesson', 'worksheet', 'game', 'tool', 'book'], lessons: ['coloring', 'worksheet', 'game', 'tool', 'book'] }
const IMAGE_KEYS = ['file', 'width', 'height', 'bytes', 'alt', 'small']
const FILE_KEYS = ['file', 'bytes']

const between = (t, lo, hi) => typeof t === 'string' && t.trim() === t && t.length >= lo && t.length <= hi

/** Every file a record names: [{ file, bytes, kind, width, height }]. */
export function recordFiles(r) {
  const out = []
  const image = (i) => {
    if (!i) return
    out.push({ ...i, kind: 'image' })
    if (i.small) out.push({ ...i.small, kind: 'image' })
  }
  for (const i of Object.values(r.images || {})) image(i)
  for (const s of r.steps || []) image(s.image)
  for (const f of Object.values(r.files || {})) if (f) out.push({ ...f, kind: 'pdf' })
  return out
}

/** Reads width and height from a WebP or JPEG file. */
export function imageSize(b) {
  if (b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP') {
    const type = b.toString('latin1', 12, 16)
    if (type === 'VP8X') return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) }
    if (type === 'VP8 ') return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff }
    if (type === 'VP8L') {
      const n = b.readUInt32LE(21)
      return { width: 1 + (n & 0x3fff), height: 1 + ((n >> 14) & 0x3fff) }
    }
  }
  if (b[0] === 0xff && b[1] === 0xd8) {
    let at = 2
    while (at < b.length - 9) {
      const marker = b[at + 1]
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { width: b.readUInt16BE(at + 7), height: b.readUInt16BE(at + 5) }
      at += 2 + b.readUInt16BE(at + 2)
    }
  }
  return null
}

function walkText(value, visit, at = '') {
  if (typeof value === 'string') visit(value, at)
  else if (Array.isArray(value)) value.forEach((v, i) => walkText(v, visit, `${at}[${i}]`))
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) walkText(v, visit, at ? `${at}.${k}` : k)
}

/**
 * @param library  { coloringPages, lessons }
 * @param options.filesFor  (sectionId) => folder holding that section's files, or null to skip file checks
 * @param options.site      { worksheets, games, tools, books } already published, for uniqueness and links
 */
export function validate(library, { filesFor = null, site = {}, mode = 'published', today = new Date().toISOString().slice(0, 10) } = {}) {
  const errors = []
  const warnings = []
  const preview = mode === 'preview'
  const seen = { slug: new Map(), title: new Map(), seoTitle: new Map(), seoDescription: new Map(), search: new Map(), file: new Map(), content: new Map() }
  const claim = (kind, key, who, say) => {
    if (!key) return
    if (seen[kind].has(key)) say(`same ${kind === 'search' ? 'search subject' : kind} as ${seen[kind].get(key)}`)
    else seen[kind].set(key, who)
  }
  const lower = (t) => String(t || '').trim().toLowerCase()

  // Existing pages claim their titles, descriptions and searches first.
  for (const [type, list] of [['worksheet', site.worksheets || []], ['game', site.games || []]]) {
    for (const p of list) {
      const who = `${type} "${p.title}"`
      for (const [kind, key] of [['title', lower(p.title)], ['seoTitle', lower(p.seoTitle)], ['seoDescription', lower(p.seoDescription || p.description)], ['search', searchKey(p.title)]]) if (key && !seen[kind].has(key)) seen[kind].set(key, who)
    }
  }
  const texts = (site.worksheets || []).map((w) => [`worksheet "${w.title}"`, shingles([w.summary, w.content?.objective, ...(w.content?.instructions || []), ...(w.content?.tips || [])].join(' . ')), true])
  for (const c of CATEGORIES) for (const [id, p] of Object.entries(c.pages || {})) {
    if (!SECTIONS[id]) continue
    const who = `category page ${SECTIONS[id].path}/${c.id}`
    const say = (m) => errors.push(`${who}: ${m}`)
    claim('title', lower(p.title), who, say)
    claim('seoTitle', lower(p.seoTitle), who, say)
    claim('seoDescription', lower(p.seoDescription), who, say)
    claim('search', searchKey(p.title), who, say)
    if (!between(p.seoDescription, 70, 160)) say('seoDescription must be 70–160 characters')
    if ((p.intro || []).join(' ').length < 200) say('needs its own written introduction (200+ characters)')
    texts.push([who, shingles([...p.intro, ...p.ideas.map((i) => i.text)].join(' . ')), false])
  }

  for (const key of Object.keys(library)) if (!['version', 'coloringPages', 'lessons'].includes(key)) errors.push(`library: unknown field "${key}"`)
  const slugs = { coloring: new Set((library.coloringPages || []).map((r) => r.slug)), lessons: new Set((library.lessons || []).map((r) => r.slug)) }

  for (const sectionId of Object.keys(SECTIONS)) {
    const list = library[SECTIONS[sectionId].key]
    if (!Array.isArray(list)) { errors.push(`library: ${SECTIONS[sectionId].key} must be a list`); continue }
    for (const r of list) {
      const who = `${SECTIONS[sectionId].path}/${r.slug || '(no slug)'}`
      const err = (m) => errors.push(`${who}: ${m}`)

      // Private details first: an unknown field is refused, not ignored.
      for (const k of Object.keys(r)) if (!KEYS[sectionId].includes(k)) err(`unknown field "${k}" (only public fields may be here)`)
      walkText(r, (text, at) => { const what = privateDetail(text); if (what) err(`${at} contains ${what}`) })
      if (r.sample && !preview) err('sample artwork can never be in the public library')

      if (r.kind !== (sectionId === 'coloring' ? 'coloring-page' : 'lesson')) err('kind is wrong for this section')
      if (!SLUG.test(r.slug || '') || r.slug.length > 70) err('slug must be lowercase words joined by hyphens (max 70 characters)')
      if (RESERVED_SLUGS.includes(r.slug)) err('slug is reserved (a category address, /cute or a system folder)')
      if (sectionId === 'coloring' && /coloring-pages?$/.test(r.slug || '')) err('slug must not repeat "coloring page"; the address already says it')
      if (sectionId === 'lessons' && !/^how-to-draw-/.test(r.slug || '')) err('lesson slugs start with how-to-draw-')
      claim('slug', `${sectionId}/${r.slug}`, who, err)
      claim('title', lower(r.title), who, err)
      claim('seoTitle', lower(r.seoTitle), who, err)
      claim('seoDescription', lower(r.seoDescription), who, err)
      claim('search', searchKey(r.search || ''), who, err)

      if (!between(r.subject, 2, 40)) err('subject is required')
      if (!Array.isArray(r.topics)) err('topics must be a list')
      if (!between(r.search, 5, 80)) err('search (the one search this page answers) is required')
      else if (!words(r.search).filter((w) => !FILLER.has(w)).every((w) => words(`${r.title} ${r.seoTitle}`).map(singular).includes(singular(w)))) err('the title must contain the words of its search')
      if (!between(r.title, 5, 70)) err('title must be 5–70 characters')
      if (!between(r.seoTitle, 15, 60)) err('seoTitle must be 15–60 characters')
      if (!between(r.seoDescription, 70, 160)) err('seoDescription must be 70–160 characters')
      if (!between(r.summary, 60, 200)) err('summary must be 60–200 characters')
      if (!between(r.intro, 150, 700)) err('intro must be 150–700 characters')
      if (!between(r.skillNote, 60, 400)) err('skillNote must be 60–400 characters')
      if (!(r.categories || []).length) err('at least one category')
      for (const c of r.categories || []) if (!CATEGORIES.some((x) => x.id === c)) err(`unknown category ${c}`)
      if (!(r.ages || []).length) err('at least one age range')
      for (const a of r.ages || []) if (!CREATIVE_AGES.some((x) => x.id === a)) err(`unknown age ${a}`)

      // Dates
      if (!isDate(r.created)) err('created date (YYYY-MM-DD) is required')
      if (!preview && !isDate(r.published)) err('published date (YYYY-MM-DD) is required')
      if (r.published && isDate(r.published) && r.published > today) err('published is in the future')
      if (r.updated && (!isDate(r.updated) || r.updated > today)) err('updated must be a date that is not in the future')

      // Links to other pages
      for (const [k, v] of Object.entries(r.related || {})) {
        if (!RELATED[sectionId].includes(k)) { err(`unknown related field "${k}"`); continue }
        if (!v) continue
        const pool = k === 'lesson' ? slugs.lessons : k === 'coloring' ? slugs.coloring : null
        const known = pool ? pool.has(v)
          : k === 'worksheet' ? !site.worksheets || site.worksheets.some((x) => x.slug === v)
          : k === 'game' ? !site.games || site.games.some((x) => x.slug === v)
          : k === 'tool' ? !site.tools || site.tools.some((x) => x.slug === v)
          : !site.books || site.books.some((x) => x.id === v)
        if (!known) (preview && pool ? warnings : errors).push(`${who}: related.${k} "${v}" is not published`)
      }

      // Section-specific content
      const imageNeeds = sectionId === 'coloring' ? ['line', 'share'] : ['finished', 'sheet', 'share']
      if (sectionId === 'coloring') {
        const ideas = r.colorIdeas || []
        if ((r.facts || []).length + ideas.length < 3) err('needs at least 3 facts or color ideas')
        for (const f of r.facts || []) if (!between(f, 30, 220)) err('each fact must be 30–220 characters')
        for (const c of ideas) {
          for (const k of Object.keys(c)) if (!['name', 'colors'].includes(k)) err(`unknown colorIdeas field "${k}"`)
          if (!between(c.name, 3, 40) || !Array.isArray(c.colors) || c.colors.length < 2 || c.colors.length > 5 || !c.colors.every((x) => HEX.test(x))) err('each color idea needs a name and 2–5 colors like #F59E42')
        }
        for (const k of ['letter', 'a4']) if (!r.files?.[k]) err(`files.${k} (printable PDF) is missing`)
      } else {
        const steps = r.steps || []
        if (steps.length < 4 || steps.length > 8) err('a lesson has 4 to 8 steps')
        const said = new Set()
        steps.forEach((s, i) => {
          for (const k of Object.keys(s)) if (!['text', 'alt', 'image'].includes(k)) err(`unknown field "${k}" in step ${i + 1}`)
          if (!between(s.text, 15, 200)) err(`step ${i + 1}: one instruction of 15–200 characters`)
          if (!s.image) err(`step ${i + 1}: picture is missing`)
          for (const t of [s.text, s.image?.alt]) {
            if (said.has(lower(t))) err(`step ${i + 1}: repeats the words of another step`)
            said.add(lower(t))
          }
        })
        if (!(r.supplies || []).length) err('supplies are required')
        if (!between(r.mistake?.problem, 10, 120) || !between(r.mistake?.fix, 20, 240)) err('mistake needs a problem (10–120) and a fix (20–240 characters)')
        for (const k of ['sheetLetter', 'sheetA4']) if (!r.files?.[k]) err(`files.${k} (practice sheet PDF) is missing`)
      }
      for (const k of imageNeeds) if (!r.images?.[k]) err(`images.${k} is missing`)
      for (const [k, i] of [...Object.entries(r.images || {}), ...(r.steps || []).map((s, n) => [`step ${n + 1}`, s.image])]) {
        if (!i) continue
        if (!['line', 'color', 'finished', 'sheet', 'share'].includes(k) && !k.startsWith('step ')) err(`unknown images field "${k}"`)
        for (const f of Object.keys(i)) if (!IMAGE_KEYS.includes(f)) err(`unknown field "${f}" in images.${k}`)
        if (!between(i.alt, 25, 180)) err(`images.${k}: alt text must be 25–180 characters`)
        else if (/^(image|picture|photo) of/i.test(i.alt)) err(`images.${k}: alt text should say what is seen, without "picture of"`)
        if (!(i.width > 0 && i.height > 0)) err(`images.${k}: width and height are required`)
      }
      const alts = [...Object.values(r.images || {}), ...(r.steps || []).map((s) => s.image)].filter(Boolean).map((i) => lower(i.alt))
      if (new Set(alts).size !== alts.length) err('two pictures have the same alt text')

      // Files
      const stem = r.slug || ''
      for (const f of recordFiles(r)) {
        for (const k of Object.keys(f)) if (![...IMAGE_KEYS, ...FILE_KEYS, 'kind'].includes(k)) err(`unknown file field "${k}"`)
        const okName = SLUG.test(String(f.file).replace(/\.[a-z0-9]+$/, '')) && /\.(webp|jpg|pdf)$/.test(f.file)
        if (!okName || !String(f.file).startsWith(stem)) { err(`file name "${f.file}" must be descriptive: ${stem}-….webp, .jpg or .pdf`); continue }
        if (f.kind === 'image' && !/\.(webp|jpg)$/.test(f.file)) err(`${f.file} is not a picture`)
        if (f.kind === 'pdf' && !f.file.endsWith('.pdf')) err(`${f.file} is not a PDF`)
        claim('file', `${sectionId}/${f.file}`, who, err)
        if (f.kind === 'image' && f.bytes > IMAGE_LIMIT) err(`${f.file} is ${Math.round(f.bytes / 1024)} KB; pictures stay under ${IMAGE_LIMIT / 1024} KB`)
        if (f.kind === 'pdf' && f.bytes > PDF_LIMIT) err(`${f.file} is larger than ${PDF_LIMIT / 1024 / 1024} MB`)
        if (!filesFor) continue
        const full = path.join(filesFor(sectionId), f.file)
        if (!fs.existsSync(full)) { err(`missing file ${f.file}`); continue }
        const data = fs.readFileSync(full)
        if (data.length !== f.bytes) err(`${f.file} is ${data.length} bytes, the record says ${f.bytes}`)
        if (f.kind === 'image') {
          const size = imageSize(data)
          if (!size) err(`${f.file} is not a readable WebP or JPEG`)
          else if (size.width !== f.width || size.height !== f.height) err(`${f.file} is ${size.width} × ${size.height}, the record says ${f.width} × ${f.height}`)
        } else if (data.toString('latin1', 0, 5) !== '%PDF-') err(`${f.file} is not a PDF`)
        const what = privateDetailInFile(data, f.file)
        if (what) err(`${f.file} contains ${what}`)
        if (f.kind === 'image') claim('content', crypto.createHash('sha256').update(data).digest('hex'), `${who} (${f.file})`, (m) => err(`${f.file}: ${m.replace('content', 'picture')}`))
      }
      texts.push([who, shingles(pageText(r)), false])
    }
  }

  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      if (texts[i][2] && texts[j][2]) continue // two worksheets: checked by the worksheet rules
      const sim = jaccard(texts[i][1], texts[j][1])
      if (sim > MAX_SHARED) errors.push(`${texts[i][0]} and ${texts[j][0]}: text is too similar (${Math.round(sim * 100)}% shared phrases); write each page for itself`)
    }
  }
  return { errors, warnings }
}

/** Published worksheets, games, tools and books, for uniqueness and links. */
export async function loadSite() {
  const worksheets = JSON.parse(fs.readFileSync(path.join(root, 'content/worksheets/library.json'), 'utf8')).worksheets.filter((w) => w.status === 'published')
  const { games } = await loadModule('lib/games.js')
  const { visibleBooks } = await loadModule('lib/products.js')
  const registry = fs.readFileSync(path.join(root, 'lib/teacher-tools/registry.js'), 'utf8')
  const tools = [...registry.matchAll(/slug: '([a-z0-9-]+)',[\s\S]{0,120}?status: '(\w+)'/g)].filter((m) => m[2] === 'live').map((m) => ({ slug: m[1] }))
  return { worksheets, games: games.filter((g) => g.status === 'published'), tools, books: visibleBooks }
}
