/** @type {import('next').NextConfig} */
const fs = require('node:fs')
const path = require('node:path')

const isDev = process.env.NODE_ENV === 'development'

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

/**
 * Kids Games: browser-enforced "nothing leaves this website" rule.
 * Pages under /games, and the games they run, may only load files from this
 * website and may only send requests to it. Any attempt by a game (or a library
 * inside it) to contact another website, ad network or analytics service is
 * blocked by the browser.
 */
const gamePageCsp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob:${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self' data: blob:${isDev ? ' ws:' : ''}`,
  "worker-src 'self' blob:",
  "frame-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join('; ')

/**
 * Files in public/games/<slug>/ (thumbnails and standalone HTML5 games that run
 * in the sandboxed iframe). Same rule, with allowances some HTML5 game exporters
 * need (eval, WebAssembly). Cross-origin read access is allowed because the
 * sandboxed game runs in its own isolated origin and must still load its own files.
 */
const gameFileCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' blob:",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' data: blob:",
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "frame-ancestors 'self'",
].join('; ')

/**
 * Teacher Tools: the same browser-enforced rule. Worksheets are made in the
 * browser; these pages may only load files from this website and may only
 * send requests to it, so nothing a parent or teacher types (for example a
 * child's name) can be sent to any other service.
 */
const teacherToolsCsp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? ' ws:' : ''}`,
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "frame-ancestors 'self'",
].join('; ')

/** A website module without imports, loaded in this file's format. */
const loadModule = (rel) => import(`data:text/javascript,${encodeURIComponent(fs.readFileSync(path.join(__dirname, rel), 'utf8'))}`)
const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'))

/**
 * Coloring Pages and Learn to Draw (docs/creative/architecture.md).
 *
 * Their page files end in .coloring.js and .lessons.js. A closed section's ending is not
 * registered, so its pages are not in the build at all: a real 404. The same goes for the
 * route that shows private preview files (.preview.js) and the picture sitemap (.creative.js).
 */
async function creativeSetup() {
  const { MIN_SECTION, previewDir, sectionOpen, SECTIONS } = await loadModule('lib/creative/rules.js')
  const library = readJson(path.join(__dirname, 'content', 'creative', 'library.json'))
  const dir = previewDir(process.env)
  if (process.env.LKA_CREATIVE_PREVIEW_DIR && !dir) console.warn('[creative] Preview artwork is ignored here: it is only for a private computer.')
  if (dir && !process.env.NEXT_DIST_DIR) throw new Error('A private preview must not be built into .next. Use: npm run creative:preview')
  const drafts = dir ? readJson(path.join(dir, 'library.json')) : null
  const all = Object.values(SECTIONS)
  const open = all.filter((s) => sectionOpen(library, s.id))
  const shown = all.filter((s) => open.includes(s) || (drafts && sectionOpen(drafts, s.id, { preview: true })))
  if (dir) console.warn(`[creative] PRIVATE PREVIEW of ${dir}. The public website opens a section at ${MIN_SECTION} approved resources.`)
  return {
    // For middleware.js: which published resources may have files. A closed library has none.
    slugs: Object.fromEntries(open.map((s) => [s.path.slice(1), library[s.key].map((r) => r.slug)])),
    pageExtensions: ['js', 'jsx', ...shown.map((s) => s.pageExtension), ...(open.length ? ['creative.js'] : []), ...(dir ? ['preview.js'] : [])],
    headers: open.flatMap((s) => [
      { source: `${s.path}/files/:file*`, headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
      // A printable's main address is its page.
      {
        source: `${s.path}/files/:slug([a-z0-9-]+)-${s.id === 'coloring' ? 'coloring-page' : 'practice-sheet'}-:paper(us-letter|a4).pdf`,
        headers: [{ key: 'Link', value: `<https://littlekidzacademy.com${s.path}/:slug>; rel="canonical"` }],
      },
    ]),
  }
}

/** Slugs of published games, read from the catalog (lib/games.js). */
async function publishedGameSlugs() {
  const source = fs.readFileSync(path.join(__dirname, 'lib', 'games.js'), 'utf8')
  const { games } = await import(`data:text/javascript,${encodeURIComponent(source)}`)
  return games.filter((game) => game.status === 'published').map((game) => game.slug)
}

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

let publishedSlugs = []
let creative = { pageExtensions: undefined, headers: [], slugs: {} }

const nextConfig = {
  poweredByHeader: false,
  // Optional: lets a draft preview (`NEXT_DIST_DIR=.next-dev npm run dev -- -p 3001`)
  // run next to a production preview without sharing the .next folder.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/games', headers: [{ key: 'Content-Security-Policy', value: gamePageCsp }] },
      { source: '/games/:slug', headers: [{ key: 'Content-Security-Policy', value: gamePageCsp }] },
      { source: '/teacher-tools', headers: [{ key: 'Content-Security-Policy', value: teacherToolsCsp }] },
      { source: '/teacher-tools/:path*', headers: [{ key: 'Content-Security-Policy', value: teacherToolsCsp }] },
      // Worksheet fonts rarely change: let browsers and Vercel's CDN keep them for 30 days
      // (fewer requests and less bandwidth). Rename a font file if it is ever replaced.
      { source: '/teacher-tools/fonts/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }] },
      // Worksheet files are rebuilt under the same name only when a worksheet is corrected, so a week of caching is safe.
      { source: '/worksheets/files/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
      ...creative.headers,
      {
        source: '/games/:slug/:file+',
        headers: [
          { key: 'Content-Security-Policy', value: gameFileCsp },
          { key: 'Access-Control-Allow-Origin', value: '*' },
        ],
      },
    ]
  },
  webpack(config, { isServer, dev, nextRuntime, webpack }) {
    if (nextRuntime === 'edge') config.plugins.push(new webpack.DefinePlugin({ __LKA_CREATIVE_SLUGS__: JSON.stringify(creative.slugs) }))

    // Lets a game import its own sounds, 3D models and texture files from its
    // folder in games/<slug>/ (images are handled by Next.js already). Each file
    // gets a fingerprinted URL and downloads only when that game asks for it.
    config.module.rules.push({
      test: /\.(mp3|ogg|oga|wav|m4a|aac|flac|webm|mp4|glb|gltf|bin|hdr|exr|ktx2|basis|fnt|atlas)$/i,
      include: path.join(__dirname, 'games'),
      type: 'asset/resource',
      generator: { filename: 'static/media/[name].[contenthash:8][ext]', emit: !isServer },
    })

    // Production builds include only published games' code. Draft games' code
    // is left out of the build entirely (in `npm run dev` every game is included).
    if (!dev) {
      const onlyPublished = publishedSlugs.length
        ? new RegExp(`^\\./(${publishedSlugs.map(escapeRegExp).join('|')})/index(\\.jsx?)?$`)
        : /(?!)/
      config.plugins.push(
        new webpack.ContextReplacementPlugin(/[\\/]games$/, (context) => {
          if (context.resource === path.join(__dirname, 'games')) context.regExp = onlyPublished
        }),
      )
    }
    return config
  },
}

module.exports = async () => {
  publishedSlugs = await publishedGameSlugs()
  creative = await creativeSetup()
  return { ...nextConfig, pageExtensions: creative.pageExtensions }
}
