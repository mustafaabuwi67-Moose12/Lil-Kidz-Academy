#!/usr/bin/env node
/**
 * Builds the shared learning-asset library for the website:
 *   node scripts/build-learning-assets.mjs           (write)
 *   node scripts/build-learning-assets.mjs --check   (fail if out of date or invalid)
 *
 * Source of truth: learning-assets/manifest.json + learning-assets/illustrations/*.svg
 * (portable: the Game Factory and future products can use the same files).
 * Output: lib/learning-assets/illustrations.generated.js with two versions of
 * every illustration, inline-ready (no external files, no network):
 *   color  full color
 *   bw     black-and-white line art for printing and coloring in
 *
 * Elements carry a role class used for the black-and-white version:
 *   f fill+outline -> white fill   s shading -> removed   h highlight -> removed
 *   k ink detail   -> black        g eye glint -> kept    l ink line -> black
 *   v color line   -> black line   c cheek -> removed     p pattern -> outlined
 *   t inner color of a two-layer tube (stems, handles) -> white
 * Also validates the learning metadata (letters, sounds, categories).
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const dir = path.join(root, 'learning-assets')
const out = path.join(root, 'lib', 'learning-assets', 'illustrations.generated.js')
const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'))
const INK = '#1B2559'
const BLACK = '#111111'
const errors = []

function inner(svg) {
  const m = svg.match(/<svg[^>]*>([\s\S]*)<\/svg>/)
  if (!m) throw new Error('not an svg')
  return m[1].replace(/\s*\n\s*/g, '')
}
const rootAttrs = (svg) => (svg.match(/<svg([^>]*)>/) || [, ''])[1]

function setAttr(tag, name, value) {
  const re = new RegExp(`\\s${name}="[^"]*"`)
  if (value === null) return tag.replace(re, '')
  return re.test(tag) ? tag.replace(re, ` ${name}="${value}"`) : tag.replace(/\s*(\/?)>$/, ` ${name}="${value}"$1>`)
}

