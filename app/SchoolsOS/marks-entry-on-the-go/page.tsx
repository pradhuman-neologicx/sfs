import type { Metadata } from "next";
import MarksEntryFramework from "@/components/new-home/marks-entry-framework";
import { getStrapiUrl, getStrapiHeaders } from "@/lib/strapi";

async function getMarksEntryData() {
  try {
    const endpoint =
      "api/schools-o-sin-actionframeworksections?filters[id][$eq]=17&populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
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

    // Fallback: search across all sections if filter by ID 17 fails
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
        const marksItems = fallbackJson.data.filter((item: any) =>
          item.Heading?.toLowerCase().includes("marks") ||
          item.Heading?.toLowerCase().includes("mark")
        );
        const withTable = marksItems.find(
          (item: any) =>
            Array.isArray(item.KeyFeaturesTabel) && item.KeyFeaturesTabel.length > 0
        );
        if (withTable) return withTable;

        return marksItems[0] || null;
      }
    }

    return null;
  } catch (error) {
    console.error("Failed to fetch marks entry framework from Strapi:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getMarksEntryData();
  const heading =
    data?.Heading?.trim() ||
    "Online Marks Entry System for Schools";
  const description =
    data?.Discription?.trim() ||
    "Enter and manage student marks digitally with SchoolsOS. Select term, class, section and subject, track marks entry progress, import marks and download reports.";

  return {
    title: `${heading} | SchoolsOS`,
    description,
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
      title: `${heading} | SchoolsOS`,
      description,
      url: "https://schoolforschools.ai/SchoolsOS/marks-entry-on-the-go",
      siteName: "School For Schools",
      type: "website",
    },
  };
}

export default async function MarksEntryPage() {
  const data = await getMarksEntryData();
  return <MarksEntryFramework initialData={data} />;
}
