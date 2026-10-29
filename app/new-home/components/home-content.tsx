"use client"

import dynamic from "next/dynamic"
import MainHero from "@/components/new-home/main-hero"
import WhyGoForUsSection from "@/components/new-home/why-go-for-us-section"
import LazySection from "@/components/new-home/lazy-section"
import type { WhyGoForUsSectionData } from "@/lib/homepage-data"

/* ------------------------------------------------------------------ */
/* CLS Fix: Each dynamic import gets a loading skeleton whose         */
/* min-height matches the real section's rendered height. Without      */
/* this, ssr:false sections render as 0px then pop in at 500-800px,   */
/* causing the biggest CLS penalty on the page.                       */
/* ------------------------------------------------------------------ */

const SectionSkeleton = ({ minH = "600px", bg = "bg-white" }: { minH?: string; bg?: string }) => (
  <div className={`w-full ${bg} animate-pulse`} style={{ minHeight: minH }}>
    <div className="container mx-auto px-4 lg:px-8 pt-16 lg:pt-24 text-center">
      <div className="h-10 w-64 bg-gray-200/40 mx-auto rounded mb-6" />
      <div className="h-6 w-96 max-w-full bg-gray-100/40 mx-auto rounded" />
    </div>
  </div>
)

const SolutionsForSchoolsSection = dynamic(
  () => import("@/components/new-home/solutions-for-schools-section"),
  { ssr: false, loading: () => <SectionSkeleton minH="900px" /> }
)
const ErpWorksSection = dynamic(
  () => import("@/components/new-home/erp-works-section"),
  { ssr: false, loading: () => <SectionSkeleton minH="700px" /> }
)
const LabDesignedSection = dynamic(
  () => import("@/components/new-home/lab-designed-section"),
  { ssr: false, loading: () => <SectionSkeleton minH="550px" /> }
)
const VouchingSection = dynamic(
  () => import("@/components/new-home/vouching-section"),
  { ssr: false, loading: () => <SectionSkeleton minH="650px" bg="bg-[#4A4A4A]" /> }
)
const TeamShowcaseSection = dynamic(
  () => import("@/components/new-home/team-showcase-section"),
  { ssr: false, loading: () => <SectionSkeleton minH="700px" /> }
)
const ErpGetDemoSection = dynamic(
  () => import("@/components/new-home/erp-get-demo-section"),
  { ssr: false, loading: () => <SectionSkeleton minH="600px" /> }
)
const Footer = dynamic(
  () => import("@/components/new-home/footer"),
  { ssr: false, loading: () => <SectionSkeleton minH="300px" bg="bg-[#231F20]" /> }
)

interface HomeContentProps {
  initialHeroUrl?: string | null
  initialWhyGoForUs?: WhyGoForUsSectionData | null
}

export default function HomeContent({ initialHeroUrl, initialWhyGoForUs }: HomeContentProps) {
  return (
    <main className="w-full font-montserrat">
      <MainHero initialVideoUrl={initialHeroUrl} />
      <WhyGoForUsSection initialData={initialWhyGoForUs} />
      <LazySection fallback={<SectionSkeleton minH="900px" />}>
        <SolutionsForSchoolsSection />
      </LazySection>
      <LazySection fallback={<SectionSkeleton minH="700px" />}>
        <ErpWorksSection />
      </LazySection>
      <LazySection fallback={<SectionSkeleton minH="550px" />}>
        <LabDesignedSection />
      </LazySection>
      <LazySection fallback={<SectionSkeleton minH="650px" bg="bg-[#4A4A4A]" />}>
        <VouchingSection />
      </LazySection>
      <LazySection fallback={<SectionSkeleton minH="700px" />}>
        <TeamShowcaseSection />
      </LazySection>
      <LazySection fallback={<SectionSkeleton minH="600px" />}>
        <ErpGetDemoSection />
      </LazySection>
      <LazySection fallback={<SectionSkeleton minH="300px" bg="bg-[#231F20]" />}>
        <Footer />
      </LazySection>
    </main>
  )
}
