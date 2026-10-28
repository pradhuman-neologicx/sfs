import type { Metadata } from "next";
import TeacherDiaryFramework from "@/components/new-home/teacher-diary-framework";
import { getStrapiUrl, getStrapiHeaders } from "@/lib/strapi";

async function getTeacherDiaryData() {
  try {
    const endpoint =
      "api/schools-o-sin-actionframeworksections?filters[id][$eq]=15&populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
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

    // Fallback: search across all sections if filter by ID 15 fails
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
        const diaryItems = fallbackJson.data.filter((item: any) =>
          item.Heading?.toLowerCase().includes("diary")
        );
        const withTable = diaryItems.find(
          (item: any) =>
            Array.isArray(item.KeyFeaturesTabel) && item.KeyFeaturesTabel.length > 0
        );
        if (withTable) return withTable;

        return diaryItems[0] || null;
      }
    }

    return null;
  } catch (error) {
    console.error("Failed to fetch teacher diary framework from Strapi:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getTeacherDiaryData();
  const heading =
    data?.Heading?.trim() ||
    "Digital Teacher Diary Management System for Schools";
  const description =
    data?.Discription?.trim() ||
    "Manage daily teaching records with SchoolsOS Teacher Diary. Record class, section, subject, lessons, topics covered, modules, homework and notebook details.";

  return {
    title: `${heading} | SchoolsOS`,
    description,
    keywords: [
      "teacher diary management system",
      "digital teacher diary",
      "online teacher diary software",
      "teacher diary for schools",
      "teacher lesson diary",
      "school teacher diary software",
      "daily teaching diary",
      "digital lesson diary",
      "curriculum tracking for teachers",
      "teacher lesson records",
      "classroom teaching records"
    ],
    openGraph: {
      title: `${heading} | SchoolsOS`,
      description,
      url: "https://schoolforschools.ai/SchoolsOS/teacher-diary",
      siteName: "School For Schools",
      type: "website",
    },
  };
}

export default async function TeacherDiaryPage() {
  const data = await getTeacherDiaryData();
  return <TeacherDiaryFramework initialData={data} />;
}
