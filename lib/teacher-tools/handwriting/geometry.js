/**
 * Geometry helpers for single-line (centerline) handwriting strokes.
 *
 * Coordinates are in "letter units": the top line is y = 0, the dashed
 * midline y = 50, the baseline y = 100 and the descender line y = 150.
 * Capitals and tall letters use 0–100, small letters 50–100.
 *
 * A stroke is built from straight lines and elliptical arcs (converted to
 * cubic Béziers, so the result is plain SVG path data that browsers, the PDF
 * engine and future server-side tools all draw identically). Each stroke
 * remembers where it starts and the direction of travel there, which the
 * worksheet uses for the green start dot and the stroke-direction arrow.
 */

const rad = (deg) => (deg * Math.PI) / 180
const r2 = (n) => Math.round(n * 100) / 100
const norm = ([x, y]) => {
  const l = Math.hypot(x, y) || 1
  return [x / l, y / l]
}

export class StrokeBuilder {
  constructor() {
    this.d = ''
    this.start = null
    this.tangent = null
    this.cur = null
    this.minX = Infinity
    this.maxX = -Infinity
  }

  track(x) {
    this.minX = Math.min(this.minX, x)
    this.maxX = Math.max(this.maxX, x)
  }

  move(x, y) {
    if (this.start) throw new Error('A stroke has one starting point; start a new stroke instead.')
    this.d += `M${r2(x)} ${r2(y)}`
    this.start = [x, y]
    this.cur = [x, y]
    this.track(x)
    return this
  }

  line(x, y) {
    if (!this.cur) throw new Error('move() first')
    if (!this.tangent) this.tangent = norm([x - this.cur[0], y - this.cur[1]])
    this.d += `L${r2(x)} ${r2(y)}`
    this.cur = [x, y]
    this.track(x)
    return this
  }

  /** Elliptical arc around (cx, cy) from angle a0 to a1 (degrees; 0 = right, 90 = down). */
  arc(cx, cy, rx, a0, a1, ry = rx) {
    const p = (a) => [cx + rx * Math.cos(rad(a)), cy + ry * Math.sin(rad(a))]
    const dir = Math.sign(a1 - a0) || 1
    const vel = (a) => [-rx * Math.sin(rad(a)) * dir, ry * Math.cos(rad(a)) * dir]
    const [sx, sy] = p(a0)
    if (!this.cur) this.move(sx, sy)
    else if (Math.hypot(this.cur[0] - sx, this.cur[1] - sy) > 0.01) this.line(sx, sy)
    if (!this.tangent) this.tangent = norm(vel(a0))
    const steps = Math.max(1, Math.ceil(Math.abs(a1 - a0) / 90))
    const span = (a1 - a0) / steps
    for (let i = 0; i < steps; i++) {
      const a = a0 + span * i
      const b = a + span
      const k = (4 / 3) * Math.tan(rad(Math.abs(span)) / 4)
      const [x0, y0] = p(a)
      const [x3, y3] = p(b)
      const [vx0, vy0] = vel(a)
      const [vx3, vy3] = vel(b)
      const c1 = [x0 + (k * vx0), y0 + (k * vy0)]
      const c2 = [x3 - (k * vx3), y3 - (k * vy3)]
      this.d += `C${r2(c1[0])} ${r2(c1[1])} ${r2(c2[0])} ${r2(c2[1])} ${r2(x3)} ${r2(y3)}`
      this.cur = [x3, y3]
      // Track horizontal extent of the arc (sampled).
      for (let t = 0; t <= 4; t++) this.track(p(a + (span * t) / 4)[0])
    }
    return this
  }

  done() {
    return { d: this.d, start: this.start, tangent: this.tangent || [0, 1], minX: this.minX, maxX: this.maxX }
  }
}

export const stroke = () => new StrokeBuilder()

/** A dot (as on i and j): drawn as a filled circle, traced by tapping. */
export const dot = (x, y) => ({ dot: true, start: [x, y], tangent: [0, 1], d: '', minX: x, maxX: x })

/**
 * Normalise a glyph: shift it so its leftmost ink is at x = 0 and compute its
 * advance width. `strokes` are in the order a child writes them.
 */
export function glyph(strokes, { zone = 'tall' } = {}) {
  const minX = Math.min(...strokes.map((s) => s.minX))
  const maxX = Math.max(...strokes.map((s) => s.maxX))
  const shift = -minX
  const moved = strokes.map((s) => ({
    dot: !!s.dot,
    d: s.dot ? '' : shiftPath(s.d, shift),
    start: [s.start[0] + shift, s.start[1]],
    tangent: s.tangent,
    minX: s.minX + shift,
    maxX: s.maxX + shift,
    ...(s.mark ? { mark: true } : {}),
  }))
  return { strokes: moved, width: maxX - minX, zone }
}

function shiftPath(d, dx) {
  if (!dx) return d
  // Paths only use absolute M, L and C commands: x values are every even number.
  return d.replace(/([MLC])([^MLC]+)/g, (_, cmd, args) => {
    const nums = args.trim().split(/\s+/).map(Number)
    return cmd + nums.map((n, i) => (i % 2 === 0 ? r2(n + dx) : n)).join(' ')
  })
}
