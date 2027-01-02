/**
 * Which worksheets, games, coloring pages and lessons go together (no imports, tested in
 * scripts/links.test.mjs). A match needs a real reason: the same skill, or the same subject.
 * Equal matches take turns, so new pages get links too and no page is left with only one.
 */
const plain = (t) => ` ${String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `
const says = (text, word) => {
  const w = plain(word).trim()
  return Boolean(w) && [w, `${w}s`, `${w}es`, w.replace(/y$/, 'ies')].some((x) => text.includes(` ${x} `))
}

const likeness = (w, o) =>
  o.objectives.filter((x) => w.objectives.includes(x)).length * 3 +
  (o.subject === w.subject ? 2 : 0) +
  o.ages.filter((x) => w.ages.includes(x)).length +
  (o.theme === w.theme && o.theme !== 'classic' ? 1 : 0)

/**
 * Related worksheets for every page at once: { id: [worksheet, ...] }. Every pick shares a skill, a subject
 * or an age. A page that already has links gives way a little, so new pages are not left out.
 */
export function relatedPlan(list, limit = 3) {
  const links = Object.fromEntries(list.map((w) => [w.id, 0]))
  const plan = Object.fromEntries(list.map((w) => [w.id, []]))
  for (let slot = 0; slot < limit; slot++) {
    list.forEach((w, at) => {
      let best = null
      list.forEach((o, i) => {
        const like = o.id === w.id || plan[w.id].includes(o) ? 0 : likeness(w, o)
        if (!like) return
        const value = like - links[o.id] * 1.5 - ((i - at + list.length) % list.length) / (list.length * 10)
        if (!best || value > best.value) best = { o, value }
      })
      if (best) { plan[w.id].push(best.o); links[best.o.id]++ }
    })
  }
  for (const w of list) plan[w.id].sort((a, b) => likeness(w, b) - likeness(w, a))
  return plan
}

/** What a game teaches, in the worksheet library's own words. Read from what the game page already says. */
const SKILLS = [
  [/letter sound|beginning sound|first sound/, 'beginning-sounds', 4],
  [/abc order|alphabet|letter/, 'letter-recognition', 2],
  [/trac\w* .*number|number\w* .*trac|write numer/, 'number-formation', 4],
  [/numeral|number/, 'number-recognition', 2],
  [/count/, 'count-objects', 3],
  [/pattern/, 'complete-patterns', 4],
  [/\bshapes?\b/, 'identify-shapes', 4],
]
/** Only the category's own skills: a color game may say "one by one" without teaching counting. */
const CATEGORY_SKILLS = {
  'abc-phonics': ['beginning-sounds', 'letter-recognition'],
  'counting-numbers': ['number-formation', 'number-recognition', 'count-objects'],
  'shapes-matching': ['identify-shapes'],
  'music-dance': ['complete-patterns'],
}
/** The worksheets of a game: first the same skill, then the same things in the picture. None without a reason. */
export function worksheetsForGame(game, worksheets, limit = 2) {
  const own = plain([game.title, game.description, ...(game.learningObjectives || [])].join(' '))
  const skills = SKILLS.filter(([re, id]) => (CATEGORY_SKILLS[game.category] || []).includes(id) && re.test(own))
  const young = worksheets.filter((w) => w.ages.some((a) => Number(a.split('-')[0]) <= 4))
  const start = [...game.slug].reduce((s, c) => s + c.charCodeAt(0), 0) % (young.length || 1)
  const ranked = young
    .map((w, i) => {
      const skill = Math.max(0, ...skills.filter(([, id]) => w.objectives.includes(id)).map(([, , n]) => n))
      const things = (w.title.split(':')[1] || '').split(/,|&|\band\b/).map((x) => x.trim()).filter((x) => x.length > 2 && says(own, x)).length
      // Games without a worksheet skill of their own: coloring for color games, picture word cards for the others.
      const spare = skills.length ? 0 : game.category === 'colors' && /\bcolor\b/i.test(w.title) ? 2 : w.tool === 'flashcards' && w.subject === 'reading' ? 1 : 0
      return { w, s: skill * 10 + spare * 5 + (skill || spare ? things * 4 : 0), turn: (i - start + young.length) % young.length }
    })
    .filter(({ s }) => s > 0)
    .sort((a, b) => b.s - a.s || a.turn - b.turn)
    .map(({ w }) => w)
  // Two different kinds of worksheet say more than two of the same kind.
  const first = ranked[0]
  return first ? [first, ...[...ranked.slice(1)].sort((a, b) => (a.tool === first.tool) - (b.tool === first.tool))].slice(0, limit) : []
}

/** The worksheet maker that teaches the same skill, for a game with fewer than two worksheets. */
export function makerForGame(game, tools) {
  const ids = CATEGORY_SKILLS[game.category] || []
  return tools.find((t) => t.kind === 'generator' && (t.objectives || []).some((x) => ids.includes(x))) || null
}

/** The newest worksheets for the home page, of different kinds where possible. */
export function newestMix(list, limit = 4) {
  const newest = list.filter((w) => w.published === list[0]?.published)
  const pool = [...newest, ...list.filter((w) => !newest.includes(w))]
  const out = []
  for (const w of pool) if (out.length < limit && !out.some((o) => o.tool === w.tool)) out.push(w)
  for (const w of pool) if (out.length < limit && !out.includes(w)) out.push(w)
  return out
}

/** One coloring page or lesson for a worksheet or game: the same subject, otherwise they take turns. */
export function creativeFor(text, key, list) {
  if (!list.length) return null
  const t = plain(text)
  const themed = list.find((r) => says(t, r.subject)) || list.find((r) => (r.topics || []).some((x) => says(t, x)))
  return themed || list[[...key].reduce((s, c) => (s * 31 + c.charCodeAt(0)) >>> 0, 7) % list.length]
}

/** A game's search description: its own sentence, cut at a word if needed, never above 155 characters. */
export function gameSearchText(game, own) {
  if (own) return own
  const first = game.description.match(/^.*?[.!?](?=\s|$)/)?.[0] || game.description
  const tail = ` Free game for ${game.ageRange.toLowerCase()}, no ads.`
  const room = 155 - tail.length
  const text = first.length <= room ? first : `${first.slice(0, room - 1).replace(/[\s,:;]+\S*$/, '')}…`
  return text + tail
}
