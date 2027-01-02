import Link from 'next/link'
import { notFound } from 'next/navigation'
import Icon from '@/components/Icon'
import ColorAndDraw from '@/components/creative/ColorAndDraw'
import GameCard from '@/components/games/GameCard'
import { publishedGames, toCardGame } from '@/lib/gameCatalog'
import { creativePair } from '@/lib/creative/library'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'
import { DRAWING, drawingOf } from '@/lib/teacher-tools/drawing'
import { jsonLd } from '@/lib/teacher-tools/seo-content'
import {
  ageRangeLabel,
  fileUrl,
  formatBytes,
  getWorksheet,
  publishedWorksheets,
  changeNotes,
  updatedDate,
  relatedWorksheets,
  themeName,
  typicalAgeRange,
} from '@/lib/worksheets/library'
import { label, LIBRARY_TOOLS, TAXONOMY } from '@/lib/worksheets/taxonomy'

/** One static page per published worksheet; any other address is a 404. */
export const dynamicParams = false

export function generateStaticParams() {
  return publishedWorksheets.map((w) => ({ slug: w.slug }))
}

export function generateMetadata({ params }) {
  const w = getWorksheet(params.slug)
  if (!w) return {}
  return pageMetadata({ title: w.seoTitle, path: `/worksheets/${w.slug}`, description: w.seoDescription })
}

/** What the matching worksheet maker lets families change. */
const CUSTOMIZE = Object.fromEntries(LIBRARY_TOOLS.map((t) => [t.id, t.customize]))

const DOWNLOADS = [
  { mode: 'color', label: 'Color PDF', note: 'For color printers' },
  { mode: 'bw', label: 'Black & white PDF', note: 'Saves ink' },
]

