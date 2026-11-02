import type { Metadata } from "next";
import TransportBusAttendanceFramework from "@/components/new-home/transport-bus-attendance-framework";
import { getStrapiUrl, getStrapiHeaders } from "@/lib/strapi";

async function getTransportBusAttendanceData() {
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
        const transportItems = json.data.filter((item: any) => {
          const heading = item.Heading?.toLowerCase() || "";
          return (
            heading.includes("transport") ||
            heading.includes("bus attendance") ||
            item.CardOverview?.some((c: any) =>
              c.Heading?.toLowerCase().includes("transport") ||
              c.Heading?.toLowerCase().includes("bus attendance")
            )
          );
        });

        const withSteps = transportItems.find(
          (item: any) =>
            Array.isArray(item.StepsToResult) && item.StepsToResult.length > 0
        );
        if (withSteps) return withSteps;

        return transportItems[0] || null;
      }
    }

    return null;
  } catch (error) {
    console.error("Failed to fetch transport bus attendance framework from Strapi:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getTransportBusAttendanceData();
  const heading =
    data?.Heading?.trim() ||
    "Transport Bus Attendance System for Schools";
  const description =
    data?.Discription?.trim() ||
    "Manage student bus attendance route-wise with SchoolsOS. Select transport routes, mark student attendance, record timings and download attendance reports.";

  return {
    title: `${heading} | SchoolsOS`,
    description,
    keywords: [
      "school bus attendance system",
      "student bus attendance system",
      "school transport attendance software",
      "bus attendance management system",
      "student transport tracking software",
      "school bus attendance software",
      "route-wise bus attendance",
      "student transport attendance",
      "bus incharge attendance",
      "school transport management",
      "bus attendance report",
      "schoolsOS transport bus attendance"
    ],
    openGraph: {
      title: `${heading} | SchoolsOS`,
      description,
      url: "https://schoolforschools.ai/SchoolsOS/transport-bus-attendance",
      siteName: "School For Schools",
      type: "website",
    },
  };
}

export default async function TransportBusAttendancePage() {
  const data = await getTransportBusAttendanceData();
  return <TransportBusAttendanceFramework initialData={data} />;
}
