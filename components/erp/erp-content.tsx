import ErpHeroSection from "./erp-hero-section"
import UpgradeToSfsSection from "./upgrade-to-sfs-section"
import TraditionalErpVsSchoolOsSection from "./traditional-erp-vs-school-os-section"
import ErpPlatformInActionSection from "./erp-platform-in-action-section"
import ErpAiChatbotSection from "./erp-ai-chatbot-section"
import ErpWhatYouGainSection from "./erp-what-you-gain-section"
import ErpWhoItsForSection from "./erp-who-its-for-section"
import ErpGetDemoSection from "./erp-get-demo-section"
import ErpScrollContactPopup from "./erp-scroll-contact-popup"
import Footer from "@/components/new-home/footer"

export default function ErpContent() {
  return (
    <main className="relative w-full font-montserrat">
      <ErpHeroSection />
      <UpgradeToSfsSection />
      <TraditionalErpVsSchoolOsSection />
      <ErpPlatformInActionSection />
      <ErpAiChatbotSection />
      <ErpWhatYouGainSection />
      <ErpWhoItsForSection />
      <ErpGetDemoSection id="schools-os-demo-section" />
      <ErpScrollContactPopup demoSectionId="schools-os-demo-section" />

      <Footer />
    </main>
  )
}

