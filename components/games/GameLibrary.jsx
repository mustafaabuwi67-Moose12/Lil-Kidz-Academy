'use client'

import { useEffect, useState } from 'react'
import CategoryIcon from '@/components/CategoryIcon'
import Icon from '@/components/Icon'
import SectionHeading from '@/components/SectionHeading'
import GameCard from '@/components/games/GameCard'

const ALL = 'all'

function categoryFromUrl(categories) {
  const id = new URLSearchParams(window.location.search).get('category')
  return categories.some((category) => category.id === id) ? id : ALL
}

function GameGrid({ games }) {
  return (
    <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {games.map((game) => (
        <li key={game.slug}>
          <GameCard game={game} />
        </li>
      ))}
    </ul>
  )
}

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 text-sm font-extrabold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
        active ? 'border-ink bg-ink text-white' : 'border-slate-200 bg-white text-ink hover:border-slate-300 hover:shadow-soft'
      }`}
    >
      {children}
    </button>
  )
}

/**
 * The /games library: category filter chips, a Featured row and one section per
 * category. Every game is in the server-rendered HTML, so search engines and
 * visitors without JavaScript see the full list. The chips only filter what's shown.
 * The selected category is kept in the address (?category=<id>) so it can be
 * linked to, for example from a game page's breadcrumb.
 */
export default function GameLibrary({ categories, featured, drafts }) {
  const [active, setActive] = useState(ALL)
  const total = categories.reduce((sum, category) => sum + category.games.length, 0)

  useEffect(() => {
    const sync = () => setActive(categoryFromUrl(categories))
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [categories])

  const select = (id) => {
    setActive(id)
    const url = new URL(window.location.href)
    if (id === ALL) url.searchParams.delete('category')
    else url.searchParams.set('category', id)
    window.history.replaceState(window.history.state, '', url)
  }

  const shown = active === ALL ? categories : categories.filter((category) => category.id === active)
  const shownCount = shown.reduce((sum, category) => sum + category.games.length, 0)

  return (
    <>
      {categories.length > 0 && (
        <div className="shell mt-10">
          <div role="group" aria-label="Filter games by category" className="flex flex-wrap gap-2">
            <Chip active={active === ALL} onClick={() => select(ALL)}>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sunshine text-ink">
                <Icon name="gamepad" className="h-4 w-4" />
              </span>
              All games
              <span className="opacity-70">{total}</span>
            </Chip>
            {categories.map((category) => (
              <Chip key={category.id} active={active === category.id} onClick={() => select(category.id)}>
                <CategoryIcon id={category.icon} color={category.color} className="h-8 w-8 !rounded-full [&_svg]:h-4 [&_svg]:w-4 [&>span]:text-[10px]" />
                {category.title}
                <span className="opacity-70">{category.games.length}</span>
              </Chip>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {active === ALL ? `Showing all ${shownCount} games` : `Showing ${shownCount} ${shown[0]?.title} games`}
          </p>
        </div>
      )}

      {active === ALL && featured.length > 0 && categories.length > 0 && (
        <section className="section !pb-0" aria-labelledby="featured-heading">
          <div className="shell">
            <SectionHeading id="featured-heading" color="amber" eyebrow="Featured" title="Favorite games to start with" />
            <GameGrid games={featured} />
          </div>
        </section>
      )}

      {shown.map((category) => (
        <section key={category.id} id={category.id} className="section !pb-0 scroll-mt-20" aria-labelledby={`${category.id}-heading`}>
          <div className="shell">
            <SectionHeading
              id={`${category.id}-heading`}
              color={category.color}
              eyebrow={`${category.games.length} ${category.games.length === 1 ? 'game' : 'games'}`}
              title={category.title}
            >
              <p>{category.description}</p>
            </SectionHeading>
            <GameGrid games={category.games} />
          </div>
        </section>
      ))}

      {drafts.length > 0 && (
        <section className="section !pb-0" aria-labelledby="drafts-heading">
          <div className="shell">
            <div className="rounded-3xl border-2 border-dashed border-amber-300 bg-amber-50 p-5 sm:p-6">
              <h2 id="drafts-heading" className="font-fredoka text-xl font-semibold text-amber-900">
                Draft games ({drafts.length})
              </h2>
              <p className="mt-1 text-sm text-amber-900">
                Shown only while running <code>npm run dev</code>. Drafts never appear on the live site,
                in related games, on the homepage or in the sitemap.
              </p>
              <GameGrid games={drafts} />
            </div>
          </div>
        </section>
      )}
      <div className="pb-12 sm:pb-14 lg:pb-16" />
    </>
  )
}
