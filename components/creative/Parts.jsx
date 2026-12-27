import Link from 'next/link'
import { BookCover } from '@/components/BookCard'
import Icon from '@/components/Icon'
import { breadcrumbData } from '@/lib/creative/seo'
import { formatBytes, isPreview, MIN_SECTION, publicCount, SECTIONS } from '@/lib/creative/library'
import { amazonRel } from '@/lib/products'
import { jsonLd } from '@/lib/teacher-tools/seo-content'
import { fileUrl } from '@/lib/worksheets/library'

export function Data({ items }) {
  return items.map((data, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />)
}

/** Says what this is, and what is still missing before the public could see it. */
export function PreviewBanner({ section }) {
  if (!isPreview) return null
  const n = publicCount(section)
  return (
    <div className="border-b-2 border-amber-300 bg-amber-100">
      <p className="shell py-2.5 text-sm font-bold text-amber-950">
        Private preview on this computer. {SECTIONS[section].label}: {n} approved, opens to the public at {MIN_SECTION}.
      </p>
    </div>
  )
}

/** Visible trail and matching structured data. `trail` starts after Home. */
export function Breadcrumbs({ trail }) {
  const full = [{ name: 'Home', path: '/' }, ...trail]
  return (
    <>
      <Data items={[breadcrumbData(full)]} />
      <nav aria-label="Breadcrumb" className="shell pt-5 text-sm font-semibold text-slate-600">
        <ol className="flex flex-wrap items-center gap-x-1.5">
          {full.map((t, i) => (
            <li key={t.path} className="flex items-center gap-1.5">
              {i ? <span aria-hidden="true">/</span> : null}
              {i < full.length - 1 ? (
                <Link href={t.path} className="py-1 hover:text-ink hover:underline">
                  {t.name}
                </Link>
              ) : (
                <span aria-current="page" className="text-ink">
                  {t.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}

export function Eyebrow({ children }) {
  return (
    <p className="eyebrow rounded-full bg-white px-3.5 py-1.5 text-rose-600 shadow-soft ring-1 ring-rose-100">
      <span className="h-2 w-2 rounded-full bg-rose-500" aria-hidden="true" />
      {children}
    </p>
  )
}

/** Two paper sizes, always both. */
export function PaperButtons({ letter, a4, what, primary = true }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {[
        [letter, 'US Letter', primary ? 'btn-primary' : 'btn-secondary'],
        [a4, 'A4', 'btn-secondary'],
      ].map(([file, paper, style]) => (
        <a key={paper} href={file.href} download className={`${style} !min-h-[52px] flex-1 !px-4 !text-base`}>
          <Icon name="printer" className="h-5 w-5" />
          <span className="whitespace-nowrap">
            {paper} <span className="sr-only">{what} </span>PDF
            <span className="ml-1.5 text-sm font-semibold opacity-80">{formatBytes(file.bytes)}</span>
          </span>
        </a>
      ))}
    </div>
  )
}

function SmallCard({ href, kicker, title, cta, children }) {
  return (
    <Link href={href} className="group card flex h-full items-center gap-4 !p-4 transition hover:-translate-y-0.5 hover:shadow-lift">
      <span className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-sky-50">{children}</span>
      <span className="min-w-0">
        <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">{kicker}</span>
        <span className="mt-1 block font-fredoka text-lg font-semibold leading-snug text-ink group-hover:text-brand-blue-dark">{title}</span>
        <span className="mt-1 inline-flex items-center gap-1 text-sm font-extrabold text-brand-blue-dark">
          {cta}
          <Icon name="arrowRight" className="h-4 w-4" />
        </span>
      </span>
    </Link>
  )
}

/** One matching worksheet, game and Teacher Tool. */
export function KeepPlaying({ related, subject }) {
  const { worksheet, game, tool } = related
  if (!worksheet && !game && !tool) return null
  return (
    <section className="section border-t border-slate-100" aria-labelledby="more-heading">
      <div className="shell">
        <h2 id="more-heading" className="heading-2">
          Keep the {subject} fun going
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {worksheet ? (
            <li>
              <SmallCard href={`/worksheets/${worksheet.item.slug}`} kicker={worksheet.reason} title={worksheet.item.title} cta="Free worksheet">
                {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP */}
                <img src={fileUrl(worksheet.item.output.preview.file)} width={worksheet.item.output.preview.width} height={worksheet.item.output.preview.height} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
              </SmallCard>
            </li>
          ) : null}
          {game ? (
            <li>
              <SmallCard href={`/games/${game.item.slug}`} kicker={game.reason} title={game.item.title} cta="Play the game">
                {/* eslint-disable-next-line @next/next/no-img-element -- small thumbnail */}
                <img src={game.item.thumbnail} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </SmallCard>
            </li>
          ) : null}
          {tool ? (
            <li>
              <SmallCard href={`/teacher-tools/${tool.item.slug}`} kicker={tool.reason} title={tool.item.shortTitle} cta="Make a worksheet">
                <Icon name={tool.item.icon} className="h-10 w-10 text-brand-blue" />
              </SmallCard>
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  )
}

/** For adults only, after everything that is free. One book, a plain link. */
export function GrownUpBook({ book }) {
  if (!book) return null
  return (
    <section className="section bg-slate-50" aria-labelledby="book-heading">
      <div className="shell">
        <div className="mx-auto flex max-w-3xl items-center gap-5 sm:gap-8">
          <BookCover book={book} sizes="(min-width: 640px) 160px, 104px" className="w-[104px] shrink-0 self-start sm:w-40" />
          <div className="min-w-0">
            <p className="eyebrow text-slate-600">For parents and teachers</p>
            <h2 id="book-heading" className="mt-1.5 font-fredoka text-xl font-semibold leading-snug text-ink sm:text-2xl">
              Want a whole book of fun?
            </h2>
            <p className="mt-2 font-bold text-ink">{book.title}</p>
            <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{book.description}</p>
            <a href={book.amazonUrl} target="_blank" rel={amazonRel(book)} className="btn-secondary mt-4">
              View on Amazon
              <Icon name="external" className="h-4 w-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
