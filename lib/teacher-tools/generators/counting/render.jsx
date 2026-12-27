/**
 * Counting & Numbers: options -> worksheet pages (+ answer keys). Pure and
 * deterministic for the same options and seed.
 */
import { countable, themedPictures } from '@/lib/teacher-tools/assets'
import { newStrokeNumbers } from '@/lib/teacher-tools/drawing'
import { getGlyph } from '@/lib/teacher-tools/handwriting'
import { countedWord } from '@/lib/teacher-tools/picture-names'
import { getPaper } from '@/lib/teacher-tools/paper'
import { rng, shuffle } from '@/lib/teacher-tools/random'
import { AnswerText, GlyphChoices, handWidth, HandWord, PictureGroup, TenFrame, WriteBox } from '@/lib/teacher-tools/render/activities'
import { colorsFor } from '@/lib/teacher-tools/render/colors'
import { pageLayout, WorksheetPage } from '@/lib/teacher-tools/render/page'
import { GuideLines, Letter, StrokeHints, Text } from '@/lib/teacher-tools/render/primitives'
import { StrokeGuide } from '@/lib/teacher-tools/render/stroke-guide'
import { FONTS, fitSize } from '@/lib/teacher-tools/render/text'
import { getTheme } from '@/lib/teacher-tools/themes'
import { normalize } from './config'
import { ACTIVITIES, NUMBER_WORDS, RANGES } from './content'

const PER_PAGE = {
  'count-circle': { fewer: 4, more: 5 },
  'count-write': { fewer: 4, more: 6 },
  'ten-frames': { fewer: 4, more: 6 },
}

export function renderCounting(input) {
  const o = normalize(input)
  const paper = getPaper(o.paper)
  const theme = getTheme(o.theme)
  const colors = colorsFor(o.mode, theme)
  const layout = pageLayout(paper, { nameLine: o.nameLine })
  const rand = rng(o.seed)
  const pictures = countable(shuffle(themedPictures('counting', theme.id, 3, o.assets), rand), o.drawing)
  const warnings = []
  const pages = []

  if (o.activity === 'number-practice') {
    o.numbers.forEach((n, i) => {
      pages.push({ key: `n-${n}`, label: `Number ${n}`, short: n, element: practicePage(Number(n), pictures[i % pictures.length], { o, layout, colors, theme }) })
    })
    return { options: o, paper, pages, maxRows: Infinity, warnings }
  }

  const act = ACTIVITIES[o.activity]
  const r = RANGES[o.range]
  const perPage = PER_PAGE[o.activity][o.perPage]
  const span = r.max - r.min + 1
  const sheets = []
  for (let p = 0; p < o.pages; p++) {
    // Spread the numbers across the range, without repeating a number on a page when possible.
    const nums = shuffle(Array.from({ length: span }, (_, i) => r.min + i), rand).slice(0, perPage)
    while (nums.length < perPage) nums.push(r.min + Math.floor(rand() * span))
    sheets.push(
      nums.map((n, i) => {
        const near = shuffle([n - 2, n - 1, n + 1, n + 2].filter((x) => x >= Math.max(0, r.min - 1) && x <= r.max + 1 && x !== n), rand).slice(0, 2)
        return { n, picture: pictures[(p * perPage + i) % pictures.length], choices: shuffle([n, ...near], rand) }
      }),
    )
  }
  sheets.forEach((qs, p) => pages.push({ key: `ws-${p}`, label: `Worksheet ${p + 1}`, short: String(p + 1), element: activityPage(qs, { o, act, layout, colors, theme, key: false }) }))
  if (o.answerKey) {
    sheets.forEach((qs, p) =>
      pages.push({ key: `key-${p}`, label: `Answer key ${p + 1}`, short: sheets.length > 1 ? `Key ${p + 1}` : 'Key', element: activityPage(qs, { o, act, layout, colors, theme, key: true }) }),
    )
  }
  return { options: o, paper, pages, maxRows: Infinity, warnings }
}

