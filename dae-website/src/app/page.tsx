import Header from '@/components/Header'
import Hero from '@/components/Hero'
import InclusiveCenter from '@/components/InclusiveCenter'
import News from '@/components/News'
import Programs from '@/components/Programs'
import Team from '@/components/Team'
import Contacts from '@/components/Contacts'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <InclusiveCenter />
      <News />
      <Programs />
      <Team />
      <Contacts />
      <Footer />
    </main>
  )
}

