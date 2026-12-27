/**
 * Letters with marks for names: é, ñ, ü, ç, å, ø, đ, ł, ß and the other letters
 * of languages written with Latin letters. A marked letter is the style's own
 * letter plus its mark, drawn as extra strokes after the letter (the way it is
 * taught), so José is written José. Letters that cannot be built are not
 * replaced by a plain letter: getGlyph returns null and the caller must say so.
 *
 * Units as in ball-stick.js. Marks sit above small letters at 18-42 and above
 * capitals at -32 to -8, so glyphs also carry `top` and `bottom` for layout.
 */
import { dot, glyph, stroke } from './geometry'

const s = stroke
const mark = (b) => ({ ...(b.done ? b.done() : b), mark: true })

/** Marks above, drawn around x = c with their lowest point at y = b. */
const ABOVE = {
  '\u0300': (c, b) => [s().move(c - 9, b - 20).line(c + 7, b)],
  '\u0301': (c, b) => [s().move(c + 9, b - 20).line(c - 7, b)],
  '\u0302': (c, b) => [s().move(c - 14, b).line(c, b - 18).line(c + 14, b)],
  '\u0303': (c, b) => [s().arc(c - 8, b - 6, 8, 180, 360, 9).arc(c + 8, b - 6, 8, 180, 0, 9)],
  '\u0304': (c, b) => [s().move(c - 15, b - 7).line(c + 15, b - 7)],
  '\u0306': (c, b) => [s().arc(c, b - 16, 14, 180, 0, 15)],
  '\u0307': (c, b) => [dot(c, b - 7)],
  '\u0308': (c, b) => [dot(c - 11, b - 7), dot(c + 11, b - 7)],
  '\u0309': (c, b) => [s().arc(c, b - 17, 8, 190, 380, 8).line(c, b - 2)],
  '\u030A': (c, b) => [s().arc(c, b - 10, 10, -90, -450)],
  '\u030B': (c, b) => [s().move(c - 1, b - 20).line(c - 12, b), s().move(c + 16, b - 20).line(c + 5, b)],
  '\u030C': (c, b) => [s().move(c - 14, b - 18).line(c, b).line(c + 14, b - 18)],
}
/** Marks below the baseline: cedilla, comma below, ogonek and dot below. */
const comma = (c) => [s().move(c + 3, 114).line(c - 5, 132)]
const BELOW = {
  '\u0327': (c) => [s().move(c, 101).line(c, 110).arc(c, 120, 10, -90, 130)],
  '\u0326': comma,
  '\u0328': (c) => [s().move(c + 4, 101).arc(c + 6, 115, 11, -110, -300)],
  '\u0323': (c) => [dot(c, 118)],
}
/** Where a mark is centered when the middle of the letter is not right (share of its width). */
const CENTER = { d: 0.5, h: 0.5, L: 0.1, E: 0.5, 'ę': 0.75, 'ą': 1, 'Ą': 0.95, 'Ę': 0.75, 'į': 0.5, 'Į': 0.5, 'ų': 0.6, 'Ų': 0.5 }

