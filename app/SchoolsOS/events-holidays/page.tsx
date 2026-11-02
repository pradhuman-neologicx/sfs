import type { Metadata } from "next";
import EventsHolidaysFramework from "@/components/new-home/events-holidays-framework";
import { getStrapiUrl, getStrapiHeaders } from "@/lib/strapi";

async function getEventsHolidaysData() {
  try {
    const endpoint =
      "api/schools-o-sin-actionframeworksections?populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
    const fullUrl = getStrapiUrl(endpoint);
    const res = await fetch(fullUrl, {
      headers: getStrapiHeaders(),
      next: { revalidate: 60 },
    });

    if (res.ok) {
      const json = await res.json();
      if (json?.data && json.data.length > 0) {
        const eventItems = json.data.filter((item: any) =>
          item.Heading?.toLowerCase().includes("event") ||
          item.Heading?.toLowerCase().includes("holiday") ||
          item.CardOverview?.some((c: any) =>
            c.Heading?.toLowerCase().includes("event") ||
            c.Heading?.toLowerCase().includes("holiday")
          )
        );

        const withTable = eventItems.find(
          (item: any) =>
            Array.isArray(item.KeyFeaturesTabel) && item.KeyFeaturesTabel.length > 0
        );
        if (withTable) return withTable;

        return eventItems[0] || null;
      }
    }

    return null;
  } catch (error) {
    console.error("Failed to fetch events and holidays framework from Strapi:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getEventsHolidaysData();
  const heading =
    data?.Heading?.trim() ||
    "School Events & Holiday Calendar";
  const description =
    data?.Discription?.trim() ||
    "View school events and holidays with SchoolsOS. Check monthly calendars, upcoming events, holiday dates and event details from web and mobile.";

  return {
    title: `${heading} | SchoolsOS`,
    description,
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
      "school event schedule",
    ],
    openGraph: {
      title: `${heading} | SchoolsOS`,
      description,
      url: "https://schoolforschools.ai/SchoolsOS/events-holidays",
      siteName: "School For Schools",
      type: "website",
    },
  };
}

export default async function EventsHolidaysPage() {
  const data = await getEventsHolidaysData();
  return <EventsHolidaysFramework initialData={data} />;
}
