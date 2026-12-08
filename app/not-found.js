import Link from 'next/link'
import Icon from '@/components/Icon'
import { SunMark } from '@/components/Logo'

export const metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
}

const shortcuts = [
  { href: '/about', label: 'About Us' },
  { href: '/learning-resources', label: 'Books & Activities' },
  { href: '/parents', label: 'For Parents' },
  { href: '/contact', label: 'Contact Us' },
]

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 to-white">
      <div className="shell flex flex-col items-center py-16 text-center sm:py-20">
        <SunMark className="h-20 w-20" />
        <p className="eyebrow mt-8 text-rose-600">Error 404</p>
        <h1 className="heading-1 mt-3">Oops! This page went on an adventure</h1>
        <p className="lead mx-auto mt-5 max-w-lg">
          The page you&rsquo;re looking for may have moved or no longer exists. Let&rsquo;s get you
          back on track.
        </p>
        <Link href="/" className="btn-primary mt-10">
          Back to Home
          <Icon name="arrowRight" className="h-5 w-5" />
        </Link>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3">
          {shortcuts.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-link">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
