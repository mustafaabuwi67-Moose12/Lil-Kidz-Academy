/**
 * Sight Words: options -> worksheet pages (+ answer keys). Pure and
 * deterministic for the same options and seed.
 */
import { ALL_DOLCH } from '@/lib/teacher-tools/dolch'
import { getPaper } from '@/lib/teacher-tools/paper'
import { chunk, rng, shuffle } from '@/lib/teacher-tools/random'
import { AnswerText, handWidth, HandWord, WriteBox } from '@/lib/teacher-tools/render/activities'
import { colorsFor } from '@/lib/teacher-tools/render/colors'
import { WordChoices } from '@/lib/teacher-tools/render/marks'
import { pageLayout, WorksheetPage } from '@/lib/teacher-tools/render/page'
import { GuideLines, Text } from '@/lib/teacher-tools/render/primitives'
import { FONTS, fitSize, textWidth } from '@/lib/teacher-tools/render/text'
import { getTheme } from '@/lib/teacher-tools/themes'
import { normalize } from './config'
import { ACTIVITIES, splitSentence } from './content'

const FIND = { rows: 3, cols: 5 }
const CAPITAL = 'Write the missing word. Use each word once. Start with a capital letter if needed.'
const hasDescender = (w) => /[gjpqy]/.test(w)

export function renderSightWords(input) {
  const o = normalize(input)
  const paper = getPaper(o.paper)
  const theme = getTheme(o.theme)
  const colors = colorsFor(o.mode, theme)
  const layout = pageLayout(paper, { nameLine: o.nameLine })
  const rand = rng(o.seed)
  const act = ACTIVITIES[o.activity]
  const ctx = { o, act, layout, colors, theme }
  const groups = chunk(o.activity === 'trace-write' ? o.words : shuffle(o.words, rand), act.perPage)
  const pages = []

  if (o.activity === 'trace-write') {
    groups.forEach((words, p) => pages.push({ key: `ws-${p}`, label: `Worksheet ${p + 1}`, short: String(p + 1), element: tracePage(words, ctx) }))
    return { options: o, paper, pages, maxRows: Infinity, warnings: [] }
  }
  const sheets = o.activity === 'find-circle' ? groups.map((words) => words.map((w) => findSet(w, rand))) : groups.map((words) => ({ words, bank: shuffle(words, rand) }))
  const draw = o.activity === 'find-circle' ? findPage : sentencePage
  sheets.forEach((s, p) => pages.push({ key: `ws-${p}`, label: `Worksheet ${p + 1}`, short: String(p + 1), element: draw(s, { ...ctx, key: false }) }))
  if (o.answerKey) sheets.forEach((s, p) => pages.push({ key: `key-${p}`, label: `Answer key ${p + 1}`, short: sheets.length > 1 ? `Key ${p + 1}` : 'Key', element: draw(s, { ...ctx, key: true }) }))
  return { options: o, paper, pages, maxRows: Infinity, warnings: [] }
}

function page({ o, act, layout, colors, theme, key }, els) {
  return (
    <WorksheetPage layout={layout} colors={colors} theme={theme} title={act.title} subtitle={o.activity === 'sentences' && o.drawing >= 2 ? CAPITAL : act.subtitle} nameLine={o.nameLine} badge={key ? 'Answer key' : null} label={`Sight word worksheet: ${act.title}${key ? ' (answer key)' : ''}`}>
      {els}
    </WorksheetPage>
  )
}

