import type { Metadata } from "next";
import SchoolPollFramework from "@/components/new-home/school-poll-framework";
import { getStrapiUrl, getStrapiHeaders } from "@/lib/strapi";

async function getPollData() {
  try {
    const endpoint =
      "api/schools-o-sin-actionframeworksections?filters[id][$eq]=12&populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
    const fullUrl = getStrapiUrl(endpoint);
    const res = await fetch(fullUrl, {
      headers: getStrapiHeaders(),
      next: { revalidate: 60 },
    });

    if (res.ok) {
      const json = await res.json();
      if (json?.data && json.data.length > 0) {
        return json.data[0];
      }
    }

    // Fallback: search across all sections if filter by ID 12 fails
    const fallbackEndpoint =
      "api/schools-o-sin-actionframeworksections?populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
    const fallbackUrl = getStrapiUrl(fallbackEndpoint);
    const fallbackRes = await fetch(fallbackUrl, {
      headers: getStrapiHeaders(),
      next: { revalidate: 60 },
    });

    if (fallbackRes.ok) {
      const fallbackJson = await fallbackRes.json();
      if (fallbackJson?.data && fallbackJson.data.length > 0) {
        const pollItems = fallbackJson.data.filter((item: any) =>
          item.Heading?.toLowerCase().includes("poll")
        );
        const withTable = pollItems.find(
          (item: any) =>
            Array.isArray(item.KeyFeaturesTabel) && item.KeyFeaturesTabel.length > 0
        );
        if (withTable) return withTable;

        return (
          pollItems.find(
            (item: any) =>
              (item.QuestionCard && item.QuestionCard.length > 0) ||
              (item.StepsToResult && item.StepsToResult.length > 0) ||
              (item.KeyFeatureCard && item.KeyFeatureCard.length > 0)
          ) ||
          pollItems[0] ||
          null
        );
      }
    }
    return null;
  } catch (error) {
    console.error("Failed to fetch poll framework from Strapi:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPollData();
  const heading =
    data?.Heading?.trim() ||
    "School Poll Management System for Easy Digital Participation";
  const description =
    data?.Discription?.trim() ||
    "View and respond to school polls with SchoolsOS. Access active polls, select an option, submit your response and check poll submission status easily.";

  return {
    title: `${heading} | SchoolsOS`,
    description,
    keywords: [
      "school poll management system",
      "school polls software",
      "schoolsOS polls",
      "student survey app",
      "parent feedback polls",
      "digital school polling",
      "school decision voting",
      "teacher student polls"
    ],
    openGraph: {
      title: `${heading} | SchoolsOS`,
      description,
      url: "https://schoolforschools.ai/SchoolsOS/poll",
      siteName: "School For Schools",
      type: "website",
    },
  };
}

export default async function PollPage() {
  const data = await getPollData();
  return <SchoolPollFramework initialData={data} />;
}
