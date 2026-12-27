/**
 * Which pages go together (no imports, tested in scripts/creative/creative.test.mjs).
 *
 * A link named in the record always wins. Otherwise a match needs a real reason: the same
 * subject, a shared topic word, or the first letter. Nothing is picked at random, and only
 * lists of published pages are ever passed in.
 */
const plain = (t) => ` ${String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `
const says = (text, word) => {
  const w = plain(word).trim()
  return Boolean(w) && [w, `${w}s`, `${w}es`, w.replace(/y$/, 'ies')].some((x) => plain(text).includes(` ${x} `))
}
const wordsOf = (r) => [...new Set([r.subject, ...(r.topics || [])])]
const best = (list, score, min) => {
  let top = null
  for (const item of list) {
    const s = score(item)
    if (s >= min && (!top || s > top.s)) top = { item, s }
  }
  return top?.item || null
}

/** Coloring page <-> lesson: the named one, or the same subject. */
export function partner(r, others, named) {
  return others.find((o) => o.slug === named) || others.find((o) => o.subject === r.subject) || null
}

/** Pages from the same section that share a category or topic. Ties rotate, so every page gets linked. */
export function siblings(r, list, limit = 4) {
  const at = list.findIndex((o) => o.slug === r.slug)
  const n = list.length
  return list
    .map((o, i) => {
      const categories = o.categories.filter((c) => r.categories.includes(c))
      // A narrow category in common (ocean, food) says more than "animals".
      const shared = categories.reduce((sum, c) => sum + 1 + 4 / list.filter((x) => x.categories.includes(c)).length, 0)
      const topics = (o.topics || []).filter((t) => (r.topics || []).includes(t)).length
      return { o, score: shared + topics, near: (i - at + n) % n }
    })
    .filter(({ o, score }) => o.slug !== r.slug && score > 0)
    .sort((a, b) => b.score - a.score || a.near - b.near)
    .slice(0, limit)
    .map(({ o }) => o)
}

export function matchWorksheet(r, worksheets) {
  const named = worksheets.find((w) => w.slug === r.related?.worksheet)
  if (named) return { item: named, reason: 'Goes with this page' }
  const words = wordsOf(r)
  const themed = best(worksheets, (w) => words.reduce((s, x) => s + (says(w.title, x) ? 3 : 0) + (says(w.theme, x) ? 2 : 0) + (says(w.summary, x) ? 1 : 0), 0), 2)
  if (themed) return { item: themed, reason: 'Same theme' }
  const letter = r.subject[0].toUpperCase()
  const lettered = worksheets.find((w) => new RegExp(`^Letter ${letter}\\b`).test(w.title))
  return lettered ? { item: lettered, reason: `${letter} is for ${r.subject}` } : null
}

export function matchGame(r, games) {
  const named = games.find((g) => g.slug === r.related?.game)
  if (named) return { item: named, reason: 'Goes with this page' }
  const words = wordsOf(r)
  const themed = best(games, (g) => words.reduce((s, x) => s + (says(g.title, x) ? 3 : 0) + (says(g.description, x) ? 2 : 0), 0), 2)
  if (themed) return { item: themed, reason: 'Same theme' }
  // Coloring goes with the color games, drawing with the shape games. The subject decides which one.
  const pool = games.filter((g) => g.category === (r.kind === 'lesson' ? 'shapes-matching' : 'colors')).sort((a, b) => a.slug.localeCompare(b.slug))
  if (!pool.length) return null
  return { item: pool[[...r.subject].reduce((s, c) => s + c.charCodeAt(0), 0) % pool.length], reason: r.kind === 'lesson' ? 'Play with shapes' : 'Play with colors' }
}

export function matchTool(r, tools) {
  const named = tools.find((t) => t.slug === r.related?.tool)
  if (named) return { item: named, reason: 'Goes with this page' }
  if (r.kind === 'lesson') {
    const shapes = tools.find((t) => t.slug === 'shapes-worksheets')
    if (shapes) return { item: shapes, reason: 'Drawing starts with shapes' }
  }
  const letters = tools.find((t) => t.slug === 'alphabet-tracing-worksheets')
  return letters ? { item: letters, reason: `Trace the letter ${r.subject[0].toUpperCase()}, for ${r.subject}` } : null
}

/** One book that fits: named, or a shared topic word in its title, or a general one for this kind of page. */
export function matchBook(r, books) {
  const find = (id) => books.find((b) => b.id === id)
  return (
    find(r.related?.book) ||
    books.find((b) => (r.topics || []).some((t) => says(b.title, t))) ||
    find(r.kind === 'lesson' ? 'rain-rain-mega-activity-book' : 'fruit-dance-coloring-book') ||
    books[0] ||
    null
  )
}