export default function WorksheetPage({ params }) {
  const w = getWorksheet(params.slug)
  if (!w) notFound()
  const url = `${site.domain}/worksheets/${w.slug}`
  const out = w.output
  const tool = w.toolInfo
  const corrected = drawingOf(w.options) < DRAWING // the maker draws this page with later corrections
  const related = relatedWorksheets(w)
  // Only published games are ever linked.
  const games = publishedGames.filter((g) => tool.gameCategories.includes(g.category)).slice(0, 3).map(toCardGame)
  const downloads = DOWNLOADS.filter((d) => w.printModes.includes(d.mode) && out.files[d.mode])
  const pagesLabel = `${out.pages} ${out.pages === 1 ? 'page' : 'pages'}`

  const facts = [
    ['Ages', ageRangeLabel(w)],
    ['Grades', w.grades.map((g) => label('grade', g)).join(', ')],
    ['Level', label('difficulty', w.difficulty)],
    ['Subject', label('subject', w.subject)],
    ['Format', `${label('format', w.format)}, ${pagesLabel}`],
    ['Theme', themeName(w.theme)],
    ...(w.seasons.length ? [['Season', w.seasons.map((s) => label('season', s)).join(', ')]] : []),
  ]

  const structured = [
    {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      '@id': url,
      identifier: w.id,
      name: w.title,
      description: w.seoDescription,
      url,
      image: `${site.domain}${fileUrl(out.preview.file)}`,
      learningResourceType: label('format', w.format),
      educationalLevel: w.grades.map((g) => TAXONOMY.grade[g].schema),
      typicalAgeRange: typicalAgeRange(w),
      teaches: w.objectives.map((o) => label('objective', o)),
      about: label('subject', w.subject),
      isAccessibleForFree: w.access === 'free',
      inLanguage: 'en-US',
      datePublished: w.published,
      dateModified: updatedDate(w),
      version: String(w.version || 1),
      audience: { '@type': 'EducationalAudience', educationalRole: ['teacher', 'parent'] },
      publisher: { '@type': 'Organization', name: site.name, url: site.domain },
      encoding: downloads.map((d) => ({
        '@type': 'MediaObject',
        name: `${w.title} (${d.label})`,
        contentUrl: `${site.domain}${fileUrl(out.files[d.mode].file)}`,
        encodingFormat: 'application/pdf',
        contentSize: formatBytes(out.files[d.mode].bytes),
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.domain },
        { '@type': 'ListItem', position: 2, name: 'Worksheets', item: `${site.domain}/worksheets` },
        { '@type': 'ListItem', position: 3, name: w.title, item: url },
      ],
    },
  ]

  return (
    <>
      {structured.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
      ))}

      <nav aria-label="Breadcrumb" className="shell pt-6 text-sm font-semibold text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/worksheets" className="hover:text-ink">Worksheets</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink">{w.title}</li>
        </ol>
      </nav>

      <section className="section !pt-6" aria-labelledby="ws-title">
        <div className="shell grid items-start gap-8 lg:grid-cols-[minmax(0,440px)_1fr] lg:gap-12">
          <figure className="rounded-3xl border border-slate-100 bg-slate-50 p-4 sm:p-6">
            {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP; avoids paid image optimization */}
            <img
              src={fileUrl(out.preview.file)}
              width={out.preview.width}
              height={out.preview.height}
              alt={`Preview of the first page of ${w.title}`}
              fetchPriority="high"
              decoding="async"
              className="mx-auto h-auto w-full max-w-[400px] rounded-lg bg-white shadow-soft"
            />
            <figcaption className="mt-3 text-center text-xs font-semibold text-slate-500">
              Page 1 of {out.pages}
              {w.printModes.includes('bw') ? ' · also in black and white' : ''}
            </figcaption>
          </figure>

          <div>
            <p className="eyebrow rounded-full bg-white px-3.5 py-1.5 text-rose-600 shadow-soft ring-1 ring-rose-100">
              <span className="h-2 w-2 rounded-full bg-rose-500" aria-hidden="true" />
              Free printable {label('format', w.format).toLowerCase()}
            </p>
            <h1 id="ws-title" className="heading-1 mt-4 lg:!text-[40px]">{w.title}</h1>
            <p className="lead mt-4">{w.summary}</p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {downloads.map((d, i) => (
                <a
                  key={d.mode}
                  href={fileUrl(out.files[d.mode].file)}
                  download
                  className={i === 0 ? 'btn-primary justify-center' : 'btn-secondary justify-center'}
                >
                  <Icon name="download" className="h-5 w-5" />
                  <span>
                    {d.label}
                    <span className="sr-only">, </span>
                    <span className="ml-1.5 text-sm font-semibold opacity-80">{formatBytes(out.files[d.mode].bytes)}</span>
                  </span>
                </a>
              ))}
            </div>
            <p className="mt-3 text-sm text-slate-500">
              {pagesLabel}, US Letter. Free for home and classroom use. Print at 100% or &ldquo;actual size&rdquo;.
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 rounded-2xl border border-slate-100 bg-white p-5 shadow-soft sm:grid-cols-3">
              {facts.map(([k, v]) => (
                <div key={k} className="min-w-0">
                  <dt className="text-xs font-extrabold uppercase tracking-wider text-slate-400">{k}</dt>
                  <dd className="mt-0.5 font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            {changeNotes(w).length ? (
              <div className="mt-4 rounded-2xl border border-slate-100 bg-white p-4 text-sm text-slate-600">
                <p className="font-bold text-ink">Version {w.version}: updated</p>
                <ul className="mt-1 space-y-1">
                  {changeNotes(w).map((c) => (
                    <li key={c.version}>
                      <time dateTime={c.date}>{new Date(`${c.date}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</time>: {c.note}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section border-t border-slate-100 bg-slate-50/60" aria-labelledby="learn-heading">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="max-w-3xl">
            <h2 id="learn-heading" className="heading-2">What children practice</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{w.content.objective}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {w.objectives.map((o) => (
                <li key={o} className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-slate-700 ring-1 ring-slate-200">
                  {label('objective', o)}
                </li>
              ))}
            </ul>

            <h2 className="heading-3 mt-10 !text-xl">How to use this worksheet</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-6 leading-relaxed text-slate-600 marker:font-bold marker:text-slate-400">
              {w.content.instructions.map((s) => <li key={s}>{s}</li>)}
            </ol>

            <h2 className="heading-3 mt-10 !text-xl">Tips for parents and teachers</h2>
            <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-600 marker:text-slate-400">
              {w.content.tips.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>

          <aside className="space-y-4" aria-label="Make your own">
            <div className="card">
              <h2 className="heading-3">Make your own version</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Open this worksheet in the free {tool.shortTitle} maker. It starts with the settings of the printable{corrected ? ', drawn with our latest corrections' : ''}. Then you can choose{' '}
                {CUSTOMIZE[tool.id]}, a theme and a level. It runs in your browser.
              </p>
              <Link href={`/teacher-tools/${tool.slug}#worksheet=${w.id}`} className="text-link mt-3 inline-block text-sm">
                Customize this worksheet
              </Link>
            </div>
            <div className="card">
              <h2 className="heading-3">More worksheets</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Browse every free printable by skill, age and theme.</p>
              <Link href="/worksheets" className="text-link mt-3 inline-block text-sm">All printable worksheets</Link>
            </div>
          </aside>
        </div>
      </section>

      {related.length ? (
        <section className="section" aria-labelledby="related-heading">
          <div className="shell">
            <h2 id="related-heading" className="heading-2">Related worksheets</h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.id}>
                  <Link href={`/worksheets/${r.slug}`} className="group card flex h-full gap-4 transition hover:-translate-y-0.5 hover:shadow-lift">
                    {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP; avoids paid image optimization */}
                    <img
                      src={fileUrl(r.output.preview.file)}
                      width={r.output.preview.width}
                      height={r.output.preview.height}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-20 flex-none self-start rounded-md shadow-soft"
                    />
                    <span>
                      <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-400">{ageRangeLabel(r)}</span>
                      <span className="mt-1 block font-extrabold text-ink group-hover:text-brand-blue-dark">{r.title}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {games.length ? (
        <section className={`section ${related.length ? 'border-t border-slate-100' : ''}`} aria-labelledby="games-heading">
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
      <ColorAndDraw items={creativePair(`${w.title} ${w.summary}`, w.slug)} />
    </>
  )
}
