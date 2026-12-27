/**
 * Phonics: options -> worksheet pages (+ answer keys). Pure, deterministic for
 * the same options and seed, so the preview, PDF and printout always match.
 */
import { usableFor } from '@/lib/teacher-tools/assets'
import { getGlyph } from '@/lib/teacher-tools/handwriting'
import { ALSO_CALLED } from '@/lib/teacher-tools/picture-names'
import { getPaper } from '@/lib/teacher-tools/paper'
import { rng, shuffle } from '@/lib/teacher-tools/random'
import { AnswerLine, AnswerText, Dot, GlyphChoices, glyphMiddle, handWidth, HandWord, WriteBox } from '@/lib/teacher-tools/render/activities'
import { colorsFor } from '@/lib/teacher-tools/render/colors'
import { pageLayout, WorksheetPage } from '@/lib/teacher-tools/render/page'
import { Illustration, Text } from '@/lib/teacher-tools/render/primitives'
import { FONTS, fitSize } from '@/lib/teacher-tools/render/text'
import { getTheme } from '@/lib/teacher-tools/themes'
import { normalize } from './config'
import { ACTIVITIES, ALPHABET, NEVER_DISTRACT, SOUND_ALIKE, VOWELS } from './content'

const PER_PAGE = {
  'circle-beginning': { fewer: 6, more: 8 },
  'circle-ending': { fewer: 6, more: 8 },
  'write-beginning': { fewer: 6, more: 8 },
  'cvc-vowel': { fewer: 6, more: 8 },
  'match-beginning': { fewer: 4, more: 5 },
}

const endLetter = (a) => a.word.slice(-1).toUpperCase()

/** The pictures this activity may use, given the chosen letters. */
export function picturePool(o) {
  const act = ACTIVITIES[o.activity]
  const list = usableFor(act.use, o.assets)
  if (o.activity === 'cvc-vowel') return list.filter((a) => a.spellingPattern === 'cvc' && /^[a-z]{3}$/.test(a.word))
  if (act.use === 'ending-sound') return list.filter((a) => o.letters.includes(endLetter(a)))
  return list.filter((a) => o.letters.includes(a.beginningLetter) && !a.blend)
}

/** First (or last) letters of the other names a child may give a picture. */
const alsoLetters = (a, ending) => (ALSO_CALLED[a.id] || []).map((name) => (ending ? name.slice(-1) : name[0]))

/** `never`: letters that would confuse for this picture (its other names, a second vowel for the youngest). */
function distractors(answer, preferred, rand, never, n = 2) {
  const banned = new Set([answer, ...(SOUND_ALIKE[answer] || []), ...NEVER_DISTRACT])
  const ok = (l) => !banned.has(l) && !(SOUND_ALIKE[l] || []).includes(answer)
  const fromChosen = shuffle(preferred.filter(ok), rand)
  const rest = shuffle(ALPHABET.map((l) => l.toLowerCase()).filter((l) => ok(l) && !fromChosen.includes(l)), rand)
  const picked = []
  for (const l of [...fromChosen, ...rest]) {
    if (picked.length === n) break
    if (never.has(l)) continue
    if (picked.every((p) => !(SOUND_ALIKE[p] || []).includes(l))) picked.push(l)
  }
  return picked
}

/** Other names matter less when every letter is used once: "peanut" still says nut, so only different names count. */
const matchLetters = (a) => (ALSO_CALLED[a.id] || []).filter((name) => !name.includes(a.word)).map((name) => name[0])

/** Can this picture join a matching page? Its letter must be the only one there for its sound and for its other names. */
function fitsMatch(page, a, names = matchLetters) {
  const l = a.beginningLetter.toLowerCase()
  return page.every((x) => {
    const m = x.beginningLetter.toLowerCase()
    return m !== l && ![...(SOUND_ALIKE[l] || []), ...names(a)].includes(m) && ![...(SOUND_ALIKE[m] || []), ...names(x)].includes(l)
  })
}

