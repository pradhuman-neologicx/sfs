import type { Metadata } from "next";
import DigitalReportCardsFramework from "@/components/new-home/digital-report-cards-framework";

export const metadata: Metadata = {
  title: "Digital Report Card System for Schools | SchoolsOS",
  description: "Create and manage digital student report cards with SchoolsOS. Select class, section, term and template, generate report cards and access them online.",
  keywords: [
    "digital report card system for schools",
    "online student report card",
    "school report card software",
    "digital student report cards",
    "report card management system",
    "student report card software",
    "examination report card system",
    "online report card generator",
    "student academic report card",
    "school result management software",
    "digital school report cards"
  ],
  openGraph: {
    title: "Digital Report Card System for Schools | SchoolsOS",
    description: "Create and manage digital student report cards with SchoolsOS. Select class, section, term and template, generate report cards and access them online.",
    url: "https://schoolforschools.ai/SchoolsOS/digital-report-cards",
    siteName: "School For Schools",
    type: "website",
  },
};

export default function DigitalReportCardsPage() {
  return <DigitalReportCardsFramework />;
}
