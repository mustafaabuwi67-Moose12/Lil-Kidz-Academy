/**
 * Alphabet Tracing: options -> worksheet pages. Pure (no browser APIs), so the
 * same function serves the preview, the PDF, printing and future batch tools.
 */
import { assetsAt } from '@/lib/teacher-tools/assets'
import { DRAWING, newStrokeNumbers } from '@/lib/teacher-tools/drawing'
import { getGlyph, layoutWord, SPACE } from '@/lib/teacher-tools/handwriting'
import { getPaper } from '@/lib/teacher-tools/paper'
import { fadeVariant } from '@/lib/teacher-tools/render/activities'
import { colorsFor } from '@/lib/teacher-tools/render/colors'
import { pageLayout, WorksheetPage } from '@/lib/teacher-tools/render/page'
import { GuideLines, Illustration, Letter, StrokeHints, Text } from '@/lib/teacher-tools/render/primitives'
import { StrokeGuide } from '@/lib/teacher-tools/render/stroke-guide'
import { FONTS, fitSize, textWidth } from '@/lib/teacher-tools/render/text'
import { getTheme } from '@/lib/teacher-tools/themes'
import { normalize, SIZES } from './config'
import { ENDING_SOUND_LETTERS, LETTER_WORDS } from './content'

const DESCENDERS = new Set(['g', 'j', 'p', 'q', 'y'])

/** The picture for a letter: one made for the theme if the library has it, otherwise a classic one. */
export function pictureFor(letter, themeId, version, drawing = DRAWING) {
  // Acorn starts with a long a, so it cannot teach "A is for" next to apple and ant.
  const libraryAssets = assetsAt(version).filter((a) => drawing < 2 || a.id !== 'acorn')
  const candidates = libraryAssets.filter((a) => a.beginningLetter === letter && a.usableFor.includes('letter-picture') && !a.blend)
  const withBlend = libraryAssets.filter((a) => a.beginningLetter === letter && a.usableFor.includes('letter-picture'))
  return (
    candidates.find((a) => a.themes.includes(themeId)) ||
    candidates.find((a) => a.themes.includes('classic')) ||
    candidates[0] ||
    withBlend.find((a) => a.themes.includes('classic')) ||
    null
  )
}

function subtitleFor(o, bw) {
  if (o.difficulty === 'write') return 'Look at the letter. Then write it on your own.'
  if (o.difficulty === 'fade') return bw ? 'Trace the letters from the dot. Then write your own.' : 'Start at the green dot and trace. Then write your own.'
  return bw ? 'Start at the dot and trace each letter.' : 'Start at the green dot and trace each letter.'
}

/** Which way to draw each letter in a practice row. */
function variantFor(difficulty, rowIndexInSection, i, { drawing, rows, n }) {
  if (difficulty === 'trace') return 'trace'
  if (difficulty === 'write') return i === 0 ? 'model' : 'blank'
  // "Trace, then write your own": a letter's only row fades too, and every fading row ends with room to write.
  if (drawing >= 2 && (rows === 1 || rowIndexInSection > 0)) return fadeVariant(i, n)
  if (rowIndexInSection === 0) return 'trace'
  if (i < 2) return 'trace'
  if (i < 4) return 'faint'
  return i === 4 ? 'start' : 'blank'
}

export function renderAlphabetTracing(input) {
  const o = normalize(input)
  const paper = getPaper(o.paper)
  const theme = getTheme(o.theme)
  const colors = colorsFor(o.mode, theme)
  const layout = pageLayout(paper, { nameLine: o.nameLine })
  const warnings = []
  const fit = { maxRows: Infinity }
  const pages = o.letters.map((L) => {
    const page = letterPage(L, o, { paper, theme, colors, layout, warnings, fit })
    return { key: `${L}-${o.letterCase}`, label: `Letter ${L}`, element: page }
  })
  return { options: o, paper, pages, maxRows: fit.maxRows, warnings: [...new Set(warnings)] }
}

