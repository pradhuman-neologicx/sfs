import type { Metadata } from "next"
import ErpContent from "@/components/erp/erp-content"

export const metadata: Metadata = {
  title: "SchoolsOS: AI-Powered School Operating System & ERP for Schools",
  description:
    "Discover SchoolsOS, an AI-powered school ERP that connects attendance, timetables, student records, communications and transport with the SOFISTO AI assistant.",
  alternates: {
    canonical: "https://www.schoolforschools.ai/SchoolsOS",
  },
  openGraph: {
    title: "SchoolsOS: AI-Powered School Operating System & ERP for Schools",
    description:
      "Discover SchoolsOS, an AI-powered school ERP that connects attendance, timetables, student records, communications and transport with the SOFISTO AI assistant.",
    url: "https://www.schoolforschools.ai/SchoolsOS",
    siteName: "School For Schools",
    type: "website",
  },
}

export default function ErpPage() {
  return <ErpContent />
}

