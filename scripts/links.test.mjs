import assert from 'node:assert/strict'
import fs from 'node:fs'
import test from 'node:test'
import { games } from '../lib/games.js'
import { GAME_SEARCH } from '../lib/gameSeo.js'
import { creativeFor, gameSearchText, makerForGame, newestMix, relatedPlan, worksheetsForGame } from '../lib/links.js'

const list = JSON.parse(fs.readFileSync(new URL('../content/worksheets/library.json', import.meta.url), 'utf8')).worksheets.filter((w) => w.status === 'published').sort((a, b) => b.published.localeCompare(a.published) || a.id.localeCompare(b.id))

test('every worksheet gets three others and at least one link back', () => {
  const plan = relatedPlan(list), links = {}
  for (const w of list) {
    assert.equal(new Set(plan[w.id].map((o) => o.id)).size, 3)
    for (const o of plan[w.id]) { assert.notEqual(o.id, w.id); links[o.id] = (links[o.id] || 0) + 1 }
  }
  assert.deepEqual(list.filter((w) => !links[w.id]).map((w) => w.id), [])
  assert.deepEqual(relatedPlan(list), plan, 'the same answer every time')
})
test('game descriptions are complete sentences of 70 to 155 characters and all different', () => {
  const all = games.map((g) => gameSearchText(g, GAME_SEARCH[g.slug]))
  for (const t of all) { assert.ok(t.length >= 70 && t.length <= 155, `${t.length}: ${t}`); assert.match(t, /[.!]$/) }
  assert.equal(new Set(all).size, all.length)
  for (const g of games) { const t = gameSearchText(g); assert.ok(t.length <= 155, t) }
})
test('worksheets under a game teach its skill and suit young children', () => {
  const tools = [{ kind: 'generator', slug: 'shapes', objectives: ['identify-shapes'] }, { kind: 'generator', slug: 'patterns', objectives: ['complete-patterns'] }]
  for (const g of games) {
    const w = worksheetsForGame(g, list)
    assert.ok(w.length || makerForGame(g, tools), `${g.slug} has nothing to print`)
    for (const x of w) assert.ok(x.ages.some((a) => Number(a[0]) <= 4))
  }
  const count = games.find((g) => g.slug === 'ladybug-spot-count')
  for (const w of worksheetsForGame(count, list)) assert.ok(w.objectives.some((o) => ['count-objects', 'number-recognition'].includes(o)))
})
test('the home page shows four different new worksheets', () => {
  const four = newestMix(list)
  assert.equal(new Set(four.map((w) => w.id)).size, 4)
  assert.equal(four[0].published, list[0].published)
})
test('coloring pages and lessons: the same subject first, nothing when the section is closed', () => {
  const r = [{ subject: 'cat', topics: ['kitten'] }, { subject: 'dinosaur', topics: [] }]
  assert.equal(creativeFor('Feed a friendly dinosaur!', 'x', r).subject, 'dinosaur')
  assert.ok(creativeFor('Numbers', 'x', r)); assert.equal(creativeFor('Numbers', 'x', []), null)
})
