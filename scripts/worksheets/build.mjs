#!/usr/bin/env node
/**
 * Makes the Worksheet Library files: a color and/or black-and-white PDF and a
 * WebP preview for every published worksheet in content/worksheets/library.json,
 * rendered in headless Chrome with the website's own worksheet engine.
 *
 *   npm run worksheets:build            build what is missing or out of date
 *   npm run worksheets:build -- --force rebuild everything
 *   npm run worksheets:build -- --verify re-render and report any worksheet whose
 *                                        pages changed (engine drift); writes nothing
 *
 * Needs Google Chrome (CHROME_PATH to override). Runs locally or in the private
 * Worksheet Factory; never on Vercel. No network access besides localhost.
 */
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { FILES_DIR, fileNames, loadLibrary, OUTPUTS, recipeHash, RENDER_VERSION, root, STARTS, startsOf, validate, versionOf } from './validate.mjs'

const args = process.argv.slice(2)
const FORCE = args.includes('--force')
const VERIFY = args.includes('--verify')
const PRINT_NOTES = /^Print two-sided/
const PREVIEW_WIDTH = 720

const library = loadLibrary()
const errors = validate(library)
if (errors.length) {
  console.error(`Fix the library first:\n  ${errors.join('\n  ')}`)
  process.exit(1)
}
const outputs = fs.existsSync(OUTPUTS) ? JSON.parse(fs.readFileSync(OUTPUTS, 'utf8')) : {}
fs.writeFileSync(STARTS, startsOf(library))
const todo = library.worksheets.filter((w) => VERIFY || FORCE || !outputs[w.id] || outputs[w.id].recipeHash !== recipeHash(w) || Object.values(fileNames(w)).filter(Boolean).some((f) => !fs.existsSync(path.join(FILES_DIR, f))))
if (!todo.length) {
  console.log('Worksheet Library files are up to date.')
  process.exit(0)
}

