import type { Metadata } from "next"
import HomeContent from "./components/home-content"

export const metadata: Metadata = {
  title: "Home | School For Schools",
  description: "Combining expertise in education with cutting-edge technology to deliver solutions that truly make a difference.",
}

export default function HomePage() {
  return <HomeContent />
}

