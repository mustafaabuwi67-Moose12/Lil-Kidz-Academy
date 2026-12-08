import CopyEmailButton from '@/components/CopyEmailButton'
import Icon from '@/components/Icon'
import PageHero from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import { SocialCards } from '@/components/SocialLinks'
import { pageMetadata } from '@/lib/seo'
import { mailto, site, visibleSocialLinks } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Contact Us',
  path: '/contact',
  description:
    'Contact Little Kidz Academy for general questions, parent and educator inquiries, business partnerships, content licensing and brand collaborations.',
})

const familyTopics = [
  {
    id: 'general',
    icon: 'chat',
    title: 'General inquiries',
    subject: 'General Inquiry',
    cta: 'Send a general inquiry',
    text: 'Questions about Little Kidz Academy, our content or our learning resources.',
    include: ['A short description of your question', 'Links to any content you are asking about'],
    tone: 'bg-violet-100 text-violet-700',
  },
  {
    id: 'parents-educators',
    icon: 'cap',
    title: 'Parent & educator inquiries',
    subject: 'Parent / Educator Inquiry',
    cta: 'Email as a parent or educator',
    text: 'Feedback from families, and questions from teachers, librarians and early-years programs.',
    include: ['Your role (parent, teacher, librarian…)', 'Your school or organization, if any'],
    tone: 'bg-rose-100 text-rose-700',
  },
]

const businessTopics = [
  {
    id: 'partnerships',
    icon: 'briefcase',
    title: 'Business partnerships',
    subject: 'Business Partnership Inquiry',
    cta: 'Discuss a partnership',
    text: 'Retail, publishing, distribution and platform partnerships.',
    include: ['Your company and website', 'The partnership you have in mind'],
    tone: 'bg-sky-100 text-sky-700',
  },
  {
    id: 'licensing',
    icon: 'layers',
    title: 'Content licensing',
    subject: 'Content Licensing Inquiry',
    cta: 'Ask about licensing',
    text: 'Licensing Little Kidz Academy content for products, platforms or programs.',
    include: ['The content you would like to license', 'Intended use, territory and timeline'],
    tone: 'bg-amber-100 text-amber-700',
  },
  {
    id: 'collaborations',
    icon: 'megaphone',
    title: 'Brand collaborations',
    subject: 'Brand Collaboration Inquiry',
    cta: 'Propose a collaboration',
    text: 'Co-branded content, campaigns and family-friendly creative projects.',
    include: ['Your brand and audience', 'Campaign goals and timing'],
    tone: 'bg-emerald-100 text-emerald-700',
  },
]

function TopicCard({ topic }) {
  return (
    <li id={topic.id} className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-soft sm:p-7">
      <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${topic.tone}`}>
        <Icon name={topic.icon} className="h-5 w-5" />
      </span>
      <h4 className="heading-3 mt-4">{topic.title}</h4>
      <p className="mt-2 text-base leading-relaxed text-slate-600">{topic.text}</p>
      <p className="mt-5 text-xs font-extrabold uppercase tracking-wider text-slate-500">Helpful to include</p>
      <ul className="mt-2 flex-1 space-y-1.5 text-sm text-slate-600">
        {topic.include.map((line) => (
          <li key={line} className="flex gap-2">
            <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={2.5} />
            {line}
          </li>
        ))}
      </ul>
      <a href={mailto(topic.subject)} className="btn-secondary mt-6 w-full !text-sm">
        <Icon name="mail" className="h-4 w-4" />
        {topic.cta}
      </a>
    </li>
  )
}

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="We’d love to hear from you">
        <p>
          Whether you&rsquo;re a parent with a question, an educator exploring our learning themes
          or a business interested in working together, the best way to reach Little Kidz Academy
          is by email.
        </p>
      </PageHero>

      {/* Primary email */}
      <section className="section !pb-0" aria-labelledby="email-heading">
        <div className="shell">
          <div className="grid gap-8 rounded-2xl bg-ink p-6 sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <h2 id="email-heading" className="eyebrow text-sunshine">
                Email Little Kidz Academy
              </h2>
              <a
                href={mailto()}
                className="mt-3 block font-fredoka text-xl font-semibold text-white underline decoration-white/30 underline-offset-8 [overflow-wrap:anywhere] hover:decoration-white sm:text-[28px]"
              >
                {site.email.split('@')[0]}
                <wbr />@{site.email.split('@')[1]}
              </a>
              <p className="mt-5 max-w-lg leading-relaxed text-slate-300">
                One inbox for every kind of inquiry. Choose a topic below to start an email with
                the right subject line.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={mailto()} className="btn-light">
                  <Icon name="mail" className="h-5 w-5" />
                  Send an email
                </a>
                <CopyEmailButton email={site.email} className="btn-outline-light" />
              </div>
            </div>
            <div className="rounded-2xl bg-white/[0.07] p-6 ring-1 ring-white/10 sm:p-7">
              <p className="font-extrabold text-white">Before you write</p>
              <ul className="mt-4 space-y-3 text-base leading-relaxed text-slate-300">
                <li className="flex gap-3">
                  <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-sunshine" />
                  Please don&rsquo;t include children&rsquo;s names, photos or other personal information.
                </li>
                <li className="flex gap-3">
                  <Icon name="mail" className="mt-0.5 h-5 w-5 shrink-0 text-sunshine" />
                  We don&rsquo;t use contact forms. Your message is sent from your own email app.
                </li>
                <li className="flex gap-3">
                  <Icon name="users" className="mt-0.5 h-5 w-5 shrink-0 text-sunshine" />
                  This inbox is for adults: parents, caregivers, educators and businesses.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="section" aria-labelledby="topics-heading">
        <div className="shell">
          <SectionHeading id="topics-heading" eyebrow="How can we help?" title="Choose the right topic">
            <p>Pick the option that best fits your message so it reaches the right conversation.</p>
          </SectionHeading>

          <h3 className="mt-8 text-sm font-extrabold uppercase tracking-[0.16em] text-slate-500">
            Families &amp; educators
          </h3>
          <ul className="mt-5 grid gap-5 md:grid-cols-2">
            {familyTopics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </ul>

          <h3 className="mt-10 text-sm font-extrabold uppercase tracking-[0.16em] text-slate-500">
            Business &amp; partnerships
          </h3>
          <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {businessTopics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </ul>
        </div>
      </section>

      {/* Social (only confirmed profiles) */}
      {visibleSocialLinks.length > 0 && (
        <section className="section bg-slate-50/80" aria-labelledby="contact-follow-heading">
          <div className="shell">
            <SectionHeading id="contact-follow-heading" color="violet" eyebrow="Follow along" title="Stay in the loop">
              <p>
                Follow Little Kidz Academy for new books, learning ideas and updates. Links open in a
                new tab.
              </p>
            </SectionHeading>
            <div className="mt-10">
              <SocialCards />
            </div>
          </div>
        </section>
      )}
    </>
  )
}
