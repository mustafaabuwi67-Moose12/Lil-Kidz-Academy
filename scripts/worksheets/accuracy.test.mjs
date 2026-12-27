/**
 * Educational accuracy of the worksheet makers (npm run worksheets:test): stroke
 * order, one right answer per question, names spelled as typed, grammar. Pages are
 * drawn with the website's engine for hundreds of seeds and read back from the page.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { leaves, loadEngine } from './engine.mjs'
import { loadLibrary, validate } from './validate.mjs'
import { readHints, strokeProblems } from './strokes.mjs'

const e = await loadEngine(`export * from '@/lib/teacher-tools/picture-names'
export { SOUND_ALIKE } from '@/lib/teacher-tools/generators/phonics/content'
export { cleanNames, applyCase } from '@/lib/teacher-tools/generators/name-tracing/config'`)
const LETTERS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz']
const DIGITS = [...'0123456789']
const seeds = (n) => Array.from({ length: n }, (_, i) => i * 37 + 1)
const draw = (tool, options) => {
  const g = e.generators[tool]
  const r = g.render(g.normalize({ ...g.defaults, ...options }))
  return { ...r, pages: r.pages.map((p) => ({ key: p.key, leaves: leaves(p.element) })) }
}
const sheets = (r) => r.pages.filter((p) => !p.key.startsWith('key'))
const textOf = (p) => p.leaves.filter((l) => l.type === 'Text').map((l) => [].concat(l.props.children).join(''))

// ---- stroke order -----------------------------------------------------------------------

/**
 * US ball-and-stick manuscript, written down from the taught order and not from the
 * stored letters: each stroke's start and end (rows t top, m middle, h half of a small
 * letter, b baseline, d descender; columns l, c, r) and, for curves, which way it turns
 * (- back, + forward). Other schools also write: T bar first; M, N, K and y joined
 * differently; a, d, g and q without lifting; t and f bar first. Those are not errors.
 */
const TAUGHT = {
  A: 'tc>bl tc>br ml>mr', B: 'tl>bl tl>bl+', C: 'tr>br-', D: 'tl>bl tl>bl+', E: 'tl>bl tl>tr ml>mr bl>br', F: 'tl>bl tl>tr ml>mr', G: 'tr>mc-', H: 'tl>bl tr>br ml>mr', I: 'tc>bc tl>tr bl>br',
  J: 'tr>hl+', K: 'tl>bl tr>ml ml>br', L: 'tl>br', M: 'tl>bl tl>br', N: 'tl>bl tl>tr', O: 'tc>tc-', P: 'tl>bl tl>ml+', Q: 'tc>tc- hc>br', R: 'tl>bl tl>ml+ mc>br', S: 'tr>bl', T: 'tc>bc tl>tr', U: 'tl>tr-',
  V: 'tl>tr', W: 'tl>tr', X: 'tl>br tr>bl', Y: 'tl>mc tr>bc', Z: 'tl>br',
  a: 'hr>hr- mr>br', b: 'tl>bl hl>hl+', c: 'mr>br-', d: 'hr>hr- tr>br', e: 'hl>br-', f: 'tr>bl- ml>mr', g: 'hr>hr- mr>dl+', h: 'tl>bl hl>br+', i: 'mc>bc dot', j: 'mr>dl+ dot', k: 'tl>bl mr>br', l: 'tc>bc',
  m: 'ml>bl hl>bc+ hc>br+', n: 'ml>bl hl>br+', o: 'mc>mc-', p: 'ml>dl hl>hl+', q: 'hr>hr- mr>dr', r: 'ml>bl hl>mr+', s: 'mr>bl', t: 'tc>bc ml>mr', u: 'ml>mr- mr>br', v: 'ml>mr', w: 'ml>mr', x: 'ml>br mr>bl', y: 'ml>bc mr>dl', z: 'ml>br',
  0: 'tc>tc-', 1: 'tc>bc', 2: 'tl>br+', 3: 'tl>bl+', 4: 'tl>mr tr>br', 5: 'tl>hl+ tl>tr', 6: 'tr>hl-', 7: 'tl>bl', 8: 'tr>tr', 9: 'mr>br-',
}
const row = (y) => (y <= 23 ? 't' : y <= 62 ? 'm' : y <= 82 ? 'h' : y <= 104 ? 'b' : 'd')
function describe(glyph) {
  return glyph.strokes
    .map((st) => {
      if (st.dot) return 'dot'
      const pts = e.samplePath(st.d).map((x) => x.p)
      const col = (x) => (glyph.width < 1 ? 'c' : x < glyph.width * 0.36 ? 'l' : x > glyph.width * 0.64 ? 'r' : 'c')
      const at = ([x, y]) => row(y) + col(x)
      let turn = 0
      for (let i = 2; i < pts.length; i++) {
        const a = Math.atan2(pts[i - 1][1] - pts[i - 2][1], pts[i - 1][0] - pts[i - 2][0])
        const b = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])
        const t = ((b - a + 3 * Math.PI) % (2 * Math.PI)) - Math.PI
        turn += Math.abs(t) < 0.6 ? t : 0
      }
      return `${at(pts[0])}>${at(pts[pts.length - 1])}${turn > 1.2 ? '+' : turn < -1.2 ? '-' : ''}`
    })
    .join(' ')
}

