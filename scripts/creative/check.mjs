#!/usr/bin/env node
/**
 * Runs before every website build (npm "prebuild"). Fails the build if the public
 * library is not right, if a file in public/ belongs to no published resource, or if a
 * private preview is about to be built into the normal output folder.
 */
import fs from 'node:fs'
import path from 'node:path'
import { filesPath, loadLibrary, loadSite, recordFiles, root, rules, validate } from './validate.mjs'

export async function check({ base = root, env = process.env, library, site } = {}) {
  const errors = []
  const lib = library || loadLibrary(path.join(base, 'content/creative/library.json'))
  const filesFor = (id) => path.join(base, 'public', filesPath(id))
  const publicSite = site || (await loadSite())
  errors.push(...validate(lib, { filesFor, site: publicSite }).errors)
  for (const [id, section] of Object.entries(rules.SECTIONS)) {
    const folder = path.join(base, 'public', section.path.slice(1))
    if (!fs.existsSync(folder)) continue
    const expected = new Set((lib[section.key] || []).flatMap((r) => recordFiles(r).map((f) => path.join('files', f.file))))
    for (const e of fs.readdirSync(folder, { recursive: true, withFileTypes: true })) {
      if (e.isDirectory() || e.name === '.DS_Store') continue
      const rel = path.relative(folder, path.join(e.parentPath || e.path, e.name))
      if (!expected.has(rel)) errors.push(`public${section.path}/${rel} belongs to no published resource: remove it`)
    }
  }
  const preview = rules.previewDir(env)
  if (preview) {
    if (path.resolve(preview).startsWith(path.resolve(base) + path.sep)) errors.push('the preview folder must be outside this repository')
    if (!env.NEXT_DIST_DIR) errors.push('a private preview must not be built into .next: use npm run creative:preview')
    const file = path.join(preview, 'library.json')
    if (!fs.existsSync(file)) errors.push(`no library.json in ${preview}: run npm run creative:build first`)
    else errors.push(...validate(loadLibrary(file), { filesFor: (id) => path.join(preview, filesPath(id)), site: publicSite, mode: 'preview' }).errors.map((e) => `preview: ${e}`))
  }
  return { errors, counts: Object.fromEntries(Object.entries(rules.SECTIONS).map(([id, s]) => [id, (lib[s.key] || []).length])), library: lib }
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(new URL(import.meta.url))) {
  const { errors, counts, library } = await check()
  if (errors.length) {
    console.error(`Creative Library check failed:\n  ${errors.join('\n  ')}`)
    process.exit(1)
  }
  const state = (id) => (rules.sectionOpen(library, id) ? 'open' : `closed, opens at ${rules.MIN_SECTION}`)
  console.log(`Creative Library OK: ${counts.coloring} coloring pages (${state('coloring')}), ${counts.lessons} lessons (${state('lessons')}).`)
}
