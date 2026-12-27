import { pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'
import { ageRange, changedOn, formatBytes, isPreview, SECTIONS } from './library'

const absolute = (path) => `${site.domain}${path}`
const publisher = { '@type': 'Organization', name: site.name, url: site.domain }

/** Preview pages always carry noindex. */
export function creativeMetadata({ title, description, path, image }) {
  const share = image && { url: image.src, width: image.width, height: image.height, alt: image.alt }
  return {
    ...pageMetadata({ title, description, path, image: share }),
    ...(isPreview ? { robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } } } : {}),
  }
}

export const breadcrumbData = (trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: absolute(t.path === '/' ? '' : t.path) })),
})

export const collectionData = ({ name, description, path, list }) => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': absolute(path),
  name,
  description,
  url: absolute(path),
  inLanguage: 'en-US',
  isAccessibleForFree: true,
  publisher,
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: list.length,
    itemListElement: list.map((r, i) => ({ '@type': 'ListItem', position: i + 1, url: absolute(r.path), name: r.title })),
  },
})

/**
 * Picture details. There are deliberately no license, creator or copyright fields: they may only
 * be added once the rights are settled and the Terms of Use cover these printables.
 */
const imageData = (i, name, main = false) => ({
  '@type': 'ImageObject',
  name,
  caption: i.alt,
  contentUrl: absolute(i.src),
  url: absolute(i.src),
  width: i.width,
  height: i.height,
  encodingFormat: i.file.endsWith('.jpg') ? 'image/jpeg' : 'image/webp',
  ...(main ? { representativeOfPage: true } : {}),
})
const pdfData = (f, name) => ({ '@type': 'MediaObject', name, contentUrl: absolute(f.href), encodingFormat: 'application/pdf', contentSize: formatBytes(f.bytes) })

export function resourceData(r) {
  const lesson = r.kind === 'lesson'
  const images = lesson
    ? [imageData(r.images.finished, `${r.title}: finished drawing`, true), ...r.steps.map((s, i) => imageData(s.image, `${r.title}: step ${i + 1}`))]
    : [imageData(r.images.line, r.title, true), ...(r.images.color ? [imageData(r.images.color, `${r.title}: colored example`)] : [])]
  return {
    '@context': 'https://schema.org',
    '@type': ['CreativeWork', 'LearningResource'],
    '@id': absolute(r.path),
    name: r.title,
    description: r.seoDescription,
    url: absolute(r.path),
    learningResourceType: lesson ? 'Drawing lesson' : 'Coloring page',
    typicalAgeRange: ageRange(r),
    isAccessibleForFree: true,
    inLanguage: 'en-US',
    ...(r.published ? { datePublished: r.published, dateModified: changedOn(r) } : {}),
    isPartOf: { '@type': 'CollectionPage', name: SECTIONS[r.section].label, url: absolute(SECTIONS[r.section].path) },
    publisher,
    image: images,
    encoding: lesson
      ? [pdfData(r.files.sheetLetter, `${r.title} practice sheet, US Letter`), pdfData(r.files.sheetA4, `${r.title} practice sheet, A4`)]
      : [pdfData(r.files.letter, `${r.title}, US Letter`), pdfData(r.files.a4, `${r.title}, A4`)],
  }
}

/* ---------- sitemaps: public resources only ---------- */

export const sectionUpdated = (s) => s.resources.map(changedOn).sort().at(-1)

export function creativeSitemapPages(sections) {
  return sections.flatMap((s) => [
    { url: absolute(s.path), lastModified: sectionUpdated(s), changeFrequency: 'weekly', priority: 0.9 },
    ...s.categories.map((c) => ({ url: absolute(`${s.path}/${c.id}`), lastModified: sectionUpdated(s), changeFrequency: 'weekly', priority: 0.8 })),
    ...s.resources.map((r) => ({ url: absolute(r.path), lastModified: changedOn(r), changeFrequency: 'monthly', priority: 0.7 })),
  ])
}

const xml = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c])

/** Next.js 14 cannot list pictures in sitemap.xml, so they have a file of their own. */
export function imageSitemap(sections) {
  const entries = sections.flatMap((s) => s.resources).map((r) => {
    const images = [r.images.line || r.images.finished, r.images.color, ...(r.steps || []).map((x) => x.image)].filter(Boolean)
    return `<url>\n<loc>${xml(absolute(r.path))}</loc>\n${images.map((i) => `<image:image><image:loc>${xml(absolute(i.src))}</image:loc></image:image>`).join('\n')}\n</url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${entries.join('\n')}\n</urlset>\n`
}
