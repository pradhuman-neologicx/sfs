import type { Metadata } from "next";
import CircularMessageFramework from "@/components/new-home/circular-message-framework";
import { getStrapiUrl, getStrapiHeaders } from "@/lib/strapi";

async function getCircularMessagesData() {
  try {
    const endpoint =
      "api/schools-o-sin-actionframeworksections?populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
    const fullUrl = getStrapiUrl(endpoint);
    const res = await fetch(fullUrl, {
      headers: getStrapiHeaders(),
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      console.warn(`Strapi fetch returned status ${res.status} for ${endpoint}`);
      return null;
    }

    const json = await res.json();
    if (json?.data && json.data.length > 0) {
      const circularItems = json.data.filter((item: any) =>
        item.Heading?.toLowerCase().includes("circular") ||
        item.Heading?.toLowerCase().includes("message") ||
        item.Heading?.toLowerCase().includes("messaging")
      );
      // Prefer the entry with KeyFeaturesTabel, or populated components (StepsToResult / QuestionCard / KeyFeatureCard)
      const withTable = circularItems.find(
        (item: any) =>
          Array.isArray(item.KeyFeaturesTabel) && item.KeyFeaturesTabel.length > 0
      );
      if (withTable) return withTable;

      return (
        circularItems.find(
          (item: any) =>
            (item.QuestionCard && item.QuestionCard.length > 0) ||
            (item.StepsToResult && item.StepsToResult.length > 0) ||
            (item.KeyFeatureCard && item.KeyFeatureCard.length > 0)
        ) ||
        circularItems[0] ||
        null
      );
    }
    return null;
  } catch (error) {
    console.error("Failed to fetch circular messages framework from Strapi:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getCircularMessagesData();
  const heading =
    data?.Heading?.trim() ||
    "School Circular & Messaging System for Better Communication";
  const description =
    data?.Discription?.trim() ||
    "Manage school circulars and messages with SchoolsOS. View circulars, attachments, inbox and sent messages, reply to users, and create messages easily.";

  return {
    title: `${heading} | SchoolsOS`,
    description,
    keywords: [
      "school circular management system",
      "school messaging system",
      "schoolsOS circulars and messages",
      "teacher student messaging software",
      "school announcements system",
      "digital circular software",
      "school communications app",
      "school notice board software"
    ],
    openGraph: {
      title: `${heading} | SchoolsOS`,
      description,
      url: "https://schoolforschools.ai/SchoolsOS/circular-messages",
      siteName: "School For Schools",
      type: "website",
    },
  };
}

export default async function CircularMessagesPage() {
  const data = await getCircularMessagesData();
  return <CircularMessageFramework initialData={data} />;
}
