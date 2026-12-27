/**
 * Hands out files from the private preview folder, on this computer only.
 *
 * This file is left out of every normal build (next.config.js), and answers a plain 404
 * unless the server itself was started as a preview. It serves only names that the
 * preview's library.json lists.
 */
import fs from 'node:fs'
import path from 'node:path'
import { previewDir, SECTIONS } from '@/lib/creative/rules'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const TYPES = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.pdf': 'application/pdf' }
const notFound = () => new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain', 'X-Robots-Tag': 'noindex' } })

export async function GET(request, { params }) {
  const dir = previewDir(process.env)
  if (!dir) return notFound()
  const [folder, file, ...rest] = params.path
  const section = Object.values(SECTIONS).find((s) => s.path === `/${folder}`)
  const type = TYPES[path.extname(file || '')]
  if (!section || !type || rest.length || !/^[a-z0-9-]+\.[a-z]+$/.test(file)) return notFound()
  try {
    // A name must be in the library: "file":"<name>" is how every file is written there.
    const listed = JSON.stringify(JSON.parse(fs.readFileSync(path.join(dir, 'library.json'), 'utf8'))[section.key]).includes(`"file":"${file}"`)
    if (!listed) return notFound()
    const body = fs.readFileSync(path.join(dir, folder, 'files', file))
    return new Response(body, { headers: { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } })
  } catch {
    return notFound()
  }
}