/**
 * Give every chosen letter at least one picture: a letter that was left out takes the
 * place of a picture whose letter is shown more than once. Returns the letters that did not fit.
 */
function coverLetters(o, pages, order, perPage) {
  const letterOf = o.activity === 'circle-ending' ? endLetter : (a) => a.beginningLetter
  const fits = (page, a, names) => !page.includes(a) && (o.activity !== 'match-beginning' || fitsMatch(page, a, names))
  const shown = (l) => pages.flat().filter((a) => letterOf(a) === l).length
  const place = (l, names) => {
    for (const a of order.filter((x) => letterOf(x) === l)) {
      for (const page of pages) {
        if (page.length < perPage && fits(page, a, names)) return page.push(a)
        for (let i = page.length - 1; i >= 0; i--) {
          if (shown(letterOf(page[i])) > 1 && fits(page.filter((_, j) => j !== i), a, names)) return page.splice(i, 1, a)
        }
      }
    }
    return null
  }
  // A chosen letter matters more than another possible name: each letter is used once, so the page still works out.
  return o.letters.filter((l) => !shown(l) && !place(l) && !place(l, () => []))
}

/** Choose the pictures for each page (no repeats on a page; distinct letters for matching). */
function planPages(o, pool, rand, perPage, theme) {
  let order = shuffle(pool, rand)
  if (theme.id !== 'classic') order = [...order.filter((a) => a.themes.includes(theme.id)), ...order.filter((a) => !a.themes.includes(theme.id))]
  const pages = []
  let cursor = 0
  for (let p = 0; p < o.pages; p++) {
    const page = []
    const letters = new Set()
    for (let tries = 0; tries < order.length && page.length < perPage; tries++) {
      const a = order[(cursor + tries) % order.length]
      if (page.includes(a)) continue
      if (o.activity === 'match-beginning' && (o.drawing < 2 ? letters.has(a.beginningLetter) : !fitsMatch(page, a))) continue
      page.push(a)
      letters.add(a.beginningLetter)
    }
    cursor = (cursor + page.length) % Math.max(1, order.length)
    pages.push(page)
  }
  const leftOut = o.drawing < 2 || o.activity === 'cvc-vowel' || o.letters.length === ALPHABET.length ? [] : coverLetters(o, pages, order, perPage)
  return { pages, leftOut }
}

