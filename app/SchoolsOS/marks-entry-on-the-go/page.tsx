import type { Metadata } from "next";
import MarksEntryFramework from "@/components/new-home/marks-entry-framework";

export const metadata: Metadata = {
  title: "Online Marks Entry System for Schools | SchoolsOS",
  description: "Enter and manage student marks digitally with SchoolsOS. Select term, class, section and subject, track marks entry progress, import marks and download reports.",
  keywords: [
    "online marks entry system for schools",
    "student marks entry software",
    "school marks management system",
    "examination marks entry software",
    "digital marks entry system",
    "student marks management",
    "exam marks entry",
    "class-wise marks entry",
    "subject-wise marks entry",
    "student marks report",
    "marks entry progress tracking"
  ],
  openGraph: {
    title: "Online Marks Entry System for Schools | SchoolsOS",
    description: "Enter and manage student marks digitally with SchoolsOS. Select term, class, section and subject, track marks entry progress, import marks and download reports.",
    url: "https://schoolforschools.ai/SchoolsOS/marks-entry-on-the-go",
    siteName: "School For Schools",
    type: "website",
  },
};

export default function MarksEntryPage() {
  return <MarksEntryFramework />;
}
