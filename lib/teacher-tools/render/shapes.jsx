/**
 * Vector shapes for the Shapes and Patterns makers (no illustrations needed).
 * Pure functions of their props, like primitives.jsx.
 *
 * SHAPES holds the facts the worksheets teach and the Worksheet Factory checks:
 * straight sides and corners (vertices) of each flat shape. Curved shapes
 * (circle, oval) have no straight sides and no corners. Star and heart are
 * "fun shapes": they are named and found, but never used for side/corner counting.
 *
 *   <ShapeFigure kind="triangle" cx cy size variant colors fill />
 *   variant: model (filled), outline (to color in), trace (dotted outline to trace), ghost (very light)
 */

export const SHAPES = {
  circle: { name: 'circle', plural: 'circles', sides: 0, corners: 0, curved: true },
  oval: { name: 'oval', plural: 'ovals', sides: 0, corners: 0, curved: true },
  square: { name: 'square', plural: 'squares', sides: 4, corners: 4 },
  rectangle: { name: 'rectangle', plural: 'rectangles', sides: 4, corners: 4 },
  triangle: { name: 'triangle', plural: 'triangles', sides: 3, corners: 3 },
  diamond: { name: 'diamond', plural: 'diamonds', sides: 4, corners: 4, note: 'a rhombus' },
  pentagon: { name: 'pentagon', plural: 'pentagons', sides: 5, corners: 5 },
  hexagon: { name: 'hexagon', plural: 'hexagons', sides: 6, corners: 6 },
  star: { name: 'star', plural: 'stars', sides: 10, corners: 10, fun: true },
  heart: { name: 'heart', plural: 'hearts', sides: null, corners: null, fun: true, curved: true },
}
export const SHAPE_IDS = Object.keys(SHAPES)

/** Friendly fill colors for color printing (black-and-white prints white fills). */
export const SHAPE_FILLS = {
  circle: '#FF6B6B', oval: '#FFB443', square: '#4C9BEF', rectangle: '#5FD3C4', triangle: '#4CC46A',
  diamond: '#9B6BFF', pentagon: '#FF8FB1', hexagon: '#FFD84D', star: '#FFC93C', heart: '#FF5A7A',
}

const polygon = (n, cx, cy, r, rot = -Math.PI / 2) =>
  Array.from({ length: n }, (_, i) => {
    const a = rot + (i * 2 * Math.PI) / n
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  })
const toPath = (pts) => `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`

/** SVG path for a shape that fits a `size` × `size` box centered on (cx, cy). */
export function shapePath(kind, cx, cy, size) {
  const h = size / 2
  switch (kind) {
    case 'circle':
      return `M${cx - h} ${cy}a${h} ${h} 0 1 0 ${size} 0a${h} ${h} 0 1 0 ${-size} 0Z`
    case 'oval': {
      const rx = h, ry = h * 0.64
      return `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`
    }
    case 'square': {
      const s = h * 0.86
      return toPath([[cx - s, cy - s], [cx + s, cy - s], [cx + s, cy + s], [cx - s, cy + s]])
    }
    case 'rectangle': {
      const w = h, t = h * 0.58
      return toPath([[cx - w, cy - t], [cx + w, cy - t], [cx + w, cy + t], [cx - w, cy + t]])
    }
    case 'triangle': {
      const top = cy - h * 0.9, base = cy + h * 0.78
      return toPath([[cx, top], [cx + h, base], [cx - h, base]])
    }
    case 'diamond':
      return toPath([[cx, cy - h], [cx + h * 0.68, cy], [cx, cy + h], [cx - h * 0.68, cy]])
    case 'pentagon':
      return toPath(polygon(5, cx, cy + h * 0.06, h))
    case 'hexagon':
      return toPath(polygon(6, cx, cy, h, 0))
    case 'star': {
      const pts = []
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? h * 0.42 : h
        const a = -Math.PI / 2 + (i * Math.PI) / 5
        pts.push([cx + r * Math.cos(a), cy + h * 0.06 + r * Math.sin(a)])
      }
      return toPath(pts)
    }
    case 'heart': {
      const t = cy - h * 0.45, b = cy + h * 0.9
      return `M${cx} ${b}C${cx - h * 1.25} ${cy + h * 0.05} ${cx - h * 0.85} ${t - h * 0.55} ${cx} ${t + h * 0.05}C${cx + h * 0.85} ${t - h * 0.55} ${cx + h * 1.25} ${cy + h * 0.05} ${cx} ${b}Z`
    }
    default:
      throw new Error(`Unknown shape ${kind}`)
  }
}

/** One shape. `fill` overrides the default color fill (color printing only). */
export function ShapeFigure({ kind, cx, cy, size, variant = 'model', colors, fill, strokeWidth }) {
  const d = shapePath(kind, cx, cy, size)
  const bw = colors.mode === 'bw'
  const sw = strokeWidth || Math.max(1.6, size / 28)
  if (variant === 'trace' || variant === 'ghost') {
    const dot = Math.max(1.4, size / 40)
    return (
      <path d={d} fill="none" stroke={variant === 'ghost' ? colors.faint : colors.trace} strokeWidth={dot * 1.6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`0.1 ${dot * 3.2}`} />
    )
  }
  const f = variant === 'outline' || bw ? '#FFFFFF' : fill || SHAPE_FILLS[kind]
  return <path d={d} fill={f} stroke={colors.ink} strokeWidth={sw} strokeLinejoin="round" />
}