test('every letter and digit of every style is stored in the taught stroke order and direction', () => {
  for (const id of Object.keys(e.STYLES)) {
    const drawn = Object.fromEntries([...LETTERS, ...DIGITS].map((ch) => [ch, describe(e.getGlyph(ch, id))]))
    assert.deepEqual(drawn, TAUGHT, id)
  }
})

const colors = (mode) => e.colorsFor(mode, e.THEMES[0])
const base = { x: 0, y: 0, cap: 100, titleFont: e.FONTS.title }
const word = (text, style, gap = e.LETTER_GAP) => {
  let x = 0
  return [...text].map((ch) => {
    const glyph = e.getGlyph(ch, style)
    const it = { glyph, x }
    x += glyph.width + gap
    return it
  })
}
const guide = (items, mode = 'color') => strokeProblems(items, readHints(e.markup(e.createElement(e.StrokeGuide, { ...base, items, colors: colors(mode) })), e.samplePath), e.samplePath)

test('drawn letters: every number is at its own start, every arrow runs the right way, nothing touches', () => {
  for (const id of Object.keys(e.STYLES)) {
    for (const ch of [...LETTERS, ...DIGITS]) assert.deepEqual(guide(word(ch, id)), [], `${id} ${ch}`)
    // As on the pages: capital and small letter side by side, and the numbers to 20.
    for (const ch of LETTERS.slice(0, 26)) for (const gap of [46 / 0.8, 46 / 0.7066]) assert.deepEqual(guide(word(ch + ch.toLowerCase(), id, gap)), [], `${id} ${ch}${ch.toLowerCase()}`)
    for (let n = 10; n <= 20; n++) assert.deepEqual(guide(word(String(n), id), 'bw'), [], `${id} ${n}`)
  }
})

test('the same check fails the first edition of the numbers (a, g, q, I, T, m and others)', () => {
  const bad = [...LETTERS, ...DIGITS].filter((ch) => strokeProblems(word(ch), readHints(e.markup(e.createElement(e.StrokeHints, { ...base, glyph: e.getGlyph(ch), colors: colors('color') })), e.samplePath), e.samplePath).length)
  assert.equal(bad.join(''), 'AEFHIKMQRTabdefghmnpqrtx')
})

test('the pages use the checked numbers, and a published record without options.drawing keeps the old ones', () => {
  const types = (tool, options) => draw(tool, options).pages.flatMap((p) => p.leaves.map((l) => l.type))
  for (const [tool, options] of [['alphabet-tracing', { letters: ['A'] }], ['counting', { numbers: ['14'] }], ['number-tracing', {}]]) {
    assert.ok(types(tool, options).includes('StrokeGuide') && !types(tool, options).includes('StrokeHints'), tool)
    assert.ok(types(tool, { ...options, assets: '0.6.0' }).includes('StrokeHints'), `${tool} record`)
    assert.ok(types(tool, { ...options, assets: '0.6.0', drawing: 2 }).includes('StrokeGuide'), `${tool} reissued`)
  }
  const [w] = loadLibrary().worksheets
  assert.match(validate({ worksheets: [{ ...w, options: { ...w.options, drawing: 99 } }] }).join(), /options.drawing/)
})

