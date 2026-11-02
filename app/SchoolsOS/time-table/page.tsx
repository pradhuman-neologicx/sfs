import type { Metadata } from "next";
import TimetableFramework from "@/components/new-home/timetable-framework";
import { getStrapiUrl, getStrapiHeaders } from "@/lib/strapi";

async function getTimeTableData() {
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
        const timetableItems = json.data.filter((item: any) => {
          const heading = item.Heading?.toLowerCase() || "";
          return (
            heading.includes("timetable") ||
            heading.includes("time table") ||
            item.CardOverview?.some((c: any) =>
              c.Heading?.toLowerCase().includes("timetable") ||
              c.Heading?.toLowerCase().includes("time table")
            )
          );
        });

        const withSteps = timetableItems.find(
          (item: any) =>
            Array.isArray(item.StepsToResult) && item.StepsToResult.length > 0
        );
        if (withSteps) return withSteps;

        return timetableItems[0] || null;
      }
    }

    return null;
  } catch (error) {
    console.error("Failed to fetch timetable framework from Strapi:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getTimeTableData();
  const heading =
    data?.Heading?.trim() ||
    "Digital School Timetable for Teachers";
  const description =
    data?.Discription?.trim() ||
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
  const data = await getTimeTableData();
  return <TimetableFramework initialData={data} />;
}
