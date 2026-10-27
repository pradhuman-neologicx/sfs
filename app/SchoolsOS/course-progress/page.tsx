import type { Metadata } from "next";
import CourseProgressFramework from "@/components/new-home/course-progress-framework";
import { getStrapiUrl, getStrapiHeaders } from "@/lib/strapi";

async function getCourseProgressData() {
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
      return (
        json.data.find(
          (item: any) =>
            item.Heading?.toLowerCase().includes("course progress") ||
            item.CardOverview?.some((c: any) =>
              c.Heading?.toLowerCase().includes("course progress")
            )
        ) || null
      );
    }
    return null;
  } catch (error) {
    console.error("Failed to fetch course progress framework from Strapi:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getCourseProgressData();
  const heading = data?.Heading?.trim() || "Course Progress Tracking Software for Schools";
  const description =
    data?.Discription?.trim() ||
    "Track course progress by class, section and subject with SchoolsOS. View curriculum completion, chapter progress and syllabus status.";

  return {
    title: `${heading} | SchoolsOS`,
    description,
    keywords: [
      "course progress tracking software",
      "curriculum tracking for schools",
      "schoolsOS course progress",
      "syllabus tracking software",
      "class wise course progress",
      "section wise course progress",
      "subject wise course progress",
      "chapter completion percentage",
      "school curriculum management"
    ],
    openGraph: {
      title: `${heading} | SchoolsOS`,
      description,
      url: "https://schoolforschools.ai/SchoolsOS/course-progress",
      siteName: "School For Schools",
      type: "website",
    },
  };
}

export default async function CourseProgressPage() {
  const data = await getCourseProgressData();
  return <CourseProgressFramework initialData={data} />;
}
