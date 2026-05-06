import { Fredoka, Nunito } from 'next/font/google'
import './globals.css'

const fredokaOne = Fredoka({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-fredoka',
  display: 'swap',
})

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-nunito',
  display: 'swap',
})

export const metadata = {
  title: 'Little Kidz Academy | Original Kids Music',
  description:
    'Professional original kids music available for worldwide retail, restaurant, and family venue licensing. CoComelon-style originals.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fredokaOne.variable} ${nunito.variable}`}>
      <body className="bg-white text-gray-800 antialiased">{children}</body>
    </html>
  )
}
