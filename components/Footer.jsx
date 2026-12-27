import Link from 'next/link'
import Icon from '@/components/Icon'
import Logo from '@/components/Logo'
import { SocialFooter } from '@/components/SocialLinks'
import { legalNav, mailto, nav, partnerNav, site, visibleSocialLinks } from '@/lib/site'

function FooterLinks({ title, links }) {
  return (
    <div>
      <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-sunshine">{title}</h2>
      <ul className="mt-3 space-y-2">
        {links.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-sm font-semibold text-slate-300 transition-colors hover:text-white">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** `extra`: open creative sections, listed after Worksheets. */
export default function Footer({ extra = [] }) {
  const explore = nav.flatMap((item) => (item.href === '/worksheets' ? [item, ...extra] : [item]))
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-slate-300">
      <div className="shell grid gap-8 py-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-block rounded-2xl" aria-label="Little Kidz Academy home">
            <Logo tone="light" />
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-300">
            A children&rsquo;s educational entertainment brand making early learning fun, one
            adventure at a time.
          </p>
          <a
            href={mailto()}
            className="mt-4 inline-flex items-center gap-2 break-all text-sm font-bold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
          >
            <Icon name="mail" className="h-4 w-4 shrink-0 text-sunshine" />
            {site.email}
          </a>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
          <FooterLinks title="Explore" links={explore} />
          <FooterLinks title="Work With Us" links={partnerNav} />
          {visibleSocialLinks.length > 0 && (
            <div>
              <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-sunshine">Follow Along</h2>
              <div className="mt-3">
                <SocialFooter />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-3 py-4 text-xs sm:text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Little Kidz Academy. All rights reserved.</p>
          <ul className="flex gap-6">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-semibold text-slate-300 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
