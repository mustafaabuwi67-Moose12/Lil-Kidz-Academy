#!/usr/bin/env node
/**
 * Prepares Pinterest pictures (1000 × 1500) with a title, description, picture text and link,
 * ready to be reviewed and posted by hand. It never posts, and nothing on the website uses it.
 *
 *   npm run creative:pins -- --in <artwork folder> --out <folder outside the repository> [--slug <slug>]
 *   npm run creative:pins -- --in <artwork folder> --out <folder> --preview     design check only
 *
 * A resource is refused unless all of these are true:
 *   1. it is in the public library and its section is open;
 *   2. its page answers on littlekidzacademy.com right now;
 *   3. its private record says permissions.pinterest: true.
 * --preview skips these checks, and marks every picture and file name so it cannot be posted by mistake.
 */
import fs from 'node:fs'
import path from 'node:path'
import { options, outside, readInput } from './build.mjs'
import { esc, openRenderer, sun } from './render.mjs'
import { svgUrl } from './svg.mjs'
import { loadLibrary, privateDetail, rules } from './validate.mjs'

const { SECTIONS } = rules
export const PIN = { width: 1000, height: 1500, maxBytes: 1024 * 1024 }
export const DOMAIN = 'https://littlekidzacademy.com'
export const VARIANTS = { coloring: ['line-art', 'half-colored'], lessons: ['steps', 'finished'] }
export const PIN_KEYS = ['file', 'width', 'height', 'variant', 'title', 'description', 'alt', 'link', 'status']

/** Reasons a resource may not become a Pin (empty when it may). */
export async function refusals(item, { library, isLive }) {
  const { path: base } = SECTIONS[item.sectionId]
  const why = []
  const listed = rules.listOf(library, item.sectionId).some((r) => r.slug === item.slug)
  if (!listed) why.push('it is not in the public library')
  if (!rules.sectionOpen(library, item.sectionId)) why.push(`${SECTIONS[item.sectionId].label} is not open`)
  if (item.record.sample) why.push('it is sample artwork')
  if (item.record.private?.permissions?.pinterest !== true) why.push('its record does not permit Pinterest')
  if (!why.length && !(await isLive(`${DOMAIN}${base}/${item.slug}`))) why.push('its page is not live')
  return why
}

export function validatePin(pin) {
  const errors = []
  for (const k of Object.keys(pin)) if (!PIN_KEYS.includes(k)) errors.push(`unknown field "${k}"`)
  if (pin.width !== PIN.width || pin.height !== PIN.height) errors.push(`must be ${PIN.width} × ${PIN.height}`)
  const length = (k, lo, hi) => { if (typeof pin[k] !== 'string' || pin[k].length < lo || pin[k].length > hi) errors.push(`${k} must be ${lo}–${hi} characters`) }
  length('title', 10, 100)
  length('description', 50, 500)
  length('alt', 25, 500)
  if (!new RegExp(`^${DOMAIN}/(?:coloring-pages|learn-to-draw)/[a-z0-9-]+$`).test(pin.link || '')) errors.push('link must be the plain address of the page')
  for (const [k, v] of Object.entries(pin)) if (typeof v === 'string' && privateDetail(v)) errors.push(`${k} contains ${privateDetail(v)}`)
  return errors
}

export function pinText(item, variant, preview) {
  const r = item.record
  const alt = {
    'line-art': r.alt?.line,
    'half-colored': `${r.title}: one half is colored in, the other half is black outlines`,
    steps: `${r.title} in ${r.steps?.length} numbered steps, from the first shape to the finished picture`,
    finished: r.alt?.color,
  }[variant]
  return {
    variant,
    title: r.pin?.title || r.seoTitle,
    description: r.pin?.description || `${r.summary} ${item.sectionId === 'lessons' ? 'Free step-by-step lesson with a practice sheet to print.' : 'Free printable page in US Letter and A4.'}`,
    alt,
    link: `${DOMAIN}${SECTIONS[item.sectionId].path}/${item.slug}`,
    status: preview ? 'preview: do not post' : 'ready for review',
  }
}

