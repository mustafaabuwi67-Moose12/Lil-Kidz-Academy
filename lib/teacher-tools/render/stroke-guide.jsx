/**
 * Stroke numbers and direction arrows for model letters and numbers.
 *
 * Every number has to be read as "start here": it sits closest to where its own
 * stroke starts and to the tail of its own arrow, and nothing touches it. That
 * cannot be done with one fixed offset (small a, g and q start two strokes a
 * finger apart), so the places are searched for: each number and arrow tries a
 * ring of positions and keeps the nearest one that is clear of every stroke,
 * number and arrow of the whole word. The rules are checked for every glyph and
 * style in scripts/worksheets/accuracy.test.mjs.
 */
import { fontAttrs } from './text'

const BADGE_R = 10
const HEAD = { long: 6, half: 4.5 }
/** Smallest distance between centers, in letter units (100 = top line to baseline). */
export const CLEAR = { badgeStroke: 16, badgeDot: 18.5, badgeBadge: 23, badgeArrow: 13, arrowStroke: 7.6, headStroke: 5.8, arrowArrow: 7.5, nearest: 5, top: -20 }

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const minDist = (points, p) => points.reduce((m, q) => Math.min(m, dist(p, q)), Infinity)
const minBetween = (a, b) => a.reduce((m, p) => Math.min(m, minDist(b, p)), Infinity)
const r1 = (n) => Math.round(n * 10) / 10

/** Points every `step` units or so along a path made of M, L and C commands, with the distance travelled. */
export function samplePath(d, step = 1.5) {
  const out = []
  let cur = null
  const add = (p) => {
    out.push({ p, s: out.length ? out[out.length - 1].s + dist(out[out.length - 1].p, p) : 0 })
    cur = p
  }
  for (const [, cmd, args] of d.matchAll(/([MLC])([^MLC]+)/g)) {
    const n = args.trim().split(/\s+/).map(Number)
    if (cmd === 'M') add([n[0], n[1]])
    else {
      const from = cur
      const to = [n[n.length - 2], n[n.length - 1]]
      const steps = Math.max(2, Math.ceil(dist(from, to) / step))
      for (let i = 1; i <= steps; i++) {
        const t = i / steps
        const u = 1 - t
        add(cmd === 'L' ? [0, 1].map((k) => from[k] * u + to[k] * t) : [0, 1].map((k) => u * u * u * from[k] + 3 * u * u * t * n[k] + 3 * u * t * t * n[2 + k] + t * t * t * to[k]))
      }
    }
  }
  return out
}

/** The stroke with a straight run-up before its start, so an arrow can lead in where there is no room beside it (small t). */
function withLeadIn(points) {
  const l = dist(points[1].p, points[0].p) || 1
  const back = [0, 1].map((k) => (points[0].p[k] - points[1].p[k]) / l)
  return [...[16, 14, 12, 10, 8, 6, 4, 2].map((s) => ({ p: [points[0].p[0] + back[0] * s, points[0].p[1] + back[1] * s], s: -s })), ...points]
}

/** An arrow beside the stroke, following its curve: { line, head, aim }, or null if the stroke is too short. */
function arrowAlong(points, side, from, offset, length) {
  const total = points[points.length - 1].s
  if (from + length > total) return null
  const line = []
  for (let i = 0; i < points.length; i++) {
    if (points[i].s < from || points[i].s > from + length) continue
    const a = points[Math.max(0, i - 1)].p
    const b = points[Math.min(points.length - 1, i + 1)].p
    const l = dist(a, b) || 1
    line.push([points[i].p[0] - (side * offset * (b[1] - a[1])) / l, points[i].p[1] + (side * offset * (b[0] - a[0])) / l])
  }
  if (line.length < 4) return null
  const e = line[line.length - 1]
  const q = line[line.length - 4]
  const l = dist(q, e) || 1
  const [tx, ty] = [(e[0] - q[0]) / l, (e[1] - q[1]) / l]
  // `aim`: just past the tip, so an arrow never points straight at another stroke's number.
  const aim = [e[0] + tx * (HEAD.long + 9), e[1] + ty * (HEAD.long + 9)]
  return { line, aim, head: [[e[0] + tx * HEAD.long, e[1] + ty * HEAD.long], [e[0] - ty * HEAD.half, e[1] + tx * HEAD.half], [e[0] + ty * HEAD.half, e[1] - tx * HEAD.half]] }
}

