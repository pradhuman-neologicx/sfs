import type { Metadata } from "next"
import HomeContent from "./new-home/components/home-content"
import { getMainHeroVideoUrl, getWhyGoForUsData } from "@/lib/homepage-data"

export const metadata: Metadata = {
  title: "AI-Powered School Management & EdTech Solutions | School For Schools",
  description:
    "School For Schools simplifies school operations with AI-powered management, connected tools and practical education technology for teachers and administrators.",
  alternates: {
    canonical: "https://www.schoolforschools.ai/",
  },
  openGraph: {
    title: "AI-Powered School Management & EdTech Solutions | School For Schools",
    description:
      "School For Schools simplifies school operations with AI-powered management, connected tools and practical education technology for teachers and administrators.",
    url: "https://www.schoolforschools.ai/",
    siteName: "School For Schools",
    type: "website",
  },
}

// Homepage content changes through Strapi, but does not need regeneration every
// five minutes. A longer cache window keeps cold-user TTFB predictable.
export const revalidate = 3600

export default async function Home() {
  const [heroVideoUrl, whyGoForUsData] = await Promise.all([
    getMainHeroVideoUrl(),
    getWhyGoForUsData(),
  ])

  return (
    <HomeContent
      initialHeroUrl={heroVideoUrl}
      initialWhyGoForUs={whyGoForUsData}
    />
  )
}
