#!/usr/bin/env node
/**
 * Game pre-flight check:  npm run check:game -- <slug>
 * ---------------------------------------------------------------------------
 * Checks one game's catalog entry and files against the integration rules and
 * the privacy / child-safety rules in docs/adding-games.md, before you preview
 * or publish it. It reads files only; it changes nothing and sends nothing anywhere.
 *
 *   ERROR    must be fixed before publishing (the script exits with code 1)
 *   REVIEW   check by hand: often fine (e.g. a URL inside a library's comments)
 *   OK       passed
 *
 * It is a helper, not a guarantee: always complete the manual checklist too
 * (docs/game-release-checklist.md).
 */
import fs from 'node:fs'
import path from 'node:path'
import { check as checkAudio } from './games/audio.mjs'

const root = process.cwd()
const slug = process.argv[2]
const results = []
const error = (msg) => results.push(['ERROR ', msg])
const review = (msg) => results.push(['REVIEW', msg])
const ok = (msg) => results.push(['OK    ', msg])

if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error('Usage: npm run check:game -- <slug>   (lowercase letters, numbers and hyphens)')
  process.exit(1)
}

// ---------------------------------------------------------------------------
// Catalog entry
// ---------------------------------------------------------------------------
const catalogSource = fs.readFileSync(path.join(root, 'lib', 'games.js'), 'utf8')
const { games, gameCategories } = await import(`data:text/javascript,${encodeURIComponent(catalogSource)}`)
const game = games.find((g) => g.slug === slug)
const runtime = game?.runtime || 'module'
const sourceDir = path.join(root, 'games', slug)
const publicDir = path.join(root, 'public', 'games', slug)

if (!game) {
  error(`No entry with slug '${slug}' in lib/games.js.`)
} else {
  const required = ['title', 'description', 'category', 'ageRange', 'thumbnail', 'status', 'controls', 'howToPlay', 'parentTips', 'learningObjectives']
  const missing = required.filter((f) => game[f] === undefined || game[f] === '' || (Array.isArray(game[f]) && game[f].length === 0))
  if (missing.length) error(`Catalog entry is missing: ${missing.join(', ')}.`)
  else ok('Catalog entry has every required field.')
  if (game.category && !gameCategories.some((c) => c.id === game.category)) error(`Unknown category '${game.category}'.`)
  if (game.status === 'published') ok("Status is 'published' (live after the next build and deploy).")
  else ok(`Status is '${game.status}': visible only in npm run dev.`)
  if (game.thumbnail !== `/games/${slug}/thumbnail.webp`) review(`Thumbnail path is '${game.thumbnail}'; the convention is '/games/${slug}/thumbnail.webp'.`)
}

// ---------------------------------------------------------------------------
// Files
// ---------------------------------------------------------------------------
const exists = (file) => fs.existsSync(file) && fs.statSync(file).isFile()

if (runtime === 'iframe') {
  const entry = path.join(publicDir, game?.entry || 'index.html')
  if (exists(entry)) ok(`Standalone entry found: public/games/${slug}/${game?.entry || 'index.html'}`)
  else error(`Standalone entry not found: public/games/${slug}/${game?.entry || 'index.html'}`)
  if (fs.existsSync(sourceDir)) review(`games/${slug}/ exists but runtime is 'iframe'; only public/games/${slug}/ is used.`)
} else {
  const index = ['index.jsx', 'index.js'].map((f) => path.join(sourceDir, f)).find(exists)
  if (index) ok(`Entry found: games/${slug}/${path.basename(index)}`)
  else error(`Entry not found: games/${slug}/index.jsx or index.js`)
  if (index) {
    const src = fs.readFileSync(index, 'utf8')
    if (!/export\s+default|export\s+(function|const|let)\s+mount\b|export\s*\{[^}]*\bmount\b/.test(src))
      error(`games/${slug}/${path.basename(index)} must default-export a React component or export a mount() function.`)
    if (index.endsWith('.jsx') && !/^\s*['"]use client['"]/.test(src)) error(`games/${slug}/index.jsx must start with 'use client'.`)
  }
}

// Thumbnail: exists, 16:10, reasonable size
function imageSize(file) {
  const b = fs.readFileSync(file)
  if (b.toString('ascii', 1, 4) === 'PNG') return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const kind = b.toString('ascii', 12, 16)
    if (kind === 'VP8X') return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) }
    if (kind === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff }
    if (kind === 'VP8L') {
      const bits = b.readUInt32LE(21)
      return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 }
    }
  }
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2
    while (i < b.length) {
      if (b[i] !== 0xff) return null
      const marker = b[i + 1]
      const len = b.readUInt16BE(i + 2)
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5) }
      i += 2 + len
    }
  }
  return null
}

const thumb = game?.thumbnail ? path.join(root, 'public', ...game.thumbnail.split('/').filter(Boolean)) : path.join(publicDir, 'thumbnail.webp')
if (!exists(thumb)) {
  error(`Thumbnail not found: ${path.relative(root, thumb)}`)
} else {
  const size = imageSize(thumb)
  const kb = Math.round(fs.statSync(thumb).size / 1024)
  if (!size) review('Thumbnail format not recognized; use WebP, PNG or JPEG.')
  else if (Math.abs(size.w / size.h - 1.6) > 0.02) error(`Thumbnail is ${size.w} × ${size.h}; it must be 16:10 (recommended 1200 × 750).`)
  else if (size.w < 800) review(`Thumbnail is ${size.w} × ${size.h}; 1200 × 750 is recommended for sharp cards and sharing.`)
  else ok(`Thumbnail is ${size.w} × ${size.h} (16:10).`)
  if (kb > 300) review(`Thumbnail is ${kb} KB; aim for under about 150 KB.`)
}