export function pinPage(item, variant, preview) {
  const { record: r, art } = item
  const img = (svg, style = '') => `<img src="${svgUrl(svg)}" style="${style}">`
  const lesson = item.sectionId === 'lessons'
  const steps = art.steps || []
  const picture = {
    'line-art': () => `<div class="sheet">${img(art.line, 'width:100%;height:100%;object-fit:contain')}</div>`,
    'half-colored': () => `<div class="sheet">${img(art.line, 'width:100%;height:100%;object-fit:contain')}<div class="half">${img(art.color, 'width:100%;height:100%;object-fit:contain')}</div></div>`,
    steps: () => `<div class="grid" style="grid-template-columns:repeat(2,1fr);--n:${Math.ceil(steps.length / 2)}">${steps.map((s, i) => `<div class="cell"><b>${i + 1}</b>${img(i === steps.length - 1 ? art.color : s, 'width:100%;height:100%;object-fit:contain')}</div>`).join('')}</div>`,
    finished: () => `<div class="sheet square">${img(art.color, 'width:100%;height:100%;object-fit:contain')}</div>`,
  }[variant]()
  return {
    width: PIN.width,
    height: PIN.height,
    css: `.pin{position:relative;width:1000px;height:1500px;overflow:hidden;background:${lesson ? '#EDE9FE' : '#E0F2FE'}}
.sunny{position:absolute;right:-110px;top:-130px;width:340px;height:340px;border-radius:50%;background:#FFD84D}
h1{position:absolute;left:64px;right:64px;top:56px;height:170px;margin:0;display:flex;align-items:center;font-size:74px;line-height:1.08;font-weight:600}
.art{position:absolute;left:64px;right:64px;top:250px;height:1096px;display:flex;align-items:center;justify-content:center}
.sheet{position:relative;width:820px;height:1061px;background:#fff;border-radius:32px;overflow:hidden;box-shadow:0 24px 60px rgba(27,37,89,.2)}.square{width:872px;height:872px;padding:30px}
.half{position:absolute;inset:0;clip-path:polygon(0 0,62% 0,38% 100%,0 100%)}
.grid{display:grid;gap:22px;width:100%;height:100%;grid-template-rows:repeat(var(--n),1fr)}.cell{position:relative;min-height:0;background:#fff;border-radius:26px;padding:14px;box-shadow:0 10px 30px rgba(27,37,89,.12)}.cell b{position:absolute;left:16px;top:14px;width:58px;height:58px;border-radius:50%;background:#2B7FE0;color:#fff;font-size:34px;line-height:58px;text-align:center}
.foot{position:absolute;left:0;right:0;bottom:0;height:120px;background:#1B2559;color:#fff;display:flex;align-items:center;justify-content:center;gap:22px;font-size:36px}
.mark{position:absolute;left:-200px;right:-200px;top:690px;transform:rotate(-24deg);background:rgba(190,18,60,.86);color:#fff;text-align:center;font-size:64px;padding:22px 0}`,
    body: `<div class="pin"><div class="sunny"></div><h1 data-fit="Pin title">${esc(r.title)}</h1><div class="art">${picture}</div><div class="foot">${sun(68)}littlekidzacademy.com</div>${preview ? '<div class="mark">PREVIEW ONLY, DO NOT POST</div>' : ''}</div>`,
    outputs: [{ width: PIN.width, format: 'jpeg', quality: 86 }],
  }
}

const answers = async (url) => {
  try {
    return (await fetch(url, { method: 'HEAD', redirect: 'manual' })).status === 200
  } catch {
    return false
  }
}

export async function makePins({ inputs, out, slugs = [], preview = false, library = loadLibrary(), isLive = answers, log = console.log }) {
  const target = outside(out)
  const read = inputs.map(readInput)
  const errors = read.flatMap((x) => x.errors)
  if (errors.length) throw new Error(`Fix the input first:\n  ${errors.join('\n  ')}`)
  const all = read.flatMap((x) => x.items)
  const items = slugs.length ? all.filter((i) => slugs.includes(i.slug)) : all
  for (const s of slugs) if (!all.some((i) => i.slug === s)) throw new Error(`No artwork named ${s}`)
  const allowed = []
  let refused = 0
  for (const item of items) {
    const why = preview ? [] : await refusals(item, { library, isLive })
    if (why.length) { refused++; log(`Refused ${item.slug}: ${why.join('; ')}`) } else allowed.push(item)
  }
  const pins = []
  if (allowed.length) {
    fs.mkdirSync(target, { recursive: true })
    const renderer = await openRenderer()
    try {
      for (const item of allowed) {
        for (const variant of VARIANTS[item.sectionId]) {
          if (variant === 'half-colored' && !item.art.color) continue
          const pin = { file: `${preview ? 'PREVIEW-' : ''}${item.slug}-${variant}.jpg`, width: PIN.width, height: PIN.height, ...pinText(item, variant, preview) }
          const bad = validatePin(pin)
          if (bad.length) throw new Error(`${pin.file}: ${bad.join('; ')}`)
          const [picture] = await renderer.images(pinPage(item, variant, preview))
          if (picture.data.length > PIN.maxBytes) throw new Error(`${pin.file} is too large`)
          fs.writeFileSync(path.join(target, pin.file), picture.data)
          pins.push(pin)
        }
      }
    } finally {
      await renderer.close()
    }
    fs.writeFileSync(path.join(target, preview ? 'PREVIEW-pins.json' : 'pins.json'), `${JSON.stringify({ version: 1, note: 'Post by hand after approval. Nothing is posted automatically.', pins }, null, 2)}\n`)
  }
  log(`${pins.length} pictures made, ${refused} resources refused.`)
  return { pins, refused }
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(new URL(import.meta.url))) {
  const o = options(process.argv.slice(2))
  if (!o.all('in').length || !o.one('out')) {
    console.error('Use: npm run creative:pins -- --in <artwork folder> --out <folder outside the repository> [--slug <slug>] [--preview]')
    process.exit(1)
  }
  try {
    const { refused } = await makePins({ inputs: o.all('in'), out: o.one('out'), slugs: o.all('slug'), preview: o.has('preview') })
    if (refused) process.exitCode = 1
  } catch (e) {
    console.error(e.message)
    process.exit(1)
  }
}
