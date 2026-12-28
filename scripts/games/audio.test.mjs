// npm run games:test : tries every normal way a game could get onto the website without approved recordings.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { LIVE_BEFORE_RULE, check, checkFolder, embeddedClips, folderHash, previewSlug, root } from './audio.mjs'

const sha = (b) => createHash('sha256').update(b).digest('hex')
const clip = (seed) => Buffer.concat([Buffer.from('ID3'), Buffer.alloc(900, seed)])
const A = clip(1), B = clip(2), C = clip(3)
const js = (clips, more = '') => `var V={${Object.entries(clips).map(([k, v]) => `${k}:"${v.toString('base64')}"`).join(',')}};${more}`
const TODAY = new Date().toISOString().slice(0, 10)
const ap = (fingerprint) => ({ status: 'approved', date: TODAY, fingerprint })

function site(clips = { pop_it: A, great_job: B }, more = '') {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), 'lka-audio-'))
  const dir = path.join(base, 'public/games/new-game')
  fs.mkdirSync(path.join(dir, 'js'), { recursive: true })
  for (const d of ['lib', 'content/games']) fs.mkdirSync(path.join(base, d), { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), '<script src="./js/game.js"></script>')
  fs.writeFileSync(path.join(dir, 'js/game.js'), js(clips, more))
  fs.writeFileSync(path.join(base, 'lib/games.js'), "export const games = [{ slug: 'new-game', status: 'published' }]\n")
  const save = (r) => fs.writeFileSync(path.join(base, 'content/games/audio.json'), JSON.stringify({ version: 1, releases: r }))
  save({})
  const record = (over = {}) => ({ folder: folderHash(dir), method: 'ai-owner-voice', version: '1.0.0', approvals: { gameplay: ap(sha('g')), narration: ap(sha('n')), publishing: ap(folderHash(dir)) }, recordings: { pop_it: sha(A), great_job: sha(B) }, ...over })
  const run = (o = {}) => check({ base, env: {}, live: {}, ...o }).then((r) => r.errors.join('\n'))
  return { base, dir, save, record, run }
}

