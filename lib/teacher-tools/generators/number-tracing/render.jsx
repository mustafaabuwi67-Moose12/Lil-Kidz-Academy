/**
 * Number Tracing & Number Lines: options -> worksheet pages (+ answer keys).
 * Pure and deterministic for the same options and seed.
 *
 * Number order questions are runs of consecutive numbers: element keys say
 * where each number sits (q<i>-s<j> shown, q<i>-b<j> blank, q<i>-a<j> answer),
 * so the Worksheet Factory can check that every run counts up by one.
 */
import { newStrokeNumbers } from '@/lib/teacher-tools/drawing'
import { getGlyph } from '@/lib/teacher-tools/handwriting'
import { getPaper } from '@/lib/teacher-tools/paper'
import { chunk, rng, shuffle } from '@/lib/teacher-tools/random'
import { AnswerText, fadeVariant, handWidth, HandWord, WriteBox } from '@/lib/teacher-tools/render/activities'
import { colorsFor } from '@/lib/teacher-tools/render/colors'
import { pageLayout, WorksheetPage } from '@/lib/teacher-tools/render/page'
import { GuideLines, Letter, StrokeHints, Text } from '@/lib/teacher-tools/render/primitives'
import { StrokeGuide } from '@/lib/teacher-tools/render/stroke-guide'
import { FONTS } from '@/lib/teacher-tools/render/text'
import { getTheme } from '@/lib/teacher-tools/themes'
import { normalize } from './config'
import { ACTIVITIES, RANGES } from './content'

const TRACE_ROWS = 6
const PER_PAGE = { 'missing-numbers': 7, 'before-after': 12, 'number-line': 5 }

export function renderNumberTracing(input) {
  const o = normalize(input)
  const paper = getPaper(o.paper)
  const theme = getTheme(o.theme)
  const colors = colorsFor(o.mode, theme)
  const layout = pageLayout(paper, { nameLine: o.nameLine })
  const rand = rng(o.seed)
  const act = ACTIVITIES[o.activity]
  const ctx = { o, act, layout, colors, theme }
  const pages = []

  if (o.activity === 'trace-numbers') {
    chunk(o.numbers, TRACE_ROWS).forEach((nums, p) => pages.push({ key: `ws-${p}`, label: `Worksheet ${p + 1}`, short: String(p + 1), element: tracePage(nums, ctx) }))
    return { options: o, paper, pages, maxRows: Infinity, warnings: [] }
  }

  const r = RANGES[o.range]
  const between = (a, b) => a + Math.floor(rand() * (b - a + 1))
  const sheets = []
  for (let p = 0; p < o.pages; p++) {
    const qs = []
    // No question appears twice on a page: blanks that would repeat one are drawn again.
    const used = new Set()
    const freshBlanks = (start, places, count) => {
      let blanks
      for (let k = 0; k < 40; k++) {
        blanks = shuffle(places, rand).slice(0, count).sort((a, b) => a - b)
        if (!used.has(`${start}:${blanks}`)) break
      }
      used.add(`${start}:${blanks}`)
      return blanks
    }
    const n = PER_PAGE[o.activity]
    if (o.activity === 'missing-numbers') {
      const starts = shuffle(Array.from({ length: r.max - 5 - r.min + 1 }, (_, k) => r.min + k), rand)
      for (let i = 0; i < n; i++) {
        const start = starts[i % starts.length]
        qs.push({ start, length: 6, blanks: freshBlanks(start, o.drawing < 2 ? [0, 1, 2, 3, 4, 5] : [1, 2, 3, 4, 5], 2) })
      }
    } else if (o.activity === 'before-after') {
      const mids = shuffle(Array.from({ length: r.max - r.min - 1 }, (_, k) => r.min + 1 + k), rand)
      // To 10 there are only nine such questions, so that page has eight larger rows of two.
      for (let i = 0; i < Math.min(n, mids.length - (mids.length % 2)); i++) qs.push({ start: mids[i] - 1, length: 3, blanks: [0, 2] })
    } else {
      for (let i = 0; i < n; i++) {
        const start = r.max === 10 ? 0 : between(0, 10)
        qs.push({ start, length: 11, blanks: freshBlanks(start, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3) })
      }
    }
    sheets.push(qs)
  }
  const draw = o.activity === 'missing-numbers' ? missingPage : o.activity === 'before-after' ? beforeAfterPage : numberLinePage
  sheets.forEach((qs, p) => pages.push({ key: `ws-${p}`, label: `Worksheet ${p + 1}`, short: String(p + 1), element: draw(qs, { ...ctx, key: false }) }))
  if (o.answerKey) sheets.forEach((qs, p) => pages.push({ key: `key-${p}`, label: `Answer key ${p + 1}`, short: sheets.length > 1 ? `Key ${p + 1}` : 'Key', element: draw(qs, { ...ctx, key: true }) }))
  return { options: o, paper, pages, maxRows: Infinity, warnings: [] }
}

