import type { Metadata } from "next";
import DigitalReportCardsFramework from "@/components/new-home/digital-report-cards-framework";
import { getStrapiUrl, getStrapiHeaders } from "@/lib/strapi";

async function getDigitalReportCardsData() {
  try {
    const endpoint =
      "api/schools-o-sin-actionframeworksections?filters[id][$eq]=19&populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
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

    // Fallback: search across all sections if filter by ID 19 fails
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
        const reportItems = fallbackJson.data.filter((item: any) =>
          item.Heading?.toLowerCase().includes("report") ||
          item.Heading?.toLowerCase().includes("report card") ||
          item.CardOverview?.some((c: any) =>
            c.Heading?.toLowerCase().includes("report")
          )
        );

        const withTable = reportItems.find(
          (item: any) =>
            Array.isArray(item.KeyFeaturesTabel) && item.KeyFeaturesTabel.length > 0
        );
        if (withTable) return withTable;

        return reportItems[0] || null;
      }
    }

    return null;
  } catch (error) {
    console.error("Failed to fetch digital report cards framework from Strapi:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getDigitalReportCardsData();
  const heading =
    data?.Heading?.trim() ||
    "Digital Report Card System for Schools";
  const description =
    data?.Discription?.trim() ||
    "Create and manage digital student report cards with SchoolsOS. Select class, section, term and template, generate report cards and access them online.";

  return {
    title: `${heading} | SchoolsOS`,
    description,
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
      "digital school report cards",
    ],
    openGraph: {
      title: `${heading} | SchoolsOS`,
      description,
      url: "https://schoolforschools.ai/SchoolsOS/digital-report-cards",
      siteName: "School For Schools",
      type: "website",
    },
  };
}

export default async function DigitalReportCardsPage() {
  const data = await getDigitalReportCardsData();
  return <DigitalReportCardsFramework initialData={data} />;
}
