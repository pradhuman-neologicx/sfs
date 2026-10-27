import type { Metadata } from "next";
import ProfileSettingsFramework from "@/components/new-home/profile-settings-framework";

export const metadata: Metadata = {
  title: "Teacher Profile & Account Settings | SchoolsOS",
  description: "Manage your SchoolsOS teacher profile, view personal and transport details, check KRA information, switch linked accounts and change your password.",
  keywords: [
    "teacher profile management system",
    "teacher profile software",
    "school staff profile management",
    "teacher account settings",
    "school employee profile system",
    "teacher profile app"
  ],
  openGraph: {
    title: "Teacher Profile & Account Settings | SchoolsOS",
    description: "Manage your SchoolsOS teacher profile, view personal and transport details, check KRA information, switch linked accounts and change your password.",
    url: "https://schoolforschools.ai/SchoolsOS/profile-and-account-settings",
    siteName: "School For Schools",
    type: "website",
  },
};

export default function ProfileAndAccountSettingsPage() {
  return <ProfileSettingsFramework />;
}
