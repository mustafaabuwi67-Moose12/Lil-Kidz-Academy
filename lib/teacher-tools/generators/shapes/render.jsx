/**
 * Shapes: options -> worksheet pages (+ answer keys). Pure and deterministic
 * for the same options and seed. Every shape is a vector (render/shapes.jsx),
 * so the worksheets need no illustrations and print sharply in black and white.
 */
import { getPaper } from '@/lib/teacher-tools/paper'
import { chunk, rng, shuffle } from '@/lib/teacher-tools/random'
import { AnswerText, handWidth, WriteBox } from '@/lib/teacher-tools/render/activities'
import { colorsFor } from '@/lib/teacher-tools/render/colors'
import { AnswerCircle, WordChoices } from '@/lib/teacher-tools/render/marks'
import { pageLayout, WorksheetPage } from '@/lib/teacher-tools/render/page'
import { Text } from '@/lib/teacher-tools/render/primitives'
import { SHAPES, ShapeFigure } from '@/lib/teacher-tools/render/shapes'
import { FONTS, fitSize } from '@/lib/teacher-tools/render/text'
import { getTheme } from '@/lib/teacher-tools/themes'
import { normalize } from './config'
import { ACTIVITIES, POLYGONS, SHAPE_SETS } from './content'

const ROWS = { 'trace-shapes': 4, 'name-shapes': 5 }
const GRID = { cols: 4, rows: 4 }
/** A square is also a rectangle and a rhombus, and a circle an oval, so these are never asked against each other. */
const ALSO_IS = { square: ['rectangle', 'diamond'], circle: ['oval'] }

export function renderShapes(input) {
  const o = normalize(input)
  const paper = getPaper(o.paper)
  const theme = getTheme(o.theme)
  const colors = colorsFor(o.mode, theme)
  const layout = pageLayout(paper, { nameLine: o.nameLine })
  const rand = rng(o.seed)
  const act = ACTIVITIES[o.activity]
  const set = SHAPE_SETS[o.shapeSet].shapes
  const ctx = { o, act, layout, colors, theme }
  const pages = []
  const warnings = []

  if (o.activity === 'trace-shapes') {
    const groups = Math.ceil(set.length / ROWS['trace-shapes'])
    chunk(set, Math.ceil(set.length / groups)).forEach((kinds, p) => {
      pages.push({ key: `ws-${p}`, label: `Worksheet ${p + 1}`, short: String(p + 1), element: tracePage(kinds, ctx) })
    })
    return { options: o, paper, pages, maxRows: Infinity, warnings }
  }

  const sheets = []
  if (o.activity === 'find-color') {
    let targets = []
    for (let p = 0; p < o.pages; p++) {
      if (!targets.length) targets = shuffle(set, rand)
      sheets.push(findSheet(targets.shift(), set, rand, o.drawing))
    }
  } else if (o.activity === 'name-shapes') {
    let bag = []
    for (let p = 0; p < o.pages; p++) {
      const qs = []
      for (let i = 0; i < ROWS['name-shapes']; i++) {
        if (!bag.length) bag = shuffle(set, rand)
        const kind = bag.shift()
        const others = shuffle(set.filter((k) => k !== kind), rand).filter((k) => o.drawing < 2 || !ALSO_IS[kind]?.includes(k)).slice(0, 2)
        qs.push({ kind, choices: shuffle([kind, ...others], rand) })
      }
      sheets.push(qs)
    }
  } else {
    const polys = set.filter((k) => POLYGONS.includes(k))
    let bag = []
    let last = null
    for (let p = 0; p < o.pages; p++) {
      const qs = []
      for (let i = 0; i < 6; i++) {
        if (!bag.length) bag = shuffle(polys, rand)
        // Avoid the same shape twice in a row when the list allows it.
        let j = bag.findIndex((k) => k !== last)
        if (j < 0) j = 0
        const kind = bag.splice(j, 1)[0]
        last = kind
        qs.push({ kind, sides: SHAPES[kind].sides, corners: SHAPES[kind].corners })
      }
      sheets.push(qs)
    }
  }
  const draw = o.activity === 'find-color' ? findPage : o.activity === 'name-shapes' ? namePage : sidesPage
  sheets.forEach((s, p) => pages.push({ key: `ws-${p}`, label: `Worksheet ${p + 1}`, short: String(p + 1), element: draw(s, { ...ctx, key: false }) }))
  if (o.answerKey) sheets.forEach((s, p) => pages.push({ key: `key-${p}`, label: `Answer key ${p + 1}`, short: sheets.length > 1 ? `Key ${p + 1}` : 'Key', element: draw(s, { ...ctx, key: true }) }))
  return { options: o, paper, pages, maxRows: Infinity, warnings }
}

