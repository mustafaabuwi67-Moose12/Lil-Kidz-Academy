/** Checks and cleans an artwork SVG before it is drawn onto a page. No dependencies. */

const NAMED = { black: [0, 0, 0], white: [255, 255, 255], none: null, transparent: null, currentcolor: [0, 0, 0], inherit: null }

function parseColor(value) {
  const v = value.trim().toLowerCase()
  if (v in NAMED) return NAMED[v]
  let m = v.match(/^#([0-9a-f]{3})$/)
  if (m) return [...m[1]].map((c) => parseInt(c + c, 16))
  m = v.match(/^#([0-9a-f]{6})$/)
  if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16))
  m = v.match(/^rgb\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*\)$/)
  if (m) return m.slice(1).map(Number)
  return undefined
}

/** @returns {{ errors: string[], warnings: string[], svg: string }} */
export function prepareSvg(source, { viewBox, lineArt = false }) {
  const errors = []
  const warnings = []
  let svg = String(source)
    .replace(/<\?xml[\s\S]*?\?>/g, '')
    .replace(/<!DOCTYPE[\s\S]*?>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(title|desc|metadata)\b[^>]*?(?:\/>|>[\s\S]*?<\/\1>)/gi, '')
    .replace(/<sodipodi:[\s\S]*?(?:\/>|<\/sodipodi:[a-z]+>)/gi, '')
    .replace(/\s(?:inkscape|sodipodi|serif|sketch):[\w-]+="[^"]*"/gi, '')
    .replace(/\s(?:data-[\w-]+|aria-[\w-]+|role)="[^"]*"/gi, '')
    .trim()
  const open = svg.match(/^<svg\b[^>]*>/i)
  if (!open || !/<\/svg>$/i.test(svg)) return { errors: ['is not a single <svg> file'], warnings, svg }
  const box = open[0].match(/\bviewBox="([^"]+)"/)?.[1].trim().split(/[\s,]+/).join(' ')
  if (box !== viewBox) errors.push(`viewBox is "${box || 'missing'}", it must be "${viewBox}"`)
  if (/<(script|foreignObject|image|iframe|text|audio|video|animate|set)\b/i.test(svg)) errors.push(`contains <${svg.match(/<(script|foreignObject|image|iframe|text|audio|video|animate|set)\b/i)[1]}>, which is not allowed`)
  if (/\son\w+\s*=/i.test(svg)) errors.push('contains an event attribute')
  if (/(?:href|src)\s*=\s*["'](?!#)/i.test(svg) || /url\(\s*["']?(?!#|["']#)/i.test(svg) || /@import/i.test(svg)) errors.push('links to another file')
  if (/<!ENTITY/i.test(svg)) errors.push('contains an entity declaration')

  // Size comes from the page, not from the file.
  const [, , w, h] = viewBox.split(' ')
  svg = svg.replace(open[0], open[0].replace(/\s(?:width|height)="[^"]*"/g, '').replace(/^<svg/i, `<svg width="${w}" height="${h}"`))
  if (!/\bxmlns="/.test(svg.slice(0, svg.indexOf('>')))) svg = svg.replace(/^<svg/i, '<svg xmlns="http://www.w3.org/2000/svg"')

  if (lineArt) {
    const bad = new Set()
    for (const m of svg.matchAll(/(?:\b(?:fill|stroke|stop-color|color)\s*=\s*"([^"]+)")|(?:(?<![\w-])(?:fill|stroke|stop-color|color)\s*:\s*([^;"}]+))/g)) {
      const value = (m[1] || m[2]).trim()
      const rgb = parseColor(value)
      if (rgb === null) continue
      const spread = rgb ? Math.max(...rgb) - Math.min(...rgb) : 0
      if (!rgb || spread > 24 || !(Math.max(...rgb) <= 60 || Math.min(...rgb) >= 250)) bad.add(value)
    }
    if (bad.size) errors.push(`line art may only be black and white; found ${[...bad].slice(0, 4).join(', ')}`)
    if (/(?:^|[\s;"])(?:fill-|stroke-)?opacity\s*[=:]\s*"?\s*(?:0?\.\d+)/.test(svg)) errors.push('see-through parts print gray; use solid black or white')
    const widths = [...svg.matchAll(/stroke-width\s*[=:]\s*"?\s*([\d.]+)/g)].map((m) => Number(m[1])).filter((n) => n > 0)
    if (widths.some((n) => n < 5)) warnings.push(`has lines ${Math.min(...widths)} units thick; 6 or more prints well`)
  }
  return { errors, warnings, svg }
}

export const svgUrl = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
