"use client";

import React, { Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ComprehensiveFramework from "@/components/new-home/comprehensive-framework";
import StudentAttendanceFramework from "@/components/new-home/student-attendance-framework";
import CourseProgressFramework from "@/components/new-home/course-progress-framework";
import CircularMessageFramework from "@/components/new-home/circular-message-framework";
import SchoolPollFramework from "@/components/new-home/school-poll-framework";
import TeacherDiaryFramework from "@/components/new-home/teacher-diary-framework";
import MarksEntryFramework from "@/components/new-home/marks-entry-framework";
import DigitalReportCardsFramework from "@/components/new-home/digital-report-cards-framework";
import EventsHolidaysFramework from "@/components/new-home/events-holidays-framework";
import SelfAttendanceFramework from "@/components/new-home/self-attendance-framework";
import LeaveManagementFramework from "@/components/new-home/leave-management-framework";
import StudentManagementFramework from "@/components/new-home/student-management-framework";
import TimetableFramework from "@/components/new-home/timetable-framework";
import TransportBusAttendanceFramework from "@/components/new-home/transport-bus-attendance-framework";
import ProfileSettingsFramework from "@/components/new-home/profile-settings-framework";

function FrameworkContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const sectionParam = searchParams.get("section") || searchParams.get("tab") || "dashboard";
  
  const [activeTab, setActiveTab] = useState<string>(sectionParam);

  useEffect(() => {
    if (sectionParam) {
      const lower = sectionParam.toLowerCase();
      if (lower.includes("self")) {
        setActiveTab("self-attendance");
      } else if (lower.includes("bus") || lower.includes("transport")) {
        setActiveTab("transport-bus-attendance");
      } else if (lower.includes("profile") || lower.includes("account-setting") || lower.includes("account setting") || lower.includes("settings")) {
        setActiveTab("profile-settings");
      } else if (lower.includes("attendance")) {
        setActiveTab("student-attendance");
      } else if (lower.includes("progress") || lower.includes("course")) {
        setActiveTab("course-progress");
      } else if (lower.includes("circular") || lower.includes("message") || lower.includes("messaging")) {
        router.replace("/SchoolsOS/circular-messages");
        return;
      } else if (lower.includes("poll") || lower.includes("polls")) {
        router.replace("/SchoolsOS/poll");
        return;
      } else if (lower.includes("diary") || lower.includes("teacher-diary")) {
        router.replace("/SchoolsOS/teacher-diary");
        return;
      } else if (lower.includes("mark")) {
        setActiveTab("marks-entry-on-the-go");
      } else if (lower.includes("report") || lower.includes("card")) {
        setActiveTab("digital-report-cards");
      } else if (lower.includes("event") || lower.includes("holiday")) {
        setActiveTab("events-holidays");
      } else if (lower.includes("leave")) {
        setActiveTab("leave-management");
      } else if (lower.includes("student") && (lower.includes("management") || !lower.includes("attendance"))) {
        setActiveTab("student-management");
      } else if (lower.includes("timetable") || lower.includes("time-table") || lower.includes("time table")) {
        setActiveTab("timetable");
      } else {
        setActiveTab("dashboard");
      }
    }
  }, [sectionParam]);

  const handleTabChange = (tab: string) => {
    const lower = tab.toLowerCase();
    if (lower.includes("poll")) {
      router.push("/SchoolsOS/poll");
      return;
    }
    if (lower.includes("circular") || lower.includes("message")) {
      router.push("/SchoolsOS/circular-messages");
      return;
    }
    if (lower.includes("diary")) {
      router.push("/SchoolsOS/teacher-diary");
      return;
    }
    setActiveTab(tab);
    router.push(`/framework?section=${tab}`);
  };

  if (activeTab === "self-attendance" || activeTab === "self-attendance-overview") {
    return <SelfAttendanceFramework activeTab={activeTab} onTabChange={handleTabChange} />;
  }

  if (activeTab === "leave-management" || activeTab === "leave") {
    return <LeaveManagementFramework activeTab={activeTab} onTabChange={handleTabChange} />;
  }

  if (activeTab === "student-management" || activeTab === "students-management" || activeTab === "student") {
    return <StudentManagementFramework activeTab={activeTab} onTabChange={handleTabChange} />;
  }

  if (activeTab === "timetable" || activeTab === "time-table") {
    return <TimetableFramework activeTab={activeTab} onTabChange={handleTabChange} />;
  }

  if (activeTab === "transport-bus-attendance" || activeTab === "bus-attendance" || activeTab === "transport") {
    return <TransportBusAttendanceFramework activeTab={activeTab} onTabChange={handleTabChange} />;
  }

  if (activeTab === "profile-settings" || activeTab === "profile" || activeTab === "account-settings" || activeTab === "profile-and-account-settings" || activeTab === "settings") {
    return <ProfileSettingsFramework activeTab={activeTab} onTabChange={handleTabChange} />;
  }

  if (activeTab === "student-attendance") {
    return <StudentAttendanceFramework activeTab={activeTab} onTabChange={handleTabChange} />;
  }

  if (activeTab === "course-progress") {
    return <CourseProgressFramework activeTab={activeTab} onTabChange={handleTabChange} />;
  }

  if (activeTab === "circular-messages") {
    return <CircularMessageFramework activeTab={activeTab} onTabChange={handleTabChange} />;
  }

  if (activeTab === "school-polls" || sectionParam?.toLowerCase().includes("poll")) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 text-center">
        <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin mb-4"></div>
        <p className="text-on-surface-variant font-medium text-sm">
          Redirecting to /SchoolsOS/poll...
        </p>
      </div>
    );
  }

  if (activeTab === "teacher-diary" || sectionParam?.toLowerCase().includes("diary")) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 text-center">
        <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin mb-4"></div>
        <p className="text-on-surface-variant font-medium text-sm">
          Redirecting to /SchoolsOS/teacher-diary...
        </p>
      </div>
    );
  }

  if (activeTab === "marks-entry-on-the-go" || activeTab === "marks-entry") {
    return <MarksEntryFramework activeTab={activeTab} onTabChange={handleTabChange} />;
  }

  if (activeTab === "digital-report-cards" || activeTab === "report-cards") {
    return <DigitalReportCardsFramework activeTab={activeTab} onTabChange={handleTabChange} />;
  }

  if (activeTab === "events-holidays" || activeTab === "events" || activeTab === "holidays") {
    return <EventsHolidaysFramework activeTab={activeTab} onTabChange={handleTabChange} />;
  }

  return <ComprehensiveFramework activeTab={activeTab} onTabChange={handleTabChange} />;
}

export default function FrameworkPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background flex items-center justify-center">Loading Framework...</div>}>
      <FrameworkContent />
    </Suspense>
  );
}
