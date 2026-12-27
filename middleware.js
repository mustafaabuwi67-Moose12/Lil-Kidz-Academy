import { NextResponse } from 'next/server'
import { games } from './lib/games'

/**
 * Keeps draft games private on the live site.
 *
 * Files in public/games/<slug>/ (thumbnails and standalone HTML5 builds) are
 * served by address, so without this check a draft game's files could be opened
 * by anyone who guessed the URL. In production, only games whose status is
 * 'published' in lib/games.js are served; every other /games/<slug>/<file>
 * returns 404. In `npm run dev` all games are served so drafts can be tested.
 *
 * The path is decoded and lower-cased before checking, so variations such as
 * /games/<slug>%2Findex.html or /GAMES/<slug>/... cannot be used to reach a
 * draft's files. Normal pages pass straight through.
 *
 * Coloring Pages and Learn to Draw: the files folder of each library serves only the files its
 * published records can have, and nothing while the library is closed. next.config.js puts the
 * list of published addresses here at build time (never into the scripts sent to visitors).
 */
const published = new Set(games.filter((game) => game.status === 'published').map((game) => game.slug))

/* global __LKA_CREATIVE_SLUGS__ */
const creative = Object.fromEntries(Object.entries(__LKA_CREATIVE_SLUGS__).map(([section, slugs]) => [section, new Set(slugs)]))
const CREATIVE_FILES = {
  'coloring-pages': /^([a-z0-9-]+?)-(?:coloring-page(?:-480\.webp|\.webp|-share\.jpg|-us-letter\.pdf|-a4\.pdf)|colored-example(?:-480)?\.webp)$/,
  'learn-to-draw': /^([a-z0-9-]+?)(?:(?:-450)?\.webp|-step-[1-8](?:-400)?\.webp|-share\.jpg|-practice-sheet(?:(?:-408)?\.webp|-us-letter\.pdf|-a4\.pdf))$/,
}

const notFound = () => new NextResponse('Not found', { status: 404, headers: { 'Content-Type': 'text/plain' } })

export function middleware(request) {
  if (process.env.NODE_ENV === 'development') return NextResponse.next()
  let path
  try {
    path = decodeURIComponent(request.nextUrl.pathname).replace(/\\/g, '/').toLowerCase()
  } catch {
    return notFound()
  }
  const parts = path.split('/').filter(Boolean)
  if (CREATIVE_FILES[parts[0]] && parts[1] === 'files') {
    const slug = parts.length === 3 && parts[2].match(CREATIVE_FILES[parts[0]])?.[1]
    return slug && creative[parts[0]]?.has(slug) ? NextResponse.next() : notFound()
  }
  if (parts[0] !== 'games' || parts.length < 3) return NextResponse.next()
  if (published.has(parts[1])) return NextResponse.next()
  return notFound()
}

export const config = {
  // Every request except Next.js's own build files, the Teacher Tools worksheet
  // fonts and the Worksheet Library's PDFs and previews (static files that can
  // never be game files); the check above
  // returns early for anything that is not a file inside a game's folder or a creative library's files.
  matcher: '/((?!_next/|teacher-tools/fonts/|worksheets/files/).*)',
}