/** Each word: read it (big print), trace it, write it. */
function tracePage(words, ctx) {
  const { o, layout, colors } = ctx
  const c = layout.content
  const n = ACTIVITIES['trace-write'].perPage
  const gap = 12
  const h = (c.height - gap * (n - 1)) / n
  const els = []
  words.forEach((word, i) => {
    const y = c.y + i * (h + gap)
    const leftW = 150
    els.push(<rect key={`r${i}`} x={c.x} y={y} width={c.width} height={h} rx={14} fill="#FFFFFF" stroke={colors.faint} strokeWidth={1.2} />)
    els.push(<rect key={`l${i}`} x={c.x} y={y} width={leftW} height={h} rx={14} fill={colors.mode === 'bw' ? '#FFFFFF' : '#F8FAFE'} stroke={colors.faint} strokeWidth={1.2} />)
    els.push(<Text key={`rl${i}`} x={c.x + 14} y={y + 22} font={FONTS.bold} size={11} fill={colors.soft}>Read:</Text>)
    const size = fitSize(word, FONTS.title, leftW - 24, 44, 22)
    els.push(<Text key={`w${i}-word`} x={c.x + leftW / 2} y={y + h / 2 + size * 0.36} font={FONTS.title} size={size} fill={colors.ink} anchor="middle">{word}</Text>)

    const rx = c.x + leftW + 14
    const rw = c.width - leftW - 26
    const desc = hasDescender(word)
    const cap = Math.min(40, (h - 56) / (desc ? 3 : 2.4))
    const rowH = (h - 20) / 2
    ;['Trace:', 'Write:'].forEach((label, k) => {
      const ry = y + 10 + k * rowH
      els.push(<Text key={`w${i}-l${k}`} x={rx} y={ry + 14} font={FONTS.bold} size={11} fill={colors.soft}>{label}</Text>)
      const top = ry + 22 + (rowH - 22 - cap * (desc ? 1.5 : 1)) / 2
      els.push(<GuideLines key={`w${i}-g${k}`} x={rx} y={top} width={rw} cap={cap} colors={colors} descender={desc} />)
      if (k === 0) {
        const ww = handWidth(word, cap, o.handwriting)
        const step = Math.max(cap * 0.9, 22)
        const per = Math.max(1, Math.min(4, Math.floor((rw - 16 + step) / (ww + step))))
        const spare = rw - 16 - (per * ww + (per - 1) * step)
        for (let j = 0; j < per; j++) els.push(<HandWord key={`w${i}-t${j}`} text={word} x={rx + 8 + spare / 2 + j * (ww + step)} y={top} cap={cap} colors={colors} style={o.handwriting} variant="trace" />)
      }
    })
  })
  return page({ ...ctx, key: false }, els)
}

/** 15 words in a grid: the target 4–6 times, the rest similar-looking sight words. */
function findSet(target, rand) {
  const t = target.toLowerCase()
  const scored = shuffle(ALL_DOLCH.filter((w) => w.toLowerCase() !== t), rand).map((w) => ({ w, s: (w[0].toLowerCase() === t[0] ? 2 : 0) + (Math.abs(w.length - t.length) <= 1 ? 1 : 0) }))
  const distractors = scored.sort((a, b) => b.s - a.s).slice(0, 4).map((x) => x.w)
  const total = FIND.rows * FIND.cols
  const count = 4 + Math.floor(rand() * 3)
  const items = [...Array(count).fill(target)]
  let bag = []
  while (items.length < total) {
    if (!bag.length) bag = shuffle(distractors, rand)
    items.push(bag.shift())
  }
  return { target, count, items: shuffle(items, rand) }
}

function findPage(sets, ctx) {
  const { o, layout, colors, key } = ctx
  const c = layout.content
  const n = ACTIVITIES['find-circle'].perPage
  const gap = 14
  const h = (c.height - gap * (n - 1)) / n
  const els = []
  sets.forEach((s, i) => {
    const y = c.y + i * (h + gap)
    els.push(<rect key={`r${i}`} x={c.x} y={y} width={c.width} height={h} rx={14} fill="#FFFFFF" stroke={colors.faint} strokeWidth={1.2} />)
    const label = 'Find and circle:'
    els.push(<Text key={`q${i}-label`} x={c.x + 18} y={y + 36} font={FONTS.title} size={20} fill={colors.ink}>{label}</Text>)
    const lw = textWidth(label, FONTS.title, 20)
    const tw = textWidth(s.target, FONTS.title, 28)
    els.push(<rect key={`q${i}-tbox`} x={c.x + 28 + lw} y={y + 12} width={tw + 28} height={36} rx={10} fill={colors.mode === 'bw' ? '#FFFFFF' : colors.tint || '#FFFFFF'} stroke={colors.ink} strokeWidth={1.6} />)
    els.push(<Text key={`q${i}-target`} x={c.x + 42 + lw} y={y + 40} font={FONTS.title} size={28} fill={colors.ink}>{s.target}</Text>)
    const gy = y + 62
    const footH = 58
    const gh = h - 62 - footH - 6
    const rowH = gh / FIND.rows
    for (let r = 0; r < FIND.rows; r++) {
      els.push(<WordChoices key={`q${i}-row${r}`} items={s.items.slice(r * FIND.cols, (r + 1) * FIND.cols)} answer={s.target} showAnswer={key} x={c.x + 10} y={gy + rowH * (r + 0.5)} width={c.width - 20} size={Math.min(24, rowH * 0.42)} colors={colors} />)
    }
    const boxW = 80
    const boxH = 48
    const bx = c.x + c.width - boxW - 16
    const by = y + h - footH + (footH - boxH) / 2 - 4
    els.push(<Text key={`q${i}-hm`} x={bx - 12} y={by + boxH / 2 + 6} font={FONTS.title} size={17} fill={colors.ink} anchor="end">{`How many times did you find "${s.target}"?`}</Text>)
    els.push(<WriteBox key={`q${i}-count`} x={bx} y={by} width={boxW} height={boxH} cap={boxH * 0.6} colors={colors} />)
    if (key) {
      const cap = boxH * 0.6
      const t = String(s.count)
      els.push(<AnswerText key={`q${i}-count-a`} text={t} x={bx + (boxW - handWidth(t, cap, o.handwriting)) / 2} top={by + (boxH - cap) / 2} cap={cap} colors={colors} style={o.handwriting} />)
    }
  })
  return page(ctx, els)
}

