import type { Metadata } from "next";
import TransportBusAttendanceFramework from "@/components/new-home/transport-bus-attendance-framework";

export const metadata: Metadata = {
  title: "School Bus Attendance System | SchoolsOS",
  description: "Manage student bus attendance route-wise with SchoolsOS. Select transport routes, mark student attendance, record timings and download attendance reports.",
  keywords: [
    "school bus attendance system",
    "student bus attendance system",
    "school transport attendance software",
    "bus attendance management system",
    "student transport tracking software",
    "school bus attendance software",
    "route-wise bus attendance",
    "student transport attendance",
    "bus incharge attendance",
    "school transport management",
    "bus attendance report"
  ],
  openGraph: {
    title: "School Bus Attendance System | SchoolsOS",
    description: "Manage student bus attendance route-wise with SchoolsOS. Select transport routes, mark student attendance, record timings and download attendance reports.",
    url: "https://schoolforschools.ai/SchoolsOS/transport-bus-attendance",
    siteName: "School For Schools",
    type: "website",
  },
};

export default function TransportBusAttendancePage() {
  return <TransportBusAttendanceFramework />;
}
