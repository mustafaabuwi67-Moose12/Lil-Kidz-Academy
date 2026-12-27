/**
 * COLORING PAGES AND LEARN TO DRAW: THE OPENING RULES
 * ---------------------------------------------------------------------------
 * No imports on purpose: next.config.js, the checks in scripts/creative and the
 * website all load this same file, so there is one answer to "is it open?".
 *
 *   - A section opens with 10 published resources. Closed means its pages are
 *     left out of the build: a real 404, no menu link, nothing in the sitemap.
 *   - A category gets its own page with 12 published resources and its own
 *     introduction (lib/creative/taxonomy.js). Until then it is only a filter.
 *   - Preview resources live outside this repository and are read only on a
 *     private computer (see previewDir).
 *
 * Full guide: docs/creative/architecture.md
 */
export const MIN_SECTION = 10
export const MIN_CATEGORY = 12

export const SECTIONS = {
  coloring: { id: 'coloring', key: 'coloringPages', path: '/coloring-pages', label: 'Coloring Pages', pageExtension: 'coloring.js' },
  lessons: { id: 'lessons', key: 'lessons', path: '/learn-to-draw', label: 'Learn to Draw', pageExtension: 'lessons.js' },
}

/** Environments where preview artwork is never read, whatever else is set. */
const HOSTED = ['VERCEL', 'VERCEL_ENV', 'VERCEL_URL', 'NOW_REGION', 'CI', 'GITHUB_ACTIONS', 'NETLIFY', 'AWS_LAMBDA_FUNCTION_NAME']

/** The private preview folder, or null. Null on every hosted or automated environment. */
export function previewDir(env) {
  const dir = String(env.LKA_CREATIVE_PREVIEW_DIR || '').trim()
  if (!dir || HOSTED.some((name) => env[name])) return null
  return dir
}

export const listOf = (library, sectionId) => library?.[SECTIONS[sectionId].key] || []

/** With `preview`, one resource is enough: the page says how many are still missing. */
export function sectionOpen(library, sectionId, { preview = false } = {}) {
  return listOf(library, sectionId).length >= (preview ? 1 : MIN_SECTION)
}

/** Categories with enough resources and a written introduction. The number is the same in a preview. */
export function categoryPages(library, sectionId, categories, { preview = false } = {}) {
  if (!sectionOpen(library, sectionId, { preview })) return []
  const list = listOf(library, sectionId)
  return categories.filter((c) => c.pages?.[sectionId] && list.filter((r) => r.categories.includes(c.id)).length >= MIN_CATEGORY)
}
