import Link from 'next/link'
import { creativePair } from '@/lib/creative/library'
import ColorAndDraw from '@/components/creative/ColorAndDraw'
import { notFound } from 'next/navigation'
import Icon from '@/components/Icon'
import PageHero from '@/components/PageHero'
import GameCard from '@/components/games/GameCard'
import GeneratorStudio from '@/components/teacher-tools/GeneratorStudio'
import { publishedGames, toCardGame } from '@/lib/gameCatalog'
import { pageMetadata } from '@/lib/seo'
import { site, socialLinks } from '@/lib/site'
import { getToolBySlug, liveTools } from '@/lib/teacher-tools/registry'
import { jsonLd, toolSeo } from '@/lib/teacher-tools/seo-content'

/** One static page per live tool. Customized worksheets never get their own address. */
export const dynamicParams = false

export function generateStaticParams() {
  return liveTools.map((tool) => ({ slug: tool.slug }))
}

export function generateMetadata({ params }) {
  const tool = getToolBySlug(params.slug)
  if (!tool) return {}
  return pageMetadata({ title: tool.seoTitle, path: `/teacher-tools/${tool.slug}`, description: tool.seoDescription })
}

export default function TeacherToolPage({ params }) {
  const tool = getToolBySlug(params.slug)
  if (!tool) notFound()
  const seo = toolSeo[tool.id]
  // Only published games are ever linked.
  const games = publishedGames.filter((g) => tool.gameCategories.includes(g.category)).slice(0, 3).map(toCardGame)
  const youtube = socialLinks.find((s) => s.id === 'youtube' && s.confirmed)
  const url = `${site.domain}/teacher-tools/${tool.slug}`

  const structured = [
    {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: tool.title,
      description: tool.seoDescription,
      url,
      learningResourceType: 'Worksheet',
      educationalLevel: tool.educationalLevel,
      teaches: tool.teaches,
      isAccessibleForFree: true,
      inLanguage: 'en-US',
      audience: { '@type': 'EducationalAudience', educationalRole: ['teacher', 'parent'] },
      publisher: { '@type': 'Organization', name: site.name, url: site.domain },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.domain },
        { '@type': 'ListItem', position: 2, name: 'Teacher Tools', item: `${site.domain}/teacher-tools` },
        { '@type': 'ListItem', position: 3, name: tool.shortTitle, item: url },
      ],
    },
  ]

  return (
    <>
      {structured.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
      ))}
      <PageHero eyebrow="Teacher Tools" title={tool.title}>
        {seo.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </PageHero>

      <nav aria-label="Breadcrumb" className="shell pt-5 text-sm font-semibold text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/teacher-tools" className="hover:text-ink">Teacher Tools</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink">{tool.shortTitle}</li>
        </ol>
      </nav>

      <section className="section !pt-6" aria-label="Worksheet maker">
        <div className="shell">
          <GeneratorStudio toolId={tool.id} toolTitle={tool.title} />
        </div>
      </section>

      <section className="section border-t border-slate-100 bg-slate-50/60" aria-labelledby="guide-heading">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="max-w-3xl">
            <h2 id="guide-heading" className="heading-2">A guide for parents and teachers</h2>
            {seo.sections.map((s) => (
              <div key={s.heading} className="mt-8">
                <h3 className="heading-3 !text-xl">{s.heading}</h3>
                {s.paragraphs?.map((p) => (
                  <p key={p} className="mt-3 leading-relaxed text-slate-600">{p}</p>
                ))}
                {s.list ? (
                  <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-600 marker:text-slate-400">
                    {s.list.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                ) : null}
              </div>
            ))}
            <div className="mt-10">
              <h2 className="heading-3 !text-xl">Questions</h2>
              <dl className="mt-3 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
                {seo.faqs.map((f) => (
                  <div key={f.q} className="p-5">
                    <dt className="font-extrabold text-ink">{f.q}</dt>
                    <dd className="mt-1.5 leading-relaxed text-slate-600">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <aside className="space-y-4" aria-label="Keep learning">
            <div className="card">
              <h2 className="heading-3">Keep learning, screen-free</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Our coloring and activity books give little hands more tracing, drawing and coloring practice.</p>
              <Link href="/learning-resources" className="text-link mt-3 inline-block text-sm">See the books and activities</Link>
            </div>
            {youtube ? (
              <div className="card">
                <h2 className="heading-3">Sing and learn</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">Songs and learning videos on the Little Kidz Academy YouTube channel.</p>
                <a href={youtube.url} target="_blank" rel="noopener noreferrer" className="text-link mt-3 inline-flex items-center gap-1 text-sm">
                  Watch on YouTube
                  <Icon name="external" className="h-3.5 w-3.5" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            ) : null}
            <div className="card">
              <h2 className="heading-3">More teacher tools</h2>
              <ul className="mt-2 space-y-1.5 text-sm">
                {liveTools
                  .filter((t) => t.id !== tool.id)
                  .map((t) => (
                    <li key={t.id}>
                      <Link href={`/teacher-tools/${t.slug}`} className="text-link">{t.title}</Link>
                    </li>
                  ))}
              </ul>
              <Link href="/teacher-tools" className="mt-3 inline-block text-sm font-bold text-slate-600 hover:text-ink">All Teacher Tools</Link>
            </div>
          </aside>
        </div>
      </section>

      {games.length ? (
        <section className="section" aria-labelledby="games-heading">
          <div className="shell">
            <h2 id="games-heading" className="heading-2">{tool.gamesHeading}</h2>
            <p className="lead mt-2 max-w-2xl">Free learning games from Little Kidz Academy that go with this worksheet. No sign-up and no ads.</p>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {games.map((game) => (
                <li key={game.slug}>
                  <GameCard game={game} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <ColorAndDraw items={creativePair(`${tool.title} ${tool.description || ''}`, tool.slug)} />
    </>
  )
}
