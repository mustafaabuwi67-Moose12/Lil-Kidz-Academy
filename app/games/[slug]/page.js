import Link from 'next/link'
import { notFound } from 'next/navigation'
import CategoryIcon from '@/components/CategoryIcon'
import Icon from '@/components/Icon'
import ColorAndDraw from '@/components/creative/ColorAndDraw'
import GameCard from '@/components/games/GameCard'
import GamePlayer from '@/components/games/GamePlayer'
import { getGame, getGameCategory, pageGames, relatedGames, toCardGame, toPlayerGame } from '@/lib/gameCatalog'
import { creativePair } from '@/lib/creative/library'
import { GAME_SEARCH } from '@/lib/gameSeo'
import { gameSearchText, makerForGame, worksheetsForGame } from '@/lib/links'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'
import { liveTools } from '@/lib/teacher-tools/registry'
import { jsonLd } from '@/lib/teacher-tools/seo-content'
import { publishedWorksheets, toCard } from '@/lib/worksheets/library'
import WorksheetCards from '@/components/worksheets/WorksheetCards'

/**
 * One static page per game in lib/games.js that passed its checks: published
 * games, plus drafts in `npm run dev`. Every other address is a 404.
 */
export const dynamicParams = false

export function generateStaticParams() {
  return pageGames.map((game) => ({ slug: game.slug }))
}

export function generateMetadata({ params }) {
  const game = getGame(params.slug)
  if (!game) return {}
  const category = getGameCategory(game.category)
  const meta = pageMetadata({
    title: `${game.title}: ${category?.title} Game for Kids`,
    path: `/games/${game.slug}`,
    description: gameSearchText(game, GAME_SEARCH[game.slug]),
    image: { url: game.thumbnail, width: 1200, height: 750, alt: `${game.title} game` },
  })
  if (game.status === 'draft') meta.robots = { index: false, follow: false }
  return meta
}

const controlLabels = {
  touch: { icon: 'touch', label: 'Tap or swipe' },
  mouse: { icon: 'mouse', label: 'Click with a mouse' },
  keyboard: { icon: 'keyboard', label: 'Keyboard keys' },
}

export default function GamePage({ params }) {
  const game = getGame(params.slug)
  if (!game) notFound()
  const category = getGameCategory(game.category)
  const related = relatedGames(game)
  const worksheets = worksheetsForGame(game, publishedWorksheets)
  const maker = worksheets.length < 2 ? makerForGame(game, liveTools) : null
  const url = `${site.domain}/games/${game.slug}`
  // Only facts this page shows. No ratings or prices: we have none.
  const structured = [
    {
      '@context': 'https://schema.org',
      '@type': ['LearningResource', 'Game'],
      '@id': url,
      name: game.title,
      description: gameSearchText(game, GAME_SEARCH[game.slug]),
      url,
      image: `${site.domain}${game.thumbnail}`,
      learningResourceType: 'Learning game',
      typicalAgeRange: game.ageRange.replace(/^Ages /, '').replace('–', '-'),
      teaches: game.learningObjectives,
      about: category?.title,
      isAccessibleForFree: true,
      inLanguage: 'en-US',
      ...(game.publishedDate ? { datePublished: game.publishedDate } : {}),
      audience: { '@type': 'EducationalAudience', educationalRole: ['parent', 'teacher'] },
      publisher: { '@type': 'Organization', name: site.name, url: site.domain },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.domain },
        { '@type': 'ListItem', position: 2, name: 'Kids Games', item: `${site.domain}/games` },
        { '@type': 'ListItem', position: 3, name: game.title, item: url },
      ],
    },
  ]

  return (
    <>
      {structured.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
      ))}
      <section className="border-b border-slate-100 bg-gradient-to-b from-sky-50 to-white">
        <div className="shell py-6 sm:py-8">
          <nav aria-label="Breadcrumb" className="text-sm font-bold text-slate-500">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/games" className="hover:text-ink">Kids Games</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/games?category=${category?.id}`} className="hover:text-ink">{category?.title}</Link>
              </li>
            </ol>
          </nav>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
            <h1 className="heading-1 !text-[30px] sm:!text-[36px]">{game.title}</h1>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-extrabold text-ink shadow-soft">
                <CategoryIcon id={category?.icon} color={category?.color} className="h-6 w-6 !rounded-full [&_svg]:h-3.5 [&_svg]:w-3.5 [&>span]:text-[9px]" />
                {category?.title}
              </span>
              <span className="rounded-full bg-white px-3 py-1.5 text-sm font-extrabold text-ink shadow-soft">{game.ageRange}</span>
              {game.status === 'draft' && (
                <span className="rounded-full bg-amber-100 px-3 py-1.5 text-sm font-extrabold text-amber-900 ring-2 ring-amber-300">
                  Draft (dev preview only)
                </span>
              )}
            </div>
          </div>

          <div className="mx-auto mt-5 max-w-5xl">
            <GamePlayer game={toPlayerGame(game)} />
          </div>
        </div>
      </section>

      <section className="section" aria-label="About this game">
        <div className="shell grid gap-5 lg:grid-cols-3">
          <div className="card">
            <h2 className="flex items-center gap-2 font-fredoka text-xl font-semibold text-ink">
              <Icon name="gamepad" className="h-6 w-6 text-rose-600" />
              How to play
            </h2>
            <p className="mt-3 text-[17px] font-bold leading-relaxed text-ink">{game.howToPlay}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {game.controls.map((control) => (
                <li key={control} className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-slate-700">
                  <Icon name={controlLabels[control]?.icon} className="h-4 w-4" />
                  {controlLabels[control]?.label || control}
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h2 className="flex items-center gap-2 font-fredoka text-xl font-semibold text-ink">
              <Icon name="heart" className="h-6 w-6 text-rose-600" />
              For grown-ups
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{game.parentTips}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              No sign-up, ads or purchases, and nothing your child does in the game is collected or
              sent anywhere.
            </p>
          </div>
          <div className="card">
            <h2 className="flex items-center gap-2 font-fredoka text-xl font-semibold text-ink">
              <Icon name="bulb" className="h-6 w-6 text-rose-600" />
              What children practice
            </h2>
            <ul className="mt-3 space-y-2">
              {game.learningObjectives.map((objective) => (
                <li key={objective} className="flex gap-2 text-base leading-relaxed text-slate-600">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={3} />
                  {objective}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {worksheets.length || maker ? (
        <section className="section !pt-0" aria-labelledby="print-heading">
          <div className="shell">
            <h2 id="print-heading" className="heading-2">Print and practice</h2>
            <p className="lead mt-2 max-w-2xl">Free worksheets that go with this game.</p>
            {worksheets.length ? <WorksheetCards cards={worksheets.map(toCard)} className="mt-6 grid max-w-xl grid-cols-2 gap-3 sm:gap-5" /> : null}
            {maker ? <Link href={`/teacher-tools/${maker.slug}`} className="btn-secondary mt-6">Make your own: {maker.title}</Link> : null}
          </div>
        </section>
      ) : null}

      {related.length > 0 && (
        <section className="section !pt-0" aria-labelledby="related-heading">
          <div className="shell">
            <div className="flex items-end justify-between gap-4">
              <h2 id="related-heading" className="heading-2">More games to try</h2>
              <Link href="/games" className="text-link shrink-0 text-sm">All games</Link>
            </div>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <GameCard game={toCardGame(item)} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <ColorAndDraw items={creativePair(`${game.title} ${game.description}`, game.slug)} />
    </>
  )
}
