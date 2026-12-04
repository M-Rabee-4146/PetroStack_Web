import { useEffect } from 'react'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import SocialProof from '../components/SocialProof.jsx'
import Problem from '../components/Problem.jsx'
import Features from '../components/Features.jsx'
import Steps from '../components/Steps.jsx'
import LicenseActivation from '../components/LicenseActivation.jsx'
import Faq from '../components/Faq.jsx'
import FinalCta from '../components/FinalCta.jsx'
import Footer from '../components/Footer.jsx'

export default function LandingPage() {
  useEffect(() => {
    document.title = 'PetroStack | Oil Agency Management Software for Pakistan'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        'content',
        'Offline Windows software for oil agencies, petrol pumps, and lubricant distributors in Pakistan: sales, purchases, party ledgers, weighted-average stock, and A4/A5/80mm PDF prints.',
      )
    }
  }, [])

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <SocialProof />
        <Problem />
        <Features />
        <Steps />
        <LicenseActivation />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
