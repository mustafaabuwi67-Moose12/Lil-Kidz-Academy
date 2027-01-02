import Image from 'next/image'
import Link from 'next/link'
import { BookCover } from '@/components/BookCard'
import CategoryIcon from '@/components/CategoryIcon'
import Icon from '@/components/Icon'
import SectionHeading from '@/components/SectionHeading'
import GameCard from '@/components/games/GameCard'
import ResourceCard, { cardGrid } from '@/components/creative/ResourceCard'
import WorksheetCards from '@/components/worksheets/WorksheetCards'
import { SocialStrip } from '@/components/SocialLinks'
import { gameCategories, homepageGames, toCardGame } from '@/lib/gameCatalog'
import { resources, toCard as toCreativeCard } from '@/lib/creative/library'
import { newestMix } from '@/lib/links'
import { publishedWorksheets, toCard } from '@/lib/worksheets/library'
import { amazonRel, featuredBooks } from '@/lib/products'
import { pageMetadata } from '@/lib/seo'
import {
  educationalApproach,
  learningCategories,
  site,
  confirmedSocialUrls,
  visibleSocialLinks,
} from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Little Kidz Academy | Making Learning Fun, One Adventure at a Time',
  absoluteTitle: true,
  path: '/',
  description:
    'Little Kidz Academy makes early learning fun with creative adventures that help little learners explore ABCs, phonics, numbers, colors, shapes and animals.',
})

function organizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${site.domain}/#organization`,
        name: site.name,
        url: site.domain,
        logo: `${site.domain}/images/logo-mark.png`,
        email: site.email,
        slogan: site.tagline,
        description: site.description,
        ...(confirmedSocialUrls.length ? { sameAs: confirmedSocialUrls } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': `${site.domain}/#website`,
        url: site.domain,
        name: site.name,
        publisher: { '@id': `${site.domain}/#organization` },
        inLanguage: 'en-US',
      },
    ],
  }
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

const audienceLinks = [
  { href: '/parents', icon: 'heart', label: 'For parents & caregivers', tone: 'text-rose-600' },
  { href: '/contact#parents-educators', icon: 'cap', label: 'For educators', tone: 'text-brand-blue-dark' },
  { href: '/contact#partnerships', icon: 'briefcase', label: 'Partnerships & licensing', tone: 'text-amber-700' },
]