export function renderPhonics(input) {
  const o = normalize(input)
  const paper = getPaper(o.paper)
  const theme = getTheme(o.theme)
  const colors = colorsFor(o.mode, theme)
  const layout = pageLayout(paper, { nameLine: o.nameLine })
  const act = ACTIVITIES[o.activity]
  const warnings = []
  const rand = rng(o.seed)
  const perPage = PER_PAGE[o.activity][o.perPage]
  const pool = picturePool(o)
  if (!pool.length) {
    warnings.push('There are no pictures for these letters yet. Choose more letters.')
  } else if (pool.length < perPage) {
    warnings.push(`Only ${pool.length} ${pool.length === 1 ? 'picture fits' : 'pictures fit'} these letters, so the page has fewer questions. Choose more letters for a full page.`)
  }
  const { pages: plan, leftOut } = pool.length ? planPages(o, pool, rand, perPage, theme) : { pages: [[]], leftOut: [] }
  if (leftOut.length) {
    const none = leftOut.filter((l) => !pool.some((a) => (o.activity === 'circle-ending' ? endLetter(a) : a.beginningLetter) === l))
    const full = leftOut.filter((l) => !none.includes(l))
    if (none.length) warnings.push(`There is no picture for ${none.join(', ')} in this activity yet.`)
    if (full.length) warnings.push(`There was no room for ${full.join(', ')}. Choose fewer letters or more worksheets.${o.activity === 'match-beginning' ? ' Letters that can make the same sound, such as C and K, are never on the same matching page.' : ''}`)
  }
  const preferred = o.letters.map((l) => l.toLowerCase())
  // Questions (with their answer choices) are fixed once, then drawn on the worksheet and its key.
  const questions = plan.map((items) =>
    items.map((a) => {
      const answer = (o.activity === 'circle-ending' ? endLetter(a) : a.beginningLetter).toLowerCase()
      const never = new Set(o.drawing < 2 ? [] : alsoLetters(a, o.activity === 'circle-ending'))
      if (o.drawing >= 2 && o.age === 'age-4-5' && o.activity === 'circle-beginning' && VOWELS.includes(answer)) VOWELS.forEach((v) => never.add(v))
      const choices = shuffle([answer, ...distractors(answer, preferred, rand, never)], rand)
      return { asset: a, answer, choices }
    }),
  )
  const matchOrder = questions.map((qs) => shuffle(qs.map((_, i) => i), rand))

  const pages = []
  questions.forEach((qs, p) => {
    const draw = (key) =>
      page(qs, { o, act, layout, colors, theme, key, matchOrder: matchOrder[p], warnings })
    pages.push({ key: `ws-${p}`, label: `Worksheet ${p + 1}`, short: String(p + 1), element: draw(false) })
  })
  if (o.answerKey && pool.length) {
    questions.forEach((qs, p) => {
      pages.push({
        key: `key-${p}`,
        label: `Answer key ${p + 1}`,
        short: questions.length > 1 ? `Key ${p + 1}` : 'Key',
        element: page(qs, { o, act, layout, colors, theme, key: true, matchOrder: matchOrder[p], warnings }),
      })
    })
  }
  return { options: o, paper, pages, maxRows: Infinity, warnings }
}

function page(qs, { o, act, layout, colors, theme, key, matchOrder }) {
  const names = o.drawing >= 2 && qs.length > 0
  const c = names ? { ...layout.content, height: layout.content.height - 12 } : layout.content
  const els = []
  if (names) {
    // What each picture is meant to be, upside down so children look at the pictures first.
    const line = `Grown-ups, the pictures are: ${qs.map((q, i) => (o.activity === 'match-beginning' ? q.asset.word : `${i + 1} ${q.asset.word}`)).join(', ')}${o.activity === 'match-beginning' ? ' (top to bottom)' : ''}.`
    const mx = c.x + c.width / 2
    const my = c.y + c.height + 9
    els.push(<g key="names" transform={`rotate(180 ${mx} ${my})`}><Text x={mx} y={my + 3} font={FONTS.body} size={fitSize(line, FONTS.body, c.width, 8, 5.5)} fill={colors.soft} anchor="middle">{line}</Text></g>)
  }
  const caseOf = (l) => (o.letterCase === 'upper' ? l.toUpperCase() : l)
  if (!qs.length) {
    els.push(<Text key="empty" x={c.x + c.width / 2} y={c.y + 80} font={FONTS.bold} size={14} fill={colors.soft} anchor="middle">Choose more letters to fill this page.</Text>)
  } else if (o.activity === 'match-beginning') {
    drawMatch(els, qs, { c, colors, o, key, matchOrder, caseOf })
  } else {
    const top = o.activity === 'cvc-vowel' ? drawVowelBank(els, { c, colors, o }) : 0
    drawGrid(els, qs, { c: { ...c, y: c.y + top, height: c.height - top }, colors, o, key, caseOf })
  }
  return (
    <WorksheetPage layout={layout} colors={colors} theme={theme} title={act.title} subtitle={act.subtitle} nameLine={o.nameLine} badge={key ? 'Answer key' : null} label={`Phonics worksheet: ${act.title}${key ? ' (answer key)' : ''}`}>
      {els}
    </WorksheetPage>
  )
}

