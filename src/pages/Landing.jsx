import Hero from '../components/showcase/Hero'
import LogosBar from '../components/showcase/LogosBar'
import ProblemSection from '../components/showcase/ProblemSection'
import ForWho from '../components/showcase/ForWho'
import FeatureGrid from '../components/showcase/FeatureGrid'
import HowItWorks from '../components/showcase/HowItWorks'
import LegalBand from '../components/showcase/LegalBand'
import Pricing from '../components/showcase/Pricing'
import Testimonials from '../components/showcase/Testimonials'
import CtaSection from '../components/showcase/CtaSection'

/**
 * Showcase landing page — assembled from mip_da_v2.html (structure & art
 * direction) and mip_multilang.html (copy + i18n keys).
 */
export default function Landing() {
  return (
    <>
      <Hero />
      <LogosBar />
      <ProblemSection />
      <ForWho />
      <FeatureGrid />
      <HowItWorks />
      <LegalBand />
      <Pricing />
      <Testimonials />
      <CtaSection />
    </>
  )
}
