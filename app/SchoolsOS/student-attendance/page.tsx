import type { Metadata } from "next";
import StudentAttendanceFramework from "@/components/new-home/student-attendance-framework";
import { getStrapiUrl, getStrapiHeaders } from "@/lib/strapi";

async function getStudentAttendanceData() {
  try {
    const endpoint =
      "api/schools-o-sin-actionframeworksections?populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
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
            (item.Heading?.toLowerCase().includes("student attendance") ||
              item.Heading?.toLowerCase().includes("attendance")) &&
            !item.Heading?.toLowerCase().includes("self") &&
            !item.Heading?.toLowerCase().includes("bus") &&
            !item.Heading?.toLowerCase().includes("transport")
        ) || null
      );
    }
    return null;
  } catch (error) {
    console.error("Failed to fetch student attendance framework from Strapi:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getStudentAttendanceData();
  const heading = data?.Heading?.trim() || "Student Attendance Management System for Schools";
  const description =
    data?.Discription?.trim() ||
    "Track and manage student attendance by class and section with SchoolsOS. Mark attendance, view attendance summaries and download reports easily.";

  return {
    title: `${heading} | SchoolsOS`,
    description,
    openGraph: {
      title: `${heading} | SchoolsOS`,
      description,
      url: "https://schoolforschools.ai/SchoolsOS/student-attendance",
      siteName: "School For Schools",
      type: "website",
    },
  };
}

export default async function StudentAttendancePage() {
  const data = await getStudentAttendanceData();
  return <StudentAttendanceFramework initialData={data} />;
}
