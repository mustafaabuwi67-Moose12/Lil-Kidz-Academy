import Link from 'next/link'
import CategoryIcon from '@/components/CategoryIcon'
import Icon from '@/components/Icon'
import PageHero from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import GameLibrary from '@/components/games/GameLibrary'
import { categoriesWithGames, draftGames, featuredGames, gameCategories, toCardGame } from '@/lib/gameCatalog'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Kids Games for Toddlers & Preschoolers',
  path: '/games',
  description:
    'Original Little Kidz Academy learning games for toddlers and preschoolers: colors, ABCs, counting, shapes, music and more. No accounts, no ads and no in-game purchases.',
})

const promises = [
  { icon: 'users', title: 'No accounts or sign-ups', text: 'Just press Play. We never ask children for names, ages or emails.' },
  { icon: 'shield', title: 'No ads or purchases', text: 'No advertising, tracking pixels or in-game purchases.' },
  { icon: 'chat', title: 'No chat or messaging', text: 'No chat, messaging or user-generated content.' },
  { icon: 'heart', title: 'Made for playing together', text: 'Simple, gentle games designed for a grown-up nearby.' },
]

export default function GamesPage() {
  // Only the fields cards need are sent to the browser.
  const categories = categoriesWithGames().map(({ games, ...category }) => ({ ...category, games: games.map(toCardGame) }))
  const featured = featuredGames.map(toCardGame)
  const drafts = draftGames.map(toCardGame)
  const hasGames = categories.length > 0 || drafts.length > 0

  return (
    <>
      <PageHero eyebrow="Kids Games" title="Play & learn games for little learners">
        <p>
          Original educational games from Little Kidz Academy for toddlers and preschoolers. Explore
          colors, letters, numbers, shapes, music and more through gentle, playful challenges.
        </p>
      </PageHero>

      {/* Safety promises */}
      <section className="section !pb-0" aria-labelledby="promises-heading">
        <div className="shell">
          <h2 id="promises-heading" className="sr-only">
            Our promises to families
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((item) => (
              <li key={item.title} className="flex gap-3 rounded-2xl bg-slate-50 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-emerald-600 shadow-soft">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-extrabold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {hasGames ? (
        <GameLibrary categories={categories} featured={featured} drafts={drafts} />
      ) : (
        <section className="section" aria-labelledby="coming-heading">
          <div className="shell">
            <SectionHeading id="coming-heading" eyebrow="Coming soon" title="Our first games are on the way">
              <p>
                We&rsquo;re creating original learning games across these themes. They&rsquo;ll
                appear here as each one is finished and tested with little hands in mind.
              </p>
            </SectionHeading>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {gameCategories.map((category) => (
                <li key={category.id} className="flex gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-soft">
                  <CategoryIcon id={category.icon} color={category.color} className="h-11 w-11" />
                  <div>
                    <h3 className="font-fredoka text-lg font-semibold text-ink">{category.title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{category.description}</p>
                  </div>
                </li>
              ))}
              <li className="flex flex-col justify-center rounded-2xl bg-ink p-5 text-white">
                <p className="font-fredoka text-lg font-semibold">While you wait</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">Explore our coloring and activity books.</p>
                <Link href="/learning-resources" className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-sunshine hover:underline">
                  Books &amp; Activities
                  <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
