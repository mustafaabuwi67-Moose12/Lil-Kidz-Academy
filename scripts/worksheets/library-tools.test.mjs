/** Every maker the Worksheet Library accepts must be complete on the website (npm run worksheets:test). */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { loadLibrary, root, validate } from './validate.mjs'

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8')
const { LIBRARY_TOOLS } = await import(`data:text/javascript,${encodeURIComponent(read('lib/worksheets/taxonomy.js'))}`)
const live = new Set([...read('lib/teacher-tools/registry.js').matchAll(/^ {4}id: '([a-z0-9-]+)',[\s\S]*?^ {4}status: '([a-z-]+)'/gm)].filter((m) => m[2] === 'live').map((m) => m[1]))
const sample = { ...loadLibrary().worksheets[0], id: 'LKW-999999', slug: 'type-check', title: 'Type check' }
const errorsFor = (tool) => validate({ worksheets: [{ ...sample, tool }] })

test('every accepted maker is live, can be rendered and says what families can change', () => {
  assert.equal(new Set(LIBRARY_TOOLS.map((t) => t.id)).size, LIBRARY_TOOLS.length)
  for (const { id, customize } of LIBRARY_TOOLS) {
    assert.ok(live.has(id), `${id} is live in lib/teacher-tools/registry.js`)
    assert.ok(fs.existsSync(path.join(root, 'lib/teacher-tools/generators', id, 'index.js')), `${id} has a generator`)
    assert.match(read('lib/teacher-tools/generators/all.js'), new RegExp(`['"/]${id}['"]`), `${id} is in the file builder`)
    assert.ok(customize.length > 5, `${id} has text for its worksheet pages`)
    assert.deepEqual(errorsFor(id), [], id)
  }
})

test('every other maker is refused, and name worksheets always are', () => {
  for (const id of [...live, 'later']) if (id !== 'name-tracing' && !LIBRARY_TOOLS.some((t) => t.id === id)) assert.match(errorsFor(id).join(), new RegExp(`unknown tool ${id}`))
  assert.ok(!LIBRARY_TOOLS.some((t) => t.id === 'name-tracing'))
  assert.match(errorsFor('name-tracing').join(), /never contains names/)
})
