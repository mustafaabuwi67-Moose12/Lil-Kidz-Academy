/**
 * Building blocks for activity worksheets (phonics, counting, flashcards,
 * names): handwritten words, write-in boxes, answer choices, ten frames,
 * picture groups and cut lines. Pure functions of their props, like primitives.jsx.
 */
import { layoutWord } from '@/lib/teacher-tools/handwriting'
import { GuideLines, Illustration, Letter, Text } from './primitives'
import { FONTS } from './text'

/** Width of a handwritten word at a cap height, in points. */
export function handWidth(text, cap, style) {
  return layoutWord(String(text), style).width * (cap / 100)
}

/**
 * A word in the classroom handwriting style. (x, y) is the top line.
 * `variants` may be one variant for every letter or a function (index) => variant.
 */
export function HandWord({ text, x, y, cap, colors, style, variant = 'model', weight = 1 }) {
  const { items } = layoutWord(String(text), style)
  const s = cap / 100
  return (
    <g>
      {items.map((it, i) => (
        <Letter key={i} glyph={it.glyph} x={x + it.x * s} y={y} cap={cap} colors={colors} weight={weight} variant={typeof variant === 'function' ? variant(i, it) : variant} />
      ))}
    </g>
  )
}

/** The i-th of n places in a "trace, then write" row: dotted, lighter, a start dot, then space. Never without the last two. */
export function fadeVariant(i, n) {
  const traced = Math.max(1, Math.min(2, n - 3))
  const faint = Math.max(0, Math.min(2, n - traced - (n > 4 ? 1 : 2)))
  if (n === 1 || i < traced) return 'trace'
  if (i < traced + faint) return 'faint'
  return i === traced + faint ? 'start' : 'blank'
}

/** A rounded box with handwriting lines inside, for writing an answer. */
export function WriteBox({ x, y, width, height, colors, cap, descender = false }) {
  const k = cap || Math.min(height * 0.5, 44)
  const top = y + (height - k * (descender ? 1.5 : 1)) / 2
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx={10} fill="#FFFFFF" stroke={colors.line} strokeWidth={1.2} />
      <GuideLines x={x + 6} y={top} width={width - 12} cap={k} colors={colors} descender={descender} />
    </g>
  )
}

/** A row of answer choices (letters or numbers) to circle. `answer` is circled when `showAnswer`. */
export function ChoiceRow({ items, answer, x, y, width, size = 30, colors, showAnswer = false, font = FONTS.title }) {
  const step = width / items.length
  return (
    <g>
      {items.map((it, i) => {
        const cx = x + step * (i + 0.5)
        const isAnswer = showAnswer && String(it) === String(answer)
        return (
          <g key={`${it}-${i}`}>
            <Text x={cx} y={y + size * 0.36} font={font} size={size} fill={colors.ink} anchor="middle">{String(it)}</Text>
            {isAnswer ? <ellipse cx={cx} cy={y} rx={size * 0.62} ry={size * 0.62} fill="none" stroke={colors.mode === 'bw' ? colors.ink : '#1FA463'} strokeWidth={3} /> : null}
          </g>
        )
      })}
    </g>
  )
}

/** A ten frame (2 × 5). `filled` counters are drawn; `cell` is the square size. */
export function TenFrame({ x, y, cell, filled = 0, colors, counter }) {
  const cells = []
  for (let i = 0; i < 10; i++) {
    const cx = x + (i % 5) * cell
    const cy = y + Math.floor(i / 5) * cell
    cells.push(<rect key={`c${i}`} x={cx} y={cy} width={cell} height={cell} fill="#FFFFFF" stroke={colors.line} strokeWidth={1.4} />)
    if (i < filled) {
      cells.push(<circle key={`d${i}`} cx={cx + cell / 2} cy={cy + cell / 2} r={cell * 0.32} fill={colors.mode === 'bw' ? '#FFFFFF' : counter || colors.accent} stroke={colors.ink} strokeWidth={1.6} />)
    }
  }
  return (
    <g>
      {cells}
      <rect x={x} y={y} width={cell * 5} height={cell * 2} fill="none" stroke={colors.ink} strokeWidth={2} rx={3} />
    </g>
  )
}

/**
 * Arrange `count` copies of an illustration neatly inside a box (as large as
 * fits), row by row and centred, so children can count them one by one.
 */
