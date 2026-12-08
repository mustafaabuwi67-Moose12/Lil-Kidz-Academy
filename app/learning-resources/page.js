import BookCard from '@/components/BookCard'
import Icon from '@/components/Icon'
import PageHero from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import { visibleBooks } from '@/lib/products'
import { pageMetadata } from '@/lib/seo'
import { mailto } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Coloring & Activity Books for Kids',
  path: '/learning-resources',
  description:
    'Explore Little Kidz Academy coloring books and activity books for hands-on, screen-free learning fun, available on Amazon.',
})

const benefits = [
  { icon: 'pencil', title: 'Fine-motor practice', text: 'Coloring, tracing and drawing give little hands a chance to build control and confidence.' },
  { icon: 'eye', title: 'Focus & observation', text: 'Pages that invite children to notice colors, shapes, patterns and details.' },
  { icon: 'users', title: 'Time together', text: 'Activities that are made for sitting side by side, talking and celebrating progress.' },
]

export default function LearningResourcesPage() {
  return (
    <>
      <PageHero eyebrow="Books & Activities" title="Books and activities that make learning hands-on">
        <p>
          Our own Little Kidz Academy coloring and activity books, designed to extend our
          learning themes into creative, screen-free play. Every book is available on Amazon.
        </p>
      </PageHero>

      {/* Why hands-on resources */}
      <section className="section !pb-0" aria-labelledby="benefits-heading">
        <div className="shell">
          <h2 id="benefits-heading" className="sr-only">
            Why hands-on learning resources
          </h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {benefits.map((item) => (
              <li key={item.title} className="flex gap-4 rounded-2xl bg-slate-50 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-rose-600 shadow-soft">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-extrabold text-ink">{item.title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-slate-600">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Book catalog */}
      <section id="books" className="section" aria-labelledby="books-heading">
        <div className="shell">
          <SectionHeading id="books-heading" eyebrow="Our books" title="Coloring & activity books">
            <p>Created and published by Little Kidz Academy. Select a book to see its full details and pricing on Amazon.</p>
          </SectionHeading>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleBooks.map((book) => (
              <li key={book.id}>
                <BookCard book={book} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How purchasing works + bulk inquiries */}
      <section className="section bg-sky-50/70" aria-labelledby="buying-heading">
        <div className="shell grid gap-8 lg:grid-cols-2">
          <div className="card">
            <h2 id="buying-heading" className="font-fredoka text-xl font-semibold text-ink">
              How purchasing works
            </h2>
            <ul className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              <li className="flex gap-3">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" strokeWidth={2.5} />
                &ldquo;View on Amazon&rdquo; opens the book&rsquo;s Amazon page in a new tab.
              </li>
              <li className="flex gap-3">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" strokeWidth={2.5} />
                Orders, payment, shipping and returns are handled by Amazon. This website has no cart or checkout.
              </li>
              <li className="flex gap-3">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" strokeWidth={2.5} />
                Prices, formats and availability are set on Amazon and may change.
              </li>
            </ul>
          </div>
          <div className="card flex flex-col">
            <h2 className="font-fredoka text-xl font-semibold text-ink">Schools, retailers &amp; bulk orders</h2>
            <p className="mt-4 flex-1 text-base leading-relaxed text-slate-600">
              Interested in Little Kidz Academy books for a classroom, library, store or
              program? We&rsquo;d be happy to hear about what you have in mind.
            </p>
            <a href={mailto('Books & Activities Inquiry')} className="btn-primary mt-6 self-start">
              <Icon name="mail" className="h-5 w-5" />
              Email us about books
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