function page({ o, act, layout, colors, theme, key }, els, title = act.title, subtitle = act.subtitle) {
  return (
    <WorksheetPage layout={layout} colors={colors} theme={theme} title={title} subtitle={subtitle} nameLine={o.nameLine} badge={key ? 'Answer key' : null} label={`Shapes worksheet: ${title}${key ? ' (answer key)' : ''}`}>
      {els}
    </WorksheetPage>
  )
}

/** Rows: the shape and its name, then three dotted shapes to trace and a lighter one. */
function tracePage(kinds, ctx) {
  const { layout, colors } = ctx
  const c = layout.content
  const n = ROWS['trace-shapes']
  const gap = 12
  const h = (c.height - gap * (n - 1)) / n
  const els = []
  kinds.forEach((kind, i) => {
    const y = c.y + i * (h + gap)
    const leftW = 132
    els.push(<rect key={`r${i}`} x={c.x} y={y} width={c.width} height={h} rx={14} fill="#FFFFFF" stroke={colors.faint} strokeWidth={1.2} />)
    els.push(<rect key={`l${i}`} x={c.x} y={y} width={leftW} height={h} rx={14} fill={colors.mode === 'bw' ? '#FFFFFF' : '#F8FAFE'} stroke={colors.faint} strokeWidth={1.2} />)
    const ms = Math.min(h - 54, 84)
    els.push(<ShapeFigure key={`r${i}-model`} kind={kind} cx={c.x + leftW / 2} cy={y + 12 + ms / 2} size={ms} variant="model" colors={colors} />)
    const name = SHAPES[kind].name
    els.push(<Text key={`r${i}-name`} x={c.x + leftW / 2} y={y + h - 14} font={FONTS.title} size={fitSize(name, FONTS.title, leftW - 16, 19, 12)} fill={colors.ink} anchor="middle">{name}</Text>)
    const slots = 4
    const sw = (c.width - leftW - 12) / slots
    const size = Math.min(h - 26, sw - 18)
    for (let j = 0; j < slots; j++) {
      const cx = c.x + leftW + 6 + sw * (j + 0.5)
      els.push(<ShapeFigure key={`r${i}-t${j}`} kind={kind} cx={cx} cy={y + h / 2} size={size} variant={j < 3 ? 'trace' : 'ghost'} colors={colors} />)
    }
  })
  return page({ ...ctx, key: false }, els)
}

/** A mixed group of shapes on a 4 × 4 grid: `target` appears 4–6 times. */
function findSheet(target, set, rand, drawing) {
  const cells = GRID.cols * GRID.rows
  const count = 4 + Math.floor(rand() * 3)
  const others = set.filter((k) => k !== target && (drawing < 2 || !ALSO_IS[k]?.includes(target)))
  const items = []
  for (let i = 0; i < count; i++) items.push(target)
  let bag = []
  while (items.length < cells) {
    if (!bag.length) bag = shuffle(others, rand)
    items.push(bag.shift())
  }
  const placed = shuffle(items, rand).map((kind) => ({ kind, scale: 0.78 + rand() * 0.22, dx: rand() - 0.5, dy: rand() - 0.5 }))
  return { target, count, placed }
}

function findPage(s, ctx) {
  const { o, layout, colors, key } = ctx
  const c = layout.content
  const els = []
  const name = SHAPES[s.target].plural
  const headH = 64
  els.push(<rect key="hd" x={c.x} y={c.y} width={c.width} height={headH} rx={14} fill={colors.mode === 'bw' ? '#FFFFFF' : '#F8FAFE'} stroke={colors.faint} strokeWidth={1.2} />)
  els.push(<ShapeFigure key="target" kind={s.target} cx={c.x + 40} cy={c.y + headH / 2} size={44} variant="model" colors={colors} />)
  const line = `Color every ${SHAPES[s.target].name}.`
  els.push(<Text key="instr" x={c.x + 78} y={c.y + headH / 2 + 8} font={FONTS.title} size={fitSize(line, FONTS.title, c.width - 100, 24, 14)} fill={colors.ink}>{line}</Text>)

  const footH = 76
  const gy = c.y + headH + 12
  const gh = c.height - headH - footH - 24
  const cw = c.width / GRID.cols
  const ch = gh / GRID.rows
  els.push(<rect key="gb" x={c.x} y={gy} width={c.width} height={gh} rx={14} fill="#FFFFFF" stroke={colors.faint} strokeWidth={1.2} />)
  s.placed.forEach((it, j) => {
    const base = Math.min(cw, ch) * 0.62
    const size = base * it.scale
    const cx = c.x + cw * ((j % GRID.cols) + 0.5) + it.dx * (cw - size) * 0.3
    const cy = gy + ch * (Math.floor(j / GRID.cols) + 0.5) + it.dy * (ch - size) * 0.3
    const hit = key && it.kind === s.target
    els.push(<ShapeFigure key={`s${j}`} kind={it.kind} cx={cx} cy={cy} size={size} variant={hit ? 'model' : 'outline'} colors={colors} />)
    if (hit) els.push(<AnswerCircle key={`ring-s${j}`} cx={cx} cy={cy} r={size * 0.64} colors={colors} />)
  })

  const fy = c.y + c.height - footH
  const boxH = 58
  const boxW = 86
  const q = `How many ${name} did you color?`
  els.push(<Text key="hm" x={c.x + 8} y={fy + footH / 2 + 7} font={FONTS.title} size={fitSize(q, FONTS.title, c.width - boxW - 40, 20, 13)} fill={colors.ink}>{q}</Text>)
  const bx = c.x + c.width - boxW - 4
  const by = fy + (footH - boxH) / 2
  els.push(<WriteBox key="count" x={bx} y={by} width={boxW} height={boxH} cap={boxH * 0.6} colors={colors} />)
  if (key) {
    const cap = boxH * 0.6
    const t = String(s.count)
    els.push(<AnswerText key="count-a" text={t} x={bx + (boxW - handWidth(t, cap, o.handwriting)) / 2} top={by + (boxH - cap) / 2} cap={cap} colors={colors} style={o.handwriting} />)
  }
  return page(ctx, els, `Find the ${name[0].toUpperCase()}${name.slice(1)}`)
}

