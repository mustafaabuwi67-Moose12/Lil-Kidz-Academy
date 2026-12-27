import { Fredoka, Nunito } from 'next/font/google'
import AnalyticsProvider from '@/components/AnalyticsProvider'
import Footer from '@/components/Footer'
import GoogleAnalyticsScripts from '@/components/GoogleAnalyticsScripts'
import Header from '@/components/Header'
import { openSections } from '@/lib/creative/library'
import { ogImage } from '@/lib/seo'
import { site } from '@/lib/site'
import './globals.css'

// Fonts are downloaded at build time and self-hosted by Next.js (no runtime Google Fonts request).
const fredoka = Fredoka({
  subsets: ['latin'],
  variable: '--font-fredoka',
  display: 'swap',
})

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-nunito',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: `${site.name} | Making Learning Fun, One Adventure at a Time`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: site.name,
    url: '/',
    title: site.name,
    description: site.description,
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.name,
    description: site.description,
    images: [ogImage.url],
  },
  robots: { index: true, follow: true },
}

export const viewport = {
  themeColor: '#2B7FE0',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  // Menu links for creative sections that are open (none until then).
  const creative = openSections().map((s) => ({ href: s.path, label: s.label }))
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="flex min-h-screen flex-col bg-white font-nunito text-slate-700 antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <GoogleAnalyticsScripts />
        <AnalyticsProvider />
        <Header {...(creative.length ? { printables: creative } : {})} />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer extra={creative} />
      </body>
    </html>
  )
}
