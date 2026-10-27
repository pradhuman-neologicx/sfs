import type { Metadata } from "next";
import SelfAttendanceFramework from "@/components/new-home/self-attendance-framework";

export const metadata: Metadata = {
  title: "Teacher Self Attendance System for Schools | SchoolsOS",
  description: "Manage teacher self attendance with SchoolsOS. Check in and check out digitally, view monthly attendance summaries, review daily logs, working hours and attendance details.",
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
    title: "Teacher Self Attendance System for Schools | SchoolsOS",
    description: "Manage teacher self attendance with SchoolsOS. Check in and check out digitally, view monthly attendance summaries, review daily logs, working hours and attendance details.",
    url: "https://schoolforschools.ai/SchoolsOS/self-attendance",
    siteName: "School For Schools",
    type: "website",
  },
};

export default function SelfAttendancePage() {
  return <SelfAttendanceFramework />;
}
