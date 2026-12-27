import { publicSections } from '@/lib/creative/library'
import { site } from '@/lib/site'

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    // The picture sitemap exists only while a creative section is open to the public.
    sitemap: publicSections().length ? [`${site.domain}/sitemap.xml`, `${site.domain}/image-sitemap.xml`] : `${site.domain}/sitemap.xml`,
    host: site.domain,
  }
}