function activityPage(qs, { o, act, layout, colors, theme, key }) {
  const c = layout.content
  const els = []
  if (o.activity === 'count-circle') {
    const gap = 12
    const full = PER_PAGE['count-circle'][o.perPage]
    const h = (c.height - gap * (full - 1)) / full
    // Two-digit choices need room, or "13 12 14" reads as 131214: a wider side, smaller numbers and a box around each.
    const widest = Math.max(...qs.flatMap((q) => q.choices.map((n) => handWidth(String(n), 1, o.handwriting))))
    const roomy = o.drawing >= 2 && qs.some((q) => q.choices.some((n) => n > 9))
    const picW = c.width * (roomy ? 0.54 : 0.62)
    const slot = (c.width - picW - 12) / 3
    const cap = Math.min(44, h * 0.4, roomy ? slot / (widest + 0.8) : Infinity)
    qs.forEach((q, i) => {
      const y = c.y + i * (h + gap)
      els.push(<rect key={`r${i}`} x={c.x} y={y} width={c.width} height={h} rx={14} fill="#FFFFFF" stroke={colors.faint} strokeWidth={1.2} />)
      els.push(<PictureGroup key={`g${i}`} id={q.picture.id} count={q.n} x={c.x + 14} y={y + 10} width={picW - 20} height={h - 20} mode={colors.mode} maxSize={62} />)
      els.push(<line key={`s${i}`} x1={c.x + picW} x2={c.x + picW} y1={y + 12} y2={y + h - 12} stroke={colors.faint} strokeWidth={1} />)
      if (roomy) {
        const boxH = cap * 1.9
        q.choices.forEach((_, j) => els.push(<rect key={`cb${i}-${j}`} x={c.x + picW + 6 + slot * j + 3} y={y + (h - boxH) / 2} width={slot - 6} height={boxH} rx={12} fill={colors.mode === 'bw' ? '#FFFFFF' : '#F8FAFE'} stroke={colors.line} strokeWidth={1.2} />))
      }
      els.push(<GlyphChoices key={`c${i}`} items={q.choices.map(String)} answer={String(q.n)} showAnswer={key} x={c.x + picW + 6} top={y + (h - cap) / 2} width={c.width - picW - 12} cap={cap} colors={colors} style={o.handwriting} getGlyph={getGlyph} />)
    })
  } else {
    const cols = 2
    const full = PER_PAGE[o.activity][o.perPage]
    const rows = Math.ceil(full / cols)
    const gap = 12
    const w = (c.width - gap) / cols
    const h = (c.height - gap * (rows - 1)) / rows
    qs.forEach((q, i) => {
      const x = c.x + (i % cols) * (w + gap)
      const y = c.y + Math.floor(i / cols) * (h + gap)
      els.push(<rect key={`r${i}`} x={x} y={y} width={w} height={h} rx={14} fill="#FFFFFF" stroke={colors.faint} strokeWidth={1.2} />)
      els.push(<Text key={`n${i}`} x={x + 12} y={y + 20} font={FONTS.bold} size={10} fill={colors.soft}>{`${i + 1}.`}</Text>)
      const boxH = Math.min(58, h * 0.3)
      const boxW = boxH * 1.5
      const areaH = h - boxH - 30
      if (o.activity === 'count-write') {
        els.push(<PictureGroup key={`g${i}`} id={q.picture.id} count={q.n} x={x + 22} y={y + 14} width={w - 44} height={areaH} mode={colors.mode} maxSize={70} />)
      } else {
        const frames = q.n > 10 ? 2 : 1
        // Same frame size on the whole page, so bigger numbers do not look smaller.
        const pageFrames = RANGES[o.range].max > 10 ? 2 : 1
        const cell = Math.min((w - 40) / 5, (areaH - 8 - (pageFrames - 1) * 8) / (2 * pageFrames))
        for (let f = 0; f < frames; f++) {
          const fx = x + (w - cell * 5) / 2
          const fy = y + 16 + (areaH - (cell * 2 * frames + (frames - 1) * 8)) / 2 + f * (cell * 2 + 8)
          els.push(<TenFrame key={`t${i}-${f}`} x={fx} y={fy} cell={cell} filled={Math.max(0, Math.min(10, q.n - f * 10))} colors={colors} />)
        }
      }
      const by = y + h - boxH - 12
      const bx = x + w - boxW - 14
      els.push(<Text key={`hm${i}`} x={bx - 10} y={by + boxH / 2 + 5} font={FONTS.title} size={14} fill={colors.ink} anchor="end">How many?</Text>)
      els.push(<WriteBox key={`b${i}`} x={bx} y={by} width={boxW} height={boxH} cap={boxH * 0.6} colors={colors} />)
      if (key) {
        const cap = boxH * 0.6
        const tw = handWidth(String(q.n), cap, o.handwriting)
        els.push(<AnswerText key={`a${i}`} text={String(q.n)} x={bx + (boxW - tw) / 2} top={by + (boxH - cap) / 2} cap={cap} colors={colors} style={o.handwriting} />)
      }
    })
  }
  return (
    <WorksheetPage layout={layout} colors={colors} theme={theme} title={act.title} subtitle={act.subtitle} nameLine={o.nameLine} badge={key ? 'Answer key' : null} label={`Counting worksheet: ${act.title}${key ? ' (answer key)' : ''}`}>
      {els}
    </WorksheetPage>
  )
}

