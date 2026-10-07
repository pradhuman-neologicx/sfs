import type { Metadata } from "next"
import HomeContent from "./new-home/components/home-content"
import { getMainHeroVideoUrl, getWhyGoForUsData } from "@/lib/homepage-data"

export const metadata: Metadata = {
  title: "School For Schools",
  description: "Combining expertise in education with cutting-edge technology",
}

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
