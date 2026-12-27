#!/usr/bin/env node
/**
 * Shows the creative sections privately, on this computer only (127.0.0.1).
 *
 *   npm run creative:preview                 build and open on http://127.0.0.1:4500
 *   npm run creative:preview -- --dev        faster start, reloads on changes
 *   npm run creative:preview -- --dir <folder> --port 4501
 *
 * Builds into .next-creative-preview, never into .next. Stop it with Ctrl+C.
 */
import { spawn, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { root } from './validate.mjs'
import { options } from './build.mjs'

const o = options(process.argv.slice(2))
const dir = path.resolve(o.one('dir') || process.env.LKA_CREATIVE_PREVIEW_DIR || path.join(root, '..', 'creative-preview'))
const port = o.one('port') || '4500'
if (!fs.existsSync(path.join(dir, 'library.json'))) {
  console.error(`No library.json in ${dir}. Make one first: npm run creative:build -- --in <artwork folder> --out "${dir}"`)
  process.exit(1)
}
const env = { ...process.env, LKA_CREATIVE_PREVIEW_DIR: dir, NEXT_DIST_DIR: '.next-creative-preview' }
const next = path.join(root, 'node_modules', '.bin', 'next')
const run = (args) => spawnSync(process.execPath, args, { cwd: root, env, stdio: 'inherit' }).status
if (run(['--no-warnings', path.join(root, 'scripts/creative/check.mjs')])) process.exit(1)
if (!o.has('dev') && spawnSync(next, ['build'], { cwd: root, env, stdio: 'inherit' }).status) process.exit(1)
console.log(`\nPrivate preview:\n  http://127.0.0.1:${port}/coloring-pages\n  http://127.0.0.1:${port}/learn-to-draw\nStop with Ctrl+C.\n`)
const server = spawn(next, [o.has('dev') ? 'dev' : 'start', '-H', '127.0.0.1', '-p', port], { cwd: root, env, stdio: 'inherit' })
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.kill(signal))
server.on('exit', (code) => process.exit(code ?? 0))