function variant(body, mode, id) {
  return body.replace(/<(\w+)([^>]*?)(\/?)>/g, (tag, name, attrs, selfClose) => {
    const role = (attrs.match(/\sclass="([a-z])"/) || [])[1]
    let t = tag.replace(/\sclass="[a-z]"/, '')
    if (name === 'g' || name === 'svg' || !role) {
      if (name !== 'g' && name !== 'svg' && !/^\//.test(name)) errors.push(`${id}: <${name}> has no role class`)
      return t
    }
    if (mode === 'color') return t
    switch (role) {
      case 's': case 'h': case 'c':
        return selfClose ? '' : t.replace(/<\w+/, '<g') // (only self-closing shapes are used)
      case 'f':
        t = /fill="none"/.test(t) ? t : setAttr(t, 'fill', '#FFFFFF')
        return t.replaceAll(INK, BLACK)
      case 'k': case 'l':
        return t.replaceAll(INK, BLACK)
      case 'g':
        return t
      case 'v':
        return setAttr(t, 'stroke', BLACK)
      case 't':
        return setAttr(t, 'stroke', '#FFFFFF')
      case 'p':
        return setAttr(setAttr(setAttr(t, 'fill', '#FFFFFF'), 'stroke', BLACK), 'stroke-width', '3')
      default:
        errors.push(`${id}: unknown role '${role}'`)
        return t
    }
  })
}

// Library versions: every asset says when it was added; "history" keeps earlier metadata so
// worksheets pinned to an older version reproduce exactly (see lib/teacher-tools/assets.js).
const VERSIONS = (manifest.versions || []).map((v) => v.version)
const vnum = (v) => v.split('.').reduce((n, p) => n * 1000 + Number(p), 0)
if (!VERSIONS.includes(manifest.version)) errors.push(`manifest.version ${manifest.version} must be listed in versions`)
if (VERSIONS.some((v, i) => i && vnum(v) <= vnum(VERSIONS[i - 1]))) errors.push('versions must be in increasing order')
const SPELLING = new Set([null, 'cvc', 'three-letter'])

const ids = new Set()
const items = {}
for (const a of manifest.assets) {
  if (ids.has(a.id)) errors.push(`duplicate id ${a.id}`)
  ids.add(a.id)
  if (!/^[a-z0-9-]+$/.test(a.id)) errors.push(`${a.id}: id must be lowercase letters, numbers and hyphens`)
  if (a.word && a.beginningLetter !== a.word[0].toUpperCase()) errors.push(`${a.id}: beginningLetter ${a.beginningLetter} does not match '${a.word}'`)
  for (const c of a.categories) if (!manifest.categories.includes(c)) errors.push(`${a.id}: unknown category ${c}`)
  if (a.blend && !a.word.startsWith(a.blend)) errors.push(`${a.id}: blend '${a.blend}' does not start '${a.word}'`)
  if (a.blend && a.usableFor.includes('beginning-sound')) errors.push(`${a.id}: blends are not used for single-sound beginning-sound tasks`)
  if (!VERSIONS.includes(a.added)) errors.push(`${a.id}: added must be one of the library versions`)
  for (const h of a.history || []) if (!VERSIONS.includes(h.until) || vnum(h.until) <= vnum(a.added)) errors.push(`${a.id}: history "until" must be a later library version`)
  // CVC means three sounds: consonant, short vowel, consonant. Three-letter words like box and six
  // have four sounds (x = /ks/) and are marked "three-letter" instead.
  if (!SPELLING.has(a.spellingPattern ?? null)) errors.push(`${a.id}: spellingPattern must be cvc, three-letter or null`)
  if (a.spellingPattern === 'cvc' && !/^[b-df-hj-np-tv-z][aeiou][b-df-hj-np-tvz]$/.test(a.word)) errors.push(`${a.id}: "${a.word}" is not a three-sound CVC word`)
  if (a.usableFor.includes('cvc') && a.spellingPattern !== 'cvc') errors.push(`${a.id}: only three-sound CVC words can be used for CVC activities`)
  const file = path.join(dir, a.file)
  if (!fs.existsSync(file)) {
    errors.push(`${a.id}: missing ${a.file}`)
    continue
  }
  const svg = fs.readFileSync(file, 'utf8')
  if (/<(image|script|foreignObject|use)\b|href=|url\(/i.test(svg)) errors.push(`${a.id}: external references, scripts or <use> are not allowed`)
  const body = inner(svg)
  const attrs = rootAttrs(svg)
  const common = /stroke-linejoin="round"/.test(attrs) ? '<g stroke-linejoin="round" stroke-linecap="round">' : '<g>'
  items[a.id] = {
    color: common + variant(body, 'color', a.id) + '</g>',
    bw: common + variant(body, 'bw', a.id) + '</g>',
  }
}

if (errors.length) {
  console.error('Learning assets are invalid:\n  ' + errors.join('\n  '))
  process.exit(1)
}

const meta = manifest.assets.map(({ file, ...rest }) => rest)
const js = `// GENERATED by scripts/build-learning-assets.mjs from learning-assets/. Do not edit.
export const ASSET_LIBRARY_VERSION = ${JSON.stringify(manifest.version)}
export const ASSET_VIEWBOX = ${JSON.stringify(manifest.viewBox)}
export const ASSET_PROVENANCE = ${JSON.stringify(manifest.provenanceDefault, null, 2)}
export const ASSET_VERSIONS = ${JSON.stringify(VERSIONS)}
export const assets = ${JSON.stringify(meta, null, 2)}
export const artwork = ${JSON.stringify(items, null, 2)}
`
if (process.argv.includes('--check')) {
  const current = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : ''
  if (current !== js) {
    console.error('lib/learning-assets/illustrations.generated.js is out of date: run node scripts/build-learning-assets.mjs')
    process.exit(1)
  }
  console.log(`Learning assets OK (${meta.length} illustrations).`)
} else {
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, js)
  console.log(`Wrote ${path.relative(root, out)} (${meta.length} illustrations).`)
}
