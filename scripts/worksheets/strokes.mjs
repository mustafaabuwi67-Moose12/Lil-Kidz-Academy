/**
 * Checks a drawn model letter the way a child reads it: does every number sit at
 * the start of its own stroke, does its arrow run the right way beside it, and
 * is everything clear of everything else? Reads the finished SVG, so it judges
 * any way of drawing the hints (see accuracy.test.mjs).
 */
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const near = (points, p) => points.reduce((m, q) => Math.min(m, dist(p, q)), Infinity)
const between = (a, b) => a.reduce((m, p) => Math.min(m, near(b, p)), Infinity)
const INK = 4.5 // half the width of a model letter's line
const BADGE = 10
const ARROW = 1.6

/** Numbers and arrows from the SVG of StrokeGuide or StrokeHints: [{ number, badge, arrow }]. */
export function readHints(svg, samplePath) {
  const shapes = [...svg.matchAll(/<(circle|text|line|path)\b([^>]*)>(?:(\d+)<)?/g)].map(([, tag, attrs, text]) => {
    const at = Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v]))
    return { tag, at, text }
  })
  // The first edition draws a stroke's number and then its arrow; the newer one the other way round.
  const numberFirst = shapes[0]?.tag === 'circle'
  const hints = []
  let arrow = null
  for (const { tag, at, text } of shapes) {
    if (tag === 'line') arrow = samplePath(`M${at.x1} ${at.y1}L${at.x2} ${at.y2}`).map((x) => x.p)
    else if (tag === 'path' && at.fill === 'none') arrow = samplePath(at.d).map((x) => x.p)
    else if (tag === 'path') {
      arrow = [...arrow, samplePath(at.d)[0].p] // the tip
      if (numberFirst) hints[hints.length - 1].arrow = arrow
    } else if (tag === 'circle') {
      hints.push({ badge: [Number(at.cx), Number(at.cy)], arrow: numberFirst ? null : arrow })
      arrow = null
    } else hints[hints.length - 1].number = Number(text)
  }
  return hints
}

/** items: [{ glyph, x }] in letter units. Returns the problems found, in plain words. */
export function strokeProblems(items, hints, samplePath) {
  const strokes = items.flatMap(({ glyph, x }, item) => glyph.strokes.map((st, k) => ({ item, number: k + 1, dot: st.dot, line: (st.dot ? [st.start] : samplePath(st.d).map((s) => s.p)).map((p) => [p[0] + x, p[1]]) })))
  const p = []
  if (hints.length !== strokes.length) return [`${hints.length} numbers for ${strokes.length} strokes`]
  strokes.forEach((st, i) => {
    const h = hints[i]
    const start = st.line[0]
    if (h.number !== st.number) p.push(`stroke ${st.number} is numbered ${h.number}`)
    if (dist(h.badge, start) > 31) p.push(`number ${st.number} is far from its start`)
    if (!st.dot && !h.arrow) p.push(`stroke ${st.number} has no arrow`)
    if (h.arrow) {
      // The arrow runs the way the stroke is written where it passes it.
      const beside = (q) => st.line.flatMap((x, k) => (dist(x, q) <= near(st.line, q) + 3 ? [k] : []))
      if (Math.min(...beside(h.arrow[0])) >= Math.max(...beside(h.arrow[h.arrow.length - 1]))) p.push(`arrow ${st.number} points backwards`)
    }
    strokes.forEach((x, j) => {
      const o = hints[j]
      const who = x.item === st.item ? '' : ' of the next letter'
      if (near(x.line, h.badge) < BADGE + (x.dot ? 6.8 : INK)) p.push(`number ${st.number} sits on stroke ${x.number}${who}`)
      if (h.arrow && between(h.arrow, x.line) < ARROW + INK - 0.5) p.push(`arrow ${st.number} touches stroke ${x.number}${who}`)
      if (o.arrow && near(o.arrow, h.badge) < BADGE + ARROW) p.push(`number ${st.number} sits on arrow ${x.number}${who}`)
      if (i === j) return
      if (dist(x.line[0], start) > 3 && dist(h.badge, x.line[0]) < dist(h.badge, start) + 3) p.push(`number ${st.number} is as close to the start of stroke ${x.number}${who}`)
      if (h.arrow && o.arrow && dist(h.badge, o.arrow[0]) < dist(h.badge, h.arrow[0]) + 3) p.push(`number ${st.number} is as close to arrow ${x.number}${who}`)
      if (j > i && dist(h.badge, o.badge) < 2 * BADGE + 1) p.push(`numbers ${st.number} and ${x.number}${who} touch`)
      if (j > i && h.arrow && o.arrow && between(h.arrow, o.arrow) < 2 * ARROW + 1) p.push(`arrows ${st.number} and ${x.number}${who} overlap`)
    })
  })
  return [...new Set(p)]
}
