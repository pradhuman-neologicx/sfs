import type { Metadata } from "next";
import TeacherDiaryFramework from "@/components/new-home/teacher-diary-framework";

export const metadata: Metadata = {
  title: "Teacher Diary Management System for Schools | SchoolsOS",
  description: "Manage daily teaching records with SchoolsOS Teacher Diary. Record class, section, subject, lessons, topics covered, modules, homework and notebook details.",
  keywords: [
    "teacher diary management system",
    "digital teacher diary",
    "online teacher diary software",
    "teacher diary for schools",
    "teacher lesson diary",
    "school teacher diary software",
    "daily teaching diary",
    "digital lesson diary",
    "curriculum tracking for teachers",
    "teacher lesson records",
    "classroom teaching records"
  ],
  openGraph: {
    title: "Teacher Diary Management System for Schools | SchoolsOS",
    description: "Manage daily teaching records with SchoolsOS Teacher Diary. Record class, section, subject, lessons, topics covered, modules, homework and notebook details.",
    url: "https://schoolforschools.ai/SchoolsOS/teacher-diary",
    siteName: "School For Schools",
    type: "website",
  },
};

export default function TeacherDiaryPage() {
  return <TeacherDiaryFramework />;
}