function drawVowelBank(els, { c, colors, o }) {
  const h = 46
  const w = 300
  const x = c.x + (c.width - w) / 2
  els.push(<rect key="vb" x={x} y={c.y} width={w} height={h} rx={14} fill={colors.mode === 'bw' ? '#FFFFFF' : colors.tint || '#FFFFFF'} stroke={colors.faint} strokeWidth={1.2} />)
  const cap = 34
  els.push(<GlyphChoices key="vbl" items={VOWELS} x={x + 10} top={c.y + h / 2 - cap * 0.75} width={w - 20} cap={cap} colors={colors} style={o.handwriting} getGlyph={getGlyph} />)
  return h + 14
}

function drawGrid(els, qs, { c, colors, o, key, caseOf }) {
  const cols = 2
  const rows = Math.ceil(qs.length / cols)
  const full = o.perPage === 'more' ? 4 : 3
  const gap = 12
  const h = (c.height - (full - 1) * gap) / full
  const w = (c.width - gap) / cols
  const used = rows * h + (rows - 1) * gap
  const y0 = c.y + (c.height - used) / 2 * 0.3
  qs.forEach((q, i) => {
    const x = c.x + (i % cols) * (w + gap)
    const y = y0 + Math.floor(i / cols) * (h + gap)
    els.push(<rect key={`card${i}`} x={x} y={y} width={w} height={h} rx={14} fill="#FFFFFF" stroke={colors.faint} strokeWidth={1.2} />)
    els.push(<Text key={`n${i}`} x={x + 12} y={y + 20} font={FONTS.bold} size={10} fill={colors.soft}>{`${i + 1}.`}</Text>)
    if (o.activity === 'circle-beginning' || o.activity === 'circle-ending') {
      const size = Math.min(h - 26, w * 0.4)
      els.push(<Illustration key={`p${i}`} id={q.asset.id} x={x + 14} y={y + (h - size) / 2} size={size} mode={colors.mode} />)
      const cx0 = x + 14 + size + 8
      const cw = x + w - 8 - cx0
      const upper = o.letterCase === 'upper'
      const cap = upper ? Math.min(36, h * 0.26, cw / 3.8) : Math.min(40, h * 0.3, cw / 3.2)
      // A soft bubble behind each choice keeps the letters apart and gives children a target to circle.
      const slot = cw / q.choices.length
      q.choices.forEach((_, j) => {
        els.push(<circle key={`bub${i}-${j}`} cx={cx0 + slot * (j + 0.5)} cy={y + h / 2} r={Math.min(slot * 0.42, h * 0.3)} fill={colors.mode === 'bw' ? '#FFFFFF' : colors.tint || '#F4F6FB'} stroke={colors.faint} strokeWidth={1} />)
      })
      const mid = y + h / 2
      const top = upper ? mid - cap / 2 : mid - cap * 0.75
      const items = q.choices.map(caseOf)
      els.push(<GlyphChoices key={`ch${i}`} items={items} answer={caseOf(q.answer)} showAnswer={key} x={cx0} top={top} width={cw} cap={cap} colors={colors} style={o.handwriting} getGlyph={getGlyph} />)
    } else {
      // Write the missing letter: picture on top, the word below with a box for the missing letter.
      const word = q.asset.word
      const missing = o.activity === 'cvc-vowel' ? 1 : 0
      const before = word.slice(0, missing)
      const after = word.slice(missing + 1)
      const size = Math.min(h * 0.52, w * 0.5)
      els.push(<Illustration key={`p${i}`} id={q.asset.id} x={x + (w - size) / 2} y={y + 8} size={size} mode={colors.mode} />)
      const roomH = h - size - 18
      const desc = /[gjpqy]/.test(word)
      let cap = Math.min(34, roomH / (desc ? 1.6 : 1.25))
      const boxW = () => cap * 1.25
      const total = () => handWidth(before, cap, o.handwriting) + handWidth(after, cap, o.handwriting) + boxW() + cap * 0.3 * ((before ? 1 : 0) + (after ? 1 : 0))
      while (total() > w - 24 && cap > 16) cap -= 1
      const tw = total()
      let wx = x + (w - tw) / 2
      const top = y + size + 14 + (roomH - cap * (desc ? 1.5 : 1.1)) / 2
      if (before) {
        els.push(<HandWord key={`b${i}`} text={before} x={wx} y={top} cap={cap} colors={colors} style={o.handwriting} />)
        wx += handWidth(before, cap, o.handwriting) + cap * 0.3
      }
      const bw = boxW()
      const answerGlyph = getGlyph(word[missing], o.handwriting)
      els.push(<WriteBox key={`box${i}`} x={wx} y={top - cap * 0.18} width={bw} height={cap * (desc ? 1.72 : 1.36)} cap={cap} colors={colors} descender={desc} />)
      // WriteBox centres its own lines; draw the guide-aligned answer on the key.
      if (key) {
        const k = cap
        const boxTop = top - cap * 0.18
        const lineTop = boxTop + (cap * (desc ? 1.72 : 1.36) - k * (desc ? 1.5 : 1)) / 2
        const aw = handWidth(word[missing], k, o.handwriting)
        els.push(<AnswerText key={`ans${i}`} text={word[missing]} x={wx + (bw - aw) / 2} top={lineTop} cap={k} colors={colors} style={o.handwriting} />)
        void answerGlyph
      }
      wx += bw + cap * 0.3
      // Letters after the box share the box's guide lines.
      const lineTop = top - cap * 0.18 + (cap * (desc ? 1.72 : 1.36) - cap * (desc ? 1.5 : 1)) / 2
      if (after) els.push(<HandWord key={`a${i}`} text={after} x={wx} y={lineTop} cap={cap} colors={colors} style={o.handwriting} />)
      if (before) {
        // Re-draw the letters before the box on the same guide height for consistency.
      }
    }
  })
}

