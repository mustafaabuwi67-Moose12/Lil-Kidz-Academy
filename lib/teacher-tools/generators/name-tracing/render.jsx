/**
 * Name Tracing: options -> pages (one per name). Pure, like every generator.
 * The name is drawn on the page only; page labels and titles never contain it.
 */
import { getGlyph, layoutWord, letterList, SPACE } from '@/lib/teacher-tools/handwriting'
import { getPaper } from '@/lib/teacher-tools/paper'
import { rng, shuffle } from '@/lib/teacher-tools/random'
import { handWidth, HandWord, Scissors } from '@/lib/teacher-tools/render/activities'
import { colorsFor } from '@/lib/teacher-tools/render/colors'
import { pageLayout, WorksheetPage } from '@/lib/teacher-tools/render/page'
import { GuideLines, Letter, Text } from '@/lib/teacher-tools/render/primitives'
import { FONTS, fitSize } from '@/lib/teacher-tools/render/text'
import { getTheme } from '@/lib/teacher-tools/themes'
import { applyCase, cleanNames, EXAMPLE_NAME, normalize, SIZES } from './config'

const CAPS = [72, 54, 40, 29]

function subtitleFor(o, bw) {
  if (o.difficulty === 'write') return 'Copy your name. Then write it on your own.'
  if (o.difficulty === 'fade') return bw ? 'Trace your name from the dots. Then write it.' : 'Trace your name from the green dots. Then write it.'
  return bw ? 'Start at the dot and trace each letter.' : 'Start at each green dot and trace your name.'
}

function rowVariant(difficulty, k) {
  if (difficulty === 'trace') return () => 'trace'
  if (difficulty === 'write') return k % 2 === 0 ? () => 'model-start' : (j) => (j === 0 ? 'start' : 'blank')
  if (k === 0) return () => 'trace'
  if (k === 1) return () => 'faint'
  return (j) => (j === 0 ? 'start' : 'blank')
}

export function renderNameTracing(input) {
  const o = normalize(input)
  const paper = getPaper(o.paper)
  const theme = getTheme(o.theme)
  const colors = colorsFor(o.mode, theme)
  const layout = pageLayout(paper, { nameLine: o.nameLine })
  const { names, notes, refused } = cleanNames(o.names, o.handwriting)
  // The example name is only for an empty box: a name we cannot draw never becomes someone else's.
  const usingExample = names.length === 0 && !refused
  const list = (usingExample ? [EXAMPLE_NAME] : names).map((n) => applyCase(n, o.letterCase))
  const warnings = [...notes]
  const fit = { maxRows: Infinity }
  const pages = !list.length ? [{ key: 'none', label: 'No name page', short: '1', element: emptyPage(o, { theme, colors, layout }) }] : list.map((name, i) => ({
    key: `name-${i}`,
    label: list.length > 1 ? `Name ${i + 1} of ${list.length}` : 'Name page',
    short: String(i + 1),
    element: namePage(name, o, { theme, colors, layout, warnings, fit }),
  }))
  return { options: o, paper, pages, maxRows: fit.maxRows, warnings: [...new Set(warnings)], example: usingExample }
}

/** Shown when none of the typed names can be drawn: lines for a grown-up to write the name on. */
function emptyPage(o, { theme, colors, layout }) {
  const c = layout.content
  const cap = 54
  const els = [<Text key="t" x={c.x} y={c.y + 16} font={FONTS.bold} size={12} fill={colors.ink}>Grown-ups: write the name on the first line. Children copy it below.</Text>]
  for (let k = 0; c.y + 40 + k * cap * 1.9 + cap * 1.5 < c.y + c.height; k++) els.push(<GuideLines key={`g${k}`} x={c.x} y={c.y + 40 + k * cap * 1.9} width={c.width} cap={cap} colors={colors} descender />)
  return (
    <WorksheetPage layout={layout} colors={colors} theme={theme} title="My Name" subtitle="Copy your name." nameLine={o.nameLine} label="Name writing worksheet">
      {els}
    </WorksheetPage>
  )
}

