/**
 * More or Fewer: options -> worksheet pages (+ answer keys). Pure and
 * deterministic for the same options and seed. Groups being compared never
 * have the same number, so every question has exactly one answer.
 */
import { countable, themedPictures } from '@/lib/teacher-tools/assets'
import { getGlyph } from '@/lib/teacher-tools/handwriting'
import { getPaper } from '@/lib/teacher-tools/paper'
import { rng, shuffle } from '@/lib/teacher-tools/random'
import { GlyphChoices, PictureGroup } from '@/lib/teacher-tools/render/activities'
import { colorsFor } from '@/lib/teacher-tools/render/colors'
import { AnswerRing } from '@/lib/teacher-tools/render/marks'
import { pageLayout, WorksheetPage } from '@/lib/teacher-tools/render/page'
import { Text } from '@/lib/teacher-tools/render/primitives'
import { FONTS } from '@/lib/teacher-tools/render/text'
import { getTheme } from '@/lib/teacher-tools/themes'
import { normalize } from './config'
import { challengePairs } from './challenge'
import { ACTIVITIES, GROUP_RANGES, NUMBER_RANGES } from './content'

const GROUP_ROWS = 4
const SAME_ROWS = 3 // taller rows, so groups of up to 10 stay easy to count
const NUMBER_PAIRS = 10

export function renderMoreOrFewer(input) {
  const o = normalize(input)
  const paper = getPaper(o.paper)
  const theme = getTheme(o.theme)
  const colors = colorsFor(o.mode, theme)
  const layout = pageLayout(paper, { nameLine: o.nameLine })
  const rand = rng(o.seed)
  const act = ACTIVITIES[o.activity]
  const pictures = countable(shuffle(themedPictures('counting', theme.id, 3, o.assets), rand), o.drawing)
  const between = (min, max) => min + Math.floor(rand() * (max - min + 1))
  const sheets = []
  let pic = 0

  for (let p = 0; p < o.pages; p++) {
    const qs = []
    if (o.activity === 'circle-more' || o.activity === 'circle-fewer') {
      const r = GROUP_RANGES[o.groupRange]
      for (let i = 0; i < GROUP_ROWS; i++) {
        let a, b
        do {
          a = between(r.min, r.max)
          b = between(r.min, r.max)
        } while (Math.abs(a - b) < r.minDiff)
        const more = a > b ? 'a' : 'b'
        qs.push({ picture: pictures[pic++ % pictures.length].id, a, b, answer: o.activity === 'circle-more' ? more : more === 'a' ? 'b' : 'a' })
      }
    } else if (o.activity === 'find-same') {
      const r = GROUP_RANGES[o.groupRange]
      for (let i = 0; i < SAME_ROWS; i++) {
        const n = between(r.min, r.max)
        const others = shuffle(Array.from({ length: r.max - r.min + 1 }, (_, k) => r.min + k).filter((k) => k !== n), rand).slice(0, 2)
        const options = shuffle([n, ...others], rand)
        qs.push({ picture: pictures[pic++ % pictures.length].id, n, options, answer: String(options.indexOf(n)) })
      }
    } else if (o.numberLevel === 'challenge') {
      for (const items of challengePairs(rand, o.activity === 'number-more')) qs.push({ items, answer: o.activity === 'number-more' ? Math.max(...items) : Math.min(...items) })
    } else {
      const r = NUMBER_RANGES[o.numberRange]
      const used = new Set() // the same two numbers appear once on a page, in either order
      for (let i = 0; i < NUMBER_PAIRS; i++) {
        let a, b
        do {
          a = between(r.min, r.max)
          b = between(r.min, r.max)
        } while (a === b || used.has(`${Math.min(a, b)}-${Math.max(a, b)}`))
        used.add(`${Math.min(a, b)}-${Math.max(a, b)}`)
        qs.push({ items: [a, b], answer: o.activity === 'number-more' ? Math.max(a, b) : Math.min(a, b) })
      }
    }
    sheets.push(qs)
  }
  const ctx = { o, act, layout, colors, theme }
  const draw = act.groups ? (o.activity === 'find-same' ? samePage : groupsPage) : numbersPage
  const pages = sheets.map((qs, p) => ({ key: `ws-${p}`, label: `Worksheet ${p + 1}`, short: String(p + 1), element: draw(qs, { ...ctx, key: false }) }))
  if (o.answerKey) sheets.forEach((qs, p) => pages.push({ key: `key-${p}`, label: `Answer key ${p + 1}`, short: sheets.length > 1 ? `Key ${p + 1}` : 'Key', element: draw(qs, { ...ctx, key: true }) }))
  return { options: o, paper, pages, maxRows: Infinity, warnings: [] }
}

