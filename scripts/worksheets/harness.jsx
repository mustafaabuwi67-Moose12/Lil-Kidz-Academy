/**
 * Browser page used by build.mjs: renders a worksheet recipe with the
 * website's own generators and PDF code (buildPdf), so library files are
 * identical to what the Teacher Tools make. Never shipped to the website.
 */
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { buildPdf } from '@/components/teacher-tools/exportWorksheet'
import { generators } from '@/lib/teacher-tools/generators/all'

const root = createRoot(document.getElementById('pages'))

async function sha(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 16)
}

window.__render = async (tool, options, mode) => {
  const g = generators[tool]
  if (!g) throw new Error(`Unknown tool ${tool}`)
  const r = g.render(g.normalize({ ...g.defaults, ...options, mode }))
  // Start empty: reused elements keep the attribute order of the page drawn before, which changed
  // markupHash although the page looked the same (found in the 2026-12-26 rehearsal).
  flushSync(() => root.render(null))
  flushSync(() => root.render(r.pages.map((p) => <div key={p.key} className="page">{p.element}</div>)))
  await document.fonts.ready
  const svgs = [...document.querySelectorAll('#pages svg')]
  const doc = await buildPdf(svgs, r.paper, { title: g.documentTitle(r.options) })
  const box = svgs[0].getBoundingClientRect()
  return {
    pdf: doc.output('datauristring').split(',')[1],
    pages: svgs.length,
    markupHash: await sha(svgs.map((s) => s.outerHTML).join('')),
    warnings: r.warnings,
    clip: { x: box.x + window.scrollX, y: box.y + window.scrollY, width: box.width, height: box.height },
  }
}
window.__ready = true
