import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About School For Schools | Our Mission for Future-Ready Education",
  description:
    "Meet School For Schools, an EdTech company combining education expertise and technology to help schools create connected, future-ready learning environments.",
  alternates: {
    canonical: "https://www.schoolforschools.ai/about-us",
  },
  openGraph: {
    title: "About School For Schools | Our Mission for Future-Ready Education",
    description:
      "Meet School For Schools, an EdTech company combining education expertise and technology to help schools create connected, future-ready learning environments.",
    url: "https://www.schoolforschools.ai/about-us",
    siteName: "School For Schools",
    type: "website",
  },
}

export default function AboutUsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

