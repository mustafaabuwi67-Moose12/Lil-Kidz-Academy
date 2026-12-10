/**
 * WORKSHEET LIBRARY
 * ---------------------------------------------------------------------------
 * Ready-to-print worksheets, each made from a recipe (a generator and its
 * options) in content/worksheets/library.json and built into PDFs and a
 * preview by `npm run worksheets:build` (see docs/worksheets/architecture.md).
 *
 * Only published worksheets whose files have been built are ever shown.
 * Drafts, reviews and rejected worksheets live in the private
 * lka-worksheet-factory repository and never reach this one.
 */
import library from '@/content/worksheets/library.json'
import { liveTools } from '@/lib/teacher-tools/registry'
import { getTheme } from '@/lib/teacher-tools/themes'
import outputs from './outputs.generated.json'
import { label, TAXONOMY } from './taxonomy'

export const FILES_PATH = '/worksheets/files'

const toolById = Object.fromEntries(liveTools.map((t) => [t.id, t]))

export const publishedWorksheets = library.worksheets
  .filter((w) => w.status === 'published' && w.access === 'free' && outputs[w.id] && toolById[w.tool])
  .map((w) => ({ ...w, output: outputs[w.id], toolInfo: toolById[w.tool] }))
  .sort((a, b) => b.published.localeCompare(a.published) || a.id.localeCompare(b.id))

export const getWorksheet = (slug) => publishedWorksheets.find((w) => w.slug === slug) || null

/** Corrections are versioned: the latest change date, and the change notes newest first. */
export const updatedDate = (w) => (w.changes || []).map((c) => c.date).sort().at(-1) || w.published
export const changeNotes = (w) => (w.changes || []).slice().sort((a, b) => b.version - a.version)

export const fileUrl = (file) => `${FILES_PATH}/${file}`
export const themeName = (id) => getTheme(id).name
export const ageRangeLabel = (w) => {
  const [lo] = w.ages[0].split('-')
  const hi = w.ages[w.ages.length - 1].split('-')[1]
  return `Ages ${lo}–${hi}`
}
export const typicalAgeRange = (w) => `${w.ages[0].split('-')[0]}-${w.ages[w.ages.length - 1].split('-')[1]}`

/**
 * Filters, in display order. Each reads the values a worksheet has for it.
 * A filter only appears when it would actually narrow the list, and only
 * lists values that published worksheets use, so the library never shows an
 * empty category or an unfinished feature.
 */
const FILTER_DEFS = [
  { key: 'subject', label: 'Subject', kind: 'subject', values: (w) => [w.subject] },
  { key: 'objective', label: 'Skill', kind: 'objective', values: (w) => w.objectives },
  { key: 'age', label: 'Age', kind: 'age', values: (w) => w.ages },
  { key: 'grade', label: 'Grade', kind: 'grade', values: (w) => w.grades },
  { key: 'difficulty', label: 'Level', kind: 'difficulty', values: (w) => [w.difficulty] },
  { key: 'theme', label: 'Theme', kind: 'theme', values: (w) => [w.theme] },
  { key: 'season', label: 'Season or holiday', kind: 'season', values: (w) => w.seasons },
  { key: 'print', label: 'Printing', kind: 'print', values: (w) => w.printModes },
]

const valueLabel = (kind, id) => (kind === 'theme' ? themeName(id) : label(kind, id))
const taxonomyOrder = (kind, id) => {
  const keys = kind === 'theme' ? null : Object.keys(TAXONOMY[kind])
  return keys ? keys.indexOf(id) : 0
}

export function availableFilters(list = publishedWorksheets) {
  return FILTER_DEFS.map((f) => {
    const counts = new Map()
    for (const w of list) for (const v of new Set(f.values(w))) counts.set(v, (counts.get(v) || 0) + 1)
    const options = [...counts.keys()]
      .sort((a, b) => taxonomyOrder(f.kind, a) - taxonomyOrder(f.kind, b) || valueLabel(f.kind, a).localeCompare(valueLabel(f.kind, b)))
      .map((v) => ({ value: v, label: valueLabel(f.kind, v), count: counts.get(v) }))
    const narrows = options.some((o) => o.count < list.length)
    return narrows ? { key: f.key, label: f.label, options } : null
  }).filter(Boolean)
}

/** The small, serializable shape the library page sends to the browser. */
export function toCard(w) {
  const facets = Object.fromEntries(FILTER_DEFS.map((f) => [f.key, f.values(w)]))
  return {
    id: w.id,
    slug: w.slug,
    title: w.title,
    summary: w.summary,
    ages: ageRangeLabel(w),
    subject: label('subject', w.subject),
    format: label('format', w.format),
    pages: w.output.pages,
    preview: { src: fileUrl(w.output.preview.file), width: w.output.preview.width, height: w.output.preview.height },
    facets,
  }
}

/** Worksheets that practice the same skills, for the same ages. */
export function relatedWorksheets(w, limit = 3) {
  const score = (o) =>
    o.objectives.filter((x) => w.objectives.includes(x)).length * 3 +
    (o.subject === w.subject ? 2 : 0) +
    o.ages.filter((x) => w.ages.includes(x)).length +
    (o.theme === w.theme && o.theme !== 'classic' ? 1 : 0)
  return publishedWorksheets
    .filter((o) => o.id !== w.id)
    .map((o) => [score(o), o])
    .filter(([s]) => s > 0)
    .sort((a, b) => b[0] - a[0] || a[1].id.localeCompare(b[1].id))
    .slice(0, limit)
    .map(([, o]) => o)
}

export const formatBytes = (n) => (n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`)
