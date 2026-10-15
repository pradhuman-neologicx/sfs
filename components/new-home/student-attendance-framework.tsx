"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Home, 
  ChevronRight, 
  Share2, 
  Zap, 
  Calendar, 
  ShieldCheck, 
  CheckCircle2, 
  FileText, 
  UserCheck, 
  Grid, 
  Users, 
  Smartphone, 
  HelpCircle, 
  Layers, 
  CheckCircle, 
  Shield, 
  ChevronDown, 
  ArrowRight,
  Clock,
  RefreshCw,
  FileSpreadsheet,
  Filter,
  MousePointerClick,
  PieChart,
  Download,
  BookOpen,
  User,
  GraduationCap,
  Briefcase,
  Sliders,
  Presentation,
  UserCog,
  Check,
  Star,
  Award,
  Sparkles,
  Info,
  CheckSquare
} from 'lucide-react';

interface StudentAttendanceFrameworkProps {
  onTabChange?: (tab: string) => void;
  activeTab?: string;
}

export default function StudentAttendanceFramework({ onTabChange, activeTab = "student-attendance" }: StudentAttendanceFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqItems = [
    {
      question: "What is SchoolsOS Student Attendance?",
      answer: "SchoolsOS Student Attendance is a digital attendance feature that allows authorized users to manage student attendance by class and section, view attendance records, and download reports.",
      icon: UserCheck
    },
    {
      question: "Can teachers mark student attendance in SchoolsOS?",
      answer: "Yes. SchoolsOS includes a dedicated attendance function for marking student attendance. The mobile interface also includes a Mark Attendance option for teachers.",
      icon: CheckCircle2
    },
    {
      question: "Can attendance be managed section-wise?",
      answer: "Yes. Teachers can view and manage attendance according to the specific class and section available to them.",
      icon: Grid
    },
    {
      question: "Can teachers view attendance for individual students?",
      answer: "Yes. After selecting a specific class and section, teachers can view attendance records for the students in that group.",
      icon: User
    },
    {
      question: "Which attendance statuses are available?",
      answer: "The SchoolsOS mobile attendance screen includes options such as Present, Absent, Leave, Holiday, and Prep Leave.",
      icon: CheckSquare
    },
    {
      question: "Can teachers view a class attendance summary?",
      answer: "Yes. SchoolsOS provides a class summary and section list before users open the detailed student attendance screen.",
      icon: PieChart
    },
    {
      question: "Can student attendance reports be downloaded?",
      answer: "Yes. SchoolsOS allows users to download student attendance reports from the attendance module.",
      icon: Download
    },
    {
      question: "Can teachers choose a date range for attendance reports?",
      answer: "Yes. The report download interface allows users to select a From Date and To Date before downloading the attendance report.",
      icon: Calendar
    },
    {
      question: "Is student attendance available on mobile?",
      answer: "Yes. The SchoolsOS mobile interface includes a Mark Attendance workflow that allows teachers to select a class and access student attendance.",
      icon: Smartphone
    },
    {
      question: "Is Student Attendance part of Student Management?",
      answer: "Yes. Student Attendance is included within the Students Management area of SchoolsOS and is used for managing student attendance and attendance reports.",
      icon: ShieldCheck
    }
  ];

  return (
    <div className="bg-background font-body-md text-on-surface min-h-screen">
      {/* SEO JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "SoftwareApplication",
                "name": "SchoolsOS Student Attendance Management System",
                "operatingSystem": "Web-based, Android, iOS",
                "applicationCategory": "EducationalApplication",
                "description": "Manage class-wise and section-wise student attendance, roll calls, and downloadable reports with SchoolsOS.",
                "offers": {
                  "@type": "Offer",
                  "price": "0",
                  "priceCurrency": "USD"
                }
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://yourwebsite.com/"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "SchoolsOS",
                    "item": "https://yourwebsite.com/SchoolsOS"
                  },
                  {
                    "@type": "ListItem",
                    "position": 3,
                    "name": "Student Attendance",
                    "item": "https://yourwebsite.com/framework?section=student-attendance"
                  }
                ]
              },
              {
                "@type": "FAQPage",
                "mainEntity": faqItems.map(item => ({
                  "@type": "Question",
                  "name": item.question,
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": item.answer
                  }
                }))
              }
            ]
          })
        }}
      />

      <main className="w-full pt-6 bg-background">
        <div className="flex flex-col w-full">



          {/* Top Breadcrumb & Hero Area */}
          <section className="relative w-full overflow-hidden bg-surface py-margin-md lg:py-margin-lg">
            <div className="absolute -top-32 right-0 w-[550px] h-[550px] bg-gradient-to-br from-primary-fixed/25 via-primary-container/10 to-transparent rounded-full blur-3xl pointer-events-none -z-0"></div>
            
            <div className="max-w-7xl mx-auto px-margin relative z-10 flex flex-col gap-space-lg">
              {/* Breadcrumb Bar */}
              <div className="flex flex-wrap items-center justify-between gap-space-sm">
                <nav aria-label="Breadcrumb" className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
                  <Link className="hover:text-primary transition-colors flex items-center gap-1" href="/">
                    <Home className="w-4 h-4" />
                    Home
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-outline-variant" />
                  <Link className="hover:text-primary transition-colors" href="/SchoolsOS#schoolos-in-action">SchoolsOS</Link>
                  <ChevronRight className="w-3.5 h-3.5 text-outline-variant" />
                  <span className="text-primary font-bold">Feature: Student Attendance</span>
                </nav>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm border border-surface-container">
                  <span className="w-2 h-2 rounded-full bg-[#f48120] animate-pulse"></span>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-extrabold">SchoolsOS Student Management Module • Attendance Cockpit</span>
                </div>
              </div>

              {/* Hero Header & Value Proposition */}
              <div className="flex flex-col gap-gutter-lg max-w-4xl">
                {/* Left Hero Copy */}
                <div className="flex flex-col gap-space-md">
                  <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface font-extrabold leading-tight">
                    Student <span className="text-[#f48120]">Attendance Management</span> System for Schools
                  </h1>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                      Managing student attendance is a daily responsibility for every school. SchoolsOS makes the process easier by bringing class-wise and section-wise attendance into one structured system where teachers can view students, mark attendance, review attendance records, and download reports.
                    </p>
                    <p>
                      The Student Attendance feature is part of the SchoolsOS Student Management module and is designed to help teachers manage attendance for the classes and sections assigned to them. The system also supports downloadable attendance reports for easier record keeping.
                    </p>
                  </div>
                </div>
              </div>

              {/* Center Student Attendance Overview Image */}
              <div className="w-full mt-space-md flex justify-center">
                <div className="w-full rounded-2xl overflow-hidden bg-surface-container-lowest border border-surface-container shadow-sm p-2 sm:p-4">
                  <img 
                    src="/Schoolos Section/School attendence/overview.png" 
                    alt="SchoolsOS Student Attendance Overview" 
                    className="w-full h-auto object-contain rounded-xl"
                  />
                </div>
              </div>

            </div>
          </section>

          {/* Module Definition Section */}
          <section className="w-full py-margin-lg bg-surface-container-low" id="definition">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="max-w-3xl flex flex-col gap-space-xs">
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  What is the <span className="text-[#f48120]">SchoolsOS Student Attendance</span> System?
                </h2>
                <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-space-xs">
                  <p>
                    SchoolsOS Student Attendance is a digital attendance management feature that allows authorized users to manage student attendance by class and section.
                  </p>
                  <p>
                    Teachers can select the required class, open the relevant section, view students, review attendance information, and manage attendance records from one place. The system is designed around the school's class and section structure, making it easier to work with the correct group of students.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Practical Walkthrough & Workflow Section */}
          <section className="w-full py-margin-lg bg-surface" id="walkthrough">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  How to Manage Student Attendance in SchoolsOS
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Follow a simple step-by-step workflow to select classes, mark student attendance, review date logs, and export reports.
                </p>
              </div>

              {/* 7 Step Cards Stack - Dashboard Grid Style */}
              <div className="flex flex-col gap-gutter-lg">
                {/* Step 1 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  <div className="lg:col-span-8 flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">1</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 1: Open Module</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Open Student Attendance
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Go to <strong>Students Management</strong> from the SchoolsOS menu and select <strong>Attendance</strong>.</p>
                      <p>The Student Attendance screen displays the classes and sections available to the logged-in user.</p>
                      <p>The attendance module is designed for marking student attendance and accessing attendance reports.</p>
                    </div>
                  </div>
                  {/* Step 1 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/School attendence/1.png" 
                      alt="Step 1: Open Student Attendance" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  {/* Step 2 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl order-2 lg:order-1 flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/School attendence/2.png" 
                      alt="Step 2: Select the Class and Section" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                  <div className="lg:col-span-8 flex flex-col gap-space-md order-1 lg:order-2">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">2</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 2: Class Selection</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Select the Class and Section
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Use the <strong>Class Section dropdown</strong> to select the required class and section.</p>
                      <p>Once the correct section is selected, proceed to the attendance screen for that group of students.</p>
                      <p>This helps teachers manage attendance within the exact class and section they are responsible for.</p>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  <div className="lg:col-span-8 flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">3</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 3: Attendance Summary</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Review the Attendance Summary
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Teachers can review the attendance summary for a class before opening individual student records.</p>
                      <p>The class view displays section information along with attendance details for each section.</p>
                      <p>SchoolsOS supports viewing attendance according to both class and section.</p>
                    </div>
                  </div>
                  {/* Step 3 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/School attendence/3.png" 
                      alt="Step 3: Review the Attendance Summary" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                </div>

                {/* Step 4 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  {/* Step 4 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl order-2 lg:order-1 flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/School attendence/4.png" 
                      alt="Step 4: View Student Attendance Records" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                  <div className="lg:col-span-8 flex flex-col gap-space-md order-1 lg:order-2">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">4</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 4: Student Records</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      View Student Attendance Records
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Open the required section to view the list of students and their attendance records.</p>
                      <p>The interface displays student names along with attendance information across the available dates.</p>
                      <p>Users can view the attendance of students belonging to the selected class and section.</p>
                    </div>
                  </div>
                </div>

                {/* Step 5 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md border border-surface-container">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">5</span>
                    <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 5: Mark Attendance</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Mark Student Attendance
                  </h3>
                  <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    <p>On the SchoolsOS mobile interface, teachers can open <strong>Mark Attendance</strong> from the Teacher's Desk.</p>
                    <p>The Mark Attendance screen first displays a class summary and class list. Teachers can then select the required class or section and open the student attendance screen.</p>
                    <p>For each student, the teacher can select the relevant attendance status, including <strong>Present</strong>, <strong>Absent</strong>, <strong>Leave</strong>, <strong>Holiday</strong>, or <strong>Prep Leave</strong>.</p>
                  </div>
                </div>

                {/* Step 6 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  {/* Step 6 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl order-2 lg:order-1 flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/School attendence/6.png" 
                      alt="Step 6: Review Attendance by Date" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                  <div className="lg:col-span-8 flex flex-col gap-space-md order-1 lg:order-2">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">6</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 6: Date Review</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Review Attendance by Date
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>The attendance screen displays student records against dates, allowing teachers to review attendance for different days within the selected period.</p>
                      <p>This provides a structured way to review existing attendance rather than checking each day's record separately.</p>
                    </div>
                  </div>
                </div>

                {/* Step 7 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container" id="reports">
                  <div className="lg:col-span-8 flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">7</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 7: Download Reports</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Download the Attendance Report
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Click <strong>Download Report</strong> from the attendance screen.</p>
                      <p>Select the required <strong>From Date</strong> and <strong>To Date</strong>, then download the student attendance report.</p>
                      <p>Attendance report downloading is part of the Student Management attendance functionality documented in SchoolsOS.</p>
                    </div>
                  </div>
                  {/* Step 7 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/School attendence/7.png" 
                      alt="Step 7: Download the Attendance Report" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Operational Deep Dive Grid */}
          <section className="w-full py-margin-lg bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="max-w-3xl flex flex-col gap-space-xs">
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  In-Depth Operational Workflows
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                {/* Card 1 */}
                <div className="p-space-lg lg:p-margin rounded-xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col justify-between gap-space-md">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary mb-space-xs">
                      <Grid className="w-5 h-5" />
                    </div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface">
                      Manage Attendance by Class and Section
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Schools often have multiple sections within the same class. SchoolsOS keeps attendance organized around this structure.</p>
                      <p>Teachers can view a class summary, open the relevant section, and then access the students belonging to that section. This makes the attendance workflow easier to understand and helps users work with the correct student group.</p>
                      <p>The system also displays the total number of students within a class or section, giving teachers a quick overview before they begin managing attendance.</p>
                    </div>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="p-space-lg lg:p-margin rounded-xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col justify-between gap-space-md">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary mb-space-xs">
                      <User className="w-5 h-5" />
                    </div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface">
                      View Attendance at Student Level
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Along with class-level information, SchoolsOS allows teachers to review attendance for individual students.</p>
                      <p>Once a specific class and section is selected, the system displays the students within that group and their attendance records.</p>
                      <p>This helps teachers move from an overall class view to an individual student view whenever more detailed attendance information is required.</p>
                    </div>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="p-space-lg lg:p-margin rounded-xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col justify-between gap-space-md">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary mb-space-xs">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface">
                      Mark Student Attendance from Mobile
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>SchoolsOS also provides a mobile attendance workflow.</p>
                      <p>Teachers can open Mark Attendance, review their class summary, select a class or section, and access the list of students from their mobile device.</p>
                      <p>This allows attendance-related tasks to be accessed directly through the SchoolsOS mobile interface.</p>
                    </div>
                  </div>
                </div>

                {/* Card 4 */}
                <div className="p-space-lg lg:p-margin rounded-xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col justify-between gap-space-md">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary mb-space-xs">
                      <Download className="w-5 h-5" />
                    </div>
                    <h3 className="font-title-lg text-title-lg font-bold text-on-surface">
                      Download Student Attendance Reports
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Attendance records can also be downloaded for reporting and school records.</p>
                      <p>The report download screen allows the user to choose a starting date and ending date before generating the attendance report.</p>
                      <p>This gives schools a simple way to retrieve attendance information for a required period without manually preparing the report.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="w-full py-margin-lg bg-surface">
            <div className="max-w-7xl mx-auto px-margin">
              <div className="p-space-lg lg:p-margin-md rounded-xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col gap-space-md">
                <div className="max-w-3xl flex flex-col gap-space-xs">
                  <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">
                    Benefits of SchoolsOS Student Attendance
                  </h2>
                  <div className="flex flex-col gap-space-xs font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>SchoolsOS brings student attendance into the same platform used for other school activities.</p>
                    <p>Teachers can work with attendance according to class and section, view individual student records, use different attendance statuses, and download reports when required.</p>
                    <p>The structured workflow helps keep attendance information organized while allowing users to move easily between class-level and student-level records.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Key Features Section */}
          <section className="w-full py-margin-lg bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="max-w-3xl flex flex-col gap-space-xs">
                <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">
                  Key Features of Student Attendance
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  The SchoolsOS Student Attendance module provides teachers with a clear view of their assigned classes and attendance information.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm border border-surface-container">
                  <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary mb-space-xs">
                    <Grid className="w-5 h-5" />
                  </div>
                  <h3 className="font-title-lg text-title-lg font-bold text-on-surface">Class and Section-Wise Attendance</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">Attendance is organized according to class and section, helping teachers access the correct student group without searching through unrelated records.</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant/80 border-t border-surface-container pt-space-xs mt-auto">The SchoolsOS training material specifically describes the module as providing class and section-wise attendance of students.</p>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm border border-surface-container">
                  <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary mb-space-xs">
                    <PieChart className="w-5 h-5" />
                  </div>
                  <h3 className="font-title-lg text-title-lg font-bold text-on-surface">Daily Attendance Overview</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">The attendance screen provides an overview of assigned classes and sections.</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant/80 border-t border-surface-container pt-space-xs mt-auto">Teachers can view information related to students who are marked present, absent, or on leave, along with the attendance percentage shown for the class or section.</p>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm border border-surface-container">
                  <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary mb-space-xs">
                    <User className="w-5 h-5" />
                  </div>
                  <h3 className="font-title-lg text-title-lg font-bold text-on-surface">Student-Level Attendance Records</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">After selecting a class and section, teachers can view the attendance records of individual students.</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant/80 border-t border-surface-container pt-space-xs mt-auto">This makes it easier to check attendance for a particular student while still maintaining the larger class-level view.</p>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm border border-surface-container md:col-span-2 lg:col-span-2">
                  <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary mb-space-xs">
                    <CheckSquare className="w-5 h-5" />
                  </div>
                  <h3 className="font-title-lg text-title-lg font-bold text-on-surface">Multiple Attendance Status Options</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">The mobile attendance interface includes attendance options such as:</p>
                  <div className="flex flex-wrap gap-2 py-space-xs">
                    <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-md text-label-md font-bold flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#f48120]"></span> Present</span>
                    <span className="px-3 py-1 rounded-full bg-red-50 text-red-600 font-label-md text-label-md font-bold flex items-center gap-1.5 border border-red-200"><span className="w-2 h-2 rounded-full bg-red-600"></span> Absent</span>
                    <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 font-label-md text-label-md font-bold flex items-center gap-1.5 border border-amber-200"><span className="w-2 h-2 rounded-full bg-amber-700"></span> Leave</span>
                    <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-md text-label-md font-bold flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-gray-600"></span> Holiday</span>
                    <span className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md font-bold flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#f48120]"></span> Prep Leave</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant/80 border-t border-surface-container pt-space-xs mt-auto">These options give teachers more flexibility when recording a student's attendance status.</p>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm border border-surface-container">
                  <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary mb-space-xs">
                    <Download className="w-5 h-5" />
                  </div>
                  <h3 className="font-title-lg text-title-lg font-bold text-on-surface">Attendance Report Download</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">SchoolsOS allows attendance reports to be downloaded directly from the attendance module.</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant/80 border-t border-surface-container pt-space-xs mt-auto">Teachers can select the required date range and generate the report for the selected period.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Frequently Asked Questions Section */}
          <section className="w-full py-margin-lg bg-surface-container-low/70 border-t border-surface-container">
            <div className="max-w-4xl mx-auto px-margin flex flex-col gap-space-xl">
              {/* Section Header */}
              <div className="text-center flex flex-col items-center gap-space-xs max-w-2xl mx-auto">
                <span className="px-space-md py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-xs text-label-xs font-bold uppercase tracking-wider">
                  FREQUENTLY ASKED QUESTIONS
                </span>
                <h2 className="font-headline-lg text-headline-lg font-extrabold text-on-surface tracking-tight">
                  Frequently Asked Questions
                </h2>
              </div>

              {/* Accordion List */}
              <div className="flex flex-col gap-space-md">
                {faqItems.map((faq, index) => {
                  const isOpen = openFaq === index;
                  const IconComponent = faq.icon;
                  return (
                    <div
                      key={index}
                      className={`rounded-2xl transition-all duration-300 overflow-hidden border ${
                        isOpen
                          ? "bg-surface-container-lowest border-primary-container/40 shadow-md ring-1 ring-primary-container/20"
                          : "bg-surface-container-lowest border-surface-container hover:border-surface-container-high shadow-sm"
                      }`}
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="w-full p-space-lg text-left flex items-center justify-between gap-space-md transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-space-md">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              isOpen
                                ? "bg-primary-container text-white shadow-xs"
                                : "bg-surface-container-low text-primary"
                            }`}
                          >
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <h3 className="font-title-md text-title-md font-bold text-on-surface">
                            {faq.question}
                          </h3>
                        </div>
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                            isOpen
                              ? "bg-primary-fixed text-primary rotate-180"
                              : "bg-surface-container text-on-surface-variant"
                          }`}
                        >
                          <ChevronDown className="w-5 h-5" />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-space-lg pb-space-lg pt-0 border-t border-surface-container-low/60 mt-space-xs">
                          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed pt-space-md pl-14">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* CTA Banner Section */}
          <section className="w-full py-margin-lg bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-margin">
              <div className="relative rounded-xl bg-gray-900 text-white p-space-lg lg:p-margin-md overflow-hidden shadow-xl">
                <div className="relative z-10 max-w-3xl flex flex-col gap-space-md">
                  <h2 className="font-headline-lg text-headline-lg font-extrabold tracking-tight leading-tight text-white">
                    Manage Student Attendance with SchoolsOS
                  </h2>
                  <p className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    Bring class-wise and section-wise attendance into one structured school management system. With SchoolsOS, teachers can view assigned classes, manage individual student attendance, review attendance information, and download reports from one connected platform.
                  </p>
                  <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                    <Link href="/SchoolsOS" className="px-space-xl py-space-md rounded-lg bg-[#f48120] text-white font-title-sm text-title-sm font-bold shadow-md hover:bg-[#d97018] transition-all active:scale-[0.98] flex items-center gap-2">
                      <Calendar className="w-5 h-5" /> Book a SchoolsOS Demo
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