test('the real website passes, and all 16 live games stay available', async () => {
  const r = await check({ env: {} })
  assert.deepEqual(r.errors, [])
  assert.equal(r.waiting.length + r.approved.length, 16)
})
test('the list of games from before the rule is closed', () => assert.equal(Object.keys(LIVE_BEFORE_RULE).length, 16))
test('an approved game with every recording passes', async () => {
  const s = site(); s.save({ 'new-game': s.record() })
  assert.equal(await s.run(), '')
})
test('a game copied straight into the folder is refused, also when it is a hidden draft', async () => {
  const s = site()
  assert.match(await s.run(), /is new and has no release record/)
  fs.writeFileSync(path.join(s.base, 'lib/games.js'), 'export const games = []\n')
  assert.match(await s.run(), /is new and has no release record/)
})
test('a changed live game is refused until it has a record; the exact old version still works', async () => {
  const s = site({}, 'speechSynthesis.speak(1)')
  const live = { 'new-game': folderHash(s.dir) }
  assert.equal(await s.run({ live }), '')
  fs.appendFileSync(path.join(s.dir, 'index.html'), ' ')
  const e = await s.run({ live })
  assert.match(e, /changed after the audio rule/); assert.match(e, /device voice/)
})
test('missing, changed and unapproved recordings are each refused', async () => {
  const full = site().record().recordings
  const try_ = async (clips) => { const s = site(clips); s.save({ 'new-game': s.record({ recordings: full }) }); return s.run() }
  assert.match(await try_({ pop_it: A }), /1 approved recording\(s\) missing: great_job/)
  assert.match(await try_({ pop_it: A, great_job: C }), /1 recording\(s\) changed since approval: great_job/)
  assert.match(await try_({ pop_it: A, great_job: B, extra: C }), /1 recording\(s\) nobody approved: extra/)
})
test('any file added or changed after approval is refused', async () => {
  const s = site(); s.save({ 'new-game': s.record() })
  fs.writeFileSync(path.join(s.dir, 'new.txt'), 'x')
  assert.match(await s.run(), /is not the approved version/)
})
test('every one of the three approvals is needed', async () => {
  for (const stage of ['gameplay', 'narration', 'publishing']) {
    for (const value of [undefined, '', 'yes', TODAY, { ...ap(sha('x')), date: '2999-01-01' }, { ...ap(sha('x')), status: 'withdrawn' }, { ...ap(sha('x')), status: 'waiting' }, { ...ap(sha('x')), fingerprint: 'x' }]) {
      const s = site(); const r = s.record(); r.approvals[stage] = value; s.save({ 'new-game': r })
      assert.match(await s.run(), new RegExp(`no valid ${stage} approval`))
    }
  }
})
test('substituted recordings are refused: swapped with each other, or another one under the same name', async () => {
  const s = site({ pop_it: B, great_job: A }); s.save({ 'new-game': s.record() })
  assert.match(await s.run(), /2 recording\(s\) changed since approval/)
})
test('an outdated record, for an earlier version of the game, is refused', async () => {
  const s = site(); const old = s.record(); fs.appendFileSync(path.join(s.dir, 'js/game.js'), '//2'); s.save({ 'new-game': old })
  assert.match(await s.run(), /is not the approved version/)
  s.save({ 'new-game': { ...old, folder: folderHash(s.dir) } })
  assert.match(await s.run(), /publishing approval for another version/)
})
test('invalid records are refused, and so is anything private in them', async () => {
  const s = site()
  for (const [bad, re] of [[null, /no release record/], [[], /invalid release record/], ['x', /invalid release record/], [{}, /no valid version/], [s.record({ recordings: [] }), /no list of recordings/], [s.record({ recordings: { pop_it: 'x' } }), /invalid list/], [s.record({ method: 'device' }), /how its recordings were made/], [s.record({ note: 'private words' }), /doesn't belong in a public file/], [s.record({ approvals: { ...s.record().approvals, narration: { ...ap(sha('n')), note: 'x' } } }), /doesn't belong in a public file/]]) {
    s.save({ 'new-game': bad }); const e = await s.run(); assert.match(e, re); assert.doesNotMatch(e, /private words/)
  }
  s.save({ 'new-game': s.record(), ghost: s.record() }); assert.match(await s.run(), /ghost has a release record but no game folder/)
})
test('no private material in the website: no library, no recording files, no approval notes', () => {
  const names = spawnSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' }).stdout.split('\n')
  assert.deepEqual(names.filter((f) => /voice-library|VOX-\d|approvals\.json|narration\.json|\.(mp3|wav|m4a|flac|ogg)$|(^|\/)\.env/i.test(f)), [])
  assert.doesNotMatch(fs.readFileSync(path.join(root, 'content/games/audio.json'), 'utf8'), /"(note|rights|token|voice)"|VOX-|@|https?:/i)
})
test('a device voice is refused even with a full record, and anywhere else on the website', async () => {
  const s = site(undefined, 'window.speechSynthesis.speak(x)'); s.save({ 'new-game': s.record() })
  assert.match(await s.run(), /device voice, which is prohibited/)
  const t = site(); t.save({ 'new-game': t.record() })
  fs.writeFileSync(path.join(t.base, 'public/other.js'), 'speechSynthesis.speak(1)')
  assert.match(await t.run(), /public\/other\.js contains a browser or device voice/)
})
test('a silent game must say so, and may not hold recordings', async () => {
  const s = site({}); s.save({ 'new-game': s.record({ method: 'none', recordings: {} }) })
  assert.equal(await s.run(), '')
  s.save({ 'new-game': s.record({ recordings: {} }) }); assert.match(await s.run(), /lists no recordings/)
  const t = site(); t.save({ 'new-game': t.record({ method: 'none', recordings: {} }) }); assert.match(await t.run(), /lists no recordings/)
})
test('games outside their own folder, without a folder, or in the module folder are refused', async () => {
  const s = site(); s.save({ 'new-game': s.record() })
  fs.writeFileSync(path.join(s.base, 'public/games/loose.html'), 'x')
  assert.match(await s.run(), /loose\.html is not in a game's folder/)
  fs.writeFileSync(path.join(s.base, 'lib/games.js'), "export const games = [{ slug: 'ghost', status: 'published' }, { slug: 'new-game', status: 'published', entry: '../x.html' }]\n")
  const e = await s.run(); assert.match(e, /ghost is published without a checked game folder/); assert.match(e, /entry must be a file inside/)
  fs.mkdirSync(path.join(s.base, 'games/mod'), { recursive: true }); fs.writeFileSync(path.join(s.base, 'games/mod/index.jsx'), 'export default 1')
  assert.match(await s.run(), /games\/mod is new and has no release record/)
})
test('the private preview switch never works in a production build', async () => {
  assert.equal(previewSlug({ LKA_GAME_PREVIEW: 'x', VERCEL: '1', VERCEL_ENV: 'production' }), '')
  assert.equal(previewSlug({ LKA_GAME_PREVIEW: 'x', VERCEL: '1' }), '')
  assert.equal(previewSlug({ LKA_GAME_PREVIEW: 'x', VERCEL: '1', VERCEL_ENV: 'preview' }), 'x')
  const s = site()
  assert.equal(await s.run({ env: { LKA_GAME_PREVIEW: 'new-game' } }), '')
  assert.match(await s.run({ env: { LKA_GAME_PREVIEW: 'new-game', VERCEL_ENV: 'production' } }), /refused in this build/)
  assert.match(await s.run({ env: { LKA_GAME_PREVIEW: 'another' } }), /no release record/)
  const t = site(undefined, 'speechSynthesis'); assert.match(await t.run({ env: { LKA_GAME_PREVIEW: 'new-game' } }), /device voice/)
})
test('a missing or broken record file stops the build', async () => {
  const s = site(); fs.rmSync(path.join(s.base, 'content/games/audio.json')); assert.match(await s.run(), /audio\.json is missing/)
  fs.writeFileSync(path.join(s.base, 'content/games/audio.json'), '{'); assert.notEqual(await s.run(), '')
})
test('recordings are found in the live games, whatever the code style', () => {
  assert.equal(embeddedClips(`a:'${A.toString('base64')}',"b": "data:audio/mpeg;base64,${B.toString('base64')}"`).size, 2)
  const live = fs.readFileSync(path.join(root, 'public/games/tidy-up-time/js/game.js'), 'utf8')
  if (folderHash(path.join(root, 'public/games/tidy-up-time')) === LIVE_BEFORE_RULE['tidy-up-time']) assert.equal(embeddedClips(live).size, 54)
})
test('every build runs this check first, and a failure stops it', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
  assert.match(pkg.scripts.prebuild, /scripts\/games\/audio\.mjs/); assert.equal(pkg.scripts.build, 'next build')
  const dir = path.join(root, 'public/games/zz-test-only')
  fs.mkdirSync(dir); fs.writeFileSync(path.join(dir, 'index.html'), 'x')
  try {
    const r = spawnSync('npm', ['run', '-s', 'prebuild'], { cwd: root, encoding: 'utf8' })
    assert.notEqual(r.status, 0); assert.match(r.stderr, /zz-test-only is new and has no release record/)
  } finally { fs.rmSync(dir, { recursive: true }) }
})