function page({ o, act, layout, colors, theme, key }, els) {
  return (
    <WorksheetPage layout={layout} colors={colors} theme={theme} title={act.title} subtitle={act.subtitle} nameLine={o.nameLine} badge={key ? 'Answer key' : null} label={`Number worksheet: ${act.title}${key ? ' (answer key)' : ''}`}>
      {els}
    </WorksheetPage>
  )
}

/** One row per number: a model with numbered strokes, then trace, fade and write. */
function tracePage(nums, ctx) {
  const { o, layout, colors } = ctx
  const c = layout.content
  const cap = 54
  const rowH = (c.height - 4) / TRACE_ROWS
  const els = []
  nums.forEach((n, i) => {
    const top = c.y + i * rowH + (rowH - cap * 1.0) / 2 - 4
    const text = String(n)
    els.push(<GuideLines key={`g${i}`} x={c.x} y={top} width={c.width} cap={cap} colors={colors} />)
    const s = cap / 100
    const guide = []
    let gx = c.x + 10
    ;[...text].forEach((d, k) => {
      const g = getGlyph(d, o.handwriting)
      els.push(<Letter key={`r${i}-m${k}`} glyph={g} x={gx} y={top} cap={cap} variant="model" colors={colors} weight={1.05} />)
      guide.push({ glyph: g, x: (gx - c.x - 10) / s })
      if (!newStrokeNumbers(o.drawing)) els.push(<StrokeHints key={`r${i}-h${k}`} glyph={g} x={gx} y={top} cap={cap} colors={colors} titleFont={FONTS.title} />)
      gx += g.width * s + 36 * s
    })
    if (newStrokeNumbers(o.drawing)) els.push(<StrokeGuide key={`r${i}-h`} items={guide} x={c.x + 10} y={top} cap={cap} colors={colors} titleFont={FONTS.title} />)
    const nw = handWidth(text, cap, o.handwriting)
    const startX = c.x + 10 + nw + 30
    els.push(<line key={`sep${i}`} x1={startX - 15} x2={startX - 15} y1={top - 6} y2={top + cap + 6} stroke={colors.faint} strokeWidth={1.2} />)
    const step = Math.max(cap * 0.62, 24)
    const per = Math.max(1, Math.floor((c.x + c.width - 8 - startX + step) / (nw + step)))
    for (let j = 0; j < per; j++) {
      const variant = o.drawing >= 2 && per < 6 ? fadeVariant(j, per) : j < 3 ? 'trace' : j < 4 ? 'faint' : j < 5 ? 'start' : 'blank'
      els.push(<HandWord key={`r${i}-t${j}`} text={text} x={startX + j * (nw + step)} y={top} cap={cap} colors={colors} style={o.handwriting} variant={variant} />)
    }
  })
  return page({ ...ctx, key: false }, els)
}

/** A box with a number in it, or a write-in box (with the answer on keys). */
function cell(els, q, i, j, x, y, w, h, cap, { o, colors, key }) {
  const value = String(q.start + j)
  if (q.blanks.includes(j)) {
    els.push(<WriteBox key={`q${i}-b${j}`} x={x} y={y} width={w} height={h} cap={cap} colors={colors} />)
    if (key) els.push(<AnswerText key={`q${i}-a${j}`} text={value} x={x + (w - handWidth(value, cap, o.handwriting)) / 2} top={y + (h - cap) / 2} cap={cap} colors={colors} style={o.handwriting} />)
  } else {
    els.push(<rect key={`q${i}-box${j}`} x={x} y={y} width={w} height={h} rx={10} fill={colors.mode === 'bw' ? '#FFFFFF' : '#F8FAFE'} stroke={colors.line} strokeWidth={1.2} />)
    els.push(<HandWord key={`q${i}-s${j}`} text={value} x={x + (w - handWidth(value, cap, o.handwriting)) / 2} y={y + (h - cap) / 2} cap={cap} colors={colors} style={o.handwriting} variant="model" />)
  }
}

function missingPage(qs, ctx) {
  const { layout, colors } = ctx
  const c = layout.content
  const n = PER_PAGE['missing-numbers']
  const gap = 10
  const h = (c.height - gap * (n - 1)) / n
  const els = []
  qs.forEach((q, i) => {
    const y = c.y + i * (h + gap)
    els.push(<Text key={`n${i}`} x={c.x + 4} y={y + h / 2 + 6} font={FONTS.bold} size={12} fill={colors.soft}>{`${i + 1}.`}</Text>)
    const bw = 66
    const bg = (c.width - 34 - bw * q.length) / (q.length - 1)
    const bh = Math.min(h - 8, 62)
    for (let j = 0; j < q.length; j++) cell(els, q, i, j, c.x + 30 + j * (bw + bg), y + (h - bh) / 2, bw, bh, bh * 0.56, ctx)
  })
  return page(ctx, els)
}