/** Letters that are not a plain letter plus a mark. */
const SPECIAL = {
  'ı': (g) => [...g('i').slice(0, 1)],
  'ø': (g) => [...g('o'), s().move(46, 46).line(4, 104)],
  'Ø': (g) => [...g('O'), s().move(86, -4).line(14, 104)],
  'đ': (g) => [...g('d'), s().move(36, 24).line(66, 24)],
  'Đ': (g) => [...g('D'), s().move(-14, 50).line(24, 50)],
  'Ð': (g) => [...g('D'), s().move(-14, 50).line(24, 50)],
  'ð': () => [s().arc(25, 74, 25, -90, -450, 26), s().move(12, 6).line(28, 16).arc(8, 74, 42, -58, 0, 68), s().move(12, 30).line(40, 12)],
  'ł': (g) => [...g('l'), s().move(-12, 60).line(12, 42)],
  'Ł': (g) => [...g('L'), s().move(-13, 62).line(20, 38)],
  'ħ': (g) => [...g('h'), s().move(-12, 24).line(18, 24)],
  'Ħ': (g) => [...g('H'), s().move(-12, 24).line(82, 24)],
  'ŧ': (g) => [...g('t'), s().move(2, 76).line(28, 76)],
  'Ŧ': (g) => [...g('T'), s().move(12, 52).line(48, 52)],
  'ß': () => [s().move(0, 100).line(0, 24).arc(20, 24, 20, 180, 360, 24).arc(20, 24, 20, 0, 90, 22).arc(20, 73, 24, -90, 130, 27)],
  'ẞ': () => [s().move(0, 100).line(0, 30).arc(28, 30, 28, 180, 300, 30).line(54, 4).line(28, 44).arc(28, 72, 28, -90, 130, 28)],
  'æ': (g) => [...g('a').slice(0, 1), s().move(50, 50).line(50, 100), s().move(50, 75).line(100, 75).arc(75, 75, 25, 0, -320)],
  'Æ': () => [s().move(56, 0).line(0, 100), s().move(56, 0).line(56, 100), s().move(24, 60).line(56, 60), s().move(56, 0).line(104, 0), s().move(56, 50).line(96, 50), s().move(56, 100).line(104, 100)],
  'œ': (g) => [...g('o'), s().move(50, 75).line(100, 75).arc(75, 75, 25, 0, -320)],
  'Œ': (g) => [...g('O'), s().move(100, 0).line(100, 100), s().move(100, 0).line(146, 0), s().move(100, 50).line(138, 50), s().move(100, 100).line(146, 100)],
  'þ': () => [s().move(0, 0).line(0, 150), s().arc(25, 75, 25, 180, 540)],
  'Þ': () => [s().move(0, 0).line(0, 100), s().move(0, 24).line(32, 24).arc(32, 50, 28, -90, 90, 26).line(0, 76)],
  'ŋ': () => [s().move(0, 50).line(0, 100), s().arc(22, 72, 22, 180, 360).line(44, 128).arc(26, 128, 18, 0, 160)],
  'ə': () => [s().arc(25, 75, 25, -150, 180).line(50, 75)],
  'Ə': () => [s().arc(50, 50, 50, -150, 180).line(100, 50)],
  // Czech and Slovak write this caron as a short stroke beside a tall letter.
  'ď': (g) => [...g('d'), mark(s().move(68, 0).line(63, 20))],
  'ť': (g) => [...g('t'), mark(s().move(36, 0).line(31, 20))],
  'ľ': (g) => [...g('l'), mark(s().move(18, 0).line(13, 20))],
  'Ľ': (g) => [...g('L'), mark(s().move(26, 0).line(21, 20))],
  // Vietnamese horn.
  'ơ': (g) => [...g('o'), mark(s().move(42, 57).arc(46, 46, 11, 90, -30))],
  'Ơ': (g) => [...g('O'), mark(s().move(84, 14).arc(90, 2, 12, 90, -30))],
  'ư': (g) => [...g('u'), mark(s().move(44, 56).arc(48, 45, 11, 90, -30))],
  'Ư': (g) => [...g('U'), mark(s().move(70, 12).arc(76, 0, 12, 90, -30))],
  // Hawaiian ʻokina, and the period of an initial.
  'ʻ': () => [s().arc(8, 14, 8, -60, -300, 12)],
  '.': () => [dot(0, 96)],
}
const DESCENDING = new Set(['þ', 'ŋ'])
const SMALL = new Set(['ı', 'ø', 'æ', 'œ', 'ŋ', 'ə', 'ơ', 'ư', '.'])
/** Latvian and Livonian letters are encoded with a cedilla but written with a comma. */
const COMMA_LETTERS = new Set([...'gGkKlLnNrR'])

/** A plain letter's strokes again as builder output, with their real extent. */
const again = (g) => g.strokes.map((st) => (st.dot ? { ...dot(st.start[0], st.start[1]) } : { ...st, minX: st.minX, maxX: st.maxX }))

/** The character split into its letter and marks: { base, marks }. */
export function partsOf(char) {
  // Letters with a horn or a caron written beside keep their own shape; only what is on top of them is a mark.
  const [first, ...rest] = [...char.normalize('NFD')]
  let base = first
  const marks = []
  for (const m of rest) {
    const joined = (base + m).normalize('NFC')
    if (m === '\u031B' && SPECIAL[joined]) base = joined
    else if (m === '\u030C' && SPECIAL[joined]) base = joined
    else marks.push(m)
  }
  return { base, marks }
}

/**
 * A glyph for a marked or special letter, or null when it cannot be drawn.
 * `plain(char)` returns one of the style's own glyphs.
 */
export function composeGlyph(char, plain) {
  const { base, marks } = partsOf(char)
  const known = plain(base)
  if (!known && !SPECIAL[base]) return null
  let strokes = known ? again(known) : SPECIAL[base]((c) => again(plain(c))).map((x) => (x.done ? x.done() : x))
  const above = marks.filter((m) => ABOVE[m])
  if (marks.some((m) => !ABOVE[m] && !BELOW[m])) return null
  // é on i and j takes the place of the dot.
  const small = known ? known.zone !== 'tall' : SMALL.has(base)
  if (above.length && 'ij'.includes(base)) strokes = strokes.filter((x) => !x.dot)
  const minX = Math.min(...strokes.map((x) => x.minX))
  const maxX = Math.max(...strokes.map((x) => x.maxX))
  let level = small ? 38 : -10
  let top = small ? 50 : 0
  let bottom = (known ? known.zone === 'descender' : DESCENDING.has(base)) ? 150 : 100
  const place = (list) => strokes.push(...list.map(mark))
  for (const m of marks) {
    const share = CENTER[(base + m).normalize('NFC')] ?? CENTER[base] ?? 0.5
    const c = minX + (maxX - minX) * share
    if (m === '\u0327' && COMMA_LETTERS.has(base)) {
      if (base === 'g') {
        place([s().move(c + 5, 18).line(c - 3, 38)]) // above, because of the tail
        top = 16
      } else {
        place(comma(c))
        bottom = Math.max(bottom, 134)
      }
    } else if (ABOVE[m]) {
      place(ABOVE[m](c, level))
      top = level - 22
      level -= 26
    } else {
      // Under a letter with a tail (ỵ) the dot goes beside the tail.
      place(BELOW[m](bottom > 100 ? maxX + 8 : c))
      bottom = Math.max(bottom, 134)
    }
  }
  const zone = bottom > 100 ? 'descender' : small && top >= 50 ? 'small' : 'tall'
  return { ...glyph(strokes, { zone }), top, bottom }
}
