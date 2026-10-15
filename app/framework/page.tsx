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

function FrameworkContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const sectionParam = searchParams.get("section") || searchParams.get("tab") || "dashboard";
  
  const [activeTab, setActiveTab] = useState<string>(sectionParam);

  useEffect(() => {
    if (sectionParam) {
      const lower = sectionParam.toLowerCase();
      if (lower.includes("attendance")) {
        setActiveTab("student-attendance");
      } else if (lower.includes("progress") || lower.includes("course")) {
        setActiveTab("course-progress");
      } else if (lower.includes("circular") || lower.includes("message") || lower.includes("messaging")) {
        setActiveTab("circular-messages");
      } else if (lower.includes("poll") || lower.includes("polls")) {
        setActiveTab("school-polls");
      } else if (lower.includes("diary") || lower.includes("teacher-diary")) {
        setActiveTab("teacher-diary");
      } else if (lower.includes("mark")) {
        setActiveTab("marks-entry-on-the-go");
      } else if (lower.includes("report") || lower.includes("card")) {
        setActiveTab("digital-report-cards");
      } else if (lower.includes("event") || lower.includes("holiday")) {
        setActiveTab("events-holidays");
      } else {
        setActiveTab("dashboard");
      }
    }
  }, [sectionParam]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    router.push(`/framework?section=${tab}`);
  };

  if (activeTab === "student-attendance") {
    return <StudentAttendanceFramework activeTab={activeTab} onTabChange={handleTabChange} />;
  }

  if (activeTab === "course-progress") {
    return <CourseProgressFramework activeTab={activeTab} onTabChange={handleTabChange} />;
  }

  if (activeTab === "circular-messages") {
    return <CircularMessageFramework activeTab={activeTab} onTabChange={handleTabChange} />;
  }

  if (activeTab === "school-polls") {
    return <SchoolPollFramework activeTab={activeTab} onTabChange={handleTabChange} />;
  }

  if (activeTab === "teacher-diary") {
    return <TeacherDiaryFramework activeTab={activeTab} onTabChange={handleTabChange} />;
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
