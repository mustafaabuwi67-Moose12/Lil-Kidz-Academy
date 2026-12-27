/**
 * Draws pages in headless Chrome: PDFs (vector) and WebP or JPEG pictures.
 * Uses the worksheet library's Chrome starter. Nothing is loaded from the network.
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { launchChrome } from '../worksheets/chrome.mjs'
import { root } from './validate.mjs'

const font = (file) => fs.readFileSync(path.join(root, 'public/teacher-tools/fonts', file)).toString('base64')
let fontCss
const fonts = () => (fontCss ||= `@font-face{font-family:Fredoka;font-weight:600;src:url(data:font/woff2;base64,${font('Fredoka-SemiBold.woff2')})}`)

export const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/** The sun from the website logo (components/Logo.jsx). */
export const sun = (size, { bw = false } = {}) => {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6
    const p = (r) => `${(32 + r * Math.sin(a)).toFixed(2)} ${(32 - r * Math.cos(a)).toFixed(2)}`
    return `M${p(17.5)}L${p(23.5)}`
  }).join('')
  const c = bw ? { box: 'none', ray: '#333', face: '#fff', line: '#333', mouth: '#fff', cheek: 'none' } : { box: '#2B7FE0', ray: '#FFC233', face: '#FFD84D', line: '#3A2A1E', mouth: '#E5484D', cheek: '#FF8FA3' }
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${c.box}"/><path d="${rays}" stroke="${c.ray}" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="32" r="14" fill="${c.face}" ${bw ? 'stroke="#333" stroke-width="2.4"' : ''}/><g fill="none" stroke="${c.line}" stroke-width="2.4" stroke-linecap="round"><path d="M24.8 29.6q2.3-2.8 4.6 0"/><path d="M34.6 29.6q2.3-2.8 4.6 0"/></g><path d="M25.6 34.4h12.8a6.4 6.4 0 0 1-12.8 0z" fill="${c.mouth}" stroke="${c.line}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="22.8" cy="34.2" r="2.3" fill="${c.cheek}"/><circle cx="41.2" cy="34.2" r="2.3" fill="${c.cheek}"/></svg>`
}

export async function openRenderer() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lka-creative-'))
  const chromePath = process.env.CHROME_PATH || (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome')
  const { proc, port, wsPath } = await launchChrome({
    chromePath,
    profile: path.join(tmp, 'profile'),
    args: ['--headless=new', '--remote-debugging-port=0', '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars', '--disable-extensions', '--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1', ...(process.env.CI ? ['--no-sandbox'] : [])],
  })
  const ws = new WebSocket(`ws://127.0.0.1:${port}${wsPath}`)
  await new Promise((r, j) => ((ws.onopen = r), (ws.onerror = j)))
  let nextId = 1
  const pending = new Map()
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data)
    if (!pending.has(m.id)) return
    const { resolve, reject } = pending.get(m.id)
    pending.delete(m.id)
    m.error ? reject(new Error(m.error.message)) : resolve(m.result)
  }
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const id = nextId++
    pending.set(id, { resolve, reject })
    ws.send(JSON.stringify({ id, method, params, sessionId }))
  })
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
  const page = (method, params) => send(method, params, sessionId)
  const { frameTree } = await page('Page.getFrameTree')

  const load = async (html) => {
    await page('Page.setDocumentContent', { frameId: frameTree.frame.id, html })
    const r = await page('Runtime.evaluate', { expression: `(async()=>{await document.fonts.load('600 20px Fredoka','A');await document.fonts.ready;await Promise.all([...document.images].map((i)=>i.decode()));return [...document.querySelectorAll('[data-fit]')].filter((e)=>e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1).map((e)=>e.dataset.fit)})()`, awaitPromise: true, returnByValue: true })
    if (r.exceptionDetails) throw new Error(`a picture or font could not be drawn: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`)
    if (r.result.value.length) throw new Error(`text does not fit: ${r.result.value.join(', ')}`)
  }

  return {
    /** size: { width, height } in inches. */
    async pdf({ title, css, body, size }) {
      const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${fonts()}@page{size:${size.width}in ${size.height}in;margin:0}*{box-sizing:border-box}html,body{margin:0;padding:0;background:#fff;font-family:Fredoka,sans-serif;color:#1B2559;-webkit-print-color-adjust:exact}${css}</style></head><body>${body}</body></html>`
      await page('Emulation.setDeviceMetricsOverride', { width: Math.round(size.width * 96), height: Math.round(size.height * 96), deviceScaleFactor: 1, mobile: false })
      await load(html)
      const { data } = await page('Page.printToPDF', { paperWidth: size.width, paperHeight: size.height, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0, printBackground: true, preferCSSPageSize: false })
      return Buffer.from(data, 'base64')
    },
    /** Pictures of the same page at one or more pixel widths. */
    async images({ css, body, width, height, outputs }) {
      const html = `<!doctype html><html><head><meta charset="utf-8"><style>${fonts()}*{box-sizing:border-box}html,body{margin:0;padding:0;background:#fff;font-family:Fredoka,sans-serif;color:#1B2559}${css}</style></head><body>${body}</body></html>`
      await page('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false })
      await load(html)
      const results = []
      for (const o of outputs) {
        const scale = o.width / width
        const h = Math.round(height * scale)
        const { data } = await page('Page.captureScreenshot', { format: o.format || 'webp', ...(o.format === 'png' ? {} : { quality: o.quality ?? 82 }), captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: h / scale, scale } })
        results.push({ data: Buffer.from(data, 'base64'), width: o.width, height: h })
      }
      return results
    },
    async close() {
      ws.close()
      await new Promise((resolve) => { proc.once('exit', resolve); proc.kill(); setTimeout(resolve, 5000).unref() })
      fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
    },
  }
}
