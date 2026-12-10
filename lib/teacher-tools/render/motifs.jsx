/**
 * Small decorative motifs for theme banners. Vector only, drawn in the theme's
 * colors (or as outlines in black-and-white). Each motif is centred on (0, 0)
 * and roughly 20 units across; `size` scales it.
 */

const star = (r, ri = r * 0.45) => {
  const pts = []
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const rr = i % 2 ? ri : r
    pts.push(`${(rr * Math.cos(a)).toFixed(2)} ${(rr * Math.sin(a)).toFixed(2)}`)
  }
  return `M${pts.join(' L')}Z`
}

const SHAPES = {
  confetti: (fill, stroke, i) =>
    [
      <circle key="a" r="6" fill={fill} stroke={stroke} strokeWidth="1.6" />,
      <rect key="b" x="-6" y="-6" width="12" height="12" rx="3" fill={fill} stroke={stroke} strokeWidth="1.6" transform="rotate(20)" />,
      <path key="c" d="M0 -7L7 6L-7 6Z" fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />,
    ][i % 3],
  stars: (fill, stroke) => <path d={star(10)} fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />,
  bubbles: (fill, stroke) => (
    <g>
      <circle r="8" fill={fill} fillOpacity={fill === '#FFFFFF' ? 1 : 0.55} stroke={stroke} strokeWidth="1.6" />
      <path d="M-4 -3.5A5 5 0 0 1 0 -5.5" fill="none" stroke={stroke === '#111111' ? stroke : '#FFFFFF'} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  ),
  leaves: (fill, stroke) => (
    <g>
      <path d="M-9 7C-9 -3 -1 -9 9 -9C9 1 1 9 -9 7Z" fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M-7 5L5 -5" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
    </g>
  ),
  autumn: (fill, stroke) => (
    <g>
      <path d="M0 -10L3 -4L9 -6L6 0L10 3L3 4L2 9L0 6L-2 9L-3 4L-10 3L-6 0L-9 -6L-3 -4Z" fill={fill} stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M0 6L0 12" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
    </g>
  ),
  footprints: (fill, stroke) => (
    <g>
      <ellipse cy="3" rx="6" ry="7" fill={fill} stroke={stroke} strokeWidth="1.4" />
      <ellipse cx="-6" cy="-7" rx="2.6" ry="3.6" fill={fill} stroke={stroke} strokeWidth="1.4" transform="rotate(-20 -6 -7)" />
      <ellipse cx="0" cy="-9" rx="2.6" ry="3.6" fill={fill} stroke={stroke} strokeWidth="1.4" />
      <ellipse cx="6" cy="-7" rx="2.6" ry="3.6" fill={fill} stroke={stroke} strokeWidth="1.4" transform="rotate(20 6 -7)" />
    </g>
  ),
  flowers: (fill, stroke) => (
    <g>
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={6 * Math.cos((a * Math.PI) / 180)} cy={6 * Math.sin((a * Math.PI) / 180)} r="4.4" fill={fill} stroke={stroke} strokeWidth="1.3" />
      ))}
      <circle r="3.4" fill={stroke === '#111111' ? '#FFFFFF' : '#FFD84D'} stroke={stroke} strokeWidth="1.3" />
    </g>
  ),
  moons: (fill, stroke, i) =>
    i % 2 ? (
      <path d={star(7)} fill={fill} stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
    ) : (
      <path d="M3 -9A9 9 0 1 0 9 5A7 7 0 1 1 3 -9Z" fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
    ),
  snowflakes: (fill, stroke) => {
    const c = stroke === '#111111' ? stroke : fill
    return (
      <g stroke={c} strokeWidth="1.8" strokeLinecap="round">
        {[0, 60, 120].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M0 -10L0 10M0 -6L-3 -9M0 -6L3 -9M0 6L-3 9M0 6L3 9" fill="none" />
          </g>
        ))}
      </g>
    )
  },
}

export function Motif({ type, x, y, size = 1, rotate = 0, index = 0, colors }) {
  const draw = SHAPES[type] || SHAPES.confetti
  const bw = colors.mode === 'bw'
  const fill = bw ? '#FFFFFF' : colors.motif[index % colors.motif.length]
  const stroke = colors.motifStroke
  return <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size})`}>{draw(fill, stroke, index)}</g>
}

/** A gentle scatter of motifs inside a box (deterministic: the same every time). */
export function MotifCluster({ type, x, y, width, height, colors, count = 6 }) {
  const spots = [
    [0.12, 0.3, 1.0, -12], [0.36, 0.7, 0.8, 18], [0.55, 0.28, 1.15, 6],
    [0.76, 0.68, 0.9, -20], [0.92, 0.3, 1.05, 14], [0.27, 0.12, 0.65, 30],
    [0.66, 0.08, 0.6, -8], [0.86, 0.92, 0.6, 22],
  ].slice(0, count)
  return (
    <g>
      {spots.map(([fx, fy, s, r], i) => (
        <Motif key={i} type={type} x={x + fx * width} y={y + fy * height} size={s} rotate={r} index={i} colors={colors} />
      ))}
    </g>
  )
}
