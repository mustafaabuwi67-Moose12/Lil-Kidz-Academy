import Link from 'next/link'

/** Ready-to-print worksheets as picture cards. `cards` come from toCard() in lib/worksheets/library.js. */
export default function WorksheetCards({ cards, className = 'grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4' }) {
  return (
    <ul className={className}>
      {cards.map((c) => (
        <li key={c.id}>
          <Link href={`/worksheets/${c.slug}`} className="group flex h-full flex-col rounded-3xl bg-sky-50 p-2 transition hover:-translate-y-1 hover:shadow-lift sm:p-3">
            <span className="block aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-soft">
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP; avoids paid image optimization */}
              <img src={c.preview.src} width={c.preview.width} height={c.preview.height} alt={`Preview of the worksheet ${c.title}`} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
            </span>
            <span className="flex flex-1 flex-col px-1.5 pb-1.5 pt-3">
              <span className="font-fredoka text-[15px] font-semibold leading-snug text-ink group-hover:text-brand-blue-dark sm:text-lg">{c.title}</span>
              <span className="mt-0.5 text-xs font-bold text-slate-600 sm:text-sm">{c.ages} · {c.subject}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