export default function HomePage() {
  const games = homepageGames(3)
  const worksheets = newestMix(publishedWorksheets).map(toCard)
  // Both lists are empty until their section opens.
  const creative = [...resources('coloring').slice(0, 2), ...resources('lessons').slice(-2)].map(toCreativeCard)
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationJsonLd() }} />

      {/* Hero: brand */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-sunshine/25" />
          <div className="absolute -left-24 bottom-0 h-48 w-48 rounded-full bg-sky-50" />
        </div>
        <div className="shell relative grid items-center gap-8 py-8 sm:py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:py-10">
          <div>
            <p className="eyebrow rounded-full bg-white px-3.5 py-1.5 text-rose-600 shadow-soft ring-1 ring-rose-100">
              <Icon name="sparkle" className="h-4 w-4" />
              Educational entertainment for little learners
            </p>
            <h1 className="heading-1 mt-4">
              Making Learning Fun, <span className="text-brand-blue">One Adventure</span> at a Time!
            </h1>
            <p className="lead mt-4 max-w-xl">
              Little Kidz Academy creates colorful, imaginative learning experiences that help young
              children explore letters, sounds, numbers, colors, shapes and animals, with parents,
              caregivers and educators right alongside them.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/learning-resources" className="btn-primary">
                Explore Books &amp; Activities
                <Icon name="arrowRight" className="h-5 w-5" />
              </Link>
              <Link href="/about" className="btn-secondary">
                About Us
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[500px] lg:mr-0">
            <Image
              src="/images/learning-hero.svg"
              alt="Illustration of ABC blocks, number balloons, a rainbow, crayons, a phonics speech bubble, shapes and a smiling sun."
              width={560}
              height={400}
              priority
              unoptimized
              className="h-auto w-full rounded-[28px] shadow-lift"
            />
          </div>
        </div>
      </section>

      {/* Mission and educational approach */}
      <section className="section" aria-labelledby="mission-heading">
        <div className="shell grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-12">
          <div>
            <SectionHeading id="mission-heading" eyebrow="Our mission" title="Making early learning joyful, meaningful and fun">
              <p>
                Little Kidz Academy is a children&rsquo;s educational and entertainment brand dedicated
                to the earliest years of learning. We help young children fall in love with learning
                through colorful characters, imaginative stories and playful experiences that
                families and educators can enjoy together.
              </p>
            </SectionHeading>
            <Link href="/about" className="text-link mt-5 inline-flex items-center gap-2">
              More about us
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {educationalApproach.map((step, i) => (
              <li key={step.title} className="card !p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink font-fredoka text-base font-semibold text-sunshine">
                  {i + 1}
                </span>
                <h3 className="heading-3 mt-3">{step.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Educational content */}
      <section className="section bg-slate-50/80" aria-labelledby="categories-heading">
        <div className="shell">
          <SectionHeading id="categories-heading" align="center" color="sky" eyebrow="What children explore" title="Our educational content">
            <p>Foundational early-learning themes, brought to life through play and imagination.</p>
          </SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {learningCategories.map((item) => (
              <li key={item.id} className="card flex items-start gap-4 !p-5">
                <CategoryIcon id={item.id} color={item.color} />
                <div>
                  <h3 className="heading-3">{item.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured books (choose them in lib/products.js → featuredBookIds) */}
      {featuredBooks.length > 0 && (
        <section className="section" aria-labelledby="books-heading">
          <div className="shell">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading id="books-heading" eyebrow="Books & activities" title="Explore Our Books">
                <p>
                  Little Kidz Academy coloring and activity books for hands-on, screen-free play,
                  available on Amazon.
                </p>
              </SectionHeading>
              <Link href="/learning-resources" className="btn-secondary shrink-0 self-start lg:self-auto">
                View All Books
                <Icon name="arrowRight" className="h-5 w-5" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {featuredBooks.map((book) => (
                <li key={book.id}>
                  <a
                    href={book.amazonUrl}
                    target="_blank"
                    rel={amazonRel(book)}
                    data-analytics="product"
                    data-analytics-id={book.id}
                    className="group flex h-full items-center gap-4 rounded-2xl border border-slate-100 bg-gradient-to-br from-sky-50 via-white to-amber-50 p-3 pr-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
                  >
                    <BookCover book={book} sizes="88px" className="w-[88px] shrink-0" />
                    <span className="flex min-w-0 flex-col">
                      <span className="eyebrow text-rose-600">{book.category}</span>
                      <span className="mt-1 font-fredoka text-lg font-semibold leading-snug text-ink">{book.title}</span>
                      <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-blue-dark group-hover:underline">
                        View on Amazon
                        <Icon name="external" className="h-4 w-4" strokeWidth={2.2} />
                        <span className="sr-only">(opens in a new tab)</span>
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Play & Learn: published games, or a short "coming soon" intro */}
      {games.length > 0 ? (
        <section className="section !pt-0" aria-labelledby="games-heading">
          <div className="shell">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading id="games-heading" color="violet" eyebrow="Kids games" title="Play & Learn">
                <p>Original learning games for little ones. No sign-ups, no ads and no in-game purchases.</p>
              </SectionHeading>
              <Link href="/games" className="btn-secondary shrink-0 self-start lg:self-auto">
                View All Games
                <Icon name="arrowRight" className="h-5 w-5" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {games.map((game) => (
                <li key={game.slug}>
                  <GameCard game={toCardGame(game)} compact />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : (
        <section className="pb-6" aria-labelledby="games-heading">
          <div className="shell">
            <div className="flex flex-col gap-5 rounded-2xl bg-gradient-to-br from-violet-50 via-sky-50 to-amber-50 p-5 ring-1 ring-violet-100 md:flex-row md:items-center md:justify-between md:px-6">
              <div className="max-w-xl">
                <p className="eyebrow text-violet-700">Coming soon</p>
                <h2 id="games-heading" className="mt-1 font-fredoka text-xl font-semibold text-ink">
                  Play &amp; Learn games for little learners
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  We&rsquo;re creating original games for toddlers and preschoolers: colors, ABCs,
                  counting, shapes, music and more. No sign-ups, no ads, no purchases.
                </p>
              </div>
              <div className="flex flex-col items-start gap-3 md:items-end">
                <ul className="flex gap-1.5" aria-label="Game themes">
                  {gameCategories.map((category) => (
                    <li key={category.id} title={category.title}>
                      <CategoryIcon id={category.icon} color={category.color} className="h-9 w-9 !rounded-xl [&_svg]:h-5 [&_svg]:w-5 [&>span]:text-[11px]" />
                      <span className="sr-only">{category.title}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/games" className="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-blue-dark hover:underline">
                  Learn about our games
                  <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {worksheets.length ? (
        <section className="section !pt-0" aria-labelledby="worksheets-heading">
          <div className="shell">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading id="worksheets-heading" color="sky" eyebrow="Free printables" title="New Worksheets">
                <p>Fresh pages to print for letters, sounds and numbers. Free, with no sign-up.</p>
              </SectionHeading>
              <Link href="/worksheets" className="btn-secondary shrink-0 self-start lg:self-auto">
                View All Worksheets
                <Icon name="arrowRight" className="h-5 w-5" />
              </Link>
            </div>
            <WorksheetCards cards={worksheets} className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4" />
          </div>
        </section>
      ) : null}

      {creative.length ? (
        <section className="section !pt-0" aria-labelledby="creative-heading">
          <div className="shell">
            <SectionHeading id="creative-heading" color="rose" eyebrow="Crayons and pencils" title="Color and Draw">
              <p>Cute pictures to color and easy drawings to try, step by step.</p>
            </SectionHeading>
            <ul className={`mt-8 ${cardGrid}`}>
              {creative.map((c, i) => <li key={c.path}><ResourceCard card={c} index={i} /></li>)}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Follow (shown only when at least one profile is confirmed) */}
      {visibleSocialLinks.length > 0 && (
        <section id="follow" className="pb-6" aria-labelledby="follow-heading">
          <div className="shell">
            <div className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-soft md:flex-row md:items-center md:justify-between md:px-6">
              <div>
                <h2 id="follow-heading" className="font-fredoka text-xl font-semibold text-ink">
                  Follow Little Kidz Academy
                </h2>
                <p className="mt-1 text-sm text-slate-600">New books, learning ideas and updates for families.</p>
              </div>
              <SocialStrip />
            </div>
          </div>
        </section>
      )}

      {/* Audience links */}
      <section className="pb-12 sm:pb-14 lg:pb-16" aria-label="More for parents, educators and partners">
        <div className="shell">
          <ul className="grid gap-3 rounded-2xl bg-ink p-3 sm:grid-cols-3">
            {audienceLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center justify-between gap-3 rounded-xl bg-white px-5 py-4 font-extrabold text-ink transition-colors hover:bg-sky-50"
                >
                  <span className="flex items-center gap-3">
                    <Icon name={item.icon} className={`h-5 w-5 ${item.tone}`} />
                    {item.label}
                  </span>
                  <Icon name="arrowRight" className="h-4 w-4 text-slate-400" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
