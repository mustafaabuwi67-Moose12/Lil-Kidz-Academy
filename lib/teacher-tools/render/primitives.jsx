/**
 * Drawing primitives shared by every worksheet tool. Pure functions of their
 * props (no hooks, no browser APIs), so the same pages render in the live
 * preview, the PDF, printing and, later, server-side or batch generators.
 */
import { artwork, ASSET_VIEWBOX } from '@/lib/learning-assets/illustrations.generated'
import { GUIDE } from '@/lib/teacher-tools/handwriting'
import { fontAttrs } from './text'

/**
 * Handwriting guide: solid top line, dashed midline, solid baseline and an
 * optional light descender line. `y` is the top line; `cap` the distance from
 * top line to baseline, in points.
 */
export function GuideLines({ x, y, width, cap, colors, descender = false }) {
  const mid = y + cap / 2
  const base = y + cap
  const w = Math.max(0.8, cap / 60)
  return (
    <g fill="none" strokeLinecap="round">
      <line x1={x} x2={x + width} y1={y} y2={y} stroke={colors.line} strokeWidth={w} />
      <line x1={x} x2={x + width} y1={mid} y2={mid} stroke={colors.midline} strokeWidth={w * 0.75} strokeDasharray={`${cap / 7} ${cap / 7}`} />
      <line x1={x} x2={x + width} y1={base} y2={base} stroke={colors.line} strokeWidth={w * 1.35} />
      {descender ? <line x1={x} x2={x + width} y1={base + cap / 2} y2={base + cap / 2} stroke={colors.faint} strokeWidth={w * 0.8} strokeDasharray={`${cap / 30} ${cap / 18}`} /> : null}
    </g>
  )
}

/**
 * One handwritten letter. Variants:
 *   model  solid letter to copy
 *   trace  dotted letter with green start dots
 *   faint  lighter dotted letter with start dots (fading support)
 *   start  only the start dot of the first stroke (write it yourself)
 *   model-start  solid letter with green start dots
 *   blank  nothing (space to write)
 * (x, y) is the top line, `cap` the top-to-baseline height in points.
 */
