import Link from 'next/link'
import { notFound } from 'next/navigation'
import PageHero from '@/components/PageHero'
import WorksheetLibrary from '@/components/worksheets/WorksheetLibrary'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'
import { liveTools } from '@/lib/teacher-tools/registry'
import { jsonLd } from '@/lib/teacher-tools/seo-content'
import { availableFilters, publishedWorksheets, toCard } from '@/lib/worksheets/library'

export const metadata = pageMetadata({
  title: 'Free Printable Worksheets for Preschool, Pre-K and Kindergarten',
  path: '/worksheets',
  description:
    'Free ready-to-print worksheets from Little Kidz Academy: alphabet and letter tracing, phonics, counting, ten frames and flashcards. Color or black and white PDFs.',
})

export default function WorksheetsPage() {
  // Nothing published yet: the library does not exist (no empty page).
  if (!publishedWorksheets.length) notFound()
  const cards = publishedWorksheets.map(toCard)
  const structured = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Printable Worksheets',
      url: `${site.domain}/worksheets`,
      description: 'Free ready-to-print worksheets for early learners.',
      publisher: { '@type': 'Organization', name: site.name, url: site.domain },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: cards.length,
        itemListElement: cards.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: `${site.domain}/worksheets/${c.slug}`, name: c.title })),
      },
    },
  ]
  return (
    <>
      {structured.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
      ))}
      <PageHero eyebrow="Printable Worksheets" title="Ready-to-print worksheets for early learners">
        <p>
          Free worksheets for preschool, pre-K, kindergarten and 1st grade, each checked for accuracy before it is published.
          Download a color or black and white PDF and print.
        </p>
      </PageHero>

      <section className="section !pt-8" aria-label="Worksheets">
        <div className="shell">
          <WorksheetLibrary cards={cards} filters={availableFilters()} />
        </div>
      </section>

      <section className="section border-t border-slate-100 bg-slate-50/60" aria-labelledby="make-heading">
        <div className="shell">
          <h2 id="make-heading" className="heading-2">Want a different version?</h2>
          <p className="lead mt-2 max-w-2xl">
            Our free worksheet makers let you choose the letters, numbers, theme and difficulty yourself, all in your browser.
          </p>
          <ul className="mt-5 flex flex-wrap gap-3">
            {liveTools.map((t) => (
              <li key={t.id}>
                <Link href={`/teacher-tools/${t.slug}`} className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-extrabold text-ink shadow-soft ring-1 ring-slate-100 hover:text-brand-blue-dark">
                  {t.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-600">
            Worksheets are free for home and classroom use. Please do not sell them or redistribute them commercially.
          </p>
        </div>
      </section>
    </>
  )
}
