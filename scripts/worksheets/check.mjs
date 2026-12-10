#!/usr/bin/env node
/**
 * Runs before every website build (npm "prebuild"). Fails the build if the
 * Worksheet Library is invalid, if a published worksheet is missing its PDF or
 * preview, if a file is out of date with its recipe, or if public/worksheets/files
 * holds any file that does not belong to a published worksheet (so nothing
 * unpublished can ever be served).
 */
import fs from 'node:fs'
import path from 'node:path'
import { FILES_DIR, fileNames, loadLibrary, OUTPUTS, recipeHash, STARTS, startsOf, validate } from './validate.mjs'

const library = loadLibrary()
const errors = validate(library)
const outputs = fs.existsSync(OUTPUTS) ? JSON.parse(fs.readFileSync(OUTPUTS, 'utf8')) : {}
if (!fs.existsSync(STARTS) || fs.readFileSync(STARTS, 'utf8') !== startsOf(library)) errors.push('lib/worksheets/starts.generated.json is out of date (run npm run worksheets:build)')
const expected = new Set()
for (const w of library.worksheets) {
  const out = outputs[w.id]
  if (!out) {
    errors.push(`${w.id}: not built yet (run npm run worksheets:build)`)
    continue
  }
  if (out.recipeHash !== recipeHash(w)) errors.push(`${w.id}: files are out of date with the recipe (run npm run worksheets:build)`)
  for (const f of Object.values(fileNames(w)).filter(Boolean)) {
    expected.add(f)
    if (!fs.existsSync(path.join(FILES_DIR, f))) errors.push(`${w.id}: missing public/worksheets/files/${f}`)
  }
}
for (const id of Object.keys(outputs)) if (!library.worksheets.some((w) => w.id === id)) errors.push(`outputs list ${id}, which is not in the library`)
const present = fs.existsSync(FILES_DIR) ? fs.readdirSync(FILES_DIR).filter((f) => !f.startsWith('.')) : []
for (const f of present) if (!expected.has(f)) errors.push(`public/worksheets/files/${f} does not belong to a published worksheet: remove it`)

if (errors.length) {
  console.error(`Worksheet Library check failed:\n  ${errors.join('\n  ')}`)
  process.exit(1)
}
console.log(`Worksheet Library OK (${library.worksheets.length} published worksheets).`)
