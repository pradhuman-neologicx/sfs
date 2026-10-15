import type { Metadata } from "next";
import EventsHolidaysFramework from "@/components/new-home/events-holidays-framework";

export const metadata: Metadata = {
  title: "School Events & Holiday Calendar | SchoolsOS",
  description: "View school events and holidays with SchoolsOS. Check monthly calendars, upcoming events, holiday dates and event details from web and mobile.",
  keywords: [
    "school events and holiday calendar",
    "school event calendar software",
    "school holiday calendar",
    "digital school calendar",
    "school events management system",
    "academic calendar for schools",
    "upcoming school events",
    "school calendar software",
    "monthly school calendar",
    "events and holidays list",
    "school event schedule"
  ],
  openGraph: {
    title: "School Events & Holiday Calendar | SchoolsOS",
    description: "View school events and holidays with SchoolsOS. Check monthly calendars, upcoming events, holiday dates and event details from web and mobile.",
    url: "https://schoolforschools.ai/SchoolsOS/events-holidays",
    siteName: "School For Schools",
    type: "website",
  },
};

export default function EventsHolidaysPage() {
  return <EventsHolidaysFramework />;
}
