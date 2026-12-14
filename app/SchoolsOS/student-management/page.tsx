import type { Metadata } from "next";
import StudentManagementFramework from "@/components/new-home/student-management-framework";
import { getStudentManagementData } from "@/lib/framework-server-data";
import { getStrapiString } from "@/lib/strapi-rich-text";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getStudentManagementData();
  const heading =
    getStrapiString(data?.Heading).trim() ||
    "Student Management System for Organized Student Records";
  const description =
    getStrapiString(data?.Discription).trim() ||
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