function namePage(name, o, { theme, colors, layout, warnings, fit }) {
  const c = layout.content
  const bw = colors.mode === 'bw'
  const letters = letterList(name).filter((ch) => ch !== ' ')
  const glyphs = letters.map((ch) => getGlyph(ch, o.handwriting))
  const count = letters.filter((ch) => /\p{L}/u.test(ch)).length
  const hasDesc = glyphs.some((g) => (g.bottom ?? (g.zone === 'descender' ? 150 : 100)) > 100)
  // Room for marks above capitals (É, Ñ, Ế), as a share of the letter height.
  const head = Math.max(0, ...glyphs.map((g) => -(g.top ?? 0))) / 100
  const els = []

  // ---- hero: the name to copy, and "my name has __ letters" --------------------------
  const heroH = 112
  const showCount = o.countLetters
  const leftW = showCount ? c.width * 0.64 : c.width
  els.push(<rect key="hl" x={c.x} y={c.y} width={leftW} height={heroH} rx="14" fill={bw ? '#FFFFFF' : '#F8FAFE'} stroke={colors.faint} strokeWidth="1" />)
  const heroLabel = 'This is my name:'
  els.push(<Text key="hlab" x={c.x + 14} y={c.y + 20} font={FONTS.bold} size={11} fill={colors.soft}>{heroLabel}</Text>)
  const guideW = leftW - 28
  const heroRoom = heroH - 30 - 10
  let heroCap = Math.min(58, heroRoom / ((hasDesc ? 1.5 : 1.08) + head))
  const nameW100 = handWidth(name, 100, o.handwriting)
  heroCap = Math.min(heroCap, ((guideW - 20) / nameW100) * 100)
  const heroTop = c.y + 28 + (heroRoom - heroCap * ((hasDesc ? 1.5 : 1) + head)) / 2 + heroCap * head
  els.push(<GuideLines key="hg" x={c.x + 14} y={heroTop} width={guideW} cap={heroCap} colors={colors} descender={hasDesc} />)
  els.push(<HandWord key="hw" text={name} x={c.x + 14 + (guideW - handWidth(name, heroCap, o.handwriting)) / 2} y={heroTop} cap={heroCap} colors={colors} style={o.handwriting} variant="model-start" weight={1.05} />)

  if (showCount) {
    const rx = c.x + leftW + 12
    const rw = c.width - leftW - 12
    els.push(<rect key="hr" x={rx} y={c.y} width={rw} height={heroH} rx="14" fill={bw ? '#FFFFFF' : '#F8FAFE'} stroke={colors.faint} strokeWidth="1" />)
    els.push(<Text key="c1" x={rx + 14} y={c.y + 24} font={FONTS.title} size={14} fill={colors.ink}>My name has</Text>)
    els.push(<rect key="cb" x={rx + 14} y={c.y + 34} width={42} height={34} rx={8} fill="#FFFFFF" stroke={colors.line} strokeWidth={1.4} />)
    els.push(<Text key="c2" x={rx + 64} y={c.y + 57} font={FONTS.title} size={14} fill={colors.ink}>letters.</Text>)
    // One circle per letter to color in while counting.
    const n = count
    const cols = n > 16 ? 12 : 8
    const perRow = Math.min(n, cols)
    const r = Math.min(7, (rw - 28) / perRow / 2 - 2)
    for (let i = 0; i < n; i++) {
      const row = Math.floor(i / cols)
      const col = i % cols
      els.push(<circle key={`cc${i}`} cx={rx + 14 + r + col * (r * 2 + 4)} cy={c.y + 84 + row * (r * 2 + 4)} r={r} fill="#FFFFFF" stroke={colors.line} strokeWidth={1.3} />)
    }
    els.push(<Text key="c3" x={rx + rw - 12} y={n > 10 ? c.y + 75 : c.y + heroH - 8} font={FONTS.body} size={8.5} fill={colors.soft} anchor="end">Color one for each letter.</Text>)
  }

  // ---- puzzle (bottom): cut out the letters, glue them in order ---------------------
  const puzzleOn = o.puzzle && letters.length >= 2 && letters.length <= 14
  if (o.puzzle && letters.length > 14) warnings.push('The name puzzle is left off for names longer than 14 letters.')
  let puzzleH = 0
  if (puzzleOn) {
    const gap = 6
    const tile = Math.min(50, (c.width - 24 - (letters.length - 1) * gap) / letters.length)
    puzzleH = 26 + tile + 22 + tile + 6
    const py = c.y + c.height - puzzleH
    els.push(<line key="pz-sep" x1={c.x} x2={c.x + c.width} y1={py - 8} y2={py - 8} stroke={colors.faint} strokeWidth={0.8} />)
    els.push(<Text key="pz-t" x={c.x} y={py + 12} font={FONTS.bold} size={11.5} fill={colors.ink}>Name puzzle: cut out the letters, then glue them in order.</Text>)
    const rand = rng(o.seed * 7919 + letters.length)
    // Compare the letters, not their places: with two of the same letter (Maya) a new order can still spell the name.
    const solved = (list) => list.every((li, i) => letters[li] === letters[i])
    let order = shuffle(letters.map((_, i) => i), rand)
    for (let k = 0; k < 20 && solved(order); k++) order = shuffle(order, rand)
    for (let k = 1; k < letters.length && solved(order); k++) order = letters.map((_, i) => (i + k) % letters.length)
    const rowW = letters.length * tile + (letters.length - 1) * gap
    const x0 = c.x + (c.width - rowW) / 2
    const ty = py + 22
    order.forEach((li, i) => {
      const x = x0 + i * (tile + gap)
      els.push(<rect key={`pt${i}`} x={x} y={ty} width={tile} height={tile} rx={6} fill={bw ? '#FFFFFF' : colors.tint || '#FFFFFF'} stroke={colors.soft} strokeWidth={1} strokeDasharray="5 4" />)
      const g = glyphs[li]
      const high = g.top ?? (g.zone === 'tall' ? 0 : 50)
      const low = g.bottom ?? (g.zone === 'descender' ? 150 : 100)
      const cap = Math.min(tile * 0.52, (tile * 88) / (low - high))
      const top = ty + tile / 2 - (cap * (high + low)) / 200
      els.push(<Letter key={`pl${i}`} glyph={g} x={x + (tile - g.width * (cap / 100)) / 2} y={top} cap={cap} variant="model" colors={colors} />)
    })
    els.push(<Scissors key="pz-s" x={x0 - 12} y={ty + tile / 2} colors={colors} />)
    const gy = ty + tile + 22
    els.push(<Text key="pz-g" x={x0} y={gy - 6} font={FONTS.body} size={9} fill={colors.soft}>Glue here:</Text>)
    letters.forEach((_, i) => {
      els.push(<rect key={`pg${i}`} x={x0 + i * (tile + gap)} y={gy} width={tile} height={tile} rx={6} fill="#FFFFFF" stroke={colors.line} strokeWidth={1.3} />)
    })
  }

  // ---- practice rows ------------------------------------------------------------------
  const top = c.y + heroH + 20
  const avail = c.y + c.height - (puzzleH ? puzzleH + 18 : 0) - top
  const padX = 12
  const rowW = c.width - padX * 2
  const w100 = handWidth(name, 100, o.handwriting)
  const fitsCap = (rowW / w100) * 100
  const rowHeight = (k) => k + k * head + (hasDesc ? k * 0.5 : k * 0.14) + Math.max(12, k * 0.34)
  const rowsAt = (k) => Math.floor((avail + Math.max(12, k * 0.34)) / rowHeight(k))
  let cap = SIZES[o.size].cap
  if (!cap) {
    // Best fit: the biggest size that fits the name and still gives enough practice rows.
    const minRows = puzzleOn ? 3 : 4
    cap = CAPS.find((k) => k <= fitsCap && rowsAt(k) >= minRows) || CAPS.find((k) => k <= fitsCap) || Math.max(18, Math.floor(fitsCap))
  }
  if (cap > fitsCap) {
    cap = Math.max(18, Math.floor(fitsCap))
    warnings.push('The letters were made a little smaller so the whole name fits on one line.')
  }
  let maxRows = Math.floor((avail + Math.max(12, cap * 0.34)) / rowHeight(cap))
  while (maxRows < 2 && cap > 20) {
    cap -= 2
    maxRows = Math.floor((avail + Math.max(12, cap * 0.34)) / rowHeight(cap))
  }
  maxRows = Math.max(1, maxRows)
  fit.maxRows = Math.min(fit.maxRows, maxRows)
  const rowsWanted = o.rows === 'auto' ? maxRows : o.rows
  const rows = Math.max(1, Math.min(rowsWanted, maxRows))
  if (rowsWanted > maxRows) warnings.push(`Only ${maxRows} practice rows fit on a page at this size.`)
  const rowH = rowHeight(cap)
  const s = cap / 100
  const ww = w100 * s
  const between = SPACE * 1.8 * s
  const copies = Math.max(1, Math.floor((rowW + between) / (ww + between)))
  const spare = rowW - (copies * ww + (copies - 1) * between)
  const used = rows * rowH - Math.max(12, cap * 0.34)
  const y0 = top + Math.max(0, (avail - used) / 2) * 0.4
  const { items } = layoutWord(name, o.handwriting)
  for (let k = 0; k < rows; k++) {
    const y = y0 + cap * head + k * rowH
    els.push(<GuideLines key={`g${k}`} x={c.x} y={y} width={c.width} cap={cap} colors={colors} descender={hasDesc} />)
    const v = rowVariant(o.difficulty, k)
    for (let i = 0; i < copies; i++) {
      // In "copy and write", a model row shows one model; extra copies are traced.
      const vv = o.difficulty === 'write' && k % 2 === 0 && i > 0 ? () => 'trace' : o.difficulty === 'fade' && k === 1 && i === 0 && copies > 1 ? () => 'trace' : v
      const x = c.x + padX + spare / 2 + i * (ww + between)
      items.forEach((it, j) => els.push(<Letter key={`l${k}-${i}-${j}`} glyph={it.glyph} x={x + it.x * s} y={y} cap={cap} variant={vv(j)} colors={colors} />))
    }
  }

  return (
    <WorksheetPage layout={layout} colors={colors} theme={theme} title="My Name" subtitle={subtitleFor(o, bw)} nameLine={o.nameLine} label="Name tracing worksheet">
      {els}
    </WorksheetPage>
  )
}
