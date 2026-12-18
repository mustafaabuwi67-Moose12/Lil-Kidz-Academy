// Regression tests for the headless Chrome start (npm run worksheets:test).
// Admin publishing request 2026-12-16-2dd5db17 failed because the build read
// DevToolsActivePort after a fixed 10 s wait while Chrome was still starting.
// A small fake Chrome plays the slow, broken and half-written cases.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { launchChrome, readPortFile } from './chrome.mjs'

const FAKE = `
const fs = require('node:fs'), path = require('node:path')
const dir = process.argv.find((a) => a.startsWith('--user-data-dir=')).slice(16)
const count = path.join(process.env.FAKE_STATE, 'starts')
const n = (fs.existsSync(count) ? Number(fs.readFileSync(count, 'utf8')) : 0) + 1
fs.writeFileSync(count, String(n))
const mode = (process.env.FAKE_MODE.split(',')[n - 1] || process.env.FAKE_MODE.split(',').at(-1))
const write = (t) => fs.writeFileSync(path.join(dir, 'DevToolsActivePort'), t)
if (mode === 'crash') { process.stderr.write('Failed to launch: missing libnss3\\n'); process.exit(127) }
if (mode === 'hang') setInterval(() => {}, 1000)
if (mode.startsWith('slow')) {
  const ms = Number(mode.slice(4))
  setTimeout(() => write('9222'), ms / 2) // half-written: the port line only
  setTimeout(() => write('9222\\n/devtools/browser/abc'), ms)
  setInterval(() => {}, 1000)
}
`

function setup(mode) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lka-chrome-test-'))
  const fake = path.join(dir, 'fake-chrome.cjs')
  fs.writeFileSync(fake, FAKE)
  const env = { ...process.env, FAKE_MODE: mode, FAKE_STATE: dir }
  const spawnImpl = (_cmd, args, opts) => spawn(process.execPath, [fake, ...args], { ...opts, env })
  const starts = () => Number(fs.readFileSync(path.join(dir, 'starts'), 'utf8'))
  const done = () => fs.rmSync(dir, { recursive: true, force: true })
  return { profile: path.join(dir, 'profile'), spawnImpl, starts, done }
}

const kill = (proc) => new Promise((r) => { proc.once('exit', r); proc.kill('SIGKILL') })

test('waits for a slow first start instead of reading DevToolsActivePort too early', async () => {
  const t = setup('slow1500')
  try {
    const chrome = await launchChrome({ chromePath: 'chrome', profile: t.profile, timeoutMs: 10_000, spawnImpl: t.spawnImpl, log: () => {} })
    assert.equal(chrome.port, 9222)
    assert.equal(chrome.wsPath, '/devtools/browser/abc')
    assert.equal(t.starts(), 1)
    await kill(chrome.proc)
  } finally { t.done() }
})

test('the default wait is far longer than the old fixed 10 seconds', async () => {
  const src = fs.readFileSync(new URL('./chrome.mjs', import.meta.url), 'utf8')
  const ms = Number(src.match(/DEFAULT_TIMEOUT_MS = ([\d_]+)/)[1].replace(/_/g, ''))
  assert.ok(ms >= 60_000, `default wait ${ms} ms`)
  const build = fs.readFileSync(new URL('./build.mjs', import.meta.url), 'utf8')
  assert.ok(!/readFileSync\(portFile/.test(build), 'build.mjs no longer reads the port file itself')
  assert.match(build, /launchChrome\(/)
})

test('a half-written port file is not used', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lka-port-'))
  const f = path.join(dir, 'DevToolsActivePort')
  assert.equal(readPortFile(f), null, 'missing file')
  fs.writeFileSync(f, '9222')
  assert.equal(readPortFile(f), null, 'port line only')
  fs.writeFileSync(f, '9222\n/devtools/browser/x\n')
  assert.deepEqual(readPortFile(f), { port: 9222, wsPath: '/devtools/browser/x' })
  fs.rmSync(dir, { recursive: true, force: true })
})

test('Chrome that exits gives a clear error with its own message, after one retry', async () => {
  const t = setup('crash')
  try {
    await assert.rejects(
      launchChrome({ chromePath: 'chrome', profile: t.profile, timeoutMs: 5000, spawnImpl: t.spawnImpl, log: () => {} }),
      (e) => /did not start after 2 attempts/.test(e.message) && /exited before it was ready \(code 127\)/.test(e.message) && /missing libnss3/.test(e.message) && !/ENOENT/.test(e.message),
    )
    assert.equal(t.starts(), 2)
  } finally { t.done() }
})

test('Chrome that never gets ready times out clearly, then a fresh start succeeds', async () => {
  const t = setup('hang,slow200')
  const said = []
  try {
    const chrome = await launchChrome({ chromePath: 'chrome', profile: t.profile, timeoutMs: 800, spawnImpl: t.spawnImpl, log: (m) => said.push(m) })
    assert.equal(chrome.port, 9222)
    assert.equal(t.starts(), 2)
    assert.match(said[0], /did not become ready within 1 seconds\. Trying again \(attempt 2 of 2\)/)
    await kill(chrome.proc)
  } finally { t.done() }
})

test('a missing Chrome program says to set CHROME_PATH', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lka-nochrome-'))
  try {
    await assert.rejects(
      launchChrome({ chromePath: path.join(dir, 'no-such-chrome'), profile: path.join(dir, 'p'), timeoutMs: 2000, attempts: 1, log: () => {} }),
      /could not be started[\s\S]*CHROME_PATH/,
    )
  } finally { fs.rmSync(dir, { recursive: true, force: true }) }
})
