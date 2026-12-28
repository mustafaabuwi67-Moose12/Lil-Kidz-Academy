#!/usr/bin/env node
/**
 * Game audio check. Runs before every website build (npm "prebuild") and in `npm run check:game`.
 * ---------------------------------------------------------------------------
 * Owner's rule: a game that speaks uses reviewed recordings, never a browser or device voice.
 * This check doesn't trust how a game got here. For every game folder on the website it needs one of:
 *
 *   1. an exact copy of a version that was live before the rule (LIVE_BEFORE_RULE: a closed list), or
 *   2. a release record in content/games/audio.json that matches the folder file for file, with the
 *      three approval dates (gameplay, narration, publishing), every sentence's recording really
 *      inside the game, no recording that isn't in the record, and no device voice.
 *
 * Records are written by the private Game Factory after the owner's approvals. They hold only dates,
 * sentence names and fingerprints: no names, notes or private links, because this repository is public.
 * What this check can't do is described in docs/game-audio.md.
 */
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
export const DEVICE_VOICE = /speechSynthesis|SpeechSynthesis|webkitSpeech|\.getVoices\s*\(|responsiveVoice|meSpeak/i
export const STAGES = ['gameplay', 'narration', 'publishing']
const METHODS = ['owner-recording', 'ai-owner-voice', 'licensed-ai-voice', 'voice-actor', 'voice-library', 'none']

/** Games as they were live on 2026-12-27. Never add to this list: a changed game needs a release record. */
export const LIVE_BEFORE_RULE = {
  'abc-star-pictures': 'f4a8402d337cd2068aae10979de3a49bb7cd5cc06ee4de9b068c9144c26267d4',
  'barnyard-pairs': '4c5e2bc6beeda16912694659b7987e2070f34b464c35aeb600e4c7a7c8c5010f',
  'bubble-bath-buddies': 'eeffee8d5d2f40885efe77ca2b601a7e860559855830f6149b505c2fec33644e',
  'buzzy-number-trails': '696d5592ac07bf7b04eedfb01a94ec16ffd3c726bf2b3688e9cb54afab7c57d7',
  'color-splash-garden': '1fb699d754e1df695eb146a02d60b2055172709b18a183d7abbd3e5a9dcf679e',
  'dino-snack-sounds': '0bac7ee7a51b6af168d64e7a89fe41444009375d791cb4f9258e50746cc3cf00',
  'hide-and-seek-shells': '80d35cd11c8cb3d4533945bd12308c39168652eda24c234b7cbb8633668c548c',
  'ladybug-spot-count': 'd2f92c280575969dc6c31482e94196e150cc7f351bdc9e551d6b9ae5bc63c6b1',
  'lily-pad-hops': '2c99f284f4499c7da220502e499a454fe11ea5a2aa7fa58ebc3e74f8ec7a7081',
  'pattern-band-jam': '1acb5171b9a2fda7bd7769745982449a771ab1fa35a1e180afa8a4c36aa75fdd',
  'peekaboo-shape-houses': 'c6278bb682be0e854da9ac8e2b4a4d655ae067bc40698866160eeb8ca445cf45',
  'puppy-hop-spots': 'c2532eda6fb36efeaa5c3533cfb4acdc0381de78728a241fd0a7aac26dee3a15',
  'rainbow-balloon-pop': '1841fed97981304b8a405db79a7ef9d147afae52385e13a956888ed4ea08ac4e',
  'shape-hunt-park': '0d1d79da76053037055769b1f183dcfc81f98d9c71e0a2365b7329f33ef3c348',
  'surprise-color-eggs': '472d0f12bd00df0912e41f1d76c1697ea896e9fd17aafb2587d48b61c6dfdf76',
  'tidy-up-time': '3a379a2969e981f0e03a0386a98f65528972b04566e090462c426fa8c8e38258',
}

const sha = (data) => createHash('sha256').update(data).digest('hex')
const CODE = /\.(m?jsx?|cjs|tsx?|html?|svg|json)$/i
function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === '.DS_Store') continue
    const full = path.join(dir, e.name)
    if (e.isDirectory()) walk(full, out)
    else out.push(full)
  }
  return out
}
/** One fingerprint for a folder: every file's name and content. Same method as the Game Factory. */
export const folderHash = (dir) => sha(walk(dir).map((f) => [path.relative(dir, f).split(path.sep).join('/'), sha(fs.readFileSync(f))]).sort((a, b) => (a[0] < b[0] ? -1 : 1)).map((x) => x.join(' ')).join('\n'))
const codeOf = (dir) => walk(dir).filter((f) => CODE.test(f)).map((f) => fs.readFileSync(f, 'utf8')).join('\n')

