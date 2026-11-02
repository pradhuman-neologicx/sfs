import type { Metadata } from "next";
import StudentManagementFramework from "@/components/new-home/student-management-framework";
import { getStrapiUrl, getStrapiHeaders } from "@/lib/strapi";

async function getStudentManagementData() {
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
        const studentItems = json.data
          .filter((item: any) => {
            const heading = item.Heading?.toLowerCase() || "";
            return (
              (heading.includes("student management") ||
                heading.includes("organized student records") ||
                (heading.includes("student") &&
                  !heading.includes("attendance") &&
                  !heading.includes("report card") &&
                  !heading.includes("result"))) ||
              item.CardOverview?.some((c: any) =>
                c.Heading?.toLowerCase().includes("student management")
              )
            );
          })
          .sort((a: any, b: any) => (b.id || 0) - (a.id || 0));

        const withTable = studentItems.find(
          (item: any) =>
            Array.isArray(item.KeyFeaturesTabel) && item.KeyFeaturesTabel.length > 0
        );
        if (withTable) return withTable;

        return studentItems[0] || null;
      }
    }

    return null;
  } catch (error) {
    console.error("Failed to fetch student management framework from Strapi:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getStudentManagementData();
  const heading =
    data?.Heading?.trim() ||
    "Student Management System for Organized Student Records";
  const description =
    data?.Discription?.trim() ||
    "Manage student information with SchoolsOS. View students by class and section, check student strength, access student lists and open detailed student profiles.";

  return {
    title: `${heading} | SchoolsOS`,
    description,
    keywords: [
      "student management system for schools",
      "school student management software",
      "student information management system",
      "student database software",
      "student profile management",
      "school student records system",
      "student details software",
      "class-wise student list",
      "section-wise student records",
      "digital student profiles",
      "student information system for schools",
      "student strength tracking",
      "student cards",
      "schoolsOS student management"
    ],
    openGraph: {
      title: `${heading} | SchoolsOS`,
      description,
      url: "https://schoolforschools.ai/SchoolsOS/student-management",
      siteName: "School For Schools",
      type: "website",
    },
  };
}

export default async function StudentManagementPage() {
  const data = await getStudentManagementData();
  return <StudentManagementFramework initialData={data} />;
}
