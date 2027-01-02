/**
 * COLORING PAGES AND LEARN TO DRAW (server only)
 * ---------------------------------------------------------------------------
 * Approved resources come from content/creative/library.json. On a private computer,
 * LKA_CREATIVE_PREVIEW_DIR can add resources from a folder outside this repository;
 * those are marked `preview` and never reach the sitemap. See docs/creative/architecture.md.
 */
import fs from 'node:fs'
import path from 'node:path'
import publicLibrary from '@/content/creative/library.json'
import { publishedGames } from '@/lib/gameCatalog'
import { visibleBooks } from '@/lib/products'
import { liveTools } from '@/lib/teacher-tools/registry'
import { publishedWorksheets } from '@/lib/worksheets/library'
import { creativeFor } from '@/lib/links'
import { matchBook, matchGame, matchTool, matchWorksheet, partner, siblings } from './related'
import { categoryPages, listOf, MIN_SECTION, previewDir, sectionOpen, SECTIONS } from './rules'
import { CATEGORIES } from './taxonomy'

export { SECTIONS }
const dir = previewDir(process.env)
export const isPreview = Boolean(dir)

function previewLibrary() {
  const lib = JSON.parse(fs.readFileSync(path.join(dir, 'library.json'), 'utf8'))
  const mark = (list) => (list || []).map((r) => ({ ...r, preview: true }))
  return { coloringPages: mark(lib.coloringPages), lessons: mark(lib.lessons) }
}

/** Published resources first. In a preview, a draft with the same address replaces the published one. */
function loadAll() {
  if (!dir) return publicLibrary
  const drafts = previewLibrary()
  return Object.fromEntries(
    Object.values(SECTIONS).map(({ key }) => [key, [...(publicLibrary[key] || []).filter((r) => !drafts[key].some((d) => d.slug === r.slug)), ...drafts[key]]]),
  )
}

const newestFirst = (a, b) => (b.published || b.created).localeCompare(a.published || a.created) || a.slug.localeCompare(b.slug)

function withAddresses(sectionId, r) {
  const base = r.preview ? `/creative-preview${SECTIONS[sectionId].path}` : `${SECTIONS[sectionId].path}/files`
  const image = (i) => i && { ...i, src: `${base}/${i.file}`, small: i.small && { ...i.small, src: `${base}/${i.small.file}` } }
  return {
    ...r,
    section: sectionId,
    path: `${SECTIONS[sectionId].path}/${r.slug}`,
    images: Object.fromEntries(Object.entries(r.images).map(([k, i]) => [k, image(i)])),
    files: Object.fromEntries(Object.entries(r.files).map(([k, f]) => [k, { ...f, href: `${base}/${f.file}` }])),
    ...(r.steps ? { steps: r.steps.map((s) => ({ ...s, image: image(s.image) })) } : {}),
  }
}

let cached
function library() {
  if (cached && process.env.NODE_ENV === 'production') return cached
  const all = loadAll()
  cached = Object.fromEntries(
    Object.entries(SECTIONS).map(([id, { key }]) => [key, listOf(all, id).map((r) => withAddresses(id, r)).sort(newestFirst)]),
  )
  return cached
}

export const isOpen = (sectionId) => sectionOpen(library(), sectionId, { preview: isPreview })
export const openSections = () => Object.values(SECTIONS).filter((s) => isOpen(s.id))
/** Every resource of an open section; a closed section has none. */
export const resources = (sectionId) => (isOpen(sectionId) ? listOf(library(), sectionId) : [])
export const getResource = (sectionId, slug) => resources(sectionId).find((r) => r.slug === slug) || null
export const openCategories = (sectionId) => categoryPages(library(), sectionId, CATEGORIES, { preview: isPreview })
export const getCategory = (sectionId, id) => openCategories(sectionId).find((c) => c.id === id) || null

/** Public resources only, whatever the preview shows. Used by the sitemaps and robots.txt. */
export const publicSections = () =>
  Object.values(SECTIONS)
    .filter((s) => sectionOpen(publicLibrary, s.id))
    .map((s) => ({
      ...s,
      resources: listOf(publicLibrary, s.id).map((r) => withAddresses(s.id, r)).sort(newestFirst),
      categories: categoryPages(publicLibrary, s.id, CATEGORIES),
    }))

export const publicCount = (sectionId) => listOf(publicLibrary, sectionId).length
export { MIN_SECTION }

export const changedOn = (r) => r.updated || r.published || r.created
export const ageLabel = (r) => `Ages ${r.ages[0].split('-')[0]}–${r.ages.at(-1).split('-')[1]}`
export const ageRange = (r) => `${r.ages[0].split('-')[0]}-${r.ages.at(-1).split('-')[1]}`
export const formatBytes = (n) => (n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`)

/** The small shape a card needs; nothing else is sent to the browser. */
export function toCard(r) {
  const slim = (i) => i && { src: (i.small || i).src, width: (i.small || i).width, height: (i.small || i).height, alt: i.alt }
  return {
    path: r.path,
    title: r.title,
    section: r.section,
    ages: ageLabel(r),
    steps: r.steps?.length || 0,
    main: slim(r.images.line || r.images.finished),
    color: r.images.line ? slim(r.images.color) || null : null,
    sample: Boolean(r.sample),
    draft: Boolean(r.preview && !r.sample),
    categories: r.categories,
    words: [r.title, r.subject, ...(r.topics || []), ...r.categories.map((c) => CATEGORIES.find((x) => x.id === c)?.label)].join(' ').toLowerCase(),
  }
}

/** Category filters: only categories in use, and only when they would narrow the list. */
export function categoryFilters(list) {
  return CATEGORIES.map((c) => ({ id: c.id, label: c.label, count: list.filter((r) => r.categories.includes(c.id)).length })).filter((c) => c.count > 0 && c.count < list.length)
}

/** For worksheet and game pages: [coloring page, lesson], from open sections only. */
export const creativePair = (text, key) => [creativeFor(text, key, resources('coloring')), creativeFor(text, key, resources('lessons'))]

export function relatedTo(r) {
  const lesson = r.kind === 'lesson'
  return {
    partner: partner(r, resources(lesson ? 'coloring' : 'lessons'), r.related?.[lesson ? 'coloring' : 'lesson']),
    siblings: siblings(r, resources(r.section)),
    worksheet: matchWorksheet(r, publishedWorksheets),
    game: matchGame(r, publishedGames),
    tool: matchTool(r, liveTools),
    book: matchBook(r, visibleBooks),
  }
}