export function Letter({ glyph, x, y, cap, variant = 'trace', colors, weight = 1 }) {
  if (!glyph || variant === 'blank') return null
  const s = cap / (GUIDE.base - GUIDE.top)
  const parts = []
  const startR = 6
  glyph.strokes.forEach((st, i) => {
    if (variant === 'start') return
    if (st.dot) {
      const fill = variant === 'model' || variant === 'model-start' ? colors.ink : variant === 'faint' ? colors.faint : colors.trace
      parts.push(<circle key={`d${i}`} cx={st.start[0]} cy={st.start[1]} r={(variant === 'model' || variant === 'model-start' ? 6.5 * weight : 5.5) * (st.mark ? 0.85 : 1)} fill={fill} />)
      return
    }
    if (variant === 'model' || variant === 'model-start') {
      parts.push(<path key={`s${i}`} d={st.d} fill="none" stroke={colors.ink} strokeWidth={8.5 * weight * (st.mark ? 0.85 : 1)} strokeLinecap="round" strokeLinejoin="round" />)
    } else {
      parts.push(
        <path
          key={`s${i}`}
          d={st.d}
          fill="none"
          stroke={variant === 'faint' ? colors.faint : colors.trace}
          strokeWidth={st.mark ? 5 : 6.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={st.mark ? '0.01 8' : '0.01 11.5'}
        />,
      )
    }
  })
  if (variant === 'trace' || variant === 'faint' || variant === 'start' || variant === 'model-start') {
    const starts = variant === 'start' ? glyph.strokes.slice(0, 1) : glyph.strokes.filter((st) => !st.dot)
    starts.forEach((st, i) => parts.push(<circle key={`p${i}`} cx={st.start[0]} cy={st.start[1]} r={st.mark ? 4.5 : startR} fill={colors.start} />))
  }
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{parts}</g>
}

/**
 * Numbered stroke-order badges and direction arrows for a model letter,
 * placed beside each stroke's start on the side away from the letter's centre.
 */
export function StrokeHints({ glyph, x, y, cap, colors, titleFont }) {
  const s = cap / (GUIDE.base - GUIDE.top)
  const cy = glyph.zone === 'small' ? 75 : glyph.zone === 'descender' ? 90 : 50
  const cx = glyph.width / 2
  const out = []
  const placed = []
  glyph.strokes.forEach((st, i) => {
    const [sx, sy] = st.start
    const [tx, ty] = st.tangent
    let [px, py] = [-ty, tx]
    if ((cx - sx) * px + (cy - sy) * py > 0) [px, py] = [-px, -py]
    if (st.dot) [px, py] = [-1, 0]
    // Badge position: beside the start, on the outside; if another badge is
    // already there (strokes that start close together), try the other side,
    // then further out, then behind the start.
    const options = [
      [px * 21 - tx * 2, py * 21 - ty * 2],
      [-px * 21 - tx * 2, -py * 21 - ty * 2],
      [px * 21 - tx * 20, py * 21 - ty * 20],
      [px * 40, py * 40],
      [-tx * 24, -ty * 24],
      [-px * 40, -py * 40],
    ]
    let [bx, by] = [sx + options[0][0], sy + options[0][1]]
    for (const [ox, oy] of options) {
      const cxx = sx + ox
      const cyy = sy + oy
      if (placed.every(([qx, qy]) => Math.hypot(qx - cxx, qy - cyy) >= 22)) {
        ;[bx, by] = [cxx, cyy]
        break
      }
    }
    placed.push([bx, by])
    out.push(
      <g key={`b${i}`}>
        <circle cx={bx} cy={by} r={10} fill={colors.badge} stroke={colors.mode === 'bw' ? colors.ink : 'none'} strokeWidth={2} />
        <text x={bx} y={by + 0.35 * 15} textAnchor="middle" fill={colors.badgeText} {...fontAttrs(titleFont, 15)}>
          {i + 1}
        </text>
      </g>,
    )
    if (st.dot) return
    const ax = sx + px * 9 + tx * 8
    const ay = sy + py * 9 + ty * 8
    const ex = ax + tx * 22
    const ey = ay + ty * 22
    const head = `M${ex + tx * 6} ${ey + ty * 6}L${ex - ty * 5} ${ey + tx * 5}L${ex + ty * 5} ${ey - tx * 5}Z`
    out.push(
      <g key={`a${i}`}>
        <line x1={ax} y1={ay} x2={ex} y2={ey} stroke={colors.arrow} strokeWidth={3.2} strokeLinecap="round" />
        <path d={head} fill={colors.arrow} stroke={colors.arrow} strokeWidth={1.5} strokeLinejoin="round" />
      </g>,
    )
  })
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{out}</g>
}

/** An illustration from the shared asset library, fitted into a square. */
export function Illustration({ id, x, y, size, mode }) {
  const art = artwork[id]
  if (!art) return null
  const vb = Number(ASSET_VIEWBOX.split(' ')[2]) || 200
  return <g transform={`translate(${x} ${y}) scale(${size / vb})`} dangerouslySetInnerHTML={{ __html: mode === 'bw' ? art.bw : art.color }} />
}

/** The Little Kidz Academy sun, used in the worksheet footer. */
export function SunMark({ x, y, size, colors }) {
  const bw = colors.mode === 'bw'
  const rays = []
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4
    rays.push(<line key={i} x1={Math.cos(a) * 13} y1={Math.sin(a) * 13} x2={Math.cos(a) * 18} y2={Math.sin(a) * 18} />)
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 40})`}>
      <g stroke={bw ? '#111111' : '#F5A623'} strokeWidth="3" strokeLinecap="round">{rays}</g>
      <circle r="10" fill={bw ? '#FFFFFF' : '#FFD84D'} stroke={bw ? '#111111' : '#1B2559'} strokeWidth="2.2" />
      <circle cx="-3.4" cy="-1.5" r="1.3" fill={bw ? '#111111' : '#1B2559'} />
      <circle cx="3.4" cy="-1.5" r="1.3" fill={bw ? '#111111' : '#1B2559'} />
      <path d="M-4 2.5C-2 5 2 5 4 2.5" fill="none" stroke={bw ? '#111111' : '#1B2559'} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  )
}

/** Text in one of the bundled fonts. */
export function Text({ x, y, font, size, fill, anchor = 'start', children }) {
  return (
    <text x={x} y={y} fill={fill} textAnchor={anchor} {...fontAttrs(font, size)}>
      {children}
    </text>
  )
}