function drawMatch(els, qs, { c, colors, o, key, matchOrder, caseOf }) {
  const n = qs.length
  const rowH = Math.min(118, c.height / n)
  const y0 = c.y + (c.height - rowH * n) / 2
  const size = Math.min(rowH - 14, 104)
  const picX = c.x + 30
  const dotL = picX + size + 22
  const letterBoxX = c.x + c.width - 110
  const dotR = letterBoxX - 18
  const upper = o.letterCase === 'upper'
  const cap = upper ? Math.min(52, rowH * 0.45) : Math.min(64, rowH * 0.5)
  const leftDots = []
  const rightDots = []
  qs.forEach((q, i) => {
    const cy = y0 + i * rowH + rowH / 2
    els.push(<Illustration key={`mp${i}`} id={q.asset.id} x={picX} y={cy - size / 2} size={size} mode={colors.mode} />)
    els.push(<Dot key={`md${i}`} cx={dotL} cy={cy} colors={colors} />)
    leftDots.push([dotL, cy])
  })
  matchOrder.forEach((qi, row) => {
    const cy = y0 + row * rowH + rowH / 2
    const ch = caseOf(qs[qi].answer)
    const g = getGlyph(ch, o.handwriting)
    const w = handWidth(ch, cap, o.handwriting)
    const top = cy - glyphMiddle(g, cap)
    els.push(<Dot key={`rd${row}`} cx={dotR} cy={cy} colors={colors} />)
    els.push(<HandWord key={`ml${row}`} text={ch} x={letterBoxX + (80 - w) / 2} y={top} cap={cap} colors={colors} style={o.handwriting} />)
    rightDots[qi] = [dotR, cy]
  })
  if (key) qs.forEach((_, i) => els.push(<AnswerLine key={`al${i}`} x1={leftDots[i][0]} y1={leftDots[i][1]} x2={rightDots[i][0]} y2={rightDots[i][1]} colors={colors} />))
}
