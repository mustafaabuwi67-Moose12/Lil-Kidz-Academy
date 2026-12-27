/** Pictures of approved, public resources. Part of the build only when a section is open to the public. */
import { publicSections } from '@/lib/creative/library'
import { imageSitemap } from '@/lib/creative/seo'

export const dynamic = 'force-static'

export function GET() {
  return new Response(imageSitemap(publicSections()), { headers: { 'Content-Type': 'application/xml' } })
}
