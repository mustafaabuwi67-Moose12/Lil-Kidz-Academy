/**
 * Patterns: options -> worksheet pages (+ answer keys). Pure and deterministic
 * for the same options and seed.
 *
 * Every pattern shows its repeating unit in full at least twice before "what
 * comes next" and at least once before a missing piece (with more after it), and
 * the things in a pattern differ in shape or picture (never only in color),
 * so each pattern has exactly one answer and works in black and white.
 */
import { themedPictures } from '@/lib/teacher-tools/assets'
import { getPaper } from '@/lib/teacher-tools/paper'
import { rng, shuffle } from '@/lib/teacher-tools/random'
import { colorsFor } from '@/lib/teacher-tools/render/colors'
import { AnswerRing, WordChoices } from '@/lib/teacher-tools/render/marks'
import { pageLayout, WorksheetPage } from '@/lib/teacher-tools/render/page'
import { Illustration, Text } from '@/lib/teacher-tools/render/primitives'
import { ShapeFigure } from '@/lib/teacher-tools/render/shapes'
import { FONTS } from '@/lib/teacher-tools/render/text'
import { getTheme } from '@/lib/teacher-tools/themes'
import { normalize } from './config'
import { ACTIVITIES, LEVELS, PATTERN_SHAPES, UNITS } from './content'

const ROWS = 4
const MAX_CELLS = 9

export function renderPatterns(input) {
  const o = normalize(input)
  const paper = getPaper(o.paper)
  const theme = getTheme(o.theme)
  const colors = colorsFor(o.mode, theme)
  const layout = pageLayout(paper, { nameLine: o.nameLine })
  const rand = rng(o.seed)
  const act = ACTIVITIES[o.activity]
  const units = LEVELS[o.level].units
  const pool = o.items === 'shapes' ? PATTERN_SHAPES : themedPictures('counting', theme.id, 4, o.assets).map((a) => a.id)
  const warnings = []

  const sheets = []
  let unitBag = []
  for (let p = 0; p < o.pages; p++) {
    const qs = []
    for (let i = 0; i < ROWS; i++) {
      if (!unitBag.length) unitBag = shuffle(units, rand)
      qs.push(makeQuestion(unitBag.shift(), shuffle(pool, rand).slice(0, 4), o.activity, rand))
    }
    sheets.push(qs)
  }
  const ctx = { o, act, layout, colors, theme }
  const pages = sheets.map((qs, p) => ({ key: `ws-${p}`, label: `Worksheet ${p + 1}`, short: String(p + 1), element: sheetPage(qs, { ...ctx, key: false }) }))
  if (o.answerKey) sheets.forEach((qs, p) => pages.push({ key: `key-${p}`, label: `Answer key ${p + 1}`, short: sheets.length > 1 ? `Key ${p + 1}` : 'Key', element: sheetPage(qs, { ...ctx, key: true }) }))
  return { options: o, paper, pages, maxRows: Infinity, warnings }
}

/** One pattern: the shown sequence, where the blank is, the answer and the choices. */
export function makeQuestion(unitName, symbols, activity, rand) {
  const unit = UNITS[unitName]
  const L = unit.length
  const kinds = new Set(unit).size
  const at = (j) => symbols[unit[j % L]]
  if (activity === 'name-pattern') {
    const shown = L === 4 ? 8 : 6
    return { unit: unitName, seq: Array.from({ length: shown }, (_, j) => at(j)), blank: null, answer: unitName }
  }
  // At least two full repeats before the blank.
  const extra = Math.floor(rand() * L)
  if (activity === 'what-next') {
    const shown = Math.min(2 * L + extra, MAX_CELLS - 1)
    const seq = Array.from({ length: shown + 1 }, (_, j) => (j < shown ? at(j) : null))
    const answer = at(shown)
    return { unit: unitName, seq, blank: shown, answer, choices: choicesFor(answer, symbols, kinds, rand) }
  }
  const shown = Math.min(2 * L + 2 + extra, MAX_CELLS)
  // The blank comes after one full unit and is never the last place (that would be "what comes next").
  const blank = L + Math.floor(rand() * (shown - 1 - L))
  const seq = Array.from({ length: shown }, (_, j) => (j === blank ? null : at(j)))
  const answer = at(blank)
  return { unit: unitName, seq, blank, answer, choices: choicesFor(answer, symbols, kinds, rand) }
}

