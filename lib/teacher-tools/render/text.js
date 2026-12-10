/**
 * Text measurement without a browser, from the bundled fonts' real advance
 * widths (font-metrics.generated.js). Layouts therefore come out the same on
 * screen, in the PDF and in any future server-side generator, and text can be
 * fitted so nothing is ever clipped. SVG text uses font-kerning: none to match.
 */
import { FONT_METRICS } from './font-metrics.generated'

export const FONTS = {
  title: { family: 'Fredoka', weight: '600' },
  body: { family: 'LKA Classroom', weight: '400' },
  bold: { family: 'LKA Classroom', weight: '700' },
}

export function textWidth(text, font, size) {
  const m = FONT_METRICS[font.family][font.weight]
  let w = 0
  for (const ch of String(text)) w += m.advance[ch] ?? m.advance['?'] ?? 0.55
  return w * size
}

export const capHeight = (font) => FONT_METRICS[font.family][font.weight].capHeight

/** Largest size (down to `min`) at which `text` fits in `maxWidth`. */
export function fitSize(text, font, maxWidth, size, min = size * 0.6) {
  let s = size
  while (s > min && textWidth(text, font, s) > maxWidth) s -= 0.5
  return s
}

/** Word-wrap `text` to lines no wider than `maxWidth`. */
export function wrap(text, font, size, maxWidth) {
  const words = String(text).split(/\s+/).filter(Boolean)
  const lines = []
  let line = ''
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (line && textWidth(next, font, size) > maxWidth) {
      lines.push(line)
      line = word
    } else line = next
  }
  if (line) lines.push(line)
  return lines
}

/** SVG attributes for a text element in one of the bundled fonts. */
export const fontAttrs = (font, size) => ({
  fontFamily: font.family,
  fontWeight: font.weight,
  fontSize: size,
  style: { fontKerning: 'none' },
})
