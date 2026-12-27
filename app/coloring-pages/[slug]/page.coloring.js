import Link from 'next/link'
import { notFound } from 'next/navigation'
import CategoryPage from '@/components/creative/CategoryPage'
import { Breadcrumbs, Data, Eyebrow, GrownUpBook, KeepPlaying, PaperButtons, PreviewBanner } from '@/components/creative/Parts'
import Picture, { SampleMark } from '@/components/creative/Picture'
import ResourceCard, { cardGrid } from '@/components/creative/ResourceCard'
import Icon from '@/components/Icon'
import { ageLabel, getCategory, getResource, openCategories, relatedTo, resources, toCard } from '@/lib/creative/library'
import { creativeMetadata, resourceData } from '@/lib/creative/seo'

/** One page per coloring page and per open category; any other address is a 404. */
export const dynamicParams = false

export const generateStaticParams = () => [...resources('coloring').map((r) => r.slug), ...openCategories('coloring').map((c) => c.id)].map((slug) => ({ slug }))

export function generateMetadata({ params }) {
  const category = getCategory('coloring', params.slug)
  if (category) return creativeMetadata({ title: category.pages.coloring.seoTitle, description: category.pages.coloring.seoDescription, path: `/coloring-pages/${category.id}` })
  const r = getResource('coloring', params.slug)
  return r ? creativeMetadata({ title: r.seoTitle, description: r.seoDescription, path: r.path, image: r.images.share }) : {}
}

/** Light colors need an outline to be visible on white. */
function Crayon({ color }) {
  return (
    <svg viewBox="0 0 20 60" className="h-12 w-4" aria-hidden="true">
      <path d="M6 14 9 3h2l3 11z" fill={color} stroke="#1B2559" strokeWidth="1.3" strokeLinejoin="round" />
      <rect x="3" y="14" width="14" height="43" rx="2.5" fill={color} stroke="#1B2559" strokeWidth="1.3" />
      <path d="M3 22h14M3 49h14" stroke="#1B2559" strokeWidth="1.3" />
    </svg>
  )
}

export default function ColoringPage({ params }) {
  const category = getCategory('coloring', params.slug)
  if (category) return <CategoryPage section="coloring" category={category} />
  const r = getResource('coloring', params.slug)
  if (!r) notFound()
  const related = relatedTo(r)
  const lesson = related.partner

  return (
    <>
      <PreviewBanner section="coloring" />
      <Data items={[resourceData(r)]} />
      <Breadcrumbs trail={[{ name: 'Coloring Pages', path: '/coloring-pages' }, { name: r.title, path: r.path }]} />

      <section className="pb-12 pt-4 sm:pb-14" aria-labelledby="page-title">
        <div className="shell grid items-start gap-7 lg:grid-cols-[minmax(0,560px)_1fr] lg:gap-12">
          <figure className="relative rounded-[28px] bg-sky-100 p-3 sm:p-6">
            <Picture image={r.images.line} sizes="(min-width: 1024px) 512px, (min-width: 640px) 90vw, 92vw" priority className="w-full rounded-2xl bg-white shadow-lift" />
            <SampleMark show={r.sample} draft={r.preview} className="absolute left-5 top-5 sm:left-8 sm:top-8" />
          </figure>

          <div>
            <Eyebrow>Free coloring page</Eyebrow>
            <h1 id="page-title" className="heading-1 mt-4 lg:!text-[42px]">{r.title}</h1>
            <p className="lead mt-3">{r.summary}</p>
            <div className="mt-6">
              <PaperButtons letter={r.files.letter} a4={r.files.a4} what="coloring page" />
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-600">{ageLabel(r)}. One page, black lines. Free for home and classroom use.</p>

            {r.images.color || r.colorIdeas?.length ? (
              <div className="mt-8 flex gap-5 rounded-3xl bg-amber-50 p-4 sm:p-5">
                {r.images.color ? <Picture image={r.images.color} sizes="150px" priority={false} className="w-28 shrink-0 self-start rounded-xl shadow-soft sm:w-36" /> : null}
                <div className="min-w-0">
                  <h2 className="heading-3">Color ideas</h2>
                  <ul className="mt-2 space-y-3">
                    {(r.colorIdeas || []).map((c) => (
                      <li key={c.name}>
                        <p className="text-sm font-bold text-slate-700">{c.name}</p>
                        <span className="mt-1 flex gap-1.5">{c.colors.map((x) => <Crayon key={x} color={x} />)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section bg-emerald-50/70" aria-labelledby="about-heading">
        <div className="shell grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 id="about-heading" className="heading-2">In this picture</h2>
            <p className="lead mt-3">{r.intro}</p>
            <div className="mt-6 border-t border-emerald-200 pt-5">
              <h3 className="heading-3">For grown-ups: what it practices</h3>
              <p className="mt-1.5 leading-relaxed text-slate-600">{r.skillNote}</p>
            </div>
          </div>
          {r.facts?.length ? (
            <div>
              <h2 className="heading-2">Did you know?</h2>
              <ul className="mt-4 space-y-4">
                {r.facts.map((f) => (
                  <li key={f} className="flex gap-3 text-[17px] leading-relaxed text-slate-700">
                    <Icon name="star" className="mt-1 h-5 w-5 shrink-0 fill-sunshine text-amber-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {lesson ? (
        <section className="section !pb-0" aria-labelledby="draw-heading">
          <div className="shell">
            <Link href={lesson.path} className="group flex flex-col items-center gap-6 rounded-[28px] bg-violet-100 p-6 transition hover:shadow-lift sm:flex-row sm:p-8">
              <span className="flex w-full max-w-md shrink-0 gap-2 sm:w-1/2">
                {[lesson.steps[0].image, lesson.steps[Math.floor(lesson.steps.length / 2)].image, lesson.images.finished].map((i) => (
                  <Picture key={i.src} image={i} alt="" sizes="140px" className="w-1/3 min-w-0 rounded-xl bg-white" />
                ))}
              </span>
              <span>
                <span id="draw-heading" role="heading" aria-level={2} className="heading-2 block">{lesson.title}</span>
                <span className="mt-1 block text-slate-700">Done coloring? Draw one yourself in {lesson.steps.length} steps.</span>
                <span className="btn-primary mt-4">
                  Start drawing
                  <Icon name="arrowRight" className="h-5 w-5" />
                </span>
              </span>
            </Link>
          </div>
        </section>
      ) : null}

      {related.siblings.length ? (
        <section className="section" aria-labelledby="siblings-heading">
          <div className="shell">
            <h2 id="siblings-heading" className="heading-2">More pages to color</h2>
            <ul className={`mt-6 ${cardGrid}`}>
              {related.siblings.map((s, i) => (
                <li key={s.slug} className={i === 3 ? 'md:hidden lg:block' : ''}>
                  <ResourceCard card={toCard(s)} index={i + 1} />
                </li>
              ))}
            </ul>
            <Link href="/coloring-pages" className="btn-secondary mt-6">All coloring pages</Link>
          </div>
        </section>
      ) : null}

      <KeepPlaying related={related} subject={r.subject} />
      <GrownUpBook book={related.book} />
    </>
  )
}
