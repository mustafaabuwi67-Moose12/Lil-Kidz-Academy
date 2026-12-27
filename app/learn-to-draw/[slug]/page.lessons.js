import Link from 'next/link'
import { notFound } from 'next/navigation'
import BigSteps from '@/components/creative/BigSteps'
import CategoryPage from '@/components/creative/CategoryPage'
import { Breadcrumbs, Data, Eyebrow, GrownUpBook, KeepPlaying, PaperButtons, PreviewBanner } from '@/components/creative/Parts'
import Picture, { SampleMark } from '@/components/creative/Picture'
import ResourceCard, { cardGrid } from '@/components/creative/ResourceCard'
import Icon from '@/components/Icon'
import { ageLabel, getCategory, getResource, openCategories, relatedTo, resources, toCard } from '@/lib/creative/library'
import { creativeMetadata, resourceData } from '@/lib/creative/seo'

/** One page per lesson and per open category; any other address is a 404. */
export const dynamicParams = false

export const generateStaticParams = () => [...resources('lessons').map((r) => r.slug), ...openCategories('lessons').map((c) => c.id)].map((slug) => ({ slug }))

export function generateMetadata({ params }) {
  const category = getCategory('lessons', params.slug)
  if (category) return creativeMetadata({ title: category.pages.lessons.seoTitle, description: category.pages.lessons.seoDescription, path: `/learn-to-draw/${category.id}` })
  const r = getResource('lessons', params.slug)
  return r ? creativeMetadata({ title: r.seoTitle, description: r.seoDescription, path: r.path, image: r.images.share }) : {}
}

const slim = (i) => ({ src: i.src, width: i.width, height: i.height, alt: i.alt })

export default function LessonPage({ params }) {
  const category = getCategory('lessons', params.slug)
  if (category) return <CategoryPage section="lessons" category={category} />
  const r = getResource('lessons', params.slug)
  if (!r) notFound()
  const related = relatedTo(r)
  const page = related.partner

  return (
    <>
      <PreviewBanner section="lessons" />
      <Data items={[resourceData(r)]} />
      <Breadcrumbs trail={[{ name: 'Learn to Draw', path: '/learn-to-draw' }, { name: r.title, path: r.path }]} />

      <section className="pb-10 pt-4 sm:pb-12" aria-labelledby="page-title">
        <div className="shell grid items-center gap-7 lg:grid-cols-[minmax(0,460px)_1fr] lg:gap-12">
          <figure className="relative rounded-[28px] bg-violet-100 p-3 sm:p-6">
            <Picture image={r.images.finished} sizes="(min-width: 1024px) 412px, 92vw" priority className="mx-auto w-full max-w-md rounded-2xl bg-white shadow-lift" />
            <SampleMark show={r.sample} draft={r.preview} className="absolute left-5 top-5 sm:left-8 sm:top-8" />
          </figure>
          <div>
            <Eyebrow>{r.steps.length} easy steps</Eyebrow>
            <h1 id="page-title" className="heading-1 mt-4">{r.title}</h1>
            <p className="lead mt-3">{r.summary}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <BigSteps title={r.title} steps={r.steps.map((s) => ({ ...slim(s.image), text: s.text }))} finished={{ ...slim(r.images.finished), text: 'Now color it any way you like.' }} />
              <a href="#practice" className="btn-secondary !min-h-[52px] !text-base">
                <Icon name="printer" className="h-5 w-5" />
                Practice sheet
              </a>
            </div>
            <p className="mt-5 text-[15px] font-semibold text-slate-600">
              <span className="font-extrabold text-ink">You need: </span>
              {r.supplies.join(', ').toLowerCase()}. {ageLabel(r)}.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-sky-50/70" aria-labelledby="steps-heading">
        <div className="shell">
          <h2 id="steps-heading" className="heading-2">Step by step</h2>
          <p className="lead mt-2 max-w-3xl">{r.intro}</p>
          {r.newLinesInBlue ? <p className="mt-3 font-bold text-brand-blue-dark">The new lines in each step are blue.</p> : null}
          <ol className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {r.steps.map((s, i) => (
              <li key={s.text} className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-slate-100">
                <Picture image={s.image} sizes="(min-width: 1024px) 370px, (min-width: 640px) 46vw, 92vw" className="w-full" />
                <div className="flex flex-1 items-start gap-3 border-t border-slate-100 p-4 sm:p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-blue font-fredoka text-xl font-semibold text-white" aria-hidden="true">{i + 1}</span>
                  <p className="text-lg font-semibold leading-snug text-ink">
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex gap-4 rounded-3xl bg-amber-100 p-5 sm:p-6">
            <Icon name="bulb" className="mt-0.5 h-8 w-8 shrink-0 text-amber-700" />
            <div>
              <h3 className="heading-3">Oops! {r.mistake.problem}</h3>
              <p className="mt-1 leading-relaxed text-slate-700">{r.mistake.fix}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="practice" className="section" aria-labelledby="practice-heading">
        <div className="shell grid items-center gap-8 md:grid-cols-[300px_1fr] lg:gap-14">
          <Picture image={r.images.sheet} sizes="(min-width: 768px) 300px, 260px" className="mx-auto w-[260px] rounded-xl shadow-lift ring-1 ring-slate-100 md:w-full" />
          <div>
            <h2 id="practice-heading" className="heading-2">Print the practice sheet</h2>
            <p className="lead mt-3 max-w-xl">{r.images.sheet.alt.replace(/^Practice sheet: /, 'On one page: ')}.</p>
            <div className="mt-5 max-w-lg">
              <PaperButtons letter={r.files.sheetLetter} a4={r.files.sheetA4} what="practice sheet" />
            </div>
            <div className="mt-7 max-w-xl border-t border-slate-200 pt-5">
              <h3 className="heading-3">For grown-ups: what it practices</h3>
              <p className="mt-1.5 leading-relaxed text-slate-600">{r.skillNote}</p>
            </div>
          </div>
        </div>
      </section>

      {page ? (
        <section aria-labelledby="color-heading">
          <div className="shell">
            <Link href={page.path} className="group flex items-center gap-5 rounded-[28px] bg-rose-100 p-5 transition hover:shadow-lift sm:gap-8 sm:p-8">
              <span className="block w-28 shrink-0 overflow-hidden rounded-xl bg-white shadow-soft sm:w-40">
                <Picture image={page.images.line} alt="" sizes="160px" className="w-full" />
              </span>
              <span>
                <span id="color-heading" role="heading" aria-level={2} className="heading-2 block">{page.title}</span>
                <span className="mt-1 block text-slate-700">{page.summary}</span>
                <span className="btn-primary mt-4">
                  Color this one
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
            <h2 id="siblings-heading" className="heading-2">What to draw next</h2>
            <ul className={`mt-6 ${cardGrid}`}>
              {related.siblings.map((s, i) => (
                <li key={s.slug} className={i === 3 ? 'md:hidden lg:block' : ''}>
                  <ResourceCard card={toCard(s)} index={i + 2} />
                </li>
              ))}
            </ul>
            <Link href="/learn-to-draw" className="btn-secondary mt-6">All drawing lessons</Link>
          </div>
        </section>
      ) : null}

      <KeepPlaying related={related} subject={r.subject} />
      <GrownUpBook book={related.book} />
    </>
  )
}