function namePage(qs, ctx) {
  const { layout, colors, key } = ctx
  const c = layout.content
  const n = ROWS['name-shapes']
  const gap = 10
  const h = (c.height - gap * (n - 1)) / n
  const els = []
  qs.forEach((q, i) => {
    const y = c.y + i * (h + gap)
    const leftW = 130
    els.push(<rect key={`r${i}`} x={c.x} y={y} width={c.width} height={h} rx={14} fill="#FFFFFF" stroke={colors.faint} strokeWidth={1.2} />)
    els.push(<Text key={`n${i}`} x={c.x + 12} y={y + 20} font={FONTS.bold} size={10} fill={colors.soft}>{`${i + 1}.`}</Text>)
    els.push(<ShapeFigure key={`q${i}-shape`} kind={q.kind} cx={c.x + leftW / 2 + 6} cy={y + h / 2} size={Math.min(h - 22, 86)} variant="model" colors={colors} />)
    els.push(<line key={`d${i}`} x1={c.x + leftW + 6} x2={c.x + leftW + 6} y1={y + 12} y2={y + h - 12} stroke={colors.faint} strokeWidth={1} />)
    els.push(<WordChoices key={`q${i}-choices`} items={q.choices.map((k) => SHAPES[k].name)} answer={SHAPES[q.kind].name} showAnswer={key} x={c.x + leftW + 10} y={y + h / 2} width={c.width - leftW - 16} size={22} colors={colors} />)
  })
  return page(ctx, els)
}

function sidesPage(qs, ctx) {
  const { o, layout, colors, key } = ctx
  const c = layout.content
  const cols = 2
  const rows = 3
  const gap = 12
  const w = (c.width - gap) / cols
  const h = (c.height - gap * (rows - 1)) / rows
  const els = []
  qs.forEach((q, i) => {
    const x = c.x + (i % cols) * (w + gap)
    const y = c.y + Math.floor(i / cols) * (h + gap)
    els.push(<rect key={`r${i}`} x={x} y={y} width={w} height={h} rx={14} fill="#FFFFFF" stroke={colors.faint} strokeWidth={1.2} />)
    els.push(<Text key={`n${i}`} x={x + 12} y={y + 20} font={FONTS.bold} size={10} fill={colors.soft}>{`${i + 1}.`}</Text>)
    const leftW = w * 0.46
    const size = Math.min(leftW - 20, h - 58)
    els.push(<ShapeFigure key={`q${i}-shape`} kind={q.kind} cx={x + leftW / 2 + 4} cy={y + 16 + size / 2 + 6} size={size} variant="model" colors={colors} />)
    els.push(<Text key={`q${i}-name`} x={x + leftW / 2 + 4} y={y + h - 14} font={FONTS.title} size={15} fill={colors.ink} anchor="middle">{SHAPES[q.kind].name}</Text>)
    const boxW = 64
    const boxH = 50
    const bx = x + w - boxW - 12
    ;[['sides', q.sides], ['corners', q.corners]].forEach(([label, value], k) => {
      const by = y + 18 + k * ((h - 36 - boxH) / 1)
      els.push(<Text key={`q${i}-${label}-l`} x={bx - 8} y={by + boxH / 2 + 6} font={FONTS.title} size={16} fill={colors.ink} anchor="end">{label}</Text>)
      els.push(<WriteBox key={`q${i}-${label}`} x={bx} y={by} width={boxW} height={boxH} cap={boxH * 0.6} colors={colors} />)
      if (key) {
        const cap = boxH * 0.6
        const t = String(value)
        els.push(<AnswerText key={`q${i}-${label}-a`} text={t} x={bx + (boxW - handWidth(t, cap, o.handwriting)) / 2} top={by + (boxH - cap) / 2} cap={cap} colors={colors} style={o.handwriting} />)
      }
    })
  })
  return page(ctx, els)
}
