import type { Metadata } from "next";
import TimetableFramework from "@/components/new-home/timetable-framework";

export const metadata: Metadata = {
  title: "School Timetable Software for Teachers | SchoolsOS",
  description: "View teacher timetables digitally with SchoolsOS. Check daily and weekly periods, subjects, class schedules and timings through web and mobile.",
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
    "teacher period timetable"
  ],
  openGraph: {
    title: "School Timetable Software for Teachers | SchoolsOS",
    description: "View teacher timetables digitally with SchoolsOS. Check daily and weekly periods, subjects, class schedules and timings through web and mobile.",
    url: "https://schoolforschools.ai/SchoolsOS/time-table",
    siteName: "School For Schools",
    type: "website",
  },
};

export default function TimetablePage() {
  return <TimetableFramework />;
}