/** A word bank, then one sentence per word with a line for the missing word. */
function sentencePage({ words, bank }, ctx) {
  const { o, layout, colors, key } = ctx
  const c = layout.content
  const els = []
  const bankH = 74
  els.push(<rect key="bank" x={c.x} y={c.y} width={c.width} height={bankH} rx={14} fill={colors.mode === 'bw' ? '#FFFFFF' : colors.tint || '#FFFFFF'} stroke={colors.ink} strokeWidth={1.4} />)
  els.push(<Text key="bank-label" x={c.x + 16} y={c.y + 20} font={FONTS.bold} size={11} fill={colors.soft}>Word bank</Text>)
  els.push(<WordChoices key="bank-words" items={bank} answer={null} x={c.x + 12} y={c.y + 46} width={c.width - 24} size={24} colors={colors} />)

  const n = ACTIVITIES.sentences.perPage
  const top = c.y + bankH + 14
  const gap = 10
  const h = (c.y + c.height - top - gap * (n - 1)) / n
  words.forEach((word, i) => {
    const y = top + i * (h + gap)
    els.push(<rect key={`r${i}`} x={c.x} y={y} width={c.width} height={h} rx={14} fill="#FFFFFF" stroke={colors.faint} strokeWidth={1.2} />)
    els.push(<Text key={`n${i}`} x={c.x + 14} y={y + h / 2 + 8} font={FONTS.title} size={20} fill={colors.soft}>{`${i + 1}.`}</Text>)
    const parts = splitSentence(word)
    const cap = 26
    const blank = Math.max(handWidth(parts.word, cap, o.handwriting) + 28, 96)
    const maxW = c.width - 64
    let size = 24
    const width = (s) => textWidth(parts.before, FONTS.title, s) + blank + textWidth(parts.after, FONTS.title, s)
    while (size > 15 && width(size) > maxW) size -= 0.5
    const base = y + h / 2 + 14
    let x = c.x + 48
    if (parts.before) els.push(<Text key={`q${i}-before`} x={x} y={base} font={FONTS.title} size={size} fill={colors.ink}>{parts.before}</Text>)
    x += textWidth(parts.before, FONTS.title, size)
    els.push(<line key={`q${i}-blank`} x1={x + 4} x2={x + blank - 4} y1={base + 4} y2={base + 4} stroke={colors.ink} strokeWidth={1.6} />)
    if (key) els.push(<AnswerText key={`q${i}-answer`} text={parts.word} x={x + (blank - handWidth(parts.word, cap, o.handwriting)) / 2} top={base + 1 - cap} cap={cap} colors={colors} style={o.handwriting} />)
    x += blank - (/^[.,?!]/.test(parts.after) ? 3 : 0)
    els.push(<Text key={`q${i}-after`} x={x} y={base} font={FONTS.title} size={size} fill={colors.ink}>{parts.after}</Text>)
  })
  return page(ctx, els)
}
