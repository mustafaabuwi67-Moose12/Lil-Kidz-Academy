import fs from 'node:fs'
import path from 'node:path'
import { gameCategories, games } from './games'

/**
 * GAME CATALOG HELPERS (server only: uses the file system at build time)
 * ---------------------------------------------------------------------------
 * Reads the configuration in lib/games.js, checks every entry and its files,
 * and exposes the lists the website uses. You shouldn't need to edit this file
 * to add a game; see docs/adding-games.md.
 *
 * Never import this file from a 'use client' component. Client components get
 * the data they need as props (see toCardGame and toPlayerGame).
 */

export { gameCategories }

/** Drafts are previewable with `npm run dev` only. Production builds never include them. */
export const SHOW_DRAFT_GAMES = process.env.NODE_ENV === 'development'

const root = process.cwd()
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/
const ENTRY = /^[A-Za-z0-9_-]+(\/[A-Za-z0-9_.-]+)*\.html?$/
const CONTROLS = ['touch', 'mouse', 'keyboard']
const RUNTIMES = ['module', 'iframe']
const REQUIRED = ['slug', 'title', 'description', 'category', 'ageRange', 'thumbnail', 'status', 'controls', 'howToPlay', 'parentTips', 'learningObjectives']
const categoryIds = new Set(gameCategories.map((c) => c.id))

function isFile(file) {
  try {
    return fs.statSync(file).isFile()
  } catch {
    return false
  }
}

function publicPath(urlPath) {
  return path.join(root, 'public', ...urlPath.split('/').filter(Boolean))
}

export function runtimeOf(game) {
  return game.runtime || 'module'
}

/** URL of an iframe game's start file, e.g. /games/<slug>/index.html */
export function iframeSrc(game) {
  return `/games/${game.slug}/${game.entry || 'index.html'}`
}

function hasModuleCode(slug) {
  return ['index.jsx', 'index.js'].some((file) => isFile(path.join(root, 'games', slug, file)))
}

function problemsWith(game) {
  const problems = REQUIRED.filter((field) => game[field] === undefined || game[field] === '').map((f) => `missing ${f}`)
  if (problems.length) return problems

  if (!SLUG.test(game.slug)) problems.push('slug must be lowercase letters, numbers and hyphens')
  if (!categoryIds.has(game.category)) problems.push(`unknown category "${game.category}"`)
  if (!['draft', 'published'].includes(game.status)) problems.push(`status must be 'draft' or 'published'`)
  if (!Array.isArray(game.controls) || game.controls.length === 0 || game.controls.some((c) => !CONTROLS.includes(c)))
    problems.push(`controls must list one or more of ${CONTROLS.join(', ')}`)
  if (!Array.isArray(game.learningObjectives) || game.learningObjectives.length === 0) problems.push('learningObjectives must be a non-empty list')
  if (game.aspectRatio && !/^\d+(\.\d+)?\/\d+(\.\d+)?$/.test(game.aspectRatio)) problems.push(`aspectRatio must look like '16/9'`)
  if (game.publishedDate && !/^\d{4}-\d{2}-\d{2}$/.test(game.publishedDate)) problems.push(`publishedDate must be 'YYYY-MM-DD'`)

  if (!game.thumbnail.startsWith('/') || !isFile(publicPath(game.thumbnail))) problems.push(`thumbnail not found at public${game.thumbnail}`)

  const runtime = runtimeOf(game)
  if (!RUNTIMES.includes(runtime)) {
    problems.push(`runtime must be 'module' or 'iframe'`)
  } else if (runtime === 'module') {
    if (game.entry) problems.push(`entry is only used when runtime is 'iframe'`)
    if (SLUG.test(game.slug) && !hasModuleCode(game.slug)) problems.push(`code not found: add games/${game.slug}/index.jsx (or index.js)`)
  } else if (!ENTRY.test(game.entry || 'index.html')) {
    problems.push(`entry must be a relative .html file inside public/games/${game.slug}/`)
  } else if (!isFile(publicPath(iframeSrc(game)))) {
    problems.push(`standalone game not found at public${iframeSrc(game)}`)
  }
  return problems
}

const seen = new Set()
const validGames = games.filter((game) => {
  const problems = problemsWith(game)
  if (game.slug && seen.has(game.slug)) problems.push('duplicate slug')
  seen.add(game.slug)
  // Drafts are never shown in production builds (their files may be left out of
  // the repository on purpose), so only warn about them in development.
  const relevant = game.status === 'published' || process.env.NODE_ENV === 'development'
  if (problems.length && relevant) console.warn(`[games] "${game.slug || game.title || 'unnamed game'}" is hidden: ${problems.join('; ')}.`)
  return problems.length === 0
})

const newestFirst = (a, b) => (b.publishedDate || '').localeCompare(a.publishedDate || '') || a.title.localeCompare(b.title)

/** Live games, newest first. The only list used for the library, related games, homepage and sitemap. */
export const publishedGames = validGames.filter((game) => game.status === 'published').sort(newestFirst)

/** Drafts, in `npm run dev` only. Always an empty list in production. */
export const draftGames = SHOW_DRAFT_GAMES ? validGames.filter((game) => game.status === 'draft').sort(newestFirst) : []

/** Every game that gets a page: published games, plus drafts in development. */
export const pageGames = [...publishedGames, ...draftGames]

export function getGame(slug) {
  return pageGames.find((game) => game.slug === slug)
}

export function getGameCategory(id) {
  return gameCategories.find((category) => category.id === id)
}

/** Categories that have at least one published game, each with its games. */
export function categoriesWithGames() {
  return gameCategories
    .map((category) => ({ ...category, games: publishedGames.filter((game) => game.category === category.id) }))
    .filter((category) => category.games.length > 0)
}

export const featuredGames = publishedGames.filter((game) => game.featured)

/** Up to `limit` published games for the homepage: featured first, then newest. */
export function homepageGames(limit = 3) {
  return [...featuredGames, ...publishedGames.filter((game) => !game.featured)].slice(0, limit)
}

/** Published games only: same category first, then at least one other. The others take turns, so every game gets links. */
export function relatedGames(game, limit = 3) {
  const others = publishedGames.filter((g) => g.slug !== game.slug)
  const same = others.filter((g) => g.category === game.category)
  const at = publishedGames.findIndex((g) => g.slug === game.slug)
  const turn = (g) => (publishedGames.indexOf(g) - at + publishedGames.length) % publishedGames.length
  const rest = others.filter((g) => g.category !== game.category).sort((a, b) => turn(a) - turn(b))
  // Two of the same kind and one of another kind.
  return [...same.slice(0, limit - 1), ...rest].slice(0, limit)
}

/** The fields a game card needs, plus its category, safe to pass to client components. */
export function toCardGame(game) {
  const { slug, title, description, category, ageRange, thumbnail, featured = false, status } = game
  return { slug, title, description, category, ageRange, thumbnail, featured, status, categoryInfo: getGameCategory(category) }
}

/** The fields the player needs. */
export function toPlayerGame(game) {
  const runtime = runtimeOf(game)
  return {
    slug: game.slug,
    title: game.title,
    thumbnail: game.thumbnail,
    aspectRatio: game.aspectRatio || '16/9',
    hasSound: game.hasSound !== false,
    runtime,
    src: runtime === 'iframe' ? iframeSrc(game) : null,
  }
}
