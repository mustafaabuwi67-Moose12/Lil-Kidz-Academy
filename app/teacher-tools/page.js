import Link from 'next/link'
import Icon from '@/components/Icon'
import PageHero from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'
import { toolCategories, tools } from '@/lib/teacher-tools/registry'
import { jsonLd } from '@/lib/teacher-tools/seo-content'
import { ageRangeLabel, fileUrl, publishedWorksheets } from '@/lib/worksheets/library'

export const metadata = pageMetadata({
  title: 'Free Teacher Tools & Printable Worksheet Makers',
  path: '/teacher-tools',
  description:
    'Free printable worksheet makers for preschool, pre-K and kindergarten from Little Kidz Academy: alphabet and name tracing, phonics, counting and flashcards. Made in your browser, no sign-up.',
})

const promises = [
  { icon: 'lock', title: 'Private by design', text: 'Worksheets are made in your browser. What you choose or type is not sent to us.' },
  { icon: 'pencil', title: 'Real classroom handwriting', text: 'US ball-and-stick letters with stroke order, arrows and start dots.' },
  { icon: 'printer', title: 'Print-perfect PDFs', text: 'US Letter or A4, color or black and white, with nothing cut off.' },
  { icon: 'heart', title: 'Free, no sign-up', text: 'Free for home and classroom use. No accounts and no email needed.' },
]

const accent = {
  handwriting: 'bg-sky-50 text-brand-blue-dark',
  phonics: 'bg-rose-50 text-rose-600',
  math: 'bg-amber-50 text-amber-700',
  classroom: 'bg-emerald-50 text-emerald-700',
}

export default function TeacherToolsPage() {
  const structured = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Teacher Tools',
    url: `${site.domain}/teacher-tools`,
    description: 'Free printable worksheet makers for early learners.',
    publisher: { '@type': 'Organization', name: site.name, url: site.domain },
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />
      <PageHero eyebrow="Teacher Tools" title="Printable worksheets, made your way">
        <p>
          Free worksheet makers for parents, teachers, preschools and early elementary classrooms. Pick the skill, the age and a
          theme, then download a print-ready PDF in seconds.
        </p>
      </PageHero>

      <section className="section !pb-0" aria-label="Why Teacher Tools">
        <div className="shell">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p) => (
              <li key={p.title} className="flex gap-3 rounded-2xl bg-slate-50 p-5">
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-white text-brand-blue-dark shadow-soft">
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-extrabold text-ink">{p.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate-600">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="tools-heading">
        <div className="shell">
          <SectionHeading id="tools-heading" eyebrow="Worksheet makers" title="Choose a tool" color="sky" />
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => {
              const live = tool.status === 'live'
              const category = toolCategories.find((c) => c.id === tool.category)
              const body = (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${accent[tool.category]}`}>
                      <Icon name={tool.icon} className="h-5 w-5" />
                    </span>
                    {live ? (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">Free</span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Coming soon</span>
                    )}
                  </div>
                  <h3 className="heading-3 mt-4 !text-xl">{tool.title}</h3>
                  <p className="mt-1 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    {category?.label} · {tool.ages}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{tool.summary}</p>
                  {live ? (
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-blue-dark">
                      Make a worksheet
                      <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  ) : null}
                </>
              )
              return (
                <li key={tool.id}>
                  {live ? (
                    <Link href={`/teacher-tools/${tool.slug}`} className="group card block h-full transition hover:-translate-y-0.5 hover:shadow-lift">
                      {body}
                    </Link>
                  ) : (
                    <div className="card h-full opacity-80">{body}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {publishedWorksheets.length ? (
        <section className="section !pt-0" aria-labelledby="ready-heading">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading id="ready-heading" eyebrow="No setup needed" title="Ready-to-print worksheets" color="rose" />
              <Link href="/worksheets" className="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-blue-dark hover:underline">
                See all {publishedWorksheets.length} worksheets
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-6 sm:grid-cols-3">
              {publishedWorksheets.slice(0, 3).map((w) => (
                <li key={w.id}>
                  <Link href={`/worksheets/${w.slug}`} className="group card flex h-full gap-4 transition hover:-translate-y-0.5 hover:shadow-lift">
                    {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP; avoids paid image optimization */}
                    <img
                      src={fileUrl(w.output.preview.file)}
                      width={w.output.preview.width}
                      height={w.output.preview.height}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-20 flex-none self-start rounded-md shadow-soft"
                    />
                    <span>
                      <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-400">{ageRangeLabel(w)}</span>
                      <span className="mt-1 block font-extrabold text-ink group-hover:text-brand-blue-dark">{w.title}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section border-t border-slate-100 bg-slate-50/60" aria-labelledby="how-heading">
        <div className="shell">
          <SectionHeading id="how-heading" eyebrow="How it works" title="Three steps to a ready-to-print worksheet" color="emerald" />
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ['Choose', 'Pick a tool, the age group, letters or numbers, and a theme your learners will love.'],
              ['Preview', 'See every page update as you change the settings, exactly as it will print.'],
              ['Print or download', 'Print straight away or save a PDF for US Letter or A4 paper, in color or black and white.'],
            ].map(([title, text], i) => (
              <li key={title} className="card">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sunshine font-fredoka text-lg font-semibold text-ink">{i + 1}</span>
                <h3 className="heading-3 mt-3">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-slate-600">
            Worksheets are free for home and classroom use. Please do not sell them or redistribute them commercially. Looking for
            more hands-on learning? Explore our <Link href="/learning-resources" className="text-link">books and activities</Link> and{' '}
            <Link href="/games" className="text-link">free learning games</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
