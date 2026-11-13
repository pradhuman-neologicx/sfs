import type { Metadata } from "next";
import CircularMessageFramework from "@/components/new-home/circular-message-framework";
import { getStrapiUrl, getStrapiHeaders } from "@/lib/strapi";

async function getCircularMessagesData() {
  try {
    // Fetch framework sections matching Circular to retrieve both ID 71 (newest entry with uploaded images) and ID 9
    const endpoint =
      "api/schools-o-sin-actionframeworksections?filters[Heading][$containsi]=Circular&populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
    const fullUrl = getStrapiUrl(endpoint);
    const res = await fetch(fullUrl, {
      headers: getStrapiHeaders(),
      next: { revalidate: 60 },
    });

    if (res.ok) {
      const json = await res.json();
      if (json?.data && json.data.length > 0) {
        const items = json.data;

        // Prioritize the entry that has images uploaded (ID 71) or the newest updated entry
        const itemWithImages =
          items.find(
            (item: any) =>
              item.CardOverview?.some(
                (c: any) =>
                  c.OverviewImage?.url ||
                  (Array.isArray(c.OverviewImage) && c.OverviewImage.length > 0)
              ) ||
              item.StepsToResult?.some((s: any) =>
                s.StepsCard?.some((sc: any) =>
                  Array.isArray(sc.Image)
                    ? sc.Image.length > 0
                    : Boolean(sc.Image?.url || sc.StepsImage)
                )
              )
          ) ||
          items.find((item: any) => item.id === 71) ||
          items.sort(
            (a: any, b: any) =>
              new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          )[0];

        const otherItem = items.find((i: any) => i.id !== itemWithImages.id);

        // Merge: ensure we have both the uploaded images from ID 71 AND the QuestionCards/FAQs from ID 9
        const merged = {
          ...otherItem,
          ...itemWithImages,
          CardOverview:
            itemWithImages.CardOverview?.length > 0
              ? itemWithImages.CardOverview
              : otherItem?.CardOverview,
          StepsToResult:
            itemWithImages.StepsToResult?.length > 0
              ? itemWithImages.StepsToResult
              : otherItem?.StepsToResult,
          KeyFeatureCard:
            itemWithImages.KeyFeatureCard?.length > 0
              ? itemWithImages.KeyFeatureCard
              : otherItem?.KeyFeatureCard,
          KeyFeaturesTabel:
            itemWithImages.KeyFeaturesTabel?.length > 0
              ? itemWithImages.KeyFeaturesTabel
              : otherItem?.KeyFeaturesTabel,
          QuestionCard:
            Array.isArray(itemWithImages.QuestionCard) &&
            itemWithImages.QuestionCard.length > 0
              ? itemWithImages.QuestionCard
              : otherItem?.QuestionCard || [],
          FrequentlyAskedQuestion:
            Array.isArray(itemWithImages.FrequentlyAskedQuestion) &&
            itemWithImages.FrequentlyAskedQuestion.length > 0
              ? itemWithImages.FrequentlyAskedQuestion
              : otherItem?.FrequentlyAskedQuestion || [],
          CTASection: itemWithImages.CTASection || otherItem?.CTASection,
        };

        return merged;
      }
    }

    // Direct fallback for ID 71 if title query fails
    const id71Endpoint =
      "api/schools-o-sin-actionframeworksections?filters[id][$eq]=71&populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
    const id71Url = getStrapiUrl(id71Endpoint);
    const id71Res = await fetch(id71Url, {
      headers: getStrapiHeaders(),
      next: { revalidate: 60 },
    });

    if (id71Res.ok) {
      const id71Json = await id71Res.json();
      if (id71Json?.data && id71Json.data.length > 0) {
        return id71Json.data[0];
      }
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
