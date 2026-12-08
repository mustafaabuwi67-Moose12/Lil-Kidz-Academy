import Image from 'next/image'
import Link from 'next/link'
import Icon from '@/components/Icon'
import PageHero from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import { pageMetadata } from '@/lib/seo'
import { mailto } from '@/lib/site'
import educationArt from '@/public/images/education-artwork.jpg'

export const metadata = pageMetadata({
  title: 'About Us',
  path: '/about',
  description:
    'Meet Little Kidz Academy: our mission, vision and commitment to making early learning fun through creativity, imagination and educational entertainment.',
})

const commitments = [
  {
    icon: 'pencil',
    title: 'Creativity',
    text: 'We encourage children to draw, color, build, imagine and express themselves. Creativity is a core part of how children learn.',
    tone: 'bg-rose-100 text-rose-700',
  },
  {
    icon: 'sparkle',
    title: 'Imagination',
    text: 'Our stories and characters invite children into playful worlds where a letter can become a friend and a number can become a journey.',
    tone: 'bg-violet-100 text-violet-700',
  },
  {
    icon: 'bulb',
    title: 'Educational entertainment',
    text: 'We pair genuine learning goals with the fun of entertainment, so children stay engaged and want to come back for more.',
    tone: 'bg-amber-100 text-amber-700',
  },
  {
    icon: 'shield',
    title: 'Family trust',
    text: 'We aim to create positive, age-appropriate content that parents, caregivers and educators can feel good about sharing.',
    tone: 'bg-emerald-100 text-emerald-700',
  },
]

const creations = [
  {
    icon: 'star',
    title: 'Videos, songs & stories',
    text: 'Character-led content that brings letters, numbers, colors, shapes and animals to life.',
  },
  {
    icon: 'book',
    title: 'Books & activities',
    text: 'Coloring and activity books that turn learning themes into hands-on, screen-free play.',
  },
  {
    icon: 'users',
    title: 'Resources for grown-ups',
    text: 'Ideas that help parents, caregivers and educators extend learning beyond the screen.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Helping little learners discover big ideas">
        <p>
          Little Kidz Academy is a children&rsquo;s educational and entertainment brand. We create
          colorful characters, imaginative adventures and learning-focused content that help young
          children meet new ideas with curiosity and joy.
        </p>
      </PageHero>

      {/* Who we are */}
      <section className="section" aria-labelledby="who-heading">
        <div className="shell grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <SectionHeading id="who-heading" eyebrow="Who we are" title="A brand built for growing minds">
            <p>
              The early years are full of firsts: first letters, first numbers, first questions about
              the world. Little Kidz Academy exists to make those moments brighter. We combine the
              fun of children&rsquo;s entertainment with foundational learning, so children can explore
              new ideas in ways that feel natural, exciting and rewarding.
            </p>
            <p>
              We create for children and with families in mind. Our content is designed to be
              enjoyed alongside a parent, caregiver or educator, a shared experience that sparks
              conversation and connection.
            </p>
          </SectionHeading>
          <div className="relative mx-auto w-full max-w-xs">
            <div className="absolute -inset-2 -rotate-3 rounded-2xl bg-sky-100" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-2xl border-4 border-white shadow-lift">
              <Image
                src={educationArt}
                alt="Little Kidz Academy artwork: an open storybook with a glowing tree growing from its pages, under the words “Education is the only way.”"
                placeholder="blur"
                sizes="320px"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="section pt-0" aria-labelledby="mission-vision-heading">
        <div className="shell">
          <h2 id="mission-vision-heading" className="sr-only">
            Our mission and vision
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl bg-rose-50 p-6 sm:p-8">
              <p className="eyebrow text-rose-600">Our mission</p>
              <h3 className="mt-3 font-fredoka text-xl font-semibold text-ink sm:text-2xl">
                Making early childhood learning fun
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Our mission is to make early childhood learning fun, engaging and accessible. We
                introduce foundational skills like ABCs, phonics, numbers, colors, shapes and
                animals through creativity, imagination and educational entertainment, so children
                build confidence while they play.
              </p>
            </article>
            <article className="rounded-2xl bg-sky-50 p-6 sm:p-8">
              <p className="eyebrow text-brand-blue-dark">Our vision</p>
              <h3 className="mt-3 font-fredoka text-xl font-semibold text-ink sm:text-2xl">
                A world where every child loves to learn
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                We want to become a trusted name in educational entertainment for families, known
                for thoughtful characters, approachable learning themes and resources that parents,
                caregivers and educators are proud to share.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="section bg-gradient-to-b from-amber-50/70 to-white" aria-labelledby="commitment-heading">
        <div className="shell">
          <SectionHeading id="commitment-heading" align="center" color="amber" eyebrow="Our commitment" title="Fun first, learning always">
            <p>
              Children learn best when they are having fun. These principles guide everything we
              create.
            </p>
          </SectionHeading>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((item) => (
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

      {/* What we create */}
      <section className="section" aria-labelledby="create-heading">
        <div className="shell grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <SectionHeading id="create-heading" color="violet" eyebrow="What we create" title="Learning experiences, on and off the screen">
            <p>
              From character-led content to coloring and activity books, every Little Kidz Academy
              experience is designed to make a foundational idea memorable.
            </p>
          </SectionHeading>
          <ul className="space-y-4">
            {creations.map((item) => (
              <li key={item.title} className="flex gap-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-soft">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-slate-600">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="section pt-0">
        <div className="shell">
          <div className="flex flex-col items-start gap-8 rounded-2xl bg-ink px-6 py-8 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-fredoka text-2xl font-semibold text-white sm:text-[28px]">Grow with Little Kidz Academy</h2>
              <p className="mt-2 text-base leading-relaxed text-slate-300">
                Explore our learning resources, or get in touch to talk about partnerships,
                licensing and collaborations.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/learning-resources" className="btn-light">
                Books &amp; Activities
              </Link>
              <a href={mailto('Partnership Inquiry')} className="btn-outline-light">
                <Icon name="mail" className="h-5 w-5" />
                Work with us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