function page({ o, act, layout, colors, theme, key }, els) {
  return (
    <WorksheetPage layout={layout} colors={colors} theme={theme} title={act.title} subtitle={act.subtitle} nameLine={o.nameLine} badge={key ? 'Answer key' : null} label={`More or fewer worksheet: ${act.title}${key ? ' (answer key)' : ''}`}>
      {els}
    </WorksheetPage>
  )
}

const rowFrame = (els, i, x, y, w, h, colors) => {
  els.push(<rect key={`r${i}`} x={x} y={y} width={w} height={h} rx={14} fill="#FFFFFF" stroke={colors.faint} strokeWidth={1.2} />)
  els.push(<Text key={`n${i}`} x={x + 12} y={y + 20} font={FONTS.bold} size={10} fill={colors.soft}>{`${i + 1}.`}</Text>)
}

function groupsPage(qs, ctx) {
  const { layout, colors, key } = ctx
  const c = layout.content
  const gap = 12
  const h = (c.height - gap * (GROUP_ROWS - 1)) / GROUP_ROWS
  const els = []
  qs.forEach((q, i) => {
    const y = c.y + i * (h + gap)
    rowFrame(els, i, c.x, y, c.width, h, colors)
    const inner = 30
    const bw = (c.width - inner - 26) / 2
    ;['a', 'b'].forEach((side, j) => {
      const bx = c.x + inner + j * (bw + 14)
      const by = y + 12
      const bh = h - 24
      els.push(<rect key={`q${i}-${side}-box`} x={bx} y={by} width={bw} height={bh} rx={12} fill="#FFFFFF" stroke={colors.line} strokeWidth={1.2} />)
      els.push(<PictureGroup key={`q${i}-${side}`} id={q.picture} count={q[side]} x={bx + 10} y={by + 8} width={bw - 20} height={bh - 16} mode={colors.mode} maxSize={48} />)
      if (key && q.answer === side) els.push(<AnswerRing key={`q${i}-ring`} answer={side} x={bx - 5} y={by - 5} width={bw + 10} height={bh + 10} colors={colors} />)
    })
  })
  return page(ctx, els)
}

function samePage(qs, ctx) {
  const { layout, colors, key } = ctx
  const c = layout.content
  const gap = 12
  const h = (c.height - gap * (SAME_ROWS - 1)) / SAME_ROWS
  const els = []
  qs.forEach((q, i) => {
    const y = c.y + i * (h + gap)
    rowFrame(els, i, c.x, y, c.width, h, colors)
    const by = y + 12
    const bh = h - 24
    const tw = 128
    const tx = c.x + 28
    els.push(<rect key={`q${i}-t-box`} x={tx} y={by} width={tw} height={bh} rx={12} fill={colors.mode === 'bw' ? '#FFFFFF' : '#F8FAFE'} stroke={colors.ink} strokeWidth={1.8} />)
    els.push(<PictureGroup key={`q${i}-t`} id={q.picture} count={q.n} x={tx + 8} y={by + 8} width={tw - 16} height={bh - 16} mode={colors.mode} maxSize={46} />)
    const ax = tx + tw + 8
    els.push(<path key={`q${i}-arrow`} d={`M${ax} ${y + h / 2}h22m-8 -7l8 7l-8 7`} fill="none" stroke={colors.soft} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />)
    const ox = ax + 40
    const ow = (c.x + c.width - 12 - ox - 2 * 10) / 3
    q.options.forEach((count, j) => {
      const bx = ox + j * (ow + 10)
      els.push(<rect key={`q${i}-g${j}-box`} x={bx} y={by} width={ow} height={bh} rx={12} fill="#FFFFFF" stroke={colors.line} strokeWidth={1.2} />)
      els.push(<PictureGroup key={`q${i}-g${j}`} id={q.picture} count={count} x={bx + 8} y={by + 8} width={ow - 16} height={bh - 16} mode={colors.mode} maxSize={44} />)
      if (key && q.answer === String(j)) els.push(<AnswerRing key={`q${i}-ring`} answer={String(j)} x={bx - 5} y={by - 5} width={ow + 10} height={bh + 10} colors={colors} />)
    })
  })
  return page(ctx, els)
}

function numbersPage(qs, ctx) {
  const { o, layout, colors, key } = ctx
  const c = layout.content
  const cols = 2
  const rows = NUMBER_PAIRS / cols
  const gap = 12
  const w = (c.width - gap) / cols
  const h = (c.height - gap * (rows - 1)) / rows
  const els = []
  qs.forEach((q, i) => {
    const x = c.x + (i % cols) * (w + gap)
    const y = c.y + Math.floor(i / cols) * (h + gap)
    rowFrame(els, i, x, y, w, h, colors)
    const cap = Math.min(52, h * 0.5)
    els.push(<GlyphChoices key={`q${i}`} items={q.items.map(String)} answer={String(q.answer)} showAnswer={key} x={x + 24} top={y + (h - cap) / 2} width={w - 36} cap={cap} colors={colors} style={o.handwriting} getGlyph={getGlyph} />)
  })
  return page(ctx, els)
}
