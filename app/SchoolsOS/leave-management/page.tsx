import type { Metadata } from "next";
import LeaveManagementFramework from "@/components/new-home/leave-management-framework";
import { getStrapiUrl, getStrapiHeaders } from "@/lib/strapi";

async function getLeaveManagementData() {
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
        const leaveItems = json.data.filter((item: any) =>
          item.Heading?.toLowerCase().includes("leave") ||
          item.CardOverview?.some((c: any) =>
            c.Heading?.toLowerCase().includes("leave")
          )
        );

        const withTable = leaveItems.find(
          (item: any) =>
            Array.isArray(item.KeyFeaturesTabel) && item.KeyFeaturesTabel.length > 0
        );
        if (withTable) return withTable;

        return leaveItems[0] || null;
      }
    }

    return null;
  } catch (error) {
    console.error("Failed to fetch leave management framework from Strapi:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getLeaveManagementData();
  const heading =
    data?.Heading?.trim() ||
    "Digital Leave Management System for Teachers & School Staff";
  const description =
    data?.Discription?.trim() ||
    "Apply for leave, check leave balances, track request status, view leave history and manage supporting documents with SchoolsOS Leave Management.";

  return {
    title: `${heading} | SchoolsOS`,
    description,
    keywords: [
      "school leave management system",
      "teacher leave management system",
      "staff leave management software",
      "school leave request system",
      "employee leave management for schools",
      "online leave application for teachers",
      "teacher leave request",
      "leave balance tracking",
      "leave request status",
      "staff leave history",
      "digital leave application",
      "leave station status",
      "full day half day leave",
      "schoolsOS leave management",
    ],
    openGraph: {
      title: `${heading} | SchoolsOS`,
      description,
      url: "https://schoolforschools.ai/SchoolsOS/leave-management",
      siteName: "School For Schools",
      type: "website",
    },
  };
}

export default async function LeaveManagementPage() {
  const data = await getLeaveManagementData();
  return <LeaveManagementFramework initialData={data} />;
}
