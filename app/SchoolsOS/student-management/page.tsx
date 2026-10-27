import type { Metadata } from "next";
import StudentManagementFramework from "@/components/new-home/student-management-framework";

export const metadata: Metadata = {
  title: "Student Management System for Schools | SchoolsOS",
  description: "Manage student information with SchoolsOS. View students by class and section, check student strength, access student lists and open detailed student profiles.",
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
    "student information system for schools"
  ],
  openGraph: {
    title: "Student Management System for Schools | SchoolsOS",
    description: "Manage student information with SchoolsOS. View students by class and section, check student strength, access student lists and open detailed student profiles.",
    url: "https://schoolforschools.ai/SchoolsOS/student-management",
    siteName: "School For Schools",
    type: "website",
  },
};

export default function StudentManagementPage() {
  return <StudentManagementFramework />;
}
