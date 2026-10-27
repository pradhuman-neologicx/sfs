import type { Metadata } from "next";
import LeaveManagementFramework from "@/components/new-home/leave-management-framework";

export const metadata: Metadata = {
  title: "School Leave Management System for Teachers | SchoolsOS",
  description: "Apply for leave, check leave balances, track request status, view leave history and manage supporting documents with SchoolsOS Leave Management.",
  keywords: [
    "school leave management system",
    "teacher leave management system",
    "staff leave management software",
    "school leave request system",
    "employee leave management for schools",
    "online leave application for teachers",
    "teacher leave request",
    "leave balance tracking",
    "leave request status",
    "staff leave history",
    "digital leave application"
  ],
  openGraph: {
    title: "School Leave Management System for Teachers | SchoolsOS",
    description: "Apply for leave, check leave balances, track request status, view leave history and manage supporting documents with SchoolsOS Leave Management.",
    url: "https://schoolforschools.ai/SchoolsOS/leave-management",
    siteName: "School For Schools",
    type: "website",
  },
};

export default function LeaveManagementPage() {
  return <LeaveManagementFramework />;
}
