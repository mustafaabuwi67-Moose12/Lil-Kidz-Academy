import Link from 'next/link'
import { notFound } from 'next/navigation'
import CreativeGallery from '@/components/creative/CreativeGallery'
import { Data, Eyebrow, GrownUpBook, PreviewBanner } from '@/components/creative/Parts'
import Picture from '@/components/creative/Picture'
import { categoryFilters, isOpen, openCategories, resources, toCard } from '@/lib/creative/library'
import { breadcrumbData, collectionData, creativeMetadata } from '@/lib/creative/seo'
import { visibleBooks } from '@/lib/products'

const copy = {
  title: 'Learn to Draw: Easy Drawing for Kids, Step by Step',
  path: '/learn-to-draw',
  description: 'Easy drawing lessons for young children: one short instruction and one clear picture for every step, plus a free trace-and-draw practice sheet.',
}

export const metadata = creativeMetadata(copy)

export default function LearnToDraw() {
  if (!isOpen('lessons')) notFound()
  const list = resources('lessons')
  const hero = list[0]
  const n = hero.steps.length
  const strip = [hero.steps[0].image, hero.steps[Math.ceil(n / 3)].image, hero.steps[n - 2].image, hero.images.finished]
  const categories = openCategories('lessons')
  return (
    <>
      <PreviewBanner section="lessons" />
      <Data items={[collectionData({ name: 'Learn to Draw', description: copy.description, path: copy.path, list }), breadcrumbData([{ name: 'Home', path: '/' }, { name: 'Learn to Draw', path: copy.path }])]} />

      <section className="relative overflow-hidden bg-gradient-to-b from-violet-100 via-violet-50 to-white">
        <div className="absolute -left-16 -top-20 h-52 w-52 rounded-full bg-sunshine/60" aria-hidden="true" />
        <div className="shell relative grid items-center gap-7 pb-6 pt-8 sm:pt-12 lg:grid-cols-2 lg:gap-10 lg:pb-10">
          <div>
            <Eyebrow>Free drawing lessons</Eyebrow>
            <h1 className="heading-1 mt-4">Learn to draw, one easy step at a time</h1>
            <p className="lead mt-3 max-w-xl">Start with one shape. Add a little more. Suddenly there is somebody smiling back at you.</p>
          </div>
          <Link href={hero.path} className="group grid grid-cols-4 gap-2 sm:gap-3 lg:grid-cols-2">
            <span className="sr-only">{hero.title}</span>
            {strip.map((i) => (
              <span key={i.src} aria-hidden="true" className="relative block overflow-hidden rounded-2xl bg-white shadow-lift transition group-hover:-translate-y-0.5">
                <Picture image={i} alt="" sizes="(min-width: 1024px) 260px, 24vw" priority className="w-full lg:mx-auto lg:w-[82%]" />
              </span>
            ))}
          </Link>
        </div>
      </section>

      <section className="section !pt-4" aria-labelledby="all-heading">
        <div className="shell">
          <h2 id="all-heading" className="sr-only">All drawing lessons</h2>
          <CreativeGallery cards={list.map(toCard)} filters={categoryFilters(list)} noun="lessons" searchHint="What shall we draw?" />
          {categories.length ? (
            <p className="mt-8 font-bold text-slate-600">
              Collections:{' '}
              {categories.map((c, i) => (
                <span key={c.id}>
                  {i ? ', ' : ''}
                  <Link href={`/learn-to-draw/${c.id}`} className="text-link">{c.pages.lessons.title}</Link>
                </span>
              ))}
            </p>
          ) : null}
        </div>
      </section>

      <section className="section border-t border-slate-100 bg-sky-50/70" aria-labelledby="how-heading">
        <div className="shell">
          <h2 id="how-heading" className="heading-2">How a lesson works</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {[
              ['Look, then draw', 'Every step has its own picture. Look at what is new, draw it lightly and only then move on. There is no timer.'],
              ['Trace if you like', 'Print the practice sheet to keep the steps on the table. Most have a dotted drawing to trace, and all have an empty box.'],
              ['Keep the first one', 'Write the date on the back. The first drawing next to the fifth shows progress better than any words.'],
            ].map(([t, d]) => (
              <div key={t}>
                <h3 className="heading-3 !text-xl">{t}</h3>
                <p className="mt-1.5 leading-relaxed text-slate-600">{d}</p>
              </div>
            ))}
          </div>
          {isOpen('coloring') ? <Link href="/coloring-pages" className="btn-secondary mt-8">Color a ready-made picture instead</Link> : null}
        </div>
      </section>

      <GrownUpBook book={visibleBooks.find((b) => b.id === 'rain-rain-mega-activity-book') || visibleBooks[0]} />
    </>
  )
}
