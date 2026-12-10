/**
 * US "ball-and-stick" manuscript (the vertical print style taught in most US
 * preschools and kindergartens): straight lines and circles, no slant, no tails.
 *
 * Original Little Kidz Academy letter models, drawn for this site. Strokes are
 * listed in the order children are taught to write them, and each stroke runs
 * in the taught direction (top to bottom, left to right, circles "back"
 * counter-clockwise from the upper right unless the letter curves forward).
 *
 * Units: top line 0, midline 50, baseline 100, descender line 150.
 */
import { dot, glyph, stroke } from './geometry'

const s = stroke
const tall = (...strokes) => glyph(strokes.map((x) => (x.done ? x.done() : x)), { zone: 'tall' })
const small = (...strokes) => glyph(strokes.map((x) => (x.done ? x.done() : x)), { zone: 'small' })
const desc = (...strokes) => glyph(strokes.map((x) => (x.done ? x.done() : x)), { zone: 'descender' })

// Small-letter circle: centre (25, 75), radius 25, between midline and baseline.
const circleBack = () => s().arc(25, 75, 25, -30, -390)
const circleForwardFromStem = () => s().arc(25, 75, 25, 180, 540)

const upper = {
  A: tall(s().move(40, 0).line(0, 100), s().move(40, 0).line(80, 100), s().move(16, 60).line(64, 60)),
  B: tall(
    s().move(0, 0).line(0, 100),
    s().move(0, 0).line(32, 0).arc(32, 25, 24, -90, 90, 25).line(0, 50).line(36, 50).arc(36, 75, 26, -90, 90, 25).line(0, 100),
  ),
  C: tall(s().arc(50, 50, 50, -40, -320)),
  D: tall(s().move(0, 0).line(0, 100), s().move(0, 0).line(22, 0).arc(22, 50, 48, -90, 90, 50).line(0, 100)),
  E: tall(s().move(0, 0).line(0, 100), s().move(0, 0).line(56, 0), s().move(0, 50).line(46, 50), s().move(0, 100).line(56, 100)),
  F: tall(s().move(0, 0).line(0, 100), s().move(0, 0).line(56, 0), s().move(0, 50).line(46, 50)),
  G: tall(s().arc(50, 50, 50, -40, -360).line(62, 50)),
  H: tall(s().move(0, 0).line(0, 100), s().move(70, 0).line(70, 100), s().move(0, 50).line(70, 50)),
  I: tall(s().move(25, 0).line(25, 100), s().move(0, 0).line(50, 0), s().move(0, 100).line(50, 100)),
  J: tall(s().move(46, 0).line(46, 72).arc(23, 72, 23, 0, 170, 28)),
  K: tall(s().move(0, 0).line(0, 100), s().move(60, 0).line(2, 52), s().move(20, 36).line(62, 100)),
  L: tall(s().move(0, 0).line(0, 100).line(56, 100)),
  M: tall(s().move(0, 0).line(0, 100), s().move(0, 0).line(42, 100).line(84, 0).line(84, 100)),
  N: tall(s().move(0, 0).line(0, 100), s().move(0, 0).line(68, 100).line(68, 0)),
  O: tall(s().arc(50, 50, 50, -90, -450)),
  P: tall(s().move(0, 0).line(0, 100), s().move(0, 0).line(32, 0).arc(32, 25, 26, -90, 90, 25).line(0, 50)),
  Q: tall(s().arc(50, 50, 50, -90, -450), s().move(60, 70).line(98, 102)),
  R: tall(s().move(0, 0).line(0, 100), s().move(0, 0).line(32, 0).arc(32, 25, 26, -90, 90, 25).line(0, 50), s().move(24, 50).line(62, 100)),
  S: tall(s().arc(32, 25, 28, -25, -270, 25).arc(32, 75, 30, -90, 155, 25)),
  T: tall(s().move(30, 0).line(30, 100), s().move(0, 0).line(60, 0)),
  U: tall(s().move(0, 0).line(0, 62).arc(35, 62, 35, 180, 0, 38).line(70, 0)),
  V: tall(s().move(0, 0).line(38, 100).line(76, 0)),
  W: tall(s().move(0, 0).line(24, 100).line(48, 0).line(72, 100).line(96, 0)),
  X: tall(s().move(0, 0).line(66, 100), s().move(66, 0).line(0, 100)),
  Y: tall(s().move(0, 0).line(34, 50), s().move(68, 0).line(34, 50).line(34, 100)),
  Z: tall(s().move(0, 0).line(62, 0).line(0, 100).line(62, 100)),
}

