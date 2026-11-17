import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact School For Schools | School ERP & Education Technology Team",
  description:
    "Contact School For Schools in Delhi to discuss SchoolsOS, school ERP solutions, robotics and STEM education. Reach our team by phone, email or callback request.",
  alternates: {
    canonical: "https://www.schoolforschools.ai/contact",
  },
  openGraph: {
    title: "Contact School For Schools | School ERP & Education Technology Team",
    description:
      "Contact School For Schools in Delhi to discuss SchoolsOS, school ERP solutions, robotics and STEM education. Reach our team by phone, email or callback request.",
    url: "https://www.schoolforschools.ai/contact",
    siteName: "School For Schools",
    type: "website",
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

