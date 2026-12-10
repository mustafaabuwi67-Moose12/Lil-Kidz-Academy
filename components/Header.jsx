'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import Icon from '@/components/Icon'
import Logo from '@/components/Logo'
import { nav } from '@/lib/site'

function isActive(pathname, href) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function Header() {
  const pathname = usePathname() || '/'
  const [open, setOpen] = useState(false)
  const primary = nav.filter((item) => item.href !== '/contact')
  const contactActive = isActive(pathname, '/contact')

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="shell flex h-[72px] items-center justify-between gap-3 xl:gap-6">
        <Link href="/" className="rounded-2xl" aria-label="Little Kidz Academy home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {primary.map((item) => {
              const active = isActive(pathname, item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-bold transition-colors xl:px-3.5 ${
                      active
                        ? 'bg-sky-50 text-brand-blue-dark'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <Link
          href="/contact"
          aria-current={contactActive ? 'page' : undefined}
          className="btn-primary hidden !min-h-[40px] !px-5 !py-2 !text-sm ring-rose-200 aria-[current=page]:ring-4 lg:inline-flex"
        >
          Contact Us
        </Link>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-ink transition-colors hover:bg-slate-50 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? 'close' : 'menu'} className="h-5 w-5" strokeWidth={2.2} />
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-slate-100 bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="shell py-4">
          <ul className="flex flex-col gap-1">
            {nav.map((item) => {
              const active = isActive(pathname, item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-bold ${
                      active ? 'bg-sky-50 text-brand-blue-dark' : 'text-ink hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                    <Icon name="arrowRight" className="h-4 w-4 opacity-50" />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