function letterPage(L, o, { theme, colors, layout, warnings, fit }) {
  const l = L.toLowerCase()
  const forms = o.letterCase === 'upper' ? [L] : o.letterCase === 'lower' ? [l] : [L, l]
  const title = `Letter ${forms.join(' ')}`
  const c = layout.content
  const bw = colors.mode === 'bw'
  const picture = o.showPicture ? pictureFor(L, theme.id, o.assets, o.drawing) : null
  const words = LETTER_WORDS[L]
  const word = picture ? picture.word : words[0]
  const els = []

  // ---- hero: model letters with stroke order, and the picture or example words ----
  const heroH = 148
  const leftW = c.width * 0.58
  const rightX = c.x + leftW + 12
  const rightW = c.width - leftW - 12
  els.push(<rect key="hl" x={c.x} y={c.y} width={leftW} height={heroH} rx="14" fill={bw ? '#FFFFFF' : '#F8FAFE'} stroke={colors.faint} strokeWidth="1" />)
  els.push(<rect key="hr" x={rightX} y={c.y} width={rightW} height={heroH} rx="14" fill={bw ? '#FFFFFF' : '#F8FAFE'} stroke={colors.faint} strokeWidth="1" />)

  const heroGlyphs = forms.map((ch) => getGlyph(ch, o.handwriting))
  const heroDesc = forms.some((ch) => DESCENDERS.has(ch))
  const topPad = o.showArrows ? 30 : 20
  const heroCap = Math.min(80, (heroH - topPad - 12) / (heroDesc ? 1.5 : 1.08))
  const hs = heroCap / 100
  const gap = 46
  const modelW = heroGlyphs.reduce((w, g) => w + g.width * hs, 0) + gap * (heroGlyphs.length - 1)
  const guideX = c.x + 14
  const guideW = leftW - 28
  const heroTop = c.y + topPad
  els.push(<GuideLines key="hg" x={guideX} y={heroTop} width={guideW} cap={heroCap} colors={colors} descender={heroDesc} />)
  const heroX = c.x + (leftW - modelW) / 2
  const guide = []
  let hx = heroX
  heroGlyphs.forEach((g, i) => {
    els.push(<Letter key={`hm${i}`} glyph={g} x={hx} y={heroTop} cap={heroCap} variant="model" colors={colors} weight={1.05} />)
    guide.push({ glyph: g, x: (hx - heroX) / hs })
    if (o.showArrows && !newStrokeNumbers(o.drawing)) els.push(<StrokeHints key={`hh${i}`} glyph={g} x={hx} y={heroTop} cap={heroCap} colors={colors} titleFont={FONTS.title} />)
    hx += g.width * hs + gap
  })
  if (o.showArrows && newStrokeNumbers(o.drawing)) els.push(<StrokeGuide key="hh" items={guide} x={heroX} y={heroTop} cap={heroCap} colors={colors} titleFont={FONTS.title} />)

  const lead = o.letterCase === 'lower' ? l : L
  if (picture) {
    const size = Math.min(heroH - 46, rightW - 24)
    els.push(<Illustration key="pic" id={picture.id} x={rightX + (rightW - size) / 2} y={c.y + 8} size={size} mode={colors.mode} />)
    const before = `${lead} is for `
    const capSize = fitSize(before + word, FONTS.title, rightW - 20, 17, 11)
    const w1 = textWidth(before, FONTS.title, capSize)
    const w2 = textWidth(word, FONTS.title, capSize)
    const tx = rightX + (rightW - w1 - w2) / 2
    const ty = c.y + heroH - 18
    els.push(<Text key="cap1" x={tx} y={ty} font={FONTS.title} size={capSize} fill={colors.ink}>{before}</Text>)
    els.push(<Text key="cap2" x={tx + w1} y={ty} font={FONTS.title} size={capSize} fill={bw ? colors.ink : colors.accent}>{word}</Text>)
    if (bw) els.push(<Text key="cap3" x={rightX + rightW / 2} y={ty + 12} font={FONTS.body} size={9.5} fill={colors.soft} anchor="middle">{`Color the ${word}!`}</Text>)
  } else {
    const ending = ENDING_SOUND_LETTERS.has(L)
    const head = ending ? `Words that end with ${l}` : `Words that start with ${lead}`
    const headSize = fitSize(head, FONTS.bold, rightW - 24, 13, 9)
    els.push(<Text key="wh" x={rightX + rightW / 2} y={c.y + 32} font={FONTS.bold} size={headSize} fill={colors.ink} anchor="middle">{head}</Text>)
    words.forEach((w, i) => {
      const size = 18
      const ww = textWidth(w, FONTS.title, size)
      const x0 = rightX + (rightW - ww) / 2
      const y0 = c.y + 64 + i * 28
      const at = ending ? w.toLowerCase().lastIndexOf(l) : 0
      const a = w.slice(0, at)
      const b = w.slice(at, at + 1)
      const rest = w.slice(at + 1)
      const wa = textWidth(a, FONTS.title, size)
      const wb = textWidth(b, FONTS.title, size)
      els.push(<Text key={`w${i}a`} x={x0} y={y0} font={FONTS.title} size={size} fill={colors.ink}>{a}</Text>)
      els.push(<Text key={`w${i}b`} x={x0 + wa} y={y0} font={FONTS.title} size={size} fill={bw ? colors.ink : colors.accent}>{b}</Text>)
      els.push(<Text key={`w${i}c`} x={x0 + wa + wb} y={y0} font={FONTS.title} size={size} fill={colors.ink}>{rest}</Text>)
    })
  }

  // ---- practice rows ---------------------------------------------------------------
  const top = c.y + heroH + 20
  const avail = c.y + c.height - top
  const wordText = /^[a-z]+$/.test(word) ? word : ''
  const wantWord = o.wordRow && !!wordText
  const rowsDesc = forms.some((ch) => DESCENDERS.has(ch)) || (wantWord && [...wordText].some((ch) => DESCENDERS.has(ch)))
  let cap = SIZES[o.size].cap
  const rowHeight = (k) => k + (rowsDesc ? k * 0.5 : k * 0.14) + Math.max(12, k * 0.34)
  let maxRows = Math.floor((avail + Math.max(12, cap * 0.34)) / rowHeight(cap))
  while (maxRows < 1 && cap > 20) {
    cap -= 2
    maxRows = Math.floor((avail + Math.max(12, cap * 0.34)) / rowHeight(cap))
  }
  fit.maxRows = Math.min(fit.maxRows, maxRows)
  const rowsWanted = o.rows === 'auto' ? maxRows : o.rows
  const rows = Math.max(1, Math.min(rowsWanted, maxRows))
  if (rowsWanted > maxRows) warnings.push(`Only ${maxRows} practice rows fit on a page at this letter size.`)
  const rowH = rowHeight(cap)
  const used = rows * rowH - Math.max(12, cap * 0.34)
  const y0 = top + Math.max(0, (avail - used) / 2) * 0.35
  const s = cap / 100
  const padX = 12
  const rowW = c.width - padX * 2

  const practiceRows = wantWord && rows >= 2 ? rows - 1 : rows
  const sectionSizes = forms.length === 2 ? [Math.ceil(practiceRows / 2), Math.floor(practiceRows / 2)] : [practiceRows]
  let r = 0
  forms.forEach((ch, fi) => {
    const g = getGlyph(ch, o.handwriting)
    const gw = g.width * s
    const step = Math.max(cap * 0.62, 16)
    const n = Math.max(1, Math.floor((rowW + step) / (gw + step)))
    const spare = rowW - (n * gw + (n - 1) * step)
    for (let k = 0; k < sectionSizes[fi]; k++, r++) {
      const y = y0 + r * rowH
      els.push(<GuideLines key={`g${r}`} x={c.x} y={y} width={c.width} cap={cap} colors={colors} descender={rowsDesc} />)
      for (let i = 0; i < n; i++) {
        const variant = variantFor(o.difficulty, k, i, { drawing: o.drawing, rows: sectionSizes[fi], n })
        const x = c.x + padX + spare / 2 + i * (gw + step)
        els.push(<Letter key={`l${r}-${i}`} glyph={g} x={x} y={y} cap={cap} variant={variant} colors={colors} />)
      }
    }
  })

  if (wantWord && rows >= 2) {
    const y = y0 + r * rowH
    const { items, width } = layoutWord(wordText, o.handwriting)
    const ww = width * s
    const between = SPACE * 1.6 * s
    const n = Math.max(1, Math.floor((rowW + between) / (ww + between)))
    const spare = rowW - (n * ww + (n - 1) * between)
    els.push(<GuideLines key="gw" x={c.x} y={y} width={c.width} cap={cap} colors={colors} descender={rowsDesc} />)
    for (let i = 0; i < n; i++) {
      const variant = o.difficulty === 'write' ? (i === 0 ? 'model' : 'blank') : o.difficulty === 'fade' && i > 0 ? 'faint' : 'trace'
      const x = c.x + padX + spare / 2 + i * (ww + between)
      items.forEach((it, j) => els.push(<Letter key={`w${i}-${j}`} glyph={it.glyph} x={x + it.x * s} y={y} cap={cap} variant={variant} colors={colors} />))
    }
  }

  return (
    <WorksheetPage layout={layout} colors={colors} theme={theme} title={title} subtitle={subtitleFor(o, bw)} nameLine={o.nameLine} label={`Alphabet tracing worksheet: ${title}`}>
      {els}
    </WorksheetPage>
  )
}