const cache = new Map()

/**
 * Where the numbers and arrows go. `items`: [{ glyph, x }] in letter units, so the
 * hints of neighboring letters keep clear of each other. Returns one entry per
 * stroke: { item, number, start, badge, arrow }.
 */
export function strokeHints(items) {
  const id = JSON.stringify(items.map((it) => [r1(it.x), it.glyph.strokes.map((st) => st.d || st.start)]))
  if (cache.has(id)) return cache.get(id)
  const strokes = items.flatMap((it, item) =>
    it.glyph.strokes.map((st, k) => {
      const points = (st.dot ? [{ p: st.start, s: 0 }] : samplePath(st.d, 2.5)).map(({ p, s }) => ({ p: [p[0] + it.x, p[1]], s }))
      return { item, number: k + 1, dot: st.dot, points, line: points.map((x) => x.p), start: points[0].p }
    }),
  )
  const right = Math.max(...strokes.flatMap((st) => st.line.map((p) => p[0])))
  const middle = (st) => {
    const xs = strokes.filter((x) => x.item === st.item).flatMap((x) => x.line.map((p) => p[0]))
    return [(Math.min(...xs) + Math.max(...xs)) / 2, 60]
  }

  // Everything that keeps clear of the letters themselves.
  for (const st of strokes) {
    st.badges = []
    for (let far = 16; far <= 30; far += 1) {
      for (let a = 0; a < 360; a += 7.5) {
        const b = [r1(st.start[0] + far * Math.cos((a * Math.PI) / 180)), r1(st.start[1] + far * Math.sin((a * Math.PI) / 180))]
        if (b[1] < CLEAR.top || b[0] < -30 || b[0] > right + 30) continue
        if (strokes.some((x) => minDist(x.line, b) < (x.dot ? CLEAR.badgeDot : CLEAR.badgeStroke))) continue
        if (strokes.some((x) => dist(x.start, st.start) > 3 && dist(b, x.start) < dist(b, st.start) + CLEAR.nearest)) continue
        st.badges.push({ b, cost: far - 16 + Math.max(0, far - 21) * 3 })
      }
    }
    st.arrows = []
    if (st.dot) st.arrows.push({ arrow: null, cost: 0 })
    else {
      const mid = middle(st)
      const run = withLeadIn(st.points)
      for (const length of [24, 17, 12]) {
        for (const from of [5, 8, 12, 16, 20, 26, 32, -4, -8, -14]) {
          for (const offset of [11, 12.5]) {
            for (const side of [1, -1]) {
              const arrow = arrowAlong(run, side, from, offset, length)
              if (!arrow || arrow.line.some((p) => p[1] < CLEAR.top)) continue
              if (strokes.some((x) => minBetween(arrow.line, x.line) < CLEAR.arrowStroke || minBetween(arrow.head, x.line) < CLEAR.headStroke)) continue
              // Outside the letter reads best, close to the start.
              const outside = dist(arrow.line[0], mid) >= dist(st.start, mid)
              st.arrows.push({ arrow, cost: (from < 0 ? 12 - from : from) * 0.6 + (24 - length) * 0.6 + (offset - 11) + (outside ? 0 : 4) })
            }
          }
        }
      }
    }
    st.badges.length || st.badges.push({ b: [st.start[0] - 21, st.start[1]], cost: 999 })
    st.arrows.length || st.arrows.push({ arrow: null, cost: 999 })
  }

  // Choose number and arrow together, stroke by stroke, until nothing improves.
  const inkBetween = (b, tail) => [0.3, 0.4, 0.5, 0.6, 0.7].some((t) => strokes.some((x) => minDist(x.line, [b[0] + (tail[0] - b[0]) * t, b[1] + (tail[1] - b[1]) * t]) < 3.5))
  const reach = (b, arrow) => (arrow ? Math.min(minDist(arrow.line, b), minDist(arrow.head, b)) : Infinity)
  const clash = (short) => (short > 0 ? 100 + short * 20 : 0)
  const versus = (a, b) => {
    let c = (a.arrow ? clash(CLEAR.badgeArrow - dist(a.arrow.aim, b.b)) : 0) + (b.arrow ? clash(CLEAR.badgeArrow - dist(b.arrow.aim, a.b)) : 0) + clash(CLEAR.badgeBadge - dist(a.b, b.b)) + clash(CLEAR.badgeArrow - reach(a.b, b.arrow)) + clash(CLEAR.badgeArrow - reach(b.b, a.arrow))
    if (a.arrow && b.arrow) {
      c += clash(CLEAR.arrowArrow - Math.min(minBetween(a.arrow.line, b.arrow.line), minBetween(a.arrow.head, b.arrow.line), minBetween(a.arrow.line, b.arrow.head)))
      c += clash(dist(a.b, a.arrow.line[0]) + CLEAR.nearest - dist(a.b, b.arrow.line[0])) + clash(dist(b.b, b.arrow.line[0]) + CLEAR.nearest - dist(b.b, a.arrow.line[0]))
    }
    return c
  }
  for (const st of strokes) {
    st.pairs = []
    for (const { b, cost } of st.badges) {
      for (const x of st.arrows) {
        const gap = reach(b, x.arrow)
        if (gap < CLEAR.badgeArrow) continue
        st.pairs.push({ b, arrow: x.arrow, cost: cost + x.cost + (x.arrow ? dist(b, x.arrow.line[0]) + (inkBetween(b, x.arrow.line[0]) ? 14 : 0) : 0) })
      }
    }
    st.pairs.sort((p, q) => p.cost - q.cost)
    if (!st.pairs.length) st.pairs.push({ b: st.badges[0].b, arrow: st.arrows[0].arrow, cost: 999 })
  }
  // From the first stroke on and from the last one back; the better result wins.
  const solve = (order) => {
    const pick = new Map(order.map((st) => [st, null]))
    for (let round = 0; round < 6; round++) {
      let moved = false
      for (const st of order) {
        const others = order.filter((x) => x !== st && pick.get(x)).map((x) => pick.get(x))
        let best = pick.get(st)
        let bestCost = best ? others.reduce((c, x) => c + versus(best, x), best.cost) : Infinity
        for (const pair of st.pairs) {
          if (pair.cost >= bestCost) break
          let c = pair.cost
          for (const x of others) if ((c += versus(pair, x)) >= bestCost) break
          if (c < bestCost - 1e-6) [best, bestCost] = [pair, c]
        }
        if (best !== pick.get(st)) moved = true
        pick.set(st, best)
      }
      if (!moved) break
    }
    const picks = [...pick.values()]
    return { pick, cost: picks.reduce((c, a, i) => c + a.cost + picks.slice(i + 1).reduce((d, x) => d + versus(a, x), 0), 0) }
  }
  const tries = [strokes, [...strokes].reverse(), [...strokes].sort((a, b) => a.pairs.length - b.pairs.length)].map(solve)
  const { pick } = tries.reduce((a, b) => (b.cost < a.cost - 1e-6 ? b : a))
  const out = strokes.map((st) => ({ item: st.item, number: st.number, dot: !!st.dot, start: st.start, badge: pick.get(st).b, arrow: pick.get(st).arrow }))
  cache.set(id, out)
  return out
}

const path = (points) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${r1(x)} ${r1(y)}`).join('')

/** The numbers and arrows of one or more model letters. `items`: [{ glyph, x }], x in letter units; (x, y) is the top line. */
export function StrokeGuide({ items, x, y, cap, colors, titleFont }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${cap / 100})`}>
      {strokeHints(items).map((h) => (
        <g key={`${h.item}-${h.number}`}>
          {h.arrow ? <path d={path(h.arrow.line)} fill="none" stroke={colors.arrow} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" /> : null}
          {h.arrow ? <path d={`${path(h.arrow.head)}Z`} fill={colors.arrow} stroke={colors.arrow} strokeWidth={1.5} strokeLinejoin="round" /> : null}
          <circle cx={h.badge[0]} cy={h.badge[1]} r={BADGE_R} fill={colors.badge} stroke={colors.mode === 'bw' ? colors.ink : 'none'} strokeWidth={2} />
          <text x={h.badge[0]} y={h.badge[1] + 0.35 * 15} textAnchor="middle" fill={colors.badgeText} {...fontAttrs(titleFont, 15)}>
            {h.number}
          </text>
        </g>
      ))}
    </g>
  )
}
