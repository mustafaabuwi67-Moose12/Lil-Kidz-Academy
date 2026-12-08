import Image from 'next/image'
import Link from 'next/link'
import CategoryIcon from '@/components/CategoryIcon'
import Icon from '@/components/Icon'

/**
 * Card for one game. `game` comes from toCardGame() in lib/gameCatalog.js, so the
 * card works in server and client components without loading the whole catalog.
 * Shows a Featured badge when `featured` is true, and a Draft badge for drafts,
 * which only appear in `npm run dev`.
 */
export default function GameCard({ game, headingLevel = 'h3', compact = false }) {
  const category = game.categoryInfo
  const Heading = headingLevel
  if (compact) return <CompactGameCard game={game} category={category} Heading={Heading} />
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
      <div className="relative aspect-[16/10] bg-slate-100">
        <Image
          src={game.thumbnail}
          alt=""
          fill
          sizes="(min-width: 1200px) 370px, (min-width: 640px) 45vw, 100vw"
          className="object-cover"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          {game.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-sunshine px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ink shadow-soft">
              <Icon name="star" className="h-3.5 w-3.5 fill-current" />
              Featured
            </span>
          )}
          {game.status === 'draft' && (
            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-900 ring-2 ring-amber-300">
              Draft (dev preview only)
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex min-w-0 items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-600">
            <CategoryIcon id={category?.icon} color={category?.color} className="h-7 w-7 [&_svg]:h-4 [&_svg]:w-4 [&>span]:text-[10px]" />
            <span className="truncate">{category?.title}</span>
          </span>
          <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-extrabold text-slate-700">{game.ageRange}</span>
        </div>
        <Heading className="mt-3 font-fredoka text-xl font-semibold leading-snug text-ink">{game.title}</Heading>
        <p className="mt-1.5 flex-1 text-[15px] leading-relaxed text-slate-600">{game.description}</p>
        <Link
          href={`/games/${game.slug}`}
          className="btn-primary mt-4 w-full after:absolute after:inset-0 after:content-['']"
        >
          <Icon name="play" className="h-4 w-4 fill-current" />
          Play Now
          <span className="sr-only">: {game.title}</span>
        </Link>
      </div>
    </article>
  )
}

/** Small horizontal version for the homepage "Play & Learn" row. */
function CompactGameCard({ game, category, Heading }) {
  return (
    <article className="group relative flex h-full items-center gap-4 rounded-2xl border border-slate-100 bg-white p-3 pr-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
      <div className="relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-xl bg-slate-100">
        <Image src={game.thumbnail} alt="" fill sizes="112px" className="object-cover" />
      </div>
      <div className="min-w-0">
        <p className="eyebrow text-violet-700">
          {category?.title} · {game.ageRange}
        </p>
        <Heading className="mt-1 font-fredoka text-lg font-semibold leading-snug text-ink">{game.title}</Heading>
        <Link
          href={`/games/${game.slug}`}
          className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-extrabold text-rose-600 after:absolute after:inset-0 after:content-[''] group-hover:underline"
        >
          <Icon name="play" className="h-3.5 w-3.5 fill-current" />
          Play Now
          <span className="sr-only">: {game.title}</span>
        </Link>
      </div>
    </article>
  )
}
