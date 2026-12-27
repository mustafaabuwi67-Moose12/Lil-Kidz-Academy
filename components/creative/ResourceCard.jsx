import Link from 'next/link'
import { SampleMark } from './Picture'

const tints = ['bg-sky-100', 'bg-rose-100', 'bg-amber-100', 'bg-emerald-100', 'bg-violet-100']

/** Picture first. On computers, resting the pointer on a coloring page shows one way to color it. */
export default function ResourceCard({ card, index = 0, headingLevel: Heading = 'h3' }) {
  const lesson = card.section === 'lessons'
  return (
    <Link href={card.path} className={`group flex h-full flex-col rounded-3xl p-2 transition hover:-translate-y-1 hover:shadow-lift sm:p-3 ${tints[index % tints.length]}`}>
      <span className="relative block overflow-hidden rounded-2xl bg-white shadow-soft">
        {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP */}
        <img src={card.main.src} width={card.main.width} height={card.main.height} alt={card.main.alt} loading="lazy" decoding="async" className="h-auto w-full" />
        {card.color ? (
          // Kept out of the way on touch screens, where it is never downloaded.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={card.color.src} width={card.color.width} height={card.color.height} alt="" loading="lazy" decoding="async" className="absolute inset-0 hidden h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:hover)]:block" />
        ) : null}
      </span>
      <span className="flex flex-1 flex-col px-1.5 pb-1.5 pt-3">
        <Heading className="font-fredoka text-[15px] font-semibold leading-snug text-ink sm:text-lg">{lesson ? card.title : card.title.replace(/ Coloring Page$/, '')}</Heading>
        <span className="mt-0.5 text-xs font-bold text-slate-600 sm:text-sm">
          {lesson ? `${card.steps} steps · ` : ''}
          {card.ages}
          <SampleMark show={card.sample} draft={card.draft} className="ml-2 inline-block" />
        </span>
      </span>
    </Link>
  )
}

export const cardGrid = 'grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4'
