import { publicSections } from '@/lib/creative/library'
import { creativeSitemapPages } from '@/lib/creative/seo'
import { publishedGames } from '@/lib/gameCatalog'
import { site } from '@/lib/site'
import { liveTools } from '@/lib/teacher-tools/registry'
import { publishedWorksheets, updatedDate } from '@/lib/worksheets/library'

const routes = [
  { path: '', priority: 1, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/learning-resources', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/games', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/teacher-tools', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/parents', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.7, changeFrequency: 'yearly' },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
]

// The hub changes whenever a tool goes live.
const hubUpdated = liveTools.reduce((d, t) => (t.launched && t.launched > d ? t.launched : d), site.updated)

export default function sitemap() {
  const pages = routes.map(({ path, priority, changeFrequency }) => ({
    url: `${site.domain}${path}`,
    lastModified: path === '/teacher-tools' ? hubUpdated : site.updated,
    changeFrequency,
    priority,
  }))
  // Published games only: drafts are never listed.
  const gamePages = publishedGames.map((game) => ({
    url: `${site.domain}/games/${game.slug}`,
    lastModified: game.publishedDate || site.updated,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))
  // Live teacher tools only. Customized worksheets have no addresses and are never listed.
  const toolPages = liveTools.map((tool) => ({
    url: `${site.domain}/teacher-tools/${tool.slug}`,
    lastModified: tool.launched || site.updated,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))
  // Published worksheets only, and the library page only once one exists.
  const worksheetPages = publishedWorksheets.length
    ? [
        { url: `${site.domain}/worksheets`, lastModified: publishedWorksheets[0].published, changeFrequency: 'weekly', priority: 0.9 },
        ...publishedWorksheets.map((w) => ({
          url: `${site.domain}/worksheets/${w.slug}`,
          lastModified: updatedDate(w),
          changeFrequency: 'monthly',
          priority: 0.7,
        })),
      ]
    : []
  // Coloring pages and drawing lessons: approved ones only, and only once their section is open.
  return [...pages, ...gamePages, ...toolPages, ...worksheetPages, ...creativeSitemapPages(publicSections())]
}
