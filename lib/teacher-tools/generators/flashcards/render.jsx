/**
 * Flashcards: options -> card sheets. Cards are cut apart along dashed lines.
 * With backs on, every front sheet is followed by its back sheet, mirrored so
 * each back lines up with its front when printed two-sided (flip on long edge).
 */
import { themedPictures } from '@/lib/teacher-tools/assets'
import { getGlyph } from '@/lib/teacher-tools/handwriting'
import { getPaper } from '@/lib/teacher-tools/paper'
import { chunk } from '@/lib/teacher-tools/random'
import { CutGrid, handWidth, HandWord, TenFrame } from '@/lib/teacher-tools/render/activities'
import { colorsFor } from '@/lib/teacher-tools/render/colors'
import { pageLayout, WorksheetPage } from '@/lib/teacher-tools/render/page'
import { Illustration } from '@/lib/teacher-tools/render/primitives'
import { getTheme } from '@/lib/teacher-tools/themes'
import { pictureFor } from '../alphabet-tracing/render'
import { LAYOUTS, normalize } from './config'
import { NUMBER_WORDS } from '../counting/content'
import { SETS, SIGHT_WORDS } from './content'

/** The list of cards: each has a front and (optionally) a back. */
function cardsFor(o, theme) {
  switch (o.set) {
    case 'letters':
      return o.letters.map((L) => ({ key: L, kind: 'letter', letter: L, picture: pictureFor(L, theme.id, o.assets, o.drawing) }))
    case 'uppercase':
      return o.letters.map((L) => ({ key: L, kind: 'glyphs', text: L }))
    case 'lowercase':
      return o.letters.map((L) => ({ key: L, kind: 'glyphs', text: L.toLowerCase() }))
    case 'numbers':
      return o.numbers.map((n) => ({ key: n, kind: 'number', n: Number(n) }))
    case 'pictures':
      return themedPictures('flashcard', theme.id, 6, o.assets).map((a) => ({ key: a.id, kind: 'picture', picture: a }))
    default:
      return SIGHT_WORDS[o.wordList].words.map((w) => ({ key: w, kind: 'word', text: w }))
  }
}

export function renderFlashcards(input) {
  const o = normalize(input)
  const paper = getPaper(o.paper)
  const theme = getTheme(o.theme)
  const colors = colorsFor(o.mode, theme)
  const layout = pageLayout(paper, { nameLine: false, compact: true })
  const { cols, rows } = LAYOUTS[o.perPage]
  const cards = cardsFor(o, theme)
  const sheets = chunk(cards, cols * rows)
  const set = SETS[o.set]
  const pages = []
  sheets.forEach((sheet, i) => {
    pages.push({ key: `f${i}`, label: o.backs ? `Fronts, sheet ${i + 1}` : `Page ${i + 1}`, short: o.backs ? `${i + 1}F` : String(i + 1), element: sheetPage(sheet, { o, layout, colors, theme, cols, rows, side: 'front', title: set.title }) })
    if (o.backs) pages.push({ key: `b${i}`, label: `Backs, sheet ${i + 1}`, short: `${i + 1}B`, element: sheetPage(sheet, { o, layout, colors, theme, cols, rows, side: 'back', title: `${set.title} (backs)` }) })
  })
  const warnings = o.backs ? ['Print two-sided and flip on the long edge so each back lines up with its front.'] : []
  return { options: o, paper, pages, maxRows: Infinity, warnings }
}

function sheetPage(sheet, { o, layout, colors, theme, cols, rows, side, title }) {
  const c = layout.content
  const w = c.width / cols
  const h = c.height / rows
  const els = [<CutGrid key="cut" x={c.x} y={c.y} width={c.width} height={c.height} cols={cols} rows={rows} colors={colors} />]
  sheet.forEach((card, i) => {
    const r = Math.floor(i / cols)
    const col = i % cols
    const cc = side === 'back' ? cols - 1 - col : col
    const x = c.x + cc * w
    const y = c.y + r * h
    els.push(
      <g key={card.key}>
        <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={14} fill="#FFFFFF" stroke={colors.mode === 'bw' ? colors.ink : colors.accent} strokeWidth={1.6} />
        {side === 'front' ? front(card, { o, x, y, w, h, colors, backs: o.backs }) : back(card, { o, x, y, w, h, colors })}
      </g>,
    )
  })
  return (
    <WorksheetPage layout={layout} colors={colors} theme={theme} title={title} nameLine={false} label={`Flashcards: ${title}`}>
      {els}
    </WorksheetPage>
  )
}

/** Glyphs centred in a box, sized to fit both ways. */
function CenteredGlyphs({ text, x, y, w, h, colors, style, maxCap = 120, variant = 'model' }) {
  const glyphs = [...text].map((ch) => getGlyph(ch, style)).filter(Boolean)
  const hasDesc = glyphs.some((g) => g.zone === 'descender')
  const allSmall = glyphs.every((g) => g.zone === 'small')
  const span = (hasDesc ? 1.5 : 1) - (allSmall ? 0.5 : 0)
  const fitW = ((w * 0.86) / handWidth(text, 100, style || undefined)) * 100
  const cap = Math.min(maxCap, (h * 0.86) / span, Number.isFinite(fitW) ? fitW : maxCap)
  const tw = handWidth(text, cap, style)
  const topBand = allSmall ? cap * 0.5 : 0
  const top = y + (h - cap * span) / 2 - topBand
  return <HandWord text={text} x={x + (w - tw) / 2} y={top} cap={cap} colors={colors} style={style} variant={variant} />
}

