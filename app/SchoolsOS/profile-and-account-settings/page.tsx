import type { Metadata } from "next";
import ProfileSettingsFramework from "@/components/new-home/profile-settings-framework";
import { getStrapiUrl, getStrapiHeaders } from "@/lib/strapi";

async function getProfileSettingsData() {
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
        const profileItems = json.data.filter((item: any) => {
          const heading = item.Heading?.toLowerCase() || "";
          return (
            heading.includes("profile") ||
            heading.includes("account settings") ||
            item.CardOverview?.some((c: any) =>
              c.Heading?.toLowerCase().includes("profile")
            )
          );
        });

        const withSteps = profileItems.find(
          (item: any) =>
            Array.isArray(item.StepsToResult) && item.StepsToResult.length > 0
        );
        if (withSteps) return withSteps;

        return profileItems[0] || null;
      }
    }

    return null;
  } catch (error) {
    console.error("Failed to fetch profile & settings framework from Strapi:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getProfileSettingsData();
  const heading =
    data?.Heading?.trim() ||
    "Teacher Profile & Account Settings in SchoolsOS";
  const description =
    data?.Discription?.trim() ||
    "Manage your SchoolsOS teacher profile, view personal and transport details, check KRA information, switch linked accounts and change your password.";

  return {
    title: `${heading} | SchoolsOS`,
    description,
    keywords: [
      "teacher profile management system",
      "teacher profile software",
      "school staff profile management",
      "teacher account settings",
      "school employee profile system",
      "teacher profile app",
      "change teacher password",
      "teacher personal details",
      "transport details",
      "teacher KRA",
      "switch parent account",
      "school app information",
      "schoolsOS profile settings",
    ],
    openGraph: {
      title: `${heading} | SchoolsOS`,
      description,
      url: "https://schoolforschools.ai/SchoolsOS/profile-and-account-settings",
      siteName: "School For Schools",
      type: "website",
    },
  };
}

export default async function ProfileAndAccountSettingsPage() {
  const data = await getProfileSettingsData();
  return <ProfileSettingsFramework initialData={data} />;
}