/** One page for one number: model numeral, number word, ten frame, pictures and tracing rows. */
function practicePage(n, picture, { o, layout, colors, theme }) {
  const c = layout.content
  const bw = colors.mode === 'bw'
  const text = String(n)
  const word = NUMBER_WORDS[n]
  const els = []

  // Hero: numeral with stroke order | the number word to trace.
  const heroH = 140
  const leftW = c.width * 0.42
  const rx = c.x + leftW + 12
  const rw = c.width - leftW - 12
  els.push(<rect key="hl" x={c.x} y={c.y} width={leftW} height={heroH} rx="14" fill={bw ? '#FFFFFF' : '#F8FAFE'} stroke={colors.faint} strokeWidth="1" />)
  els.push(<rect key="hr" x={rx} y={c.y} width={rw} height={heroH} rx="14" fill={bw ? '#FFFFFF' : '#F8FAFE'} stroke={colors.faint} strokeWidth="1" />)
  const cap = 92
  const top = c.y + 30
  els.push(<GuideLines key="hg" x={c.x + 14} y={top} width={leftW - 28} cap={cap} colors={colors} />)
  const gx0 = c.x + (leftW - handWidth(text, cap, o.handwriting)) / 2
  const s = cap / 100
  const guide = []
  let gx = gx0
  ;[...text].forEach((d, i) => {
    const g = getGlyph(d, o.handwriting)
    els.push(<Letter key={`hm${i}`} glyph={g} x={gx} y={top} cap={cap} variant="model" colors={colors} weight={1.05} />)
    guide.push({ glyph: g, x: (gx - gx0) / s })
    if (!newStrokeNumbers(o.drawing)) els.push(<StrokeHints key={`hh${i}`} glyph={g} x={gx} y={top} cap={cap} colors={colors} titleFont={FONTS.title} />)
    gx += g.width * s + 36 * s
  })
  if (newStrokeNumbers(o.drawing)) els.push(<StrokeGuide key="hh" items={guide} x={gx0} y={top} cap={cap} colors={colors} titleFont={FONTS.title} />)
  els.push(<Text key="wl" x={rx + 14} y={c.y + 22} font={FONTS.bold} size={11} fill={colors.soft}>Trace the word:</Text>)
  const wcap = Math.min(46, ((rw - 30) / handWidth(word, 100, o.handwriting)) * 100)
  const desc = /[gjpqy]/.test(word)
  const wtop = c.y + 34 + (heroH - 44 - wcap * (desc ? 1.5 : 1.1)) / 2
  els.push(<GuideLines key="wg" x={rx + 10} y={wtop} width={rw - 20} cap={wcap} colors={colors} descender={desc} />)
  els.push(<HandWord key="ww" text={word} x={rx + (rw - handWidth(word, wcap, o.handwriting)) / 2} y={wtop} cap={wcap} colors={colors} style={o.handwriting} variant="trace" />)

  // Middle: color the ten frame(s) | count the pictures.
  const midY = c.y + heroH + 14
  const midH = 132
  const frames = n > 10 ? 2 : 1
  const fw = c.width * 0.5
  const label1 = n === 0 ? 'Zero: color none!' : `Color ${n} ${n === 1 ? 'box' : 'boxes'}.`
  els.push(<Text key="fl" x={c.x} y={midY + 12} font={FONTS.title} size={13} fill={colors.ink}>{label1}</Text>)
  const cell = Math.min((fw - 20) / 5, (midH - 30 - (frames - 1) * 6) / (2 * frames))
  for (let f = 0; f < frames; f++) els.push(<TenFrame key={`tf${f}`} x={c.x + 4} y={midY + 24 + f * (cell * 2 + 6)} cell={cell} filled={0} colors={colors} />)
  const px = c.x + fw + 10
  const pw = c.width - fw - 10
  const label2 = n === 0 ? 'Zero means none.' : `Count ${n} ${countedWord(picture.word, n)}.`
  els.push(<Text key="pl" x={px} y={midY + 12} font={FONTS.title} size={fitSize(label2, FONTS.title, pw, 13, 9)} fill={colors.ink}>{label2}</Text>)
  els.push(<rect key="pb" x={px} y={midY + 22} width={pw} height={midH - 22} rx={12} fill="#FFFFFF" stroke={colors.faint} strokeWidth={1} />)
  if (n > 0) els.push(<PictureGroup key="pg" id={picture.id} count={n} x={px + 8} y={midY + 28} width={pw - 16} height={midH - 34} mode={colors.mode} maxSize={56} />)

  // Bottom: rows of the numeral (trace, then fade to writing).
  const rowsTop = midY + midH + 22
  const avail = c.y + c.height - rowsTop
  const rcap = 50
  const rowH = rcap + rcap * 0.14 + 17
  const rows = Math.max(1, Math.floor((avail + 17) / rowH))
  const nw = handWidth(text, rcap, o.handwriting)
  const step = Math.max(rcap * 0.7, 24)
  const per = Math.max(1, Math.floor((c.width - 24 + step) / (nw + step)))
  const spare = c.width - 24 - (per * nw + (per - 1) * step)
  for (let k = 0; k < rows; k++) {
    const y = rowsTop + k * rowH
    els.push(<GuideLines key={`rg${k}`} x={c.x} y={y} width={c.width} cap={rcap} colors={colors} />)
    for (let i = 0; i < per; i++) {
      const variant = k === 0 ? 'trace' : k === 1 ? (i < 2 ? 'trace' : i < 4 ? 'faint' : 'blank') : i === 0 ? 'start' : 'blank'
      els.push(<HandWord key={`rw${k}-${i}`} text={text} x={c.x + 12 + spare / 2 + i * (nw + step)} y={y} cap={rcap} colors={colors} style={o.handwriting} variant={variant} />)
    }
  }

  return (
    <WorksheetPage layout={layout} colors={colors} theme={theme} title={`Number ${n}`} subtitle="Trace the number and the word. Count and color." nameLine={o.nameLine} label={`Number practice worksheet: ${n}`}>
      {els}
    </WorksheetPage>
  )
}