function front(card, { o, x, y, w, h, colors, backs }) {
  const ix = x + 18
  const iy = y + 18
  const iw = w - 36
  const ih = h - 36
  const st = o.handwriting
  switch (card.kind) {
    case 'letter': {
      if (backs || !card.picture) return <CenteredGlyphs text={`${card.letter}${card.letter.toLowerCase()}`} x={ix} y={iy} w={iw} h={ih} colors={colors} style={st} />
      const topH = ih * 0.58
      const picSize = Math.min(ih - topH - 4, iw * 0.4)
      const word = card.picture.word
      return (
        <g>
          <CenteredGlyphs text={`${card.letter}${card.letter.toLowerCase()}`} x={ix} y={iy} w={iw} h={topH} colors={colors} style={st} />
          <Illustration id={card.picture.id} x={ix + 4} y={iy + topH + (ih - topH - picSize) / 2} size={picSize} mode={colors.mode} />
          <Word text={word} x={ix + picSize + 12} y={iy + topH} w={iw - picSize - 16} h={ih - topH} colors={colors} style={o.handwriting} />
        </g>
      )
    }
    case 'glyphs':
      return <CenteredGlyphs text={card.text} x={ix} y={iy} w={iw} h={ih} colors={colors} style={st} />
    case 'number': {
      if (backs) return <CenteredGlyphs text={String(card.n)} x={ix} y={iy} w={iw} h={ih} colors={colors} style={st} maxCap={130} />
      const topH = ih * 0.62
      return (
        <g>
          <CenteredGlyphs text={String(card.n)} x={ix} y={iy} w={iw} h={topH} colors={colors} style={st} maxCap={110} />
          <Word text={NUMBER_WORDS[card.n]} x={ix} y={iy + topH} w={iw} h={ih - topH} colors={colors} style={o.handwriting} center />
        </g>
      )
    }
    case 'picture': {
      if (backs) {
        const size = Math.min(iw, ih) * 0.92
        return <Illustration id={card.picture.id} x={ix + (iw - size) / 2} y={iy + (ih - size) / 2} size={size} mode={colors.mode} />
      }
      const size = Math.min(iw, ih * 0.68)
      return (
        <g>
          <Illustration id={card.picture.id} x={ix + (iw - size) / 2} y={iy} size={size} mode={colors.mode} />
          <Word text={card.picture.word} x={ix} y={iy + size} w={iw} h={ih - size} colors={colors} style={o.handwriting} center />
        </g>
      )
    }
    default:
      return <CenteredGlyphs text={card.text} x={ix} y={iy} w={iw} h={ih} colors={colors} style={st} maxCap={90} />
  }
}

function back(card, { o, x, y, w, h, colors }) {
  const ix = x + 18
  const iy = y + 18
  const iw = w - 36
  const ih = h - 36
  switch (card.kind) {
    case 'letter': {
      if (!card.picture) return <CenteredGlyphs text={card.letter.toLowerCase()} x={ix} y={iy} w={iw} h={ih} colors={colors} style={o.handwriting} />
      const size = Math.min(iw, ih * 0.66)
      return (
        <g>
          <Illustration id={card.picture.id} x={ix + (iw - size) / 2} y={iy} size={size} mode={colors.mode} />
          <Word text={card.picture.word} x={ix} y={iy + size} w={iw} h={ih - size} colors={colors} style={o.handwriting} center />
        </g>
      )
    }
    case 'number': {
      const frames = card.n > 10 ? 2 : 1
      const cell = Math.min(iw / 5.4, (ih * 0.7) / (2 * frames + (frames - 1) * 0.3))
      const fh = cell * 2 * frames + (frames - 1) * cell * 0.3
      const out = []
      for (let f = 0; f < frames; f++) {
        out.push(<TenFrame key={f} x={ix + (iw - cell * 5) / 2} y={iy + (ih * 0.78 - fh) / 2 + f * (cell * 2.3)} cell={cell} filled={Math.max(0, Math.min(10, card.n - f * 10))} colors={colors} />)
      }
      out.push(<Word key="w" text={NUMBER_WORDS[card.n]} x={ix} y={iy + ih * 0.78} w={iw} h={ih * 0.22} colors={colors} style={o.handwriting} center />)
      return <g>{out}</g>
    }
    case 'picture':
      return <Word text={card.picture.word} x={ix} y={iy} w={iw} h={ih} colors={colors} style={o.handwriting} center big />
    default:
      return null
  }
}

/** A word in handwriting, fitted to its box. */
function Word({ text, x, y, w, h, colors, center = false, big = false, style }) {
  const desc = /[gjpqy]/.test(text)
  const fitW = ((w * 0.92) / handWidth(text, 100, style)) * 100
  const cap = Math.min(big ? 80 : 40, (h * 0.8) / (desc ? 1.5 : 1.05), fitW)
  const tw = handWidth(text, cap, style)
  const tx = center ? x + (w - tw) / 2 : x
  const top = y + (h - cap * (desc ? 1.5 : 1)) / 2
  return <HandWord text={text} x={tx} y={top} cap={cap} colors={colors} style={style} />
}
