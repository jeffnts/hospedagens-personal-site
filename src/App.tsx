import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Solutions from '@/components/Solutions'
import Pricing from '@/components/Pricing'
import Hours from '@/components/Hours'
import HowToHire from '@/components/HowToHire'
import Faq from '@/components/Faq'
import CallToAction from '@/components/CallToAction'
import Footer from '@/components/Footer'
import CookiePreferences from '@/components/CookiePreferences'

export default function App() {
  return (
    <>
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <Solutions />
        <Pricing />
        <Hours />
        <HowToHire />
        <Faq />
        <CallToAction />
      </main>
      <Footer />
      <CookiePreferences />
    </>
  )
}