test('"then write your own": every fading letter and every number ends with room to write', () => {
  for (const size of ['xl', 'lg', 'md', 'sm']) {
    for (const letterCase of ['upper', 'lower', 'both']) {
      for (const p of draw('alphabet-tracing', { letters: LETTERS.slice(0, 26), size, letterCase, difficulty: 'fade' }).pages) {
        const byGlyph = new Map()
        for (const l of p.leaves) if (l.type === 'Letter' && /^l\d/.test(l.key)) byGlyph.set(l.props.glyph, [...(byGlyph.get(l.props.glyph) || []), l.props.variant])
        for (const v of byGlyph.values()) assert.ok(v.includes('start') || v.includes('blank'), `${p.key} ${size}`)
      }
    }
  }
  for (const p of draw('number-tracing', { numbers: Array.from({ length: 21 }, (_, i) => String(i)) }).pages) {
    for (let i = 0; i < 6; i++) {
      const v = p.leaves.filter((l) => l.type === 'HandWord' && new RegExp(`^r${i}-t`).test(l.key)).map((l) => l.props.variant)
      if (v.length) assert.ok(v.includes('trace') && v.includes('start'), `${p.key} row ${i}: ${v}`)
    }
  }
})

// ---- one right answer --------------------------------------------------------------------

test('count and circle: choices never run together, and the answer ring stays clear of them', () => {
  for (const range of ['1-5', '1-10', '0-10', '11-20', '1-20']) {
    for (const perPage of ['fewer', 'more']) {
      for (const paper of ['letter', 'a4']) {
        for (const seed of seeds(60)) {
          for (const l of draw('counting', { activity: 'count-circle', range, perPage, paper, seed }).pages.flatMap((p) => p.leaves)) {
            if (l.type !== 'GlyphChoices') continue
            const { items, width, cap } = l.props
            const w = items.map((n) => e.layoutWord(n).width * (cap / 100))
            const step = width / items.length
            for (let i = 1; i < w.length; i++) if (items[i].length > 1 && items[i - 1].length > 1) assert.ok(step - (w[i] + w[i - 1]) / 2 >= cap * 0.75, `${range} seed ${seed}: ${items}`)
            assert.ok(cap >= 24, `${range}: numbers ${cap} high`)
          }
        }
      }
    }
  }
})

test('shapes: a square is never asked against a rectangle or a diamond, nor a circle against an oval', () => {
  for (const shapeSet of ['basic', 'more', 'all']) {
    for (const seed of seeds(200)) {
      for (const p of draw('shapes', { activity: 'name-shapes', shapeSet, seed }).pages) {
        for (const l of p.leaves.filter((x) => x.type === 'WordChoices')) {
          assert.equal(new Set(l.props.items).size, 3)
          if (l.props.answer === 'square') assert.ok(!l.props.items.includes('rectangle') && !l.props.items.includes('diamond'))
          if (l.props.answer === 'circle') assert.ok(!l.props.items.includes('oval'))
        }
      }
      for (const p of draw('shapes', { activity: 'find-color', shapeSet, seed, pages: 4 }).pages) {
        const target = p.leaves.find((l) => l.key === 'target').props.kind
        const kinds = p.leaves.filter((l) => l.type === 'ShapeFigure' && /^s\d/.test(l.key)).map((l) => l.props.kind)
        if (target === 'rectangle' || target === 'diamond') assert.ok(!kinds.includes('square'))
        if (target === 'oval') assert.ok(!kinds.includes('circle'))
        assert.ok(kinds.filter((k) => k !== target).length >= 4)
      }
    }
  }
})

const sameSound = (a, b) => a === b || (e.SOUND_ALIKE[a] || []).includes(b) || (e.SOUND_ALIKE[b] || []).includes(a)
const other = (id, ending) => (e.ALSO_CALLED[id] || []).map((n) => (ending ? n.slice(-1) : n[0]))
const GROUPS = ['CKST', 'CDGHP', 'AEIOU', 'BDP', 'MNRS', 'GJ', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'KQC', 'LMTW'].map((g) => [...g])