/** The recordings inside a game's code: Map of sentence name -> fingerprint of the audio. */
export function embeddedClips(code) {
  const clips = new Map()
  for (const m of code.matchAll(/["'`]?\b(\w+)["'`]?\s*:\s*["'`](?:data:audio\/[^,]*,)?((?:SUQz|\/\/|T2dnUw|UklGR)[A-Za-z0-9+/]{500,}={0,2})["'`]/g)) clips.set(m[1], sha(Buffer.from(m[2], 'base64')))
  return clips
}

/** Is this a private preview of one unapproved game? Never possible in a production build. */
export function previewSlug(env = process.env) {
  const slug = env.LKA_GAME_PREVIEW || ''
  if (!slug) return ''
  if (env.VERCEL || env.VERCEL_ENV) return env.VERCEL_ENV === 'preview' ? slug : ''
  return slug
}

const HASH = /^[0-9a-f]{64}$/
/** Only these fields, in these forms. Anything else is refused, so notes, names or keys can't slip into this public file. */
export function recordProblems(r) {
  if (!r || typeof r !== 'object' || Array.isArray(r)) return ['has an invalid release record']
  const out = []
  const only = (o, keys, what) => Object.keys(o || {}).filter((k) => !keys.includes(k)).forEach(() => out.push(`has a field in its ${what} that doesn't belong in a public file`))
  only(r, ['version', 'folder', 'method', 'approvals', 'recordings'], 'release record')
  only(r.approvals, STAGES, 'approvals')
  if (!/^\d+\.\d+\.\d+$/.test(r.version || '')) out.push('has no valid version in its release record')
  if (!HASH.test(r.folder || '')) out.push('has no valid fingerprint in its release record')
  for (const s of STAGES) {
    const a = r.approvals?.[s]
    if (!a || typeof a !== 'object' || a.status !== 'approved' || !isDate(a.date) || !HASH.test(a.fingerprint || '')) out.push(`has no valid ${s} approval`)
    else only(a, ['status', 'date', 'fingerprint'], `${s} approval`)
  }
  if (r.approvals?.publishing?.fingerprint !== r.folder) out.push('has a publishing approval for another version')
  if (!METHODS.includes(r.method)) out.push('does not say how its recordings were made')
  if (!r.recordings || typeof r.recordings !== 'object' || Array.isArray(r.recordings)) out.push('has no list of recordings')
  else if (Object.entries(r.recordings).some(([k, v]) => !/^[a-z0-9_]{1,120}$/.test(k) || !HASH.test(v))) out.push('has an invalid list of recordings')
  return out
}

const isDate = (d) => typeof d === 'string' && /^\d{4}-\d\d-\d\d/.test(d) && Date.parse(d) <= Date.now() + 864e5

/** Problems with one game folder. An empty list means it may be on the website. */
export function checkFolder(slug, dir, release, { live = LIVE_BEFORE_RULE, preview = '' } = {}) {
  const hash = folderHash(dir)
  if (live[slug] === hash) return []
  const code = codeOf(dir)
  const out = []
  if (DEVICE_VOICE.test(code)) out.push('contains a browser or device voice, which is prohibited')
  if (preview === slug) return out
  if (!release) return [...out, live[slug] ? 'was changed after the audio rule and has no release record' : 'is new and has no release record']
  if (release.folder !== hash) out.push('is not the approved version: a file was added, removed or changed after approval')
  const wrong = recordProblems(release)
  if (wrong.length) return [...out, ...wrong]
  const need = release.recordings
  const clips = embeddedClips(code)
  const names = Object.keys(need)
  if (!names.length && (release.method !== 'none' || clips.size)) out.push('lists no recordings')
  if (names.length && release.method === 'none') out.push('says it does not speak, but lists recordings')
  const missing = names.filter((k) => !clips.has(k))
  const changed = names.filter((k) => clips.has(k) && clips.get(k) !== need[k])
  const extra = [...clips.keys()].filter((k) => !(k in need))
  if (missing.length) out.push(`${missing.length} approved recording(s) missing: ${missing.slice(0, 5).join(', ')}`)
  if (changed.length) out.push(`${changed.length} recording(s) changed since approval: ${changed.slice(0, 5).join(', ')}`)
  if (extra.length) out.push(`${extra.length} recording(s) nobody approved: ${extra.slice(0, 5).join(', ')}`)
  return out
}

