/**
 * Starts headless Chrome for the worksheet build and waits until its DevTools
 * endpoint is ready.
 *
 * Why this exists: the first Chrome start on a fresh machine (a GitHub runner,
 * for example) can take well over 10 seconds while it sets up its profile and
 * font cache. The build used to wait a fixed 10 seconds and then read
 * DevToolsActivePort anyway, which failed with "ENOENT ... DevToolsActivePort"
 * (Admin publishing request 2026-12-16-2dd5db17). This waits much longer, notices
 * when Chrome exits instead of starting, keeps Chrome's own error output for the
 * message, and tries once more with a fresh profile.
 *
 *   const chrome = await launchChrome({ chromePath, profile, args })
 *   chrome.port, chrome.wsPath, chrome.proc
 *
 * LKA_CHROME_START_TIMEOUT_MS overrides the wait for each attempt (default 90 s).
 */
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const DEFAULT_TIMEOUT_MS = 90_000
const POLL_MS = 100
const STDERR_KEEP = 4000

/** Reads "port\n/devtools/browser/..." once Chrome has written both lines. */
export function readPortFile(file) {
  let text
  try {
    text = fs.readFileSync(file, 'utf8')
  } catch {
    return null
  }
  const [port, wsPath] = text.trim().split('\n')
  if (!/^\d+$/.test(port || '') || !(wsPath || '').startsWith('/devtools/')) return null
  return { port: Number(port), wsPath }
}

function startOnce({ chromePath, profile, args, timeoutMs, spawnImpl }) {
  fs.mkdirSync(profile, { recursive: true })
  const portFile = path.join(profile, 'DevToolsActivePort')
  fs.rmSync(portFile, { force: true })
  const proc = spawnImpl(chromePath, [...args, `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] })
  let stderr = ''
  proc.stderr?.on('data', (d) => { stderr = (stderr + d).slice(-STDERR_KEEP) })
  return new Promise((resolve, reject) => {
    let done = false
    const finish = (fn, value) => {
      if (done) return
      done = true
      clearInterval(poll)
      clearTimeout(timer)
      fn(value)
    }
    const why = (text) => {
      const err = new Error(`${text}${stderr.trim() ? `\nChrome said: ${stderr.trim().split('\n').slice(-8).join('\n')}` : ''}`)
      err.proc = proc
      return err
    }
    proc.once('error', (e) => finish(reject, why(`Chrome could not be started (${chromePath}): ${e.message}. Set CHROME_PATH to the Chrome program.`)))
    proc.once('exit', (code, signal) => finish(reject, why(`Chrome exited before it was ready (code ${code ?? 'none'}${signal ? `, signal ${signal}` : ''}).`)))
    const poll = setInterval(() => {
      const ready = readPortFile(portFile)
      if (ready) finish(resolve, { ...ready, proc })
    }, POLL_MS)
    const timer = setTimeout(() => finish(reject, why(`Chrome did not become ready within ${Math.round(timeoutMs / 1000)} seconds.`)), timeoutMs)
  })
}

const stop = (proc) => new Promise((resolve) => {
  if (!proc || proc.exitCode !== null || proc.signalCode !== null) return resolve()
  proc.once('exit', resolve)
  proc.kill('SIGKILL')
  setTimeout(resolve, 3000)
})

export async function launchChrome({ chromePath, profile, args = [], timeoutMs, attempts = 2, spawnImpl = spawn, log = console.error } = {}) {
  const wait = timeoutMs ?? (Number(process.env.LKA_CHROME_START_TIMEOUT_MS) || DEFAULT_TIMEOUT_MS)
  let last
  for (let attempt = 1; attempt <= attempts; attempt++) {
    // A fresh profile for every attempt: a half-made one can keep Chrome from starting.
    const dir = attempt === 1 ? profile : `${profile}-retry${attempt}`
    try {
      return await startOnce({ chromePath, profile: dir, args, timeoutMs: wait, spawnImpl })
    } catch (error) {
      last = error
      await stop(error.proc)
      if (attempt < attempts) log(`${error.message.split('\n')[0]} Trying again (attempt ${attempt + 1} of ${attempts}).`)
    }
  }
  throw new Error(`Headless Chrome did not start after ${attempts} attempts. ${last.message}`)
}