test('matching pages: no two letters for one sound; another name fits another letter only when a chosen letter needs it', () => {
  for (const letters of GROUPS) {
    for (const seed of seeds(120)) {
      const all = sheets(draw('phonics', { activity: 'match-beginning', letters, seed, pages: 2, letterCase: 'lower' }))
      const times = (x) => all.flatMap((p) => p.leaves).filter((l) => l.type === 'HandWord' && l.props.text === x).length
      for (const p of all) {
        const on = p.leaves.filter((l) => l.type === 'HandWord').map((l) => l.props.text)
        on.forEach((a, i) => on.forEach((b, j) => i !== j && assert.ok(!sameSound(a, b), `${letters.join('')} seed ${seed}: ${on}`)))
        for (const l of p.leaves.filter((x) => x.type === 'Illustration')) {
          const { beginningLetter, word } = e.libraryAssets.find((a) => a.id === l.props.id)
          const own = beginningLetter.toLowerCase()
          const names = (e.ALSO_CALLED[l.props.id] || []).filter((n) => !n.includes(word) && n[0] !== own && on.includes(n[0]))
          if (names.length) assert.ok(letters.length < 26 && Math.min(times(own), ...names.map((n) => times(n[0]))) === 1, `${l.props.id}: ${on}`)
        }
      }
    }
  }
})

test('circle the sound: no choice fits another name of the picture; ages 4–5 never choose between vowels', () => {
  for (const activity of ['circle-beginning', 'circle-ending']) {
    for (const letters of GROUPS) {
      for (const seed of seeds(120)) {
        for (const p of draw('phonics', { activity, letters, seed, letterCase: 'lower' }).pages) {
          const pics = p.leaves.filter((l) => l.type === 'Illustration').map((l) => l.props.id)
          const rows = p.leaves.filter((l) => l.type === 'GlyphChoices')
          rows.forEach((l, i) => {
            const { items, answer } = l.props
            assert.equal(items.length, 3)
            for (const o of items.filter((x) => x !== answer)) {
              assert.ok(!sameSound(o, answer) && !other(pics[i], activity === 'circle-ending').includes(o), `${pics[i]}: ${items}`)
              if (activity === 'circle-beginning' && 'aeiou'.includes(answer)) assert.ok(!'aeiou'.includes(o), `${pics[i]}: ${items}`)
            }
          })
        }
      }
    }
  }
})

test('every chosen letter with a picture is on the page, or the page says which one is not', () => {
  for (const activity of ['circle-beginning', 'write-beginning', 'match-beginning', 'circle-ending']) {
    for (const letters of [...GROUPS.filter((g) => g.length < 26), [...'NTGDB'], [...'XB'], [...'ABCDEFGHIJ']]) {
      for (const seed of seeds(60)) {
        const r = draw('phonics', { activity, letters, seed, pages: 1, theme: seed % 2 ? 'farm' : 'classic' })
        const shown = new Set(r.pages[0].leaves.filter((l) => l.type === 'Illustration').map((l) => e.libraryAssets.find((a) => a.id === l.props.id)).map((a) => (activity === 'circle-ending' ? a.word.slice(-1).toUpperCase() : a.beginningLetter)))
        if (r.warnings.some((w) => /^There are no pictures for these letters/.test(w))) continue
        for (const l of letters) assert.ok(shown.has(l) || r.warnings.some((w) => new RegExp(`\\b${l}\\b`).test(w.split('.')[0])), `${activity} ${letters.join('')} seed ${seed}: ${l} is missing without a word`)
      }
    }
  }
  // The worksheet that lost its D (LKW-000003).
  for (const seed of seeds(200)) assert.deepEqual(draw('phonics', { activity: 'circle-beginning', letters: [...'CDGHP'], seed, theme: 'farm' }).warnings, [])
})

test('phonics pages name their pictures for grown-ups', () => {
  for (const activity of ['circle-beginning', 'match-beginning', 'write-beginning', 'circle-ending', 'cvc-vowel']) {
    for (const p of draw('phonics', { activity, seed: 9 }).pages) {
      const line = textOf(p).find((t) => t.startsWith('Grown-ups'))
      for (const l of p.leaves.filter((x) => x.type === 'Illustration')) assert.match(line, new RegExp(`\\b${e.libraryAssets.find((a) => a.id === l.props.id).word}\\b`))
    }
  }
})

