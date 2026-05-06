import Header from '@/components/Header'
import MusicApp from '@/components/MusicApp'
import LicensingCTA from '@/components/LicensingCTA'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <MusicApp />
        <LicensingCTA />
      </main>
      <Footer />
    </>
  )
}
