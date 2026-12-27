/** The website's worksheet engine, bundled for Node, so tests can draw pages without a browser. */
import fs from 'node:fs'
import { createRequire } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import { build } from 'esbuild'
import { root } from './validate.mjs'

const ENTRY = `export { renderToStaticMarkup as markup } from 'react-dom/server'
export { createElement } from 'react'
export { generators } from '@/lib/teacher-tools/generators/all'
export * from '@/lib/teacher-tools/drawing'
export * from '@/lib/teacher-tools/assets'
export * from '@/lib/teacher-tools/handwriting'
export { colorsFor } from '@/lib/teacher-tools/render/colors'
export { StrokeHints } from '@/lib/teacher-tools/render/primitives'
export { samplePath, StrokeGuide } from '@/lib/teacher-tools/render/stroke-guide'
export { FONTS } from '@/lib/teacher-tools/render/text'
export { THEMES } from '@/lib/teacher-tools/themes'
`

export async function loadEngine(extra = '') {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lka-engine-'))
  const outfile = path.join(tmp, 'engine.cjs')
  await build({ stdin: { contents: ENTRY + extra, resolveDir: root, loader: 'js' }, bundle: true, format: 'cjs', platform: 'node', jsx: 'automatic', tsconfig: path.join(root, 'jsconfig.json'), define: { 'process.env.NODE_ENV': '"production"' }, outfile, logLevel: 'error' })
  const engine = createRequire(import.meta.url)(outfile)
  fs.rmSync(tmp, { recursive: true, force: true })
  return engine
}

/** Every element of a drawn page as { type, props, key }, in drawing order (components are listed, then drawn). */
export function leaves(node, out = [], key = null) {
  if (Array.isArray(node)) node.forEach((n) => leaves(n, out, key))
  else if (node && typeof node === 'object') {
    const type = typeof node.type === 'function' ? node.type.name : node.type
    const k = node.key ?? key
    out.push({ type, key: k, props: node.props })
    if (typeof node.type === 'function') leaves(node.type(node.props), out, k)
    else leaves(node.props?.children, out, k)
  }
  return out
}
