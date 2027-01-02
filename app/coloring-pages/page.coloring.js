import Link from 'next/link'
import { notFound } from 'next/navigation'
import CreativeGallery from '@/components/creative/CreativeGallery'
import { Data, Eyebrow, GrownUpBook, PreviewBanner } from '@/components/creative/Parts'
import Picture from '@/components/creative/Picture'
import { categoryFilters, isOpen, openCategories, resources, toCard } from '@/lib/creative/library'
import { breadcrumbData, collectionData, creativeMetadata } from '@/lib/creative/seo'
import { visibleBooks } from '@/lib/products'

const copy = {
  title: 'Free Cute Coloring Pages for Kids',
  path: '/coloring-pages',
  description: 'Free printable cute coloring pages for ages 3 to 7 with thick lines and big, friendly pictures. One page each, ready for US Letter or A4. No sign-up.',
}

export const metadata = creativeMetadata(copy)

export default function ColoringPages() {
  if (!isOpen('coloring')) notFound()
  const list = resources('coloring')
  const [front, left, right] = [...list.filter((r) => r.images.color), ...list]
  const categories = openCategories('coloring')
  return (
    <>
      <PreviewBanner section="coloring" />
      <Data items={[collectionData({ name: copy.title, description: copy.description, path: copy.path, list }), breadcrumbData([{ name: 'Home', path: '/' }, { name: 'Coloring Pages', path: copy.path }])]} />

      <section className="relative overflow-hidden bg-gradient-to-b from-sky-100 via-sky-50 to-white">
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-sunshine/60" aria-hidden="true" />
        <div className="shell relative grid items-center gap-6 pb-6 pt-8 sm:pt-12 lg:grid-cols-2 lg:gap-10 lg:pb-10">
          <div>
            <Eyebrow>Free to print</Eyebrow>
            <h1 className="heading-1 mt-4">Coloring pages with room for little hands</h1>
            <p className="lead mt-3 max-w-xl">Big pictures, thick lines and one page at a time. Pick a friend, print it and pass the crayons.</p>
          </div>
          {/* The same picture before and after, with two more behind it */}
          <div className="relative mx-auto h-[215px] w-full max-w-[380px] sm:h-[330px] sm:max-w-[540px]" aria-hidden="true">
            <span className="absolute left-[4%] top-8 block w-[36%] -rotate-6 overflow-hidden rounded-2xl bg-white p-1.5 shadow-lift">
              <Picture image={left.images.line} alt="" sizes="230px" priority className="w-full" />
            </span>
            <span className="absolute right-[4%] top-8 block w-[36%] rotate-6 overflow-hidden rounded-2xl bg-white p-1.5 shadow-lift">
              <Picture image={right.images.line} alt="" sizes="230px" priority className="w-full" />
            </span>
            <span className="absolute left-1/2 top-0 block w-[42%] -translate-x-1/2 overflow-hidden rounded-2xl bg-white p-1.5 shadow-lift">
              <span className="relative block">
                <Picture image={front.images.line} alt="" sizes="230px" priority className="w-full" />
                {front.images.color ? (
                  <span className="absolute inset-0 [clip-path:polygon(0_0,62%_0,38%_100%,0_100%)]">
                    <Picture image={front.images.color} alt="" sizes="200px" priority className="h-full w-full object-cover" />
                  </span>
                ) : null}
              </span>
            </span>
          </div>
        </div>
      </section>

      <section className="section !pt-4" aria-labelledby="all-heading">
        <div className="shell">
          <h2 id="all-heading" className="sr-only">All coloring pages</h2>
          <CreativeGallery cards={list.map(toCard)} filters={categoryFilters(list)} noun="coloring pages" searchHint="Find a picture" />
          {categories.length ? (
            <p className="mt-8 font-bold text-slate-600">
              Collections:{' '}
              {categories.map((c, i) => (
                <span key={c.id}>
                  {i ? ', ' : ''}
                  <Link href={`/coloring-pages/${c.id}`} className="text-link">{c.pages.coloring.title}</Link>
                </span>
              ))}
            </p>
          ) : null}
        </div>
      </section>

      <section className="section border-t border-slate-100 bg-amber-50/60" aria-labelledby="tips-heading">
        <div className="shell grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 id="tips-heading" className="heading-2">Before you print</h2>
            <p className="mt-3 leading-relaxed text-slate-600">Every page is a one-page PDF in black, so it is light on ink. Free for home and classroom use.</p>
          </div>
          <dl className="grid gap-6 sm:grid-cols-2">
            {[
              ['Crayons, pencils or paint?', 'Plain printer paper suits crayons and pencils. For markers or watercolor, use thicker paper and put a sheet underneath.'],
              ['US Letter or A4?', 'US Letter is the usual size in the United States and Canada, A4 almost everywhere else. The picture is the same.'],
              ['Outside the lines is fine', 'Scribbling comes before careful coloring. Praise the color choices and the effort, not only the neat edges.'],
              ['Talk while you color', 'Ask about the picture: what is happening, what comes next, what sound would it make? New words stick when hands are busy.'],
            ].map(([q, a]) => (
              <div key={q}>
                <dt className="heading-3">{q}</dt>
                <dd className="mt-1 leading-relaxed text-slate-600">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
        {isOpen('lessons') ? (
          <div className="shell mt-8">
            <Link href="/learn-to-draw" className="btn-secondary">Draw your own picture to color</Link>
          </div>
        ) : null}
      </section>

      <GrownUpBook book={visibleBooks.find((b) => b.id === 'fruit-dance-coloring-book') || visibleBooks[0]} />
    </>
  )
}
