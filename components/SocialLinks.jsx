import Icon from '@/components/Icon'
import { visibleSocialLinks } from '@/lib/site'

const brandIcons = {
  youtube: (
    <path d="M23 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C19.2 5.4 12 5.4 12 5.4s-7.2 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 9 1 12.2 1 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 8.8.4 8.8.4s7.2 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM9.8 15.5V8.9l6.2 3.3-6.2 3.3z" />
  ),
  facebook: (
    <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z" />
  ),
  instagram: (
    <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.2A3.8 3.8 0 1 1 12 16a3.8 3.8 0 0 1 0-7.6zm0 6A2.2 2.2 0 1 0 12 9.8a2.2 2.2 0 0 0 0 4.4zm5.4-7.1a.9.9 0 1 1-1.8 0 .9.9 0 0 1 1.8 0z" />
  ),
  tiktok: (
    <path d="M14.5 3c.4 2.4 1.8 4.1 4.2 4.5v2.3c-1.4 0-2.7-.4-3.9-1.1v6.6c0 3.3-2.6 5.7-5.9 5.7S3 18.6 3 15.3c0-3.2 2.5-5.6 5.7-5.7v2.4c-1.8.1-3.2 1.6-3.2 3.4 0 1.9 1.5 3.4 3.4 3.4s3.4-1.5 3.4-3.4V3h2.2z" />
  ),
  pinterest: (
    <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.8-2.5.9 0 1.3.6 1.3 1.4 0 .9-.5 2.2-.8 3.4-.2 1 .5 1.8 1.5 1.8 1.8 0 3.1-1.9 3.1-4.6 0-2.4-1.7-4.1-4.2-4.1-2.9 0-4.6 2.2-4.6 4.4 0 .9.3 1.8.8 2.3.1.1.1.2.1.3l-.3 1.2c0 .2-.2.2-.4.1-1.3-.6-2.1-2.5-2.1-4 0-3.3 2.4-6.3 6.9-6.3 3.6 0 6.4 2.6 6.4 6 0 3.6-2.3 6.5-5.4 6.5-1.1 0-2.1-.6-2.4-1.2l-.7 2.5c-.2.9-.9 2.1-1.3 2.8A10 10 0 1 0 12 2z" />
  ),
}

const chipColors = {
  youtube: 'bg-[#FF0000] text-white',
  facebook: 'bg-[#1877F2] text-white',
  instagram: 'bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white',
  tiktok: 'bg-black text-white',
  pinterest: 'bg-[#E60023] text-white',
}

function BrandIcon({ id, className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      {brandIcons[id]}
    </svg>
  )
}

/** Large cards for the homepage and other content sections. */
export function SocialCards() {
  if (visibleSocialLinks.length === 0) return null
  const cols = visibleSocialLinks.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${cols}`}>
      {visibleSocialLinks.map((item) => {
        const body = (
          <>
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${chipColors[item.id]}`}>
              <BrandIcon id={item.id} className="h-5 w-5" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="block font-fredoka text-xl font-semibold text-ink sm:mt-5">{item.label}</span>
              <span className="mt-1 block truncate text-sm font-bold text-slate-500">{item.handle}</span>
              <span className="mt-2 block flex-1 text-sm leading-relaxed text-slate-600 sm:mt-3">{item.blurb}</span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-blue-dark sm:mt-5">
                Visit {item.label}
                <Icon name="external" className="h-4 w-4" strokeWidth={2.2} />
                <span className="sr-only">(opens in a new tab)</span>
              </span>
            </span>
          </>
        )

        const base = 'flex h-full gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-soft sm:flex-col sm:gap-0 sm:p-6'
        return (
          <li key={item.id}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics="social"
              data-analytics-id={item.id}
              className={`${base} transition hover:-translate-y-0.5 hover:shadow-lift`}
            >
              {body}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

/** Compact row of labeled icon buttons for the homepage "Follow" strip. */
export function SocialStrip() {
  if (visibleSocialLinks.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-2">
      {visibleSocialLinks.map((item) => (
        <li key={item.id}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics="social"
            data-analytics-id={item.id}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-4 text-sm font-extrabold text-ink transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-soft"
          >
            <span className={`flex h-8 w-8 items-center justify-center rounded-full ${chipColors[item.id]}`}>
              <BrandIcon id={item.id} className="h-4 w-4" />
            </span>
            {item.label}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Compact version for the footer (light text on dark background). */
export function SocialFooter() {
  if (visibleSocialLinks.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-1.5">
      {visibleSocialLinks.map((item) => (
        <li key={item.id}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics="social"
            data-analytics-id={item.id}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-ink"
          >
            <BrandIcon id={item.id} />
            <span className="sr-only">{item.label} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
