"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import MainHero from "@/components/new-home/main-hero"
import WhyGoForUsSection from "@/components/new-home/why-go-for-us-section"
import SolutionsForSchoolsSection from "@/components/new-home/solutions-for-schools-section"

const ErpWorksSection = dynamic(() => import("@/components/new-home/erp-works-section"))
const LabDesignedSection = dynamic(() => import("@/components/new-home/lab-designed-section"))
const VouchingSection = dynamic(() => import("@/components/new-home/vouching-section"))
const TeamShowcaseSection = dynamic(() => import("@/components/new-home/team-showcase-section"))
const ErpGetDemoSection = dynamic(() => import("@/components/new-home/erp-get-demo-section"))
const Footer = dynamic(() => import("@/components/new-home/footer"))

export default function HomeContent() {
  const [activeTabId, setActiveTabId] = useState<string>("")

  return (
    <main className="w-full font-montserrat">
      <MainHero />
      <WhyGoForUsSection />
      <SolutionsForSchoolsSection onTabChange={setActiveTabId} />
      <ErpWorksSection />
      <LabDesignedSection />
      <VouchingSection />
      <TeamShowcaseSection />
      <ErpGetDemoSection />
      <Footer />
    </main>
  )
}