export function PictureGroup({ id, count, x, y, width, height, mode, gap = 0.12, maxSize = 120 }) {
  if (!count) return null
  let best = { cols: 1, rows: count, size: 0 }
  for (let cols = 1; cols <= count; cols++) {
    const rows = Math.ceil(count / cols)
    const size = Math.min(width / (cols + (cols - 1) * gap), height / (rows + (rows - 1) * gap), maxSize)
    if (size > best.size + 0.01) best = { cols, rows, size }
  }
  const { cols, rows, size } = best
  const g = size * gap
  const out = []
  const totalH = rows * size + (rows - 1) * g
  for (let i = 0; i < count; i++) {
    const r = Math.floor(i / cols)
    const inRow = Math.min(cols, count - r * cols)
    const rowW = inRow * size + (inRow - 1) * g
    const c = i - r * cols
    out.push(<Illustration key={i} id={id} x={x + (width - rowW) / 2 + c * (size + g)} y={y + (height - totalH) / 2 + r * (size + g)} size={size} mode={mode} />)
  }
  return <g>{out}</g>
}

/** Dashed cut lines between cards, with small scissors at the top-left corner. */
export function CutGrid({ x, y, width, height, cols, rows, colors }) {
  const lines = []
  const dash = '6 5'
  for (let c = 0; c <= cols; c++) {
    const lx = x + (width * c) / cols
    lines.push(<line key={`v${c}`} x1={lx} x2={lx} y1={y} y2={y + height} stroke={colors.soft} strokeWidth={0.9} strokeDasharray={dash} />)
  }
  for (let r = 0; r <= rows; r++) {
    const ly = y + (height * r) / rows
    lines.push(<line key={`h${r}`} x1={x} x2={x + width} y1={ly} y2={ly} stroke={colors.soft} strokeWidth={0.9} strokeDasharray={dash} />)
  }
  return (
    <g>
      {lines}
      <Scissors x={x + 14} y={y - 0.5} colors={colors} />
    </g>
  )
}

/** A small scissors mark that sits on a cut line (pointing right). */
export function Scissors({ x, y, colors, size = 12 }) {
  const k = size / 12
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} fill="none" stroke={colors.ink} strokeWidth={1.4} strokeLinecap="round">
      <rect x={-8} y={-6} width={20} height={12} fill="#FFFFFF" stroke="none" />
      <circle cx={-4} cy={-3.4} r={2.6} />
      <circle cx={-4} cy={3.4} r={2.6} />
      <path d="M-1.8 -2L9 3.2M-1.8 2L9 -3.2" />
    </g>
  )
}

/** A dotted line from (x1, y1) to (x2, y2): the "draw a line" answer in answer keys. */
export function AnswerLine({ x1, y1, x2, y2, colors }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={colors.mode === 'bw' ? colors.ink : '#1FA463'} strokeWidth={2.6} strokeLinecap="round" />
}

/** A round "dot" to start a line from (matching activities). */
export function Dot({ cx, cy, colors, r = 5 }) {
  return <circle cx={cx} cy={cy} r={r} fill={colors.ink} />
}

/** Vertical centre of a glyph (in points from the top line) for ringing or centring it. */
export function glyphMiddle(glyph, cap) {
  return glyph.zone === 'small' ? cap * 0.75 : glyph.zone === 'descender' ? cap * 1.0 : cap * 0.5
}

/**
 * Letters or numbers in the classroom handwriting, spread across a width, with
 * the correct one ringed on answer keys. `top` is the top line for the glyphs.
 */
export function GlyphChoices({ items, answer, showAnswer = false, x, top, width, cap, colors, style, getGlyph }) {
  const step = width / items.length
  return (
    <g>
      {items.map((ch, i) => {
        const cx = x + step * (i + 0.5)
        const glyphs = [...String(ch)].map((c) => getGlyph(c, style))
        const w = handWidth(ch, cap, style)
        const mid = top + glyphMiddle(glyphs[glyphs.length - 1], cap)
        const ring = Math.max(cap * 0.62, w / 2 + cap * 0.3)
        return (
          <g key={`${ch}-${i}`}>
            <HandWord text={ch} x={cx - w / 2} y={top} cap={cap} colors={colors} style={style} variant="model" />
            {showAnswer && String(ch) === String(answer) ? (
              <ellipse cx={cx} cy={mid} rx={ring} ry={Math.max(cap * 0.62, ring * 0.92)} fill="none" stroke={colors.mode === 'bw' ? colors.ink : '#1FA463'} strokeWidth={3} />
            ) : null}
          </g>
        )
      })}
    </g>
  )
}

/** The answer written into a box on an answer key (green model letters). */
export function AnswerText({ text, x, top, cap, colors, style }) {
  const answerColors = { ...colors, ink: colors.mode === 'bw' ? colors.ink : '#1FA463' }
  return <HandWord text={text} x={x} y={top} cap={cap} colors={answerColors} style={style} variant="model" />
}
