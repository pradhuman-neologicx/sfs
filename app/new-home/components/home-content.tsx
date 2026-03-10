"use client"

import { useState } from "react"
import MainHero from "@/components/new-home/main-hero"
import ErpWorksSection from "@/components/new-home/erp-works-section"
import LabDesignedSection from "@/components/new-home/lab-designed-section"
import VouchingSection from "@/components/new-home/vouching-section"
import TeamShowcaseSection from "@/components/new-home/team-showcase-section"
import WhyGoForUsSection from "@/components/new-home/why-go-for-us-section"
import SolutionsForSchoolsSection from "@/components/new-home/solutions-for-schools-section"
import ErpGetDemoSection from "@/components/new-home/erp-get-demo-section"
import Footer from "@/components/new-home/footer"

export default function HomeContent() {
  const [activeTabId, setActiveTabId] = useState<string>("")

  return (
    <main className="w-full">
      <MainHero />
      <WhyGoForUsSection />
      <SolutionsForSchoolsSection onTabChange={setActiveTabId} />
      {/* Only show ErpWorksSection when on the ERP tab */}
      {activeTabId.toLowerCase().includes("erp") && <ErpWorksSection />}
      {/* Only show LabDesignedSection when NOT on the ERP tab */}
      {!activeTabId.toLowerCase().includes("erp") && <LabDesignedSection />}
      <VouchingSection />
      <TeamShowcaseSection />
      <ErpGetDemoSection />
      <Footer />
    </main>
  )
}





