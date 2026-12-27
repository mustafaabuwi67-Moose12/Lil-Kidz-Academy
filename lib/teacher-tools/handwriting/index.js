/**
 * Handwriting styles. Each style is a set of single-line letter models with
 * stroke order and direction (see ball-stick.js for the unit system).
 *
 * To add a style (for example D'Nealian or a pre-cursive style), create a file
 * exporting { id, name, description, glyphs } in the same units and add it to
 * STYLES. Every tool that writes letters accepts a `handwriting` option.
 */
import { ballStick } from './ball-stick'
import { composeGlyph } from './international'

export const STYLES = { [ballStick.id]: ballStick }
export const DEFAULT_STYLE = ballStick.id

export const GUIDE = { top: 0, mid: 50, base: 100, descender: 150 }

/** Horizontal gap between letters, and the width of a space, in letter units. */
export const LETTER_GAP = 36
export const SPACE = 56

export function getStyle(id = DEFAULT_STYLE) {
  const style = STYLES[id]
  if (!style) throw new Error(`Unknown handwriting style '${id}'`)
  return style
}

const composed = new Map()

/** A letter model, or null when the style cannot write the character (never a stand-in for it). */
export function getGlyph(char, styleId) {
  const { id, glyphs } = getStyle(styleId)
  if (glyphs[char]) return glyphs[char]
  const key = `${id}:${char}`
  if (!composed.has(key)) composed.set(key, composeGlyph(char, (c) => glyphs[c] || null))
  return composed.get(key)
}

/** The letters of a text, each with its marks ("é" is one letter however it was typed). */
export const letterList = (text) => String(text).normalize('NFC').match(/\P{M}\p{M}*/gu) || []

/** Characters a style can write (used to validate user input such as names). */
export function supports(char, styleId) {
  return char === ' ' || !!getGlyph(char, styleId)
}

/**
 * Lay out a word: returns [{ char, glyph, x }] and the total width, in letter units.
 * Unsupported characters are skipped (callers validate input first).
 */
export function layoutWord(text, styleId) {
  const items = []
  let x = 0
  for (const char of letterList(text)) {
    if (char === ' ') {
      x += SPACE
      continue
    }
    const glyph = getGlyph(char, styleId)
    if (!glyph) continue
    if (items.length) x += LETTER_GAP
    items.push({ char, glyph, x })
    x += glyph.width
  }
  return { items, width: x }
}