test('counting pictures show one thing each; missing numbers start with a number to count from', () => {
  for (const theme of e.THEMES) {
    for (const seed of seeds(20)) {
      for (const [tool, activity] of [['counting', 'count-write'], ['counting', 'count-circle'], ['more-or-fewer', 'circle-more'], ['more-or-fewer', 'find-same']]) {
        for (const l of draw(tool, { activity, theme: theme.id, seed, pages: 4 }).pages.flatMap((p) => p.leaves)) if (l.type === 'PictureGroup') assert.ok(!e.NOT_ONE_THING.includes(l.props.id))
      }
    }
  }
  for (const range of ['0-10', '0-20']) for (const seed of seeds(100)) for (const p of draw('number-tracing', { activity: 'missing-numbers', range, seed }).pages) assert.ok(!p.leaves.some((l) => /^q\d+-b0$/.test(l.key || '')))
})

test('sight word sentences ask for a capital letter', () => {
  assert.ok(textOf(draw('sight-words', { activity: 'sentences' }).pages[0]).some((t) => /capital letter/.test(t)))
})

// ---- grammar -------------------------------------------------------------------------------

test('every picture the counting tools can use has the right plural', () => {
  const PLURALS = 'apples buses carrots dinosaurs elephants fish lions pencils rockets stars umbrellas pumpkins acorns ants balls bananas bats bees boats boxes cars cats cows crabs cups dogs ducks eggs foxes gifts goats hats horses jellyfish keys kites leaves lemons mittens moons mice octopuses pens pigs snowmen socks suns tomatoes turtles watermelons yarn=balls_of_yarn yo-yos zebras bags buns fans hens jets legs logs pans pots rugs vans cans caps cubs huts jugs lids mugs nuts pins pups rams rats tubs wigs yaks bears birds deer dolphins frogs hippos monkeys penguins seals tigers turkeys worms camels giraffes kangaroos koalas owls parrots rabbits snails snakes spiders whales'.split(' ').map((x) => x.split('=').pop().replaceAll('_', ' '))
  const words = e.countable(e.usableFor('counting'), e.DRAWING).map((a) => a.word)
  assert.deepEqual(words.map((w) => e.countedWord(w, 5)).sort(), [...PLURALS].sort(), 'a new picture needs its plural checked here')
  for (const w of words) assert.equal(e.countedWord(w, 1), w === 'yarn' ? 'ball of yarn' : w)
  // And on the page.
  for (const theme of e.THEMES) for (const seed of seeds(12)) for (const p of draw('counting', { numbers: ['1', '5'], theme: theme.id, seed }).pages) assert.doesNotMatch(textOf(p).join('|'), /snowmans|deers|mouses|Count 1 (?!bus\.)\w+s\./)
})

// ---- names ---------------------------------------------------------------------------------

const written = (r) => r.pages.map((p) => p.leaves.find((l) => l.key === 'hw')?.props.text)

test('names are drawn letter for letter with their marks, or not at all', () => {
  const NAMES = 'José Zoë Łukasz Søren Çağla Nguyễn Ángel Iñigo Jürgen Åsa Đorđe Weiß Jiří Ľubica Ťapka Ďaďa Michał Świętosława Ģirts Ķīlis Þóra Guðrún Æsa Œdipe Ħal İpek Işıl Ștefan Ânia Ōtani Kaʻiulani Phượng Ənvər Ŵyn Mary-Kate O’Neil J.J. Anaïs Ngọc Ệ'.split(' ')
  const r = draw('name-tracing', { names: NAMES.join('\n'), letterCase: 'typed' })
  assert.deepEqual(r.warnings, [])
  assert.deepEqual(written(r), NAMES.map((n) => n.normalize('NFC').replace('’', "'")))
  for (const n of NAMES) {
    for (const ch of e.letterList(n.replace('’', "'"))) {
      const g = e.getGlyph(ch)
      const plain = e.getGlyph(ch.normalize('NFD')[0])
      assert.ok(g, `${n}: ${ch}`)
      if (/\p{M}/u.test(ch.normalize('NFD'))) assert.notDeepEqual(g.strokes, plain?.strokes, `${ch} has its mark`)
    }
    // Typed as letter + combining mark, the page is the same.
    assert.deepEqual(written(draw('name-tracing', { names: n.normalize('NFD') })), written(draw('name-tracing', { names: n })))
  }
  // No two different letters look the same (Đ and Ð do in every typeface).
  const seen = new Map()
  for (let c = 0xc0; c < 0x1f00; c++) {
    const ch = String.fromCodePoint(c)
    if (!/\p{Script=Latin}/u.test(ch) || ch.normalize('NFC') !== ch || !e.getGlyph(ch) || ch === 'Ð') continue
    const d = JSON.stringify(e.getGlyph(ch).strokes)
    assert.ok(!seen.has(d), `${ch} looks like ${seen.get(d)}`)
    seen.set(d, ch)
  }
  assert.ok(seen.size > 300, `${seen.size} marked letters`)
})