// ---------------------------------------------------------------------------
// Code and content scan (privacy / child safety)
// ---------------------------------------------------------------------------
const TEXT = /\.(m?jsx?|cjs|tsx?|html?|css|json|svg|txt|xml)$/i
function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else out.push(full)
  }
  return out
}
const files = [...walk(sourceDir), ...walk(publicDir)]
const totalBytes = files.reduce((sum, f) => sum + fs.statSync(f).size, 0)
const mb = (totalBytes / 1024 / 1024).toFixed(1)
if (totalBytes > 15 * 1024 * 1024) error(`Game files total ${mb} MB; too large for young children's devices. Aim for under about 3 MB.`)
else if (totalBytes > 5 * 1024 * 1024) review(`Game files total ${mb} MB; aim for under about 3 MB.`)
else ok(`Game files total ${mb} MB.`)

const blocked = runtime === 'iframe' // iframe games are sandboxed: storage and outside requests fail
const rules = [
  { re: /google-analytics\.com|googletagmanager\.com|gtag\(|doubleclick\.net|googlesyndication|adsbygoogle|connect\.facebook\.net|fbq\(|hotjar|mixpanel|segment\.(io|com)|amplitude|appsflyer|adjust\.com|applovin|unityads|ironsrc|admob|firebase-analytics|firebaseanalytics|clarity\.ms|sentry\.io|bugsnag|logrocket|posthog/i,
    level: 'error', msg: 'analytics, ads or tracking code (not allowed in children\'s games)' },
  { re: /getUserMedia|mediaDevices|navigator\.geolocation|webkitSpeechRecognition|SpeechRecognition\b/, level: 'error', msg: 'camera, microphone, speech or location access (not allowed)' },
  { re: /\blocalStorage\b|\bsessionStorage\b|\bindexedDB\b|document\.cookie|caches\.open|navigator\.storage/,
    level: blocked ? 'review' : 'error',
    msg: blocked ? 'browser storage (blocked in the sandbox: make sure the game still works without it)' : 'browser storage / cookies (needs a privacy review first)' },
  { re: /\bWebSocket\s*\(|\bEventSource\s*\(|navigator\.sendBeacon|RTCPeerConnection/, level: 'error', msg: 'network connection or data sending (not allowed)' },
  { re: /\bwindow\.open\s*\(|target\s*=\s*["']_blank/, level: 'review', msg: 'opens new windows or tabs (no links out of the game)' },
  { re: /<input\b(?![^>]*type\s*=\s*["']?(button|range|checkbox|radio|hidden))|<textarea\b|<form\b|contenteditable/i, level: 'review', msg: 'text input or forms (children must not type personal information)' },
  { re: /https?:\/\/(?!www\.w3\.org\/|localhost|127\.0\.0\.1|schema\.org|ns\.adobe\.com|purl\.org|creativecommons\.org)[^\s"'`)<>]+/i,
    level: 'review', msg: 'address of another website (all files must be hosted locally; links inside license comments are fine)' },
  { re: /\bfetch\s*\(\s*["'`]\/\/|\bimport\s*\(\s*["'`]https?:/, level: 'error', msg: 'loads code or data from another website' },
  ...(blocked
    ? [{ re: /(?:src|href)\s*=\s*["']\/(?!\/|games\/)/i, level: 'review', msg: 'root-relative path; standalone games should use relative paths (./file)' }]
    : [{ re: /\beval\s*\(|new\s+Function\s*\(/, level: 'review', msg: 'eval / new Function (blocked on game pages; use runtime \'iframe\' if the engine needs it)' }]),
]

const findings = new Map()
for (const file of files.filter((f) => TEXT.test(f))) {
  const lines = fs.readFileSync(file, 'utf8').split('\n')
  lines.forEach((line, i) => {
    for (const rule of rules) {
      const match = line.match(rule.re)
      if (!match) continue
      const key = `${rule.level}|${rule.msg}`
      if (!findings.has(key)) findings.set(key, [])
      const list = findings.get(key)
      if (list.length < 5) list.push(`${path.relative(root, file)}:${i + 1}  ${match[0].slice(0, 80)}`)
      else if (list.length === 5) list.push('…more')
    }
  })
}
for (const [key, where] of findings) {
  const [level, msg] = key.split('|')
  ;(level === 'error' ? error : review)(`Found ${msg}:\n           ${where.join('\n           ')}`)
}
if (!findings.size) ok('No tracking, storage, device access, outside addresses or text input found in the code.')

// ---------------------------------------------------------------------------
// Narration (docs/game-audio.md): the same check that runs before every build
// ---------------------------------------------------------------------------
const audio = await checkAudio({ base: root, only: slug })
audio.errors.forEach((e) => error(`Audio: ${e}`))
if (audio.waiting.includes(slug)) review('Audio: this version was live before the audio rule. Its next version needs approved recordings.')
else if (audio.approved.includes(slug)) ok('Audio: exactly the approved version, with every recording.')
else if (!audio.errors.length) review('Audio: private preview only. Approvals are still needed.')

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
console.log(`\nGame check: ${slug} (${runtime === 'iframe' ? 'standalone HTML5, sandboxed iframe' : 'module'})\n`)
for (const [level, msg] of results) console.log(`  ${level}  ${msg}`)
const errors = results.filter(([level]) => level.startsWith('ERROR')).length
const reviews = results.filter(([level]) => level.startsWith('REVIEW')).length
console.log(`\n${errors} error(s), ${reviews} item(s) to review. Also complete docs/game-release-checklist.md.\n`)
process.exit(errors ? 1 : 0)