const lower = {
  a: small(circleBack(), s().move(50, 50).line(50, 100)),
  b: tall(s().move(0, 0).line(0, 100), circleForwardFromStem()),
  c: small(s().arc(25, 75, 25, -40, -320)),
  d: tall(circleBack(), s().move(50, 0).line(50, 100)),
  e: small(s().move(0, 75).line(50, 75).arc(25, 75, 25, 0, -320)),
  f: tall(s().arc(30, 22, 18, -20, -180).line(12, 100), s().move(0, 50).line(32, 50)),
  g: desc(circleBack(), s().move(50, 50).line(50, 128).arc(30, 128, 20, 0, 160)),
  h: tall(s().move(0, 0).line(0, 100), s().arc(22, 72, 22, 180, 360).line(44, 100)),
  i: small(s().move(0, 50).line(0, 100), dot(0, 32)),
  j: desc(s().move(20, 50).line(20, 128).arc(4, 128, 16, 0, 160), dot(20, 32)),
  k: tall(s().move(0, 0).line(0, 100), s().move(38, 50).line(0, 78).line(38, 100)),
  l: tall(s().move(0, 0).line(0, 100)),
  m: small(s().move(0, 50).line(0, 100), s().arc(16, 66, 16, 180, 360).line(32, 100), s().arc(48, 66, 16, 180, 360).line(64, 100)),
  n: small(s().move(0, 50).line(0, 100), s().arc(22, 72, 22, 180, 360).line(44, 100)),
  o: small(s().arc(25, 75, 25, -90, -450)),
  p: desc(s().move(0, 50).line(0, 150), circleForwardFromStem()),
  q: desc(circleBack(), s().move(50, 50).line(50, 150)),
  r: small(s().move(0, 50).line(0, 100), s().arc(22, 72, 22, 180, 318)),
  s: small(s().arc(22, 62.5, 15, -25, -270, 12.5).arc(22, 87.5, 16, -90, 155, 12.5)),
  t: tall(s().move(15, 12).line(15, 100), s().move(0, 50).line(30, 50)),
  u: small(s().move(0, 50).line(0, 78).arc(22, 78, 22, 180, 0).line(44, 50), s().move(44, 50).line(44, 100)),
  v: small(s().move(0, 50).line(22, 100).line(44, 50)),
  w: small(s().move(0, 50).line(16, 100).line(32, 50).line(48, 100).line(64, 50)),
  x: small(s().move(0, 50).line(40, 100), s().move(40, 50).line(0, 100)),
  y: desc(s().move(0, 50).line(22, 100), s().move(44, 50).line(8, 150)),
  z: small(s().move(0, 50).line(40, 50).line(0, 100).line(40, 100)),
}

// Marks used in names (Mary-Kate, O'Neil).
const marks = {
  '-': small(s().move(0, 72).line(34, 72)),
  "'": tall(s().move(0, 0).line(0, 22)),
}

const digits = {
  0: tall(s().arc(30, 50, 30, -90, -450, 50)),
  1: tall(s().move(0, 0).line(0, 100)),
  2: tall(s().arc(30, 28, 28, 195, 400).line(0, 100).line(60, 100)),
  3: tall(s().arc(28, 25, 26, 200, 450, 25).arc(28, 75, 30, -90, 160, 25)),
  4: tall(s().move(0, 0).line(0, 62).line(62, 62), s().move(46, 0).line(46, 100)),
  5: tall(s().move(8.8, 0).line(8.8, 48.8).arc(30, 70, 30, 225, 520), s().move(8.8, 0).line(56, 0)),
  6: tall(s().arc(60, 70, 60, -105, -180, 70).arc(30, 70, 30, 180, -180)),
  7: tall(s().move(0, 0).line(60, 0).line(14, 100)),
  8: tall(s().arc(30, 25, 22, -20, -270, 25).arc(30, 75, 26, -90, 200, 25).line(50.7, 16.4)),
  9: tall(s().arc(28, 28, 28, -10, -360).line(56, 100)),
}

export const ballStick = {
  id: 'ball-stick',
  name: 'US ball-and-stick manuscript',
  description: 'Vertical print with straight lines and circles, as taught in most US preschools and kindergartens.',
  glyphs: { ...upper, ...lower, ...digits, ...marks },
}
