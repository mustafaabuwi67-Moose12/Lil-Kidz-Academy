import Image from 'next/image'
import Icon from '@/components/Icon'
import { amazonRel } from '@/lib/products'

/** The book's published KDP front cover (books without a cover are never listed). */
export function BookCover({ book, sizes, className = '' }) {
  return (
    <span className={`relative block aspect-[17/22] overflow-hidden rounded-md bg-white shadow-lift ring-1 ring-black/5 ${className}`}>
      <Image src={book.image} alt={`Front cover of ${book.title}`} fill sizes={sizes} className="object-cover" />
    </span>
  )
}

function AmazonLabel({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 shadow-soft ring-1 ring-emerald-100 ${className}`}>
      <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
      Available on Amazon
    </span>
  )
}

/**
 * Catalog card for the Books & Activities page (see lib/products.js).
 * Amazon links open in a new tab and carry data attributes for the
 * (disabled) product_click analytics event.
 */
export default function BookCard({ book }) {
  return (
    <article className="flex h-full overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft sm:flex-col">
      <div className="relative flex w-32 shrink-0 items-start justify-center bg-gradient-to-br from-sky-50 via-white to-amber-50 p-3 sm:aspect-[4/3] sm:w-full sm:items-center sm:p-0">
        <BookCover
          book={book}
          sizes="(min-width: 1200px) 180px, (min-width: 640px) 22vw, 104px"
          className="w-full sm:w-[44%]"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <p className="eyebrow text-rose-600">{book.category}</p>
        <h3 className="mt-1.5 font-fredoka text-lg font-semibold leading-snug text-ink sm:min-h-[3.1rem]">{book.title}</h3>
        <p className="mt-0.5 text-xs font-bold text-slate-500">By Little Kidz Academy</p>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 sm:text-[15px]">{book.description}</p>
        <AmazonLabel className="mt-3 self-start" />
        <a
          href={book.amazonUrl}
          target="_blank"
          rel={amazonRel(book)}
          data-analytics="product"
          data-analytics-id={book.id}
          className="btn-primary mt-3 w-full !px-3"
        >
          View on Amazon
          <Icon name="external" className="h-4 w-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </article>
  )
}
