import MainHero from "@/components/main-hero"
import HeroSection from "@/components/hero-section"
import Testimonials from "@/components/testimonials"
import OurOfferings from "@/components/our-offerings"
import TrustedBy from "@/components/trusted-by"
import Footer from "@/components/footer"
import LadderClimb from "@/components/ladderclimber"
import ErpGetDemoSection from "@/components/erp/erp-get-demo-section"

export default function HomeContent() {
  return (
    <main className="w-full">
      <LadderClimb />
      <MainHero />
      <HeroSection /> {/* This is the 'Why SFS' section */}
      <OurOfferings />
      <Testimonials />
      <TrustedBy />
      <ErpGetDemoSection />
      <Footer />
    </main>
  )
}





