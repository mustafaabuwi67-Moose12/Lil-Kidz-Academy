import { site } from '@/lib/site'

export const ogImage = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Little Kidz Academy: Making Learning Fun, One Adventure at a Time. Illustration of ABC blocks, number balloons, crayons and a smiling sun.',
}

/**
 * Per-page metadata with canonical URL, Open Graph and Twitter card.
 * Next.js replaces (rather than merges) nested openGraph objects, so every page
 * builds a complete set here.
 */
export function pageMetadata({ title, description, path = '/', absoluteTitle = false, image }) {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`
  const shareImage = image || ogImage
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [shareImage.url],
    },
  }
}
