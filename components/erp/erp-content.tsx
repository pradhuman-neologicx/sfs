import ErpHeroSection from "./erp-hero-section"
import ErpHeroImageSection from "./erp-hero-image-section"
import ErpWhatIsSection from "./erp-what-is-section"
import ErpWhySection from "./erp-why-section"
import ErpWhyNeedSection from "./erp-why-need-section"
import ErpWhoSection from "./erp-who-section"
import ErpFeaturesSection from "./erp-features-section"
import ErpPlatformInActionSection from "./erp-platform-in-action-section"
import ErpAiChatbotSection from "./erp-ai-chatbot-section"
import ErpProblemsSection from "./erp-problems-section"
import ErpGetDemoSection from "./erp-get-demo-section"
import ErpPartnerSchoolsSection from "./erp-partner-schools-section"
import Footer from "@/components/footer"
import Testimonials from "../testimonials"

export default function ErpContent() {
  return (
    <main className="relative w-full pt-20" style={{ fontFamily: "'Inter', sans-serif" }}>
      <ErpHeroSection />
      <ErpHeroImageSection />
      <ErpWhatIsSection />
      <ErpWhySection />
      <ErpWhoSection />
      <ErpFeaturesSection />
      <ErpWhyNeedSection />
      <ErpProblemsSection />
      <ErpPlatformInActionSection />
      <ErpAiChatbotSection />  
      <ErpPartnerSchoolsSection />
      <Testimonials />
      <ErpGetDemoSection />
    

      <Footer />
    </main>
  )
}

