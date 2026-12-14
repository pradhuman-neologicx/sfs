import type { Metadata } from "next";
import SelfAttendanceFramework from "@/components/new-home/self-attendance-framework";
import { fetchStrapi } from "@/lib/strapi";

interface FrameworkSection {
  Heading?: string;
  Discription?: string;
  [key: string]: unknown;
}

interface FrameworkSectionsResponse {
  data?: FrameworkSection[] | null;
}

async function getSelfAttendanceData() {
  try {
    const endpoint =
      "api/schools-o-sin-actionframeworksections?filters[id][$eq]=21&populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
    const res = await fetchStrapi<FrameworkSectionsResponse>(endpoint, {
      next: { revalidate: 60 },
    });

    if (res.data?.length) {
      return res.data[0];
    }

    // Fallback: search across all sections if filter by ID 21 fails
    const fallbackEndpoint =
      "api/schools-o-sin-actionframeworksections?populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
    const fallbackRes = await fetchStrapi<FrameworkSectionsResponse>(fallbackEndpoint, {
      next: { revalidate: 60 },
    });

    const matched = fallbackRes.data?.find((item) => {
      const heading = item.Heading?.toLowerCase() ?? "";
      return heading.includes("self attendance") || heading.includes("self");
    });
    if (matched) return matched;

    return null;
  } catch (error) {
    console.error("Failed to fetch self attendance framework from Strapi:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getSelfAttendanceData();
  const heading =
    data?.Heading?.trim() ||
    "Teacher Self Attendance System for Schools";
  const description =
    data?.Discription?.trim() ||
    "Manage teacher self attendance with SchoolsOS. Check in and check out digitally, view monthly attendance summaries, review daily logs, working hours and attendance details.";

  return {
    title: `${heading} | SchoolsOS`,
    description,
    keywords: [
      "teacher self attendance system",
      "teacher attendance software",
      "school staff attendance system",
      "digital teacher attendance",
      "teacher check in check out system",
      "teacher attendance app",
      "teacher daily attendance",
      "self attendance for teachers",
      "teacher attendance tracking",
      "monthly teacher attendance report",
      "teacher working hours tracking"
    ],
    openGraph: {
      title: `${heading} | SchoolsOS`,
      description,
      url: "https://schoolforschools.ai/SchoolsOS/self-attendance",
      siteName: "School For Schools",
      type: "website",
    },
  };
}

export default async function SelfAttendancePage() {
  const data = await getSelfAttendanceData();
  return <SelfAttendanceFramework initialData={data} />;
}
