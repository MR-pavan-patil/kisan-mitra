import Hero from '../components/Hero'
import StatsBar from '../components/StatsBar'
import FeaturesGrid from '../components/FeaturesGrid'
import LiveDemo from '../components/LiveDemo'
import HowItWorks from '../components/HowItWorks'
import Testimonials from '../components/Testimonials'
import Footer from '../components/Footer'

export default function LandingPage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <FeaturesGrid />
      <LiveDemo />
      <HowItWorks />
      <Testimonials />
      <Footer />
    </>
  )
}
