import type { Metadata } from "next";
import ProfileSettingsFramework from "@/components/new-home/profile-settings-framework";
import { getProfileSettingsData } from "@/lib/framework-server-data";
import { getStrapiString } from "@/lib/strapi-rich-text";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getProfileSettingsData();
  const heading =
    getStrapiString(data?.Heading).trim() ||
    "Teacher Profile & Account Settings in SchoolsOS";
  const description =
    getStrapiString(data?.Discription).trim() ||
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
      "schoolsOS profile settings"
    ],
    openGraph: {
      title: `${heading} | SchoolsOS`,
      description,
      url: "https://schoolforschools.ai/SchoolsOS/profile-settings",
      siteName: "School For Schools",
      type: "website",
    },
  };
}

export default async function ProfileSettingsPage() {
  const data = await getProfileSettingsData();
  return <ProfileSettingsFramework initialData={data} />;
}