// 1. Bundle the harness with the website's code.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lka-worksheets-'))
const { build } = await import('esbuild')
await build({ entryPoints: [path.join(root, 'scripts/worksheets/harness.jsx')], bundle: true, format: 'iife', jsx: 'automatic', outfile: path.join(tmp, 'harness.js'), logLevel: 'error', define: { 'process.env.NODE_ENV': '"production"' }, minify: true })
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:"Fredoka";font-weight:600;src:url("/teacher-tools/fonts/Fredoka-SemiBold.woff2")}
@font-face{font-family:"LKA Classroom";font-weight:400;src:url("/teacher-tools/fonts/LKAClassroom-Regular.woff2")}
@font-face{font-family:"LKA Classroom";font-weight:700;src:url("/teacher-tools/fonts/LKAClassroom-Bold.woff2")}
body{margin:0;background:#fff}.page svg{display:block;width:612px;height:auto;margin:0 0 8px}
</style></head><body><div id="pages"></div><script src="/harness.js"></script></body></html>`

// 2. Serve it on localhost (fonts come from public/teacher-tools/fonts, as on the website).
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0])
  if (url === '/') return res.writeHead(200, { 'Content-Type': 'text/html' }).end(html)
  if (url === '/harness.js') return res.writeHead(200, { 'Content-Type': 'text/javascript' }).end(fs.readFileSync(path.join(tmp, 'harness.js')))
  const file = path.join(root, 'public', url)
  if (url.startsWith('/teacher-tools/fonts/') && !url.includes('..') && fs.existsSync(file)) return res.writeHead(200).end(fs.readFileSync(file))
  res.writeHead(404).end()
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const base = `http://127.0.0.1:${server.address().port}/`

// 3. Headless Chrome over the DevTools protocol (no extra packages).
const chromePath = process.env.CHROME_PATH || (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome')
const profile = path.join(tmp, 'profile')
const chrome = spawn(chromePath, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars', '--disable-extensions', ...(process.env.CI ? ['--no-sandbox'] : []), 'about:blank'], { stdio: 'ignore' })
const portFile = path.join(profile, 'DevToolsActivePort')
for (let i = 0; i < 200 && !fs.existsSync(portFile); i++) await new Promise((r) => setTimeout(r, 50))
const [port, wsPath] = fs.readFileSync(portFile, 'utf8').trim().split('\n')
const ws = new WebSocket(`ws://127.0.0.1:${port}${wsPath}`)
await new Promise((r, j) => ((ws.onopen = r), (ws.onerror = j)))
let nextId = 1
const pending = new Map()
ws.onmessage = (e) => {
  const m = JSON.parse(e.data)
  if (m.id && pending.has(m.id)) {
    const { resolve, reject } = pending.get(m.id)
    pending.delete(m.id)
    m.error ? reject(new Error(m.error.message)) : resolve(m.result)
  }
}
const send = (method, params = {}, sessionId) =>
  new Promise((resolve, reject) => {
    const id = nextId++
    pending.set(id, { resolve, reject })
    ws.send(JSON.stringify({ id, method, params, sessionId }))
  })
const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
const page = (method, params) => send(method, params, sessionId)
const evaluate = async (expression) => {
  const r = await page('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text)
  return r.result.value
}
await page('Emulation.setDeviceMetricsOverride', { width: 640, height: 900, deviceScaleFactor: 1, mobile: false })
await page('Page.navigate', { url: base })
for (let i = 0; i < 200 && !(await evaluate('window.__ready === true').catch(() => false)); i++) await new Promise((r) => setTimeout(r, 50))

// 4. Render each worksheet.
fs.mkdirSync(FILES_DIR, { recursive: true })
let failed = 0
const drift = []
for (const w of todo) {
  try {
    const names = fileNames(w)
    const entry = { recipeHash: recipeHash(w), renderVersion: RENDER_VERSION, version: versionOf(w), pages: 0, markupHash: {}, files: {} }
    const rendered = []
    for (const mode of ['color', 'bw']) {
      if (!names[mode]) continue
      const r = await evaluate(`window.__render(${JSON.stringify(w.tool)}, ${JSON.stringify(w.options)}, ${JSON.stringify(mode)})`)
      // Printing advice (such as two-sided flashcards) is expected; any other warning means the page is not right.
      const problems = (r.warnings || []).filter((m) => !PRINT_NOTES.test(m))
      if (problems.length) throw new Error(`generator warnings: ${problems.join(' ')}`)
      entry.pages = r.pages
      entry.markupHash[mode] = r.markupHash
      const item = { mode, pdf: Buffer.from(r.pdf, 'base64') }
      // Preview: the first page of the color version (or black and white if that is the only one).
      if (!VERIFY && (mode === 'color' || !names.color)) {
        const shot = await page('Page.captureScreenshot', { format: 'webp', quality: 80, captureBeyondViewport: true, clip: { ...r.clip, scale: PREVIEW_WIDTH / r.clip.width } })
        item.preview = { img: Buffer.from(shot.data, 'base64'), height: Math.round((PREVIEW_WIDTH * r.clip.height) / r.clip.width) }
      }
      rendered.push(item)
    }
    const before = outputs[w.id]
    const changed = before && Object.keys(entry.markupHash).some((m) => before.markupHash?.[m] !== entry.markupHash[m])
    if (VERIFY) {
      if (changed) drift.push(w.id)
      continue
    }
    // A published worksheet only changes on purpose: as a new version with a dated note.
    if (changed && entry.version <= (before.version || 1)) {
      throw new Error(`its pages would change, but it is still version ${entry.version}. Published worksheets are locked: if this correction is intended, raise "version" and add a "changes" note; otherwise pin options.assets to the library version it was made with.`)
    }
    // Unchanged pages: keep the published files byte for byte (a PDF embeds its creation time).
    const haveFiles = before && Object.values(before.files || {}).every((f) => fs.existsSync(path.join(FILES_DIR, f.file))) && before.preview && fs.existsSync(path.join(FILES_DIR, before.preview.file))
    if (!changed && haveFiles && Object.keys(before.files).length === rendered.length) {
      outputs[w.id] = { ...entry, files: before.files, preview: before.preview }
      console.log(`${w.id} ${w.slug}: unchanged (files kept)`)
      continue
    }
    for (const item of rendered) {
      fs.writeFileSync(path.join(FILES_DIR, names[item.mode]), item.pdf)
      entry.files[item.mode] = { file: names[item.mode], bytes: item.pdf.length }
      if (item.preview) {
        fs.writeFileSync(path.join(FILES_DIR, names.preview), item.preview.img)
        entry.preview = { file: names.preview, width: PREVIEW_WIDTH, height: item.preview.height, bytes: item.preview.img.length }
      }
    }
    outputs[w.id] = entry
    console.log(`${w.id} ${w.slug}: ${entry.pages} page${entry.pages === 1 ? '' : 's'}, ${Object.values(entry.files).map((f) => `${Math.round(f.bytes / 1024)} KB`).join(' + ')} PDF, ${Math.round(entry.preview.bytes / 1024)} KB preview`)
  } catch (error) {
    failed++
    console.error(`${w.id} failed: ${error.message}`)
  }
}

ws.close()
server.close()
await new Promise((resolve) => { chrome.once('exit', resolve); chrome.kill(); setTimeout(resolve, 5000) })
fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })

if (VERIFY) {
  console.log(drift.length ? `Pages changed since they were built: ${drift.join(', ')}` : 'No changes: every worksheet renders exactly as published.')
  process.exit(drift.length ? 2 : 0)
}

// 5. Record outputs (sorted, no timestamps) and remove files that belong to no worksheet.
const ids = new Set(library.worksheets.map((w) => w.id))
const sorted = Object.fromEntries(Object.keys(outputs).filter((id) => ids.has(id)).sort().map((id) => [id, outputs[id]]))
fs.writeFileSync(OUTPUTS, JSON.stringify(sorted, null, 2) + '\n')
const keep = new Set(library.worksheets.flatMap((w) => Object.values(fileNames(w)).filter(Boolean)))
for (const f of fs.readdirSync(FILES_DIR)) if (!f.startsWith('.') && !keep.has(f)) fs.rmSync(path.join(FILES_DIR, f))
if (failed) process.exit(1)