test('a name that cannot be drawn gets no page and is named with the reason; nothing stands in for it', () => {
  for (const [name, why] of [['Юлия', /Cyrillic/], ['محمد', /Arabic/], ['小明', /Chinese/], ['Γιάννης', /Greek/], ['Xꞌab', /ꞌ/], ['Maximiliana-Alexandrina-Theodora', /24 letters/]]) {
    const alone = draw('name-tracing', { names: name })
    assert.deepEqual(written(alone), [undefined], name)
    assert.equal(alone.example, false)
    assert.ok(alone.warnings.some((w) => w.includes(name) && why.test(w)), `${name}: ${alone.warnings}`)
    assert.ok(!textOf(alone.pages[0]).join().includes('Sam'))
    const both = draw('name-tracing', { names: `Ana\n${name}\nBo` })
    assert.deepEqual(written(both), ['Ana', 'Bo'])
  }
  assert.deepEqual(written(draw('name-tracing', { names: '' })), ['Sam'])
  assert.deepEqual(e.cleanNames('Sam 😀!').names, ['Sam'])
  // Input that is too long is cut between names.
  const many = Array.from({ length: 400 }, () => 'Bartholomew').join('\n')
  assert.ok(written(draw('name-tracing', { names: many })).every((n) => n === 'Bartholomew'))
})

test('capitals keep the spelling', () => {
  for (const [a, b] of [['Weiß', 'WEIẞ'], ['José', 'JOSÉ'], ['Işıl', 'IŞIL'], ['Çağrı', 'ÇAĞRI'], ['Łukasz', 'ŁUKASZ'], ['Nguyễn', 'NGUYỄN'], ['Đorđe', 'ĐORĐE']]) assert.equal(e.applyCase(a, 'upper'), b)
  for (const [a, b] of [['İPEK', 'İpek'], ['élodie', 'Élodie'], ['mary-kate', 'Mary-Kate'], ["o'neil", "O'Neil"], ['WEIẞ', 'Weiß']]) assert.equal(e.applyCase(a, 'capital'), b)
})

test('the name puzzle is never already solved', () => {
  const names = 'Maya Anna Bob Otto Ada Eve Emma Liam Olivia Noah Ava Mia Hannah Aaron Lily Ella Isaac Harry Molly Al Jo Sam Zoë Aa'.split(' ')
  for (const name of names) {
    for (const seed of seeds(200)) {
      const p = draw('name-tracing', { names: name, seed }).pages[0]
      const glyphs = p.leaves.filter((l) => /^pl\d/.test(l.key || '') && l.type === 'Letter').map((l) => l.props.glyph)
      const right = e.letterList(name).map((ch) => e.getGlyph(ch))
      assert.equal(glyphs.length, right.length)
      assert.ok(glyphs.some((g, i) => g !== right[i]), `${name} seed ${seed}`)
    }
  }
})

test('names appear on the page only: not in the file name, PDF title or page labels', () => {
  const g = e.generators['name-tracing']
  const o = g.normalize({ ...g.defaults, names: 'Zoë\nЮлия' })
  const r = g.render(o)
  for (const t of [g.fileName(o), g.documentTitle(o), ...r.pages.flatMap((p) => [p.key, p.label, p.short, p.element.props.label, p.element.props.title])]) assert.doesNotMatch(String(t), /Zo|Юл/)
})
