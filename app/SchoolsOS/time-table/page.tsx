import type { Metadata } from "next";
import TimetableFramework from "@/components/new-home/timetable-framework";
import { getTimetableData } from "@/lib/framework-server-data";
import { getStrapiString } from "@/lib/strapi-rich-text";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getTimetableData();
  const heading =
    getStrapiString(data?.Heading).trim() ||
    "Digital School Timetable for Teachers";
  const description =
    getStrapiString(data?.Discription).trim() ||
    "View teacher timetables digitally with SchoolsOS. Check daily and weekly periods, subjects, class schedules and timings through web and mobile.";

  return {
    title: `${heading} | SchoolsOS`,
    description,
    keywords: [
      "school timetable software",
      "teacher timetable software",
      "digital school timetable",
      "online school timetable",
      "teacher timetable app",
      "school schedule software",
      "teacher daily schedule",
      "weekly school timetable",
      "class period schedule",
      "subject timetable",
      "teacher period timetable",
      "schoolsOS timetable"
    ],
    openGraph: {
      title: `${heading} | SchoolsOS`,
      description,
      url: "https://schoolforschools.ai/SchoolsOS/time-table",
      siteName: "School For Schools",
      type: "website",
    },
  };
}

export default async function TimetablePage() {
  const data = await getTimetableData();
  return <TimetableFramework initialData={data} />;
}