function beforeAfterPage(qs, ctx) {
  const { layout, colors } = ctx
  const c = layout.content
  const cols = 2
  const rows = Math.ceil(qs.length / cols)
  const gap = 10
  const w = (c.width - 16) / cols
  const h = (c.height - gap * (rows - 1)) / rows
  const els = []
  els.push(<line key="mid" x1={c.x + c.width / 2} x2={c.x + c.width / 2} y1={c.y} y2={c.y + c.height} stroke={colors.faint} strokeWidth={1} strokeDasharray="3 4" />)
  qs.forEach((q, i) => {
    const x = c.x + (i % cols) * (w + 16)
    const y = c.y + Math.floor(i / cols) * (h + gap)
    els.push(<Text key={`n${i}`} x={x + 2} y={y + 26} font={FONTS.bold} size={11} fill={colors.soft}>{`${i + 1}.`}</Text>)
    const bw = 64
    const bh = 54
    const bx = x + 24
    const bg = (w - 30 - 3 * bw) / 2
    for (let j = 0; j < 3; j++) cell(els, q, i, j, bx + j * (bw + bg), y + 6, bw, bh, bh * 0.56, ctx)
    els.push(<Text key={`q${i}-lb`} x={bx + bw / 2} y={y + bh + 22} font={FONTS.bold} size={10.5} fill={colors.soft} anchor="middle">before</Text>)
    els.push(<Text key={`q${i}-la`} x={bx + 2 * (bw + bg) + bw / 2} y={y + bh + 22} font={FONTS.bold} size={10.5} fill={colors.soft} anchor="middle">after</Text>)
  })
  return page(ctx, els)
}

function numberLinePage(qs, ctx) {
  const { o, layout, colors, key } = ctx
  const c = layout.content
  const n = PER_PAGE['number-line']
  const gap = 12
  const h = (c.height - gap * (n - 1)) / n
  const els = []
  qs.forEach((q, i) => {
    const y = c.y + i * (h + gap)
    els.push(<rect key={`r${i}`} x={c.x} y={y} width={c.width} height={h} rx={14} fill="#FFFFFF" stroke={colors.faint} strokeWidth={1.2} />)
    els.push(<Text key={`n${i}`} x={c.x + 12} y={y + 20} font={FONTS.bold} size={10} fill={colors.soft}>{`${i + 1}.`}</Text>)
    const lx0 = c.x + 30
    const lx1 = c.x + c.width - 30
    const ly = y + h * 0.36
    const step = (lx1 - lx0 - 24) / (q.length - 1)
    els.push(<line key={`q${i}-line`} x1={lx0} x2={lx1} y1={ly} y2={ly} stroke={colors.ink} strokeWidth={2.2} />)
    els.push(<path key={`q${i}-arl`} d={`M${lx0 + 9} ${ly - 7}L${lx0} ${ly}L${lx0 + 9} ${ly + 7}`} fill="none" stroke={colors.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />)
    els.push(<path key={`q${i}-arr`} d={`M${lx1 - 9} ${ly - 7}L${lx1} ${ly}L${lx1 - 9} ${ly + 7}`} fill="none" stroke={colors.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />)
    const cap = 22
    const bw = 40
    const bh = 40
    for (let j = 0; j < q.length; j++) {
      const tx = lx0 + 12 + j * step
      els.push(<line key={`q${i}-tick${j}`} x1={tx} x2={tx} y1={ly - 9} y2={ly + 9} stroke={colors.ink} strokeWidth={2} />)
      const value = String(q.start + j)
      const top = ly + 16
      if (q.blanks.includes(j)) {
        els.push(<WriteBox key={`q${i}-b${j}`} x={tx - bw / 2} y={top} width={bw} height={bh} cap={cap} colors={colors} />)
        if (key) els.push(<AnswerText key={`q${i}-a${j}`} text={value} x={tx - handWidth(value, cap, o.handwriting) / 2} top={top + (bh - cap) / 2} cap={cap} colors={colors} style={o.handwriting} />)
      } else {
        els.push(<HandWord key={`q${i}-s${j}`} text={value} x={tx - handWidth(value, cap, o.handwriting) / 2} y={top + (bh - cap) / 2} cap={cap} colors={colors} style={o.handwriting} variant="model" />)
      }
    }
  })
  return page(ctx, els)
}
