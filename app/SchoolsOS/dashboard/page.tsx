import type { Metadata } from "next";
import ComprehensiveFramework from "@/components/new-home/comprehensive-framework";
import { getStrapiUrl, getStrapiHeaders } from "@/lib/strapi";

export const metadata: Metadata = {
  title: "School ERP Dashboard for Smarter School Management | SchoolsOS",
  description: "Use the SchoolsOS ERP dashboard to access school modules, quick actions, student birthdays, and upcoming events from web and mobile.",
  keywords: [
    "school erp dashboard",
    "school management dashboard",
    "schoolsOS dashboard",
    "centralized school management",
    "school quick actions",
    "student birthdays dashboard",
    "school events dashboard",
    "role-based school erp"
  ],
  openGraph: {
    title: "School ERP Dashboard for Smarter School Management | SchoolsOS",
    description: "Use the SchoolsOS ERP dashboard to access school modules, quick actions, student birthdays, and upcoming events from web and mobile.",
    url: "https://schoolforschools.ai/SchoolsOS/dashboard",
    siteName: "School For Schools",
    type: "website",
  },
};

async function getDashboardData() {
  try {
    const endpoint = "api/schools-o-sin-actionframeworksections?populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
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
      return (
        json.data.find(
          (item: any) =>
            item.Heading?.toLowerCase().includes("dashboard") ||
            item.CardOverview?.some((c: any) => c.Heading?.toLowerCase().includes("dashboard"))
        ) || json.data[0]
      );
    }
    return null;
  } catch (error) {
    console.error("Failed to fetch dashboard framework from Strapi:", error);
    return null;
  }
}

export default async function DashboardPage() {
  const data = await getDashboardData();
  return <ComprehensiveFramework initialData={data} />;
}
