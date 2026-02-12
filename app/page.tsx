import type { Metadata } from "next"
import HomeContent from "./new-home/components/home-content"

export const metadata: Metadata = {
  title: "School For Schools",
  description: "Combining expertise in education with cutting-edge technology",
}

export default function Home() {
  return <HomeContent />
}