function choicesFor(answer, symbols, kinds, rand) {
  const others = symbols.slice(0, kinds).filter((s) => s !== answer)
  while (others.length < 2) others.push(symbols[3])
  return shuffle([answer, ...others.slice(0, 2)], rand)
}

const NAME_CHOICES = { ab: ['AB', 'AAB', 'ABB'], three: ['AB', 'AAB', 'ABB'], all: ['AB', 'AAB', 'ABB', 'ABC', 'AABB'] }

function sheetPage(qs, { o, act, layout, colors, theme, key }) {
  const c = layout.content
  const gap = 12
  const h = (c.height - gap * (ROWS - 1)) / ROWS
  const els = []
  const item = (sym, k, cx, cy, size) =>
    o.items === 'shapes' ? (
      <ShapeFigure key={k} kind={sym} cx={cx} cy={cy} size={size * 0.86} variant="model" colors={colors} />
    ) : (
      <Illustration key={k} id={sym} x={cx - size / 2} y={cy - size / 2} size={size} mode={colors.mode} />
    )

  qs.forEach((q, i) => {
    const y = c.y + i * (h + gap)
    els.push(<rect key={`r${i}`} x={c.x} y={y} width={c.width} height={h} rx={14} fill="#FFFFFF" stroke={colors.faint} strokeWidth={1.2} />)
    els.push(<Text key={`n${i}`} x={c.x + 12} y={y + 20} font={FONTS.bold} size={10} fill={colors.soft}>{`${i + 1}.`}</Text>)

    // The pattern.
    const cells = q.seq.length
    const seqTop = y + 12
    const seqH = h * 0.47
    const cell = Math.min(64, (c.width - 48) / MAX_CELLS, seqH)
    const pitch = (c.width - 48) / Math.max(cells, 7)
    const sx = c.x + 30 + ((c.width - 48) - pitch * cells) / 2
    const cy = seqTop + seqH / 2
    q.seq.forEach((sym, j) => {
      const cx = sx + pitch * (j + 0.5)
      if (sym != null) els.push(item(sym, `q${i}-s${j}`, cx, cy, cell * 0.9))
      else {
        const b = cell * 1.02
        els.push(<rect key={`q${i}-blank`} x={cx - b / 2} y={cy - b / 2} width={b} height={b} rx={10} fill="#FFFFFF" stroke={colors.line} strokeWidth={1.6} strokeDasharray="5 4" />)
        if (key) els.push(item(q.answer, `q${i}-filled`, cx, cy, cell * 0.78))
        else els.push(<Text key={`q${i}-q`} x={cx} y={cy + cell * 0.2} font={FONTS.title} size={cell * 0.56} fill={colors.faint} anchor="middle">?</Text>)
      }
    })

    // The choices.
    const by = y + seqH + 18
    const bh = h - seqH - 22
    els.push(<line key={`d${i}`} x1={c.x + 16} x2={c.x + c.width - 16} y1={by - 4} y2={by - 4} stroke={colors.faint} strokeWidth={1} strokeDasharray="3 4" />)
    const label = o.activity === 'name-pattern' ? 'Circle the pattern:' : 'Circle one:'
    els.push(<Text key={`q${i}-label`} x={c.x + 18} y={by + bh / 2 + 5} font={FONTS.title} size={14} fill={colors.soft}>{label}</Text>)
    const cx0 = c.x + 160
    const cw = c.width - 176
    if (o.activity === 'name-pattern') {
      els.push(<WordChoices key={`q${i}-choices`} items={NAME_CHOICES[o.level]} answer={q.answer} showAnswer={key} x={cx0} y={by + bh / 2} width={cw} size={20} colors={colors} />)
    } else {
      const step = cw / 3
      const size = Math.min(bh - 4, 52)
      q.choices.forEach((sym, j) => {
        const cx = cx0 + step * (j + 0.5)
        els.push(item(sym, `q${i}-c${j}`, cx, by + bh / 2, size))
        if (key && sym === q.answer) els.push(<AnswerRing key={`q${i}-ring`} answer={sym} x={cx - size * 0.68} y={by + bh / 2 - size * 0.62} width={size * 1.36} height={size * 1.24} colors={colors} />)
      })
    }
  })
  return (
    <WorksheetPage layout={layout} colors={colors} theme={theme} title={act.title} subtitle={act.subtitle} nameLine={o.nameLine} badge={key ? 'Answer key' : null} label={`Patterns worksheet: ${act.title}${key ? ' (answer key)' : ''}`}>
      {els}
    </WorksheetPage>
  )
}