export const loadRecords = (base = root) => {
  const file = path.join(base, 'content', 'games', 'audio.json')
  if (!fs.existsSync(file)) throw new Error('content/games/audio.json is missing')
  return JSON.parse(fs.readFileSync(file, 'utf8')).releases || {}
}
const subfolders = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).filter((e) => !e.name.startsWith('.')) : [])

export async function check({ base = root, env = process.env, live = LIVE_BEFORE_RULE, only = '' } = {}) {
  const errors = []
  let releases = {}
  try { releases = loadRecords(base) } catch (e) { errors.push(e.message) }
  const preview = previewSlug(env)
  if (env.LKA_GAME_PREVIEW && !preview) errors.push('LKA_GAME_PREVIEW is for private previews and is refused in this build')
  const waiting = []
  const approved = []
  const exact = new Set() // folders whose old device-voice code is known and allowed until corrected
  for (const parent of ['public/games', 'games']) {
    for (const e of subfolders(path.join(base, parent))) {
      if (parent === 'games' && e.name.startsWith('_')) continue
      const dir = path.join(base, parent, e.name)
      if (!e.isDirectory()) { errors.push(`${parent}/${e.name} is not in a game's folder`); continue }
      if (only && e.name !== only) continue
      const problems = checkFolder(e.name, dir, releases[e.name], { live, preview })
      errors.push(...problems.map((p) => `${parent}/${e.name} ${p}`))
      if (live[e.name] === folderHash(dir)) { waiting.push(e.name); exact.add(dir) } else if (!problems.length && e.name !== preview) approved.push(e.name)
    }
  }
  if (!only) {
    // A record without its game is left over from something else: refuse it instead of keeping it around.
    for (const slug of Object.keys(releases)) if (!['public/games', 'games'].some((p) => fs.existsSync(path.join(base, p, slug)))) errors.push(`${slug} has a release record but no game folder`)
    // A game can't hide outside its folder, and the site itself never uses a device voice either.
    for (const d of ['public', 'app', 'components', 'lib', 'games', 'content']) {
      for (const f of walk(path.join(base, d))) {
        if (!CODE.test(f) || [...exact].some((x) => f.startsWith(x + path.sep))) continue
        if (DEVICE_VOICE.test(fs.readFileSync(f, 'utf8'))) errors.push(`${path.relative(base, f)} contains a browser or device voice`)
      }
    }
    const source = fs.readFileSync(path.join(base, 'lib', 'games.js'), 'utf8')
    const { games } = await import(`data:text/javascript,${encodeURIComponent(source)}`)
    const have = new Set([...waiting, ...approved, ...(preview ? [preview] : [])])
    for (const g of games) {
      if (/\.\.|^\/|:/.test(g.entry || '')) errors.push(`${g.slug}: entry must be a file inside the game's own folder`)
      if (g.status === 'published' && !have.has(g.slug)) errors.push(`${g.slug} is published without a checked game folder`)
    }
  }
  return { errors: [...new Set(errors)], waiting, approved, preview }
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {
  const r = await check()
  if (r.errors.length) {
    console.error(`Game audio check failed. Nothing may be published:\n  ${r.errors.join('\n  ')}\nSee docs/game-audio.md.`)
    process.exit(1)
  }
  console.log(`Game audio OK: ${r.approved.length} game(s) with approved recordings, ${r.waiting.length} unchanged from before the rule.${r.preview ? ` PRIVATE PREVIEW of ${r.preview}.` : ''}`)
}
