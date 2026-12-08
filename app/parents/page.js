import Link from 'next/link'
import CategoryIcon from '@/components/CategoryIcon'
import Icon from '@/components/Icon'
import PageHero from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import { pageMetadata } from '@/lib/seo'
import { educationalApproach, learningCategories, mailto } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'For Parents & Caregivers',
  path: '/parents',
  description:
    'Our approach to early learning: educational philosophy, content categories, creative learning ideas and our commitment to family-friendly entertainment.',
})

const experiences = [
  {
    icon: 'pencil',
    title: 'Color & create',
    text: 'Coloring, drawing and tracing invite children to practice grip, focus and self-expression while exploring a learning theme.',
    tone: 'bg-rose-100 text-rose-700',
  },
  {
    icon: 'smile',
    title: 'Sing, move & play',
    text: 'Rhymes, rhythm and movement give children a joyful way to remember new words, sounds and ideas.',
    tone: 'bg-amber-100 text-amber-700',
  },
  {
    icon: 'book',
    title: 'Story time',
    text: 'Friendly characters and simple stories encourage children to listen, predict what happens next and talk about what they see.',
    tone: 'bg-sky-100 text-sky-700',
  },
  {
    icon: 'home',
    title: 'Everyday discovery',
    text: 'The best learning moments often happen away from the screen, at the kitchen table, in the park or on the way to the store.',
    tone: 'bg-emerald-100 text-emerald-700',
  },
]

const commitments = [
  'Positive, respectful messages that celebrate kindness, curiosity and effort.',
  'Inclusive characters and worlds where children of all backgrounds can see themselves.',
  'Clear, simple language and gentle pacing created with young children in mind.',
  'A website written for grown-ups, with no accounts, no sign-ups and no requests for children’s personal information.',
  'Respect for your choices: we encourage families to preview content and decide what is right for their child.',
]

const screenTips = [
  { icon: 'users', title: 'Watch together', text: 'When you can, sit with your child, react together and talk about what you see.' },
  { icon: 'pause', title: 'Pause and ask', text: '“What color is that?” “How many can you count?” Simple questions turn watching into thinking.' },
  { icon: 'home', title: 'Connect to real life', text: 'Look for the same letters, shapes and animals around your home and neighborhood.' },
  { icon: 'clock', title: 'Keep a healthy balance', text: 'Set routines that work for your family, and follow your pediatrician’s guidance on screen time.' },
]

export default function ParentsPage() {
  return (
    <>
      <PageHero eyebrow="For Parents" title="Learning that grows with your child, and with you">
        <p>
          You are your child&rsquo;s first and most important teacher. Little Kidz Academy creates
          educational entertainment to support the learning that already happens at home, so you
          can explore new ideas together with confidence and fun.
        </p>
      </PageHero>

      {/* Educational approach */}
      <section className="section" aria-labelledby="approach-heading">
        <div className="shell">
          <SectionHeading id="approach-heading" eyebrow="Our educational approach" title="How we make learning stick">
            <p>
              Young children learn through play, repetition and connection. Our approach brings
              these ideas together so that early learning feels like an adventure, not a chore.
            </p>
          </SectionHeading>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {educationalApproach.map((step, i) => (
              <li key={step.title} className="card !p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink font-fredoka text-lg font-semibold text-sunshine">
                  {i + 1}
                </span>
                <h3 className="heading-3 mt-4">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Content categories with at-home tips */}
      <section className="section bg-slate-50/80" aria-labelledby="categories-heading">
        <div className="shell">
          <SectionHeading id="categories-heading" color="sky" eyebrow="Content categories" title="What your child will explore">
            <p>
              Our content focuses on six foundational early-learning themes. Each one includes a
              simple idea for keeping the learning going at home.
            </p>
          </SectionHeading>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {learningCategories.map((item) => (
              <li key={item.id} className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-soft">
                <div className="flex items-center gap-4">
                  <CategoryIcon id={item.id} color={item.color} className="h-10 w-10" />
                  <h3 className="heading-3">{item.title}</h3>
                </div>
                <p className="mt-4 text-base leading-relaxed text-slate-600">{item.description}</p>
                <p className="mt-5 rounded-2xl bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
                  <span className="font-extrabold">Try at home: </span>
                  {item.homeTip}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Creative learning experiences */}
      <section className="section" aria-labelledby="experiences-heading">
        <div className="shell">
          <SectionHeading id="experiences-heading" align="center" color="violet" eyebrow="Creative learning experiences" title="Many ways to learn and play">
            <p>
              Every child is different. That&rsquo;s why we bring learning to life through art,
              music, movement and storytelling.
            </p>
          </SectionHeading>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {experiences.map((item) => (
              <li key={item.title} className="card !p-5">
                <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${item.tone}`}>
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="heading-3 mt-4">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-600">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Family-friendly commitment */}
      <section className="section pt-0" aria-labelledby="commitment-heading">
        <div className="shell">
          <div className="grid gap-10 rounded-2xl bg-emerald-50 p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <SectionHeading id="commitment-heading" color="emerald" eyebrow="Our commitment" title="Family-friendly entertainment you can trust">
              <p>
                We take the trust of families seriously. These commitments shape the content we
                create and the way this website works.
              </p>
            </SectionHeading>
            <ul className="space-y-4">
              {commitments.map((text) => (
                <li key={text} className="flex gap-4 rounded-2xl bg-white p-5 shadow-soft">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <Icon name="check" className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <span className="text-base font-semibold leading-relaxed text-slate-700">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Screen-time tips */}
      <section className="section pt-0" aria-labelledby="screen-heading">
        <div className="shell">
          <SectionHeading id="screen-heading" color="sky" eyebrow="Tips for grown-ups" title="Making screen time count">
            <p>
              Educational videos can be a wonderful starting point. A few simple habits help turn
              watching into learning.
            </p>
          </SectionHeading>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {screenTips.map((tip) => (
              <li key={tip.title} className="rounded-2xl bg-sky-50 p-6">
                <Icon name={tip.icon} className="h-7 w-7 text-brand-blue-dark" />
                <h3 className="mt-4 text-lg font-extrabold text-ink">{tip.title}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-slate-600">{tip.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Educators + CTA */}
      <section className="section pt-0">
        <div className="shell grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-ink p-6 sm:p-8">
            <Icon name="cap" className="h-8 w-8 text-sunshine" />
            <h2 className="mt-5 font-fredoka text-xl font-semibold text-white sm:text-2xl">Are you an educator?</h2>
            <p className="mt-3 leading-relaxed text-slate-300">
              Teachers, librarians and early-years programs are welcome to reach out about using
              Little Kidz Academy learning themes and resources.
            </p>
            <a href={mailto('Parent / Educator Inquiry')} className="btn-light mt-8">
              <Icon name="mail" className="h-5 w-5" />
              Email us
            </a>
          </div>
          <div className="rounded-2xl bg-rose-50 p-6 sm:p-8">
            <Icon name="book" className="h-8 w-8 text-rose-600" />
            <h2 className="mt-5 font-fredoka text-xl font-semibold text-ink sm:text-2xl">Keep the learning going</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Coloring and activity books from Little Kidz Academy bring our learning themes into
              hands-on, screen-free play.
            </p>
            <Link href="/learning-resources" className="btn-primary mt-8">
              Explore Books &amp; Activities
              <Icon name="arrowRight" className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
