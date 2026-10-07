"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import MainHero from "@/components/new-home/main-hero"
import WhyGoForUsSection from "@/components/new-home/why-go-for-us-section"
const SolutionsForSchoolsSection = dynamic(() => import("@/components/new-home/solutions-for-schools-section"), { ssr: false })
import type { WhyGoForUsSectionData } from "@/lib/homepage-data"

const ErpWorksSection = dynamic(() => import("@/components/new-home/erp-works-section"), { ssr: false })
const LabDesignedSection = dynamic(() => import("@/components/new-home/lab-designed-section"), { ssr: false })
const VouchingSection = dynamic(() => import("@/components/new-home/vouching-section"), { ssr: false })
const TeamShowcaseSection = dynamic(() => import("@/components/new-home/team-showcase-section"), { ssr: false })
const ErpGetDemoSection = dynamic(() => import("@/components/new-home/erp-get-demo-section"), { ssr: false })
const Footer = dynamic(() => import("@/components/new-home/footer"), { ssr: false })

interface HomeContentProps {
  initialHeroUrl?: string | null
  initialWhyGoForUs?: WhyGoForUsSectionData | null
}

export default function HomeContent({ initialHeroUrl, initialWhyGoForUs }: HomeContentProps) {
  const [activeTabId, setActiveTabId] = useState<string>("")

  return (
    <main className="w-full font-montserrat">
      <MainHero initialVideoUrl={initialHeroUrl} />
      <WhyGoForUsSection initialData={initialWhyGoForUs} />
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
