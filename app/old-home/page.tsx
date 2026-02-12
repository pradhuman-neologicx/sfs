import type { Metadata } from "next"
import HomeContent from "./components/home-content"

export const metadata: Metadata = {
  title: "School For Schools - Old Design",
  description: "Combining expertise in education with cutting-edge technology",
}

export default function Home() {
  return <HomeContent />
}
