import ErpHeroSection from "./erp-hero-section"
import UpgradeToSfsSection from "./upgrade-to-sfs-section"
import ManagesItAllSection from "./manages-it-all-section"
import TraditionalErpVsSchoolOsSection from "./traditional-erp-vs-school-os-section"
import ErpHeroImageSection from "./erp-hero-image-section"
import ErpWhatIsSection from "./erp-what-is-section"
import ErpWhySection from "./erp-why-section"
import ErpWhyNeedSection from "./erp-why-need-section"
import ErpWhoSection from "./erp-who-section"
import ErpFeaturesSection from "./erp-features-section"
import ErpPlatformInActionSection from "./erp-platform-in-action-section"
import ErpAiChatbotSection from "./erp-ai-chatbot-section"
import ErpWhatYouGainSection from "./erp-what-you-gain-section"
import ErpWhoItsForSection from "./erp-who-its-for-section"
import ErpProblemsSection from "./erp-problems-section"
import ErpGetDemoSection from "./erp-get-demo-section"
import ErpScrollContactPopup from "./erp-scroll-contact-popup"
import ErpPartnerSchoolsSection from "./erp-partner-schools-section"
import Footer from "@/components/new-home/footer"
import Testimonials from "../testimonials"

export default function ErpContent() {
  return (
    <main className="relative w-full font-montserrat">
      <ErpHeroSection />
      <UpgradeToSfsSection />
      {/* <ManagesItAllSection /> */}
      <TraditionalErpVsSchoolOsSection />
      <ErpPlatformInActionSection />
      <ErpAiChatbotSection />
      <ErpWhatYouGainSection />
      <ErpWhoItsForSection />
      {/* <ErpFeaturesSection /> */}
      {/* <ErpProblemsSection /> */}
      <ErpGetDemoSection id="schools-os-demo-section" />
      <ErpScrollContactPopup demoSectionId="schools-os-demo-section" />

      <Footer />
    </main>
  )
}

