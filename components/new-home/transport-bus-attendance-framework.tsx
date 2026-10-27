"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Home, 
  ChevronRight, 
  ChevronLeft,
  Calendar, 
  CheckCircle2, 
  FileText, 
  Users, 
  Smartphone, 
  ChevronDown, 
  ArrowRight,
  Clock,
  Sparkles,
  Bus,
  MapPin,
  Route,
  FileDown,
  Search,
  Image as ImageIcon,
  CalendarDays,
  Timer,
  CheckSquare,
  ShieldCheck,
  Layers,
  CalendarRange,
  ClipboardList
} from 'lucide-react';

interface TransportBusAttendanceFrameworkProps {
  onTabChange?: (tab: string) => void;
  activeTab?: string;
}

interface StepImagePlaceholderProps {
  stepNum: number;
  title: string;
  src: string;
}

function StepImagePlaceholder({ stepNum, title, src }: StepImagePlaceholderProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="w-full bg-surface-container-low p-space-md rounded-xl flex items-center justify-center border border-surface-container overflow-hidden min-h-[220px] sm:min-h-[260px]">
      {!imageError ? (
        <div className="relative w-full flex items-center justify-center">
          <img
            src={src}
            alt={`Step ${stepNum}: ${title}`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container transition-opacity duration-300 ${
              imageLoaded ? "opacity-100" : "opacity-0 absolute"
            }`}
          />
          {!imageLoaded && (
            <div className="w-full aspect-[16/10] min-h-[220px] rounded-lg border-2 border-dashed border-[#f48120]/30 bg-surface-container-lowest/80 flex flex-col items-center justify-center p-6 text-center transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#f48120]/10 text-[#f48120] flex items-center justify-center mb-2.5 shadow-xs">
                <ImageIcon className="w-6 h-6" />
              </div>
              <span className="font-label-xs text-xs uppercase tracking-wider font-bold text-[#f48120]">
                Step {stepNum} UI Screenshot
              </span>
              <p className="text-xs text-on-surface-variant mt-1.5 max-w-xs font-medium">
                {title}
              </p>
              <div className="mt-3 px-2.5 py-1 rounded-md bg-surface-container text-[11px] font-mono text-on-surface-variant border border-surface-container-high/60">
                Asset path: {src}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="w-full aspect-[16/10] min-h-[220px] rounded-lg border-2 border-dashed border-[#f48120]/30 bg-surface-container-lowest/80 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-12 h-12 rounded-xl bg-[#f48120]/10 text-[#f48120] flex items-center justify-center mb-2.5 shadow-xs">
            <ImageIcon className="w-6 h-6" />
          </div>
          <span className="font-label-xs text-xs uppercase tracking-wider font-bold text-[#f48120]">
            Step {stepNum} UI Screenshot
          </span>
          <p className="text-xs text-on-surface-variant mt-1.5 max-w-xs font-medium">
            {title}
          </p>
          <div className="mt-3 px-2.5 py-1 rounded-md bg-surface-container text-[11px] font-mono text-on-surface-variant border border-surface-container-high/60">
            Drop image at: {src}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TransportBusAttendanceFramework({ onTabChange, activeTab = "transport-bus-attendance" }: TransportBusAttendanceFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeDeepDiveIndex, setActiveDeepDiveIndex] = useState(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const keyFeatures = [
    {
      title: "Route-Wise Attendance",
      description: "Organizes bus attendance according to the selected transport route, isolating student groups cleanly",
      icon: Route
    },
    {
      title: "Bus Incharge Access",
      description: "Allows the applicable Class Rep acting as Bus Incharge to manage daily bus attendance records",
      icon: ShieldCheck
    },
    {
      title: "Route-Wise Student List",
      description: "Displays all students assigned to the active route along with admission IDs, stops, and timings",
      icon: Users
    },
    {
      title: "Student Search",
      description: "Integrated search filter helps the Bus Incharge quickly locate a particular student across long rosters",
      icon: Search
    },
    {
      title: "Date-Wise Attendance",
      description: "Displays and records student bus attendance against individual calendar dates",
      icon: CalendarDays
    },
    {
      title: "Attendance Status",
      description: "Supports comprehensive status options including Present, Absent, Leave, Late Coming, and Half Day",
      icon: CheckSquare
    },
    {
      title: "Punch In Time Logging",
      description: "Provides dedicated timestamp fields for recording exact morning bus boarding times",
      icon: Timer
    },
    {
      title: "Punch Out Time Logging",
      description: "Records the afternoon drop-off time for end-to-end student commute safety tracking",
      icon: Clock
    },
    {
      title: "Attendance Remarks",
      description: "Allows optional remarks to document route delays, stop adjustments, or student notes",
      icon: FileText
    },
    {
      title: "Week Navigation",
      description: "Provides intuitive Previous Week and Next Week controls for moving across attendance periods",
      icon: CalendarRange
    },
    {
      title: "Attendance Report Export",
      description: "Allows administrators and coordinators to download official student bus attendance reports",
      icon: FileDown
    },
    {
      title: "Date Range Selection",
      description: "Enables From Date and To Date selections before downloading comprehensive transport audit reports",
      icon: Calendar
    }
  ];

  const walkthroughSteps = [
    {
      step: 1,
      title: "Open Bus Attendance",
      description: "Go to Transport Management and select Bus Attendance. The Transport Attendance screen opens with an option to choose the route whose student attendance needs to be managed. SchoolsOS identifies Transport Management as the area where route-wise bus attendance can be managed.",
      src: "/Schoolos Section/Transport Bus Attendance/step-1.png"
    },
    {
      step: 2,
      title: "Select the Transport Route",
      description: "Open the route dropdown and choose the required bus route. The selected route determines which student transport attendance records are opened. The SchoolsOS documentation confirms that the Bus Incharge selects a particular route before marking student attendance.",
      src: "/Schoolos Section/Transport Bus Attendance/step-2.png"
    },
    {
      step: 3,
      title: "Open the Route-Wise Student Attendance List",
      description: "After selecting the route, click Next. The Transport Attendance screen displays the students associated with that route. The interface displays students together with available transport-related information and date-wise attendance fields.",
      src: "/Schoolos Section/Transport Bus Attendance/step-3.png"
    },
    {
      step: 4,
      title: "Find the Required Student",
      description: "Use the student list to identify the student whose bus attendance needs to be recorded. A search field is available within the attendance screen to help locate students from the selected route. Displayed details include student name, class and section, admission number, stop number, and route timing information.",
      src: "/Schoolos Section/Transport Bus Attendance/step-4.png"
    },
    {
      step: 5,
      title: "Select the Student and Attendance Date",
      description: "Choose the required student and the relevant attendance date. The attendance screen is arranged date-wise, allowing transport attendance records to be maintained against the displayed dates. The interface also provides Previous Week and Next Week controls for moving across attendance periods.",
      src: "/Schoolos Section/Transport Bus Attendance/step-5.png"
    },
    {
      step: 6,
      title: "Open Attendance Logs",
      description: "Select the attendance field for the required student. SchoolsOS opens an Attendance Logs window containing the available fields for the attendance record.",
      src: "/Schoolos Section/Transport Bus Attendance/step-6.png"
    },
    {
      step: 7,
      title: "Select the Attendance Status",
      description: "Choose the appropriate attendance status from the available options. The supplied interface shows attendance options including Present, Absent, Leave, Late Coming, Half Day, Holiday, Paid Leave, Leave Without Pay, and Casual Leave. For student bus attendance, the SchoolsOS documentation specifically confirms that the Bus Incharge can mark the student present.",
      src: "/Schoolos Section/Transport Bus Attendance/step-7.png"
    },
    {
      step: 8,
      title: "Enter Punch In and Punch Out Details",
      description: "The Attendance Logs screen also contains Punch In and Punch Out fields. These fields allow the relevant time information to be recorded alongside the attendance entry. Keeping the attendance status and time information together provides a more detailed attendance record within the route-wise transport screen.",
      src: "/Schoolos Section/Transport Bus Attendance/step-8.png"
    },
    {
      step: 9,
      title: "Add Remarks",
      description: "Use the Remarks field when additional information needs to be recorded with the attendance entry. The remarks field is optional in the displayed SchoolsOS interface. After completing the required fields, click Save.",
      src: "/Schoolos Section/Transport Bus Attendance/step-9.png"
    },
    {
      step: 10,
      title: "Review the Updated Attendance",
      description: "Once saved, the student's attendance status appears against the relevant date on the Transport Attendance screen. The interface can also display the recorded Punch In and Punch Out information for the attendance entry.",
      src: "/Schoolos Section/Transport Bus Attendance/step-10.png"
    }
  ];

  const deepDives = [
    {
      id: "manage-route-wise",
      step: "01",
      title: "Manage Student Bus Attendance Route-Wise",
      description: "Schools may operate multiple transport routes, each with a different group of students. SchoolsOS organizes bus attendance around the selected route. The Bus Incharge first chooses the required route and then works with the students associated with that route rather than viewing unrelated transport records together. This provides a clear starting point for managing student transport attendance.",
      icon: Route
    },
    {
      id: "view-assigned-students",
      step: "02",
      title: "View Students Assigned to the Selected Route",
      description: "After a route is selected, the Transport Attendance screen displays the student records associated with it. Student information is shown directly within the attendance table, allowing the Bus Incharge to identify the correct student before entering attendance information. The attendance screen also includes a student search field for locating a particular record more quickly.",
      icon: Users
    },
    {
      id: "maintain-date-wise",
      step: "03",
      title: "Maintain Date-Wise Transport Attendance",
      description: "Transport attendance is presented across individual dates. This allows the Bus Incharge to view existing attendance information and select the relevant date when recording a student's attendance. Previous Week and Next Week controls allow the user to move between different attendance periods from the same screen.",
      icon: CalendarDays
    },
    {
      id: "timing-status-info",
      step: "04",
      title: "Record Attendance Status and Timing Information",
      description: "The Attendance Logs interface brings multiple pieces of information together. Alongside the attendance status, the screen provides Punch In and Punch Out fields and a Remarks area. Once the information is saved, the recorded status can be viewed against the corresponding date in the student's transport attendance record.",
      icon: Timer
    },
    {
      id: "download-reports",
      step: "05",
      title: "Download Student Bus Attendance Reports",
      description: "SchoolsOS also provides a Download Report option from the Transport Attendance screen. Click Download Report and choose the required From Date and To Date, then select Download. The SchoolsOS training material explicitly confirms that Student Bus Attendance reports can be downloaded.",
      icon: FileDown
    }
  ];

  const benefits = [
    {
      title: "Route-Isolated Attendance",
      description: "Prevents mixed rosters by organizing attendance strictly per bus route, ensuring in-charges only see relevant commuter lists."
    },
    {
      title: "Designated Bus Incharge Access",
      description: "Empowers authorized staff and class reps acting as Bus Incharges with focused digital attendance controls."
    },
    {
      title: "Accurate Punch In & Punch Out Logs",
      description: "Records boarding and alighting timestamps alongside presence status, providing verified student commute logs."
    },
    {
      title: "Rapid Search & Stop Verification",
      description: "Instant search capabilities and stop number indicators help in-charges verify student drop-offs without manual paper sheets."
    },
    {
      title: "Weekly Navigation & Historical Logs",
      description: "Previous and Next week selectors allow staff to review historical logs, pattern anomalies, and previous attendance records."
    },
    {
      title: "On-Demand Exportable Audit Reports",
      description: "Enables administrators to generate date-filtered CSV and PDF reports for safety audits, fleet reviews, and parent queries."
    }
  ];

  const faqItems = [
    {
      question: "What is SchoolsOS Transport Bus Attendance?",
      answer: "SchoolsOS Transport Bus Attendance is a Transport Management feature that allows an applicable Bus Incharge to manage student attendance according to the selected school transport route.",
      icon: Bus
    },
    {
      question: "Can bus attendance be managed route-wise?",
      answer: "Yes. SchoolsOS allows the Class Rep acting as Bus Incharge to select a particular route before marking student attendance.",
      icon: Route
    },
    {
      question: "Who can mark student bus attendance?",
      answer: "The supplied SchoolsOS training material identifies the Class Rep acting as Bus Incharge as the user who can select a route and manage student bus attendance.",
      icon: ShieldCheck
    },
    {
      question: "Can the Bus Incharge mark a student present?",
      answer: "Yes. The SchoolsOS documentation specifically states that the Bus Incharge can mark the student present.",
      icon: CheckCircle2
    },
    {
      question: "Can users search for a student in Bus Attendance?",
      answer: "The supplied Transport Attendance interface contains a student search field that helps the user find a student from the selected route.",
      icon: Search
    },
    {
      question: "Is transport attendance maintained date-wise?",
      answer: "Yes. The Bus Attendance interface displays attendance against dates and provides weekly navigation for reviewing different attendance periods.",
      icon: CalendarDays
    },
    {
      question: "Can Punch In and Punch Out times be recorded?",
      answer: "The supplied SchoolsOS Attendance Logs interface contains both Punch In and Punch Out fields alongside the student's attendance status.",
      icon: Timer
    },
    {
      question: "Can remarks be added to a transport attendance record?",
      answer: "Yes. The Attendance Logs screen includes an optional Remarks field.",
      icon: FileText
    },
    {
      question: "Can users move between different weeks?",
      answer: "Yes. The Transport Attendance screen contains Previous Week and Next Week controls for navigating through attendance periods.",
      icon: CalendarRange
    },
    {
      question: "Can student bus attendance reports be downloaded?",
      answer: "Yes. SchoolsOS allows the Student Bus Attendance Report to be downloaded, with From Date and To Date fields available for selecting the required reporting period.",
      icon: FileDown
    }
  ];

  return (
    <>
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
                  <span className="text-primary font-bold">Feature: Transport Bus Attendance</span>
                </nav>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm border border-surface-container">
                  <span className="w-2 h-2 rounded-full bg-[#f48120] animate-pulse"></span>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-extrabold">SchoolsOS Transport Management • Bus Attendance Cockpit</span>
                </div>
              </div>

              {/* Hero Header & Value Proposition */}
              <div className="flex flex-col lg:flex-row items-start justify-between gap-space-xl">
                {/* Left Hero Copy */}
                <div className="flex flex-col gap-space-md max-w-3xl">
                  <h1 className="font-display-xl text-3xl sm:text-4xl lg:text-[44px] tracking-tight text-on-surface font-extrabold leading-tight">
                    Transport Bus Attendance System for <span className="text-[#f48120]">Schools</span>
                  </h1>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                      Managing student attendance during school transport requires a clear way to identify the correct route, access the students assigned to it, and maintain attendance records.
                    </p>
                    <p>
                      <strong>SchoolsOS Transport Bus Attendance</strong> provides a route-wise attendance workflow within Transport Management. A Class Representative acting as Bus Incharge can select a particular transport route and access the students associated with that route before marking attendance and recording Punch In and Punch Out times.
                    </p>
                  </div>
                </div>

                {/* Module Specifications Quick Card */}
                <div className="w-full lg:w-80 shrink-0 space-y-space-sm bg-surface-container-lowest p-space-lg rounded-2xl border border-surface-container shadow-sm">
                  <h3 className="font-title-md text-base font-bold text-on-surface border-b border-surface-container pb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#f48120]" />
                    Module Specifications
                  </h3>
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-on-surface-variant block font-medium">System URL:</span>
                      <span className="font-mono text-primary font-semibold">/SchoolsOS/transport-bus-attendance</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Primary Keyword:</span>
                      <span className="font-semibold text-on-surface">school bus attendance system</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Category:</span>
                      <span className="font-semibold text-on-surface">Transport Management & Fleet Operations</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* Module Definition Section */}
          <section className="w-full py-margin-lg bg-surface-container-low" id="definition">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="max-w-3xl flex flex-col gap-space-xs">
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  What is <span className="text-[#f48120]">SchoolsOS Transport Bus Attendance</span>?
                </h2>
                <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  <p>
                    SchoolsOS Transport Bus Attendance is a school transport-management feature that allows the Bus Incharge to manage student attendance according to the assigned transport route.
                  </p>
                  <p>
                    The user first selects the required route. SchoolsOS then opens the corresponding Transport Attendance screen, where students connected with that route can be viewed and attendance can be recorded.
                  </p>
                  <p>
                    The SchoolsOS training material specifically states that a Class Rep acting as Bus Incharge can select a particular route in order to mark student attendance.
                  </p>
                </div>
              </div>

              {/* Key Features Grid */}
              <div className="flex flex-col gap-space-md">
                <h3 className="font-title-lg text-title-lg text-on-surface font-bold">
                  Key Features of Transport Bus Attendance
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-md">
                  {keyFeatures.map((feat, idx) => {
                    const IconComp = feat.icon;
                    return (
                      <div 
                        key={idx}
                        className="p-space-lg rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm hover:shadow-md transition-shadow flex flex-col gap-space-xs"
                      >
                        <div className="w-10 h-10 rounded-xl bg-primary-fixed/40 text-primary flex items-center justify-center shrink-0">
                          <IconComp className="w-5 h-5 text-[#f48120]" />
                        </div>
                        <h4 className="font-title-md text-title-md font-bold text-on-surface">
                          {feat.title}
                        </h4>
                        <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                          {feat.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* How to Manage Transport Bus Attendance (Step-by-Step Walkthrough) */}
          <section className="w-full py-margin-xl bg-surface" id="walkthrough">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-2xl">
              <div className="max-w-3xl flex flex-col gap-space-xs">
                <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                  STEP-BY-STEP WORKFLOW
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  How to Manage Transport Bus Attendance in <span className="text-[#f48120]">SchoolsOS</span>
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Step-by-step procedure for opening routes, finding students, recording attendance status, logging punch times, and updating records:
                </p>
              </div>

              {/* Steps List */}
              <div className="flex flex-col gap-space-xl">
                {walkthroughSteps.map((item, idx) => {
                  const isEven = idx % 2 === 1;

                  return (
                    <div 
                      key={item.step}
                      className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container hover:shadow-md transition-shadow"
                    >
                      {/* If even index, image on left for desktop */}
                      {isEven && (
                        <div className="lg:col-span-5 order-2 lg:order-1">
                          <StepImagePlaceholder 
                            stepNum={item.step} 
                            title={item.title} 
                            src={item.src} 
                          />
                        </div>
                      )}

                      <div className={`lg:col-span-7 flex flex-col gap-space-md ${isEven ? 'order-1 lg:order-2' : ''}`}>
                        <div className="flex items-center gap-space-sm">
                          <span className="w-8 h-8 rounded-full bg-[#f48120] text-white font-bold flex items-center justify-center text-label-md shadow-xs">
                            {item.step}
                          </span>
                          <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">
                            Step {item.step}: Attendance Procedure
                          </span>
                        </div>
                        <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                          {item.title}
                        </h3>
                        <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                          <p>{item.description}</p>
                        </div>
                      </div>

                      {/* If odd index, image on right for desktop */}
                      {!isEven && (
                        <div className="lg:col-span-5">
                          <StepImagePlaceholder 
                            stepNum={item.step} 
                            title={item.title} 
                            src={item.src} 
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Operational Deep Dive - Interactive Studio & Stepper (Non-Card Layout) */}
          <section className="w-full py-margin-lg bg-surface-container-low/50 border-y border-surface-container/60" id="deep-dive">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              {/* Section Header */}
              <div className="max-w-3xl flex flex-col gap-space-xs">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed/40 text-primary w-fit text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-[#f48120]" />
                  OPERATIONAL ARCHITECTURE
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  In-Depth Operational Workflows
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Explore how SchoolsOS isolates route cohorts, manages boarding timestamps, and exports audit-ready transport reports.
                </p>
              </div>

              {/* Mobile Horizontal Pill Selector */}
              <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
                {deepDives.map((deepDive, idx) => {
                  const isActive = activeDeepDiveIndex === idx;
                  return (
                    <button
                      key={deepDive.id}
                      onClick={() => setActiveDeepDiveIndex(idx)}
                      className={`px-4 py-2.5 rounded-full text-xs font-bold shrink-0 transition-all flex items-center gap-2 cursor-pointer ${
                        isActive
                          ? "bg-[#f48120] text-white shadow-md ring-2 ring-[#f48120]/30"
                          : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface border border-surface-container hover:bg-surface-container-low"
                      }`}
                    >
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? "bg-white/25 text-white" : "bg-surface-container text-on-surface-variant"}`}>
                        {deepDive.step}
                      </span>
                      <span>{deepDive.title.replace("Manage ", "").replace("View ", "").replace("Maintain ", "").replace("Record ", "").replace("Download ", "")}</span>
                    </button>
                  );
                })}
              </div>

              {/* Main Interactive Studio (Desktop Split Layout) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                
                {/* Left Side: Connected Step Navigator (Hidden on Mobile) */}
                <div className="hidden lg:flex lg:col-span-5 flex-col relative pr-4">
                  {/* Vertical Connection Track */}
                  <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gradient-to-b from-[#f48120] via-surface-container-high to-surface-container -z-0"></div>

                  <div className="flex flex-col gap-3 relative z-10">
                    {deepDives.map((deepDive, idx) => {
                      const isActive = activeDeepDiveIndex === idx;

                      return (
                        <button
                          key={deepDive.id}
                          onClick={() => setActiveDeepDiveIndex(idx)}
                          className={`w-full text-left p-3.5 rounded-2xl transition-all duration-300 flex items-start gap-4 cursor-pointer group ${
                            isActive
                              ? "bg-surface-container-lowest shadow-sm ring-1 ring-[#f48120]/25 pl-4"
                              : "hover:bg-surface-container-lowest/70 pl-3 opacity-80 hover:opacity-100"
                          }`}
                        >
                          {/* Step Number Bubble */}
                          <div 
                            className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 transition-all duration-300 ${
                              isActive
                                ? "bg-[#f48120] text-white shadow-sm ring-4 ring-[#f48120]/15 scale-105"
                                : "bg-surface-container text-on-surface-variant group-hover:bg-primary-fixed/40 group-hover:text-primary"
                            }`}
                          >
                            {deepDive.step}
                          </div>

                          <div className="flex flex-col gap-0.5 min-w-0">
                            <h4 className={`text-sm font-bold truncate leading-snug transition-colors ${
                              isActive ? "text-on-surface" : "text-on-surface-variant group-hover:text-on-surface"
                            }`}>
                              {deepDive.title}
                            </h4>
                          </div>

                          {isActive && (
                            <ChevronRight className="w-4 h-4 text-[#f48120] ml-auto shrink-0 self-center animate-pulse" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right Side: Active Operational Studio Panel */}
                <div className="lg:col-span-7 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 lg:p-10 border border-surface-container/70 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[380px]">
                  {/* Ambient corner gradient */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary-fixed/20 via-transparent to-transparent rounded-bl-full pointer-events-none"></div>

                  <div className="flex flex-col gap-6 relative z-10">
                    {/* Top Meta Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-surface-container pb-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f48120]/10 text-[#f48120] font-label-xs text-xs font-bold uppercase tracking-wider">
                        <span>WORKFLOW {deepDives[activeDeepDiveIndex].step} OF {deepDives.length.toString().padStart(2, '0')}</span>
                      </div>

                      <div className="w-10 h-10 rounded-xl bg-primary-fixed/30 text-primary flex items-center justify-center shrink-0">
                        {React.createElement(deepDives[activeDeepDiveIndex].icon, { className: "w-5 h-5 text-[#f48120]" })}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight leading-tight">
                      {deepDives[activeDeepDiveIndex].title}
                    </h3>

                    {/* Detailed Narrative Explanation */}
                    <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                      {deepDives[activeDeepDiveIndex].description}
                    </p>

                    {/* Operational Feature Badges */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div className="p-3 rounded-xl bg-surface-container-low/70 border border-surface-container flex items-center gap-2.5">
                        <div className="w-2 h-2 rounded-full bg-[#f48120]"></div>
                        <span className="text-xs font-medium text-on-surface">Route-Specific Student Isolation</span>
                      </div>
                      <div className="p-3 rounded-xl bg-surface-container-low/70 border border-surface-container flex items-center gap-2.5">
                        <div className="w-2 h-2 rounded-full bg-[#f48120]"></div>
                        <span className="text-xs font-medium text-on-surface">Boarding & Drop Timestamp Sync</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Footer Ribbon with Step Switcher */}
                  <div className="mt-8 pt-5 border-t border-surface-container flex flex-wrap items-center justify-between gap-4 relative z-10">
                    <span className="text-xs font-medium text-on-surface-variant">
                      Showing workflow {activeDeepDiveIndex + 1} of {deepDives.length}
                    </span>

                    <button
                      onClick={() => setActiveDeepDiveIndex((prev) => (prev + 1) % deepDives.length)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-container text-on-surface hover:bg-[#f48120] hover:text-white transition-all text-xs font-bold cursor-pointer ml-auto"
                    >
                      <span>Next Workflow</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="w-full py-margin-lg bg-surface-container-low" id="benefits">
            <div className="max-w-7xl mx-auto px-margin">
              <div className="p-space-lg lg:p-margin-md rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col gap-space-md">
                <div className="max-w-4xl flex flex-col gap-space-xs">
                  <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">STRATEGIC VALUE</span>
                  <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">
                    Benefits of SchoolsOS Transport Bus Attendance
                  </h2>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-2">
                    <p>
                      SchoolsOS Transport Bus Attendance provides a structured way for the Bus Incharge to maintain student transport attendance.
                    </p>
                    <p>
                      Users can select the correct route, access its student list, locate a student, record attendance information, add timing details and remarks, navigate between attendance periods, and download reports.
                    </p>
                    <p>
                      Keeping bus attendance within Transport Management helps schools maintain transport-related student attendance in a dedicated workflow rather than mixing it with classroom attendance.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-md pt-4 border-t border-surface-container">
                  {benefits.map((benefit, idx) => (
                    <div 
                      key={idx}
                      className="p-space-md rounded-xl bg-surface-container-low/60 border border-surface-container space-y-2"
                    >
                      <div className="flex items-center gap-2 text-[#f48120]">
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                        <h3 className="font-title-sm text-sm font-bold text-on-surface">
                          {benefit.title}
                        </h3>
                      </div>
                      <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed pl-7">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Frequently Asked Questions Section */}
          <section className="w-full py-margin-lg bg-surface-container-low/70 border-t border-surface-container" id="faqs">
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
                            <IconComponent className={`w-5 h-5 ${isOpen ? "text-white" : "text-[#f48120]"}`} />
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
                    Manage Student Transport Attendance with SchoolsOS
                  </h2>
                  <p className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    Keep route-wise student bus attendance organized within one transport-management workflow. With SchoolsOS Transport Bus Attendance, the Bus Incharge can select a route, view assigned students, maintain attendance and timing information, add remarks, review date-wise records, and download attendance reports when required.
                  </p>
                  <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                    <Link href="/contact" className="px-space-xl py-space-md rounded-lg bg-[#f48120] text-white font-title-sm text-title-sm font-bold shadow-md hover:bg-[#d97018] transition-all active:scale-[0.98] flex items-center gap-2">
                      <Calendar className="w-5 h-5" /> Book a SchoolsOS Demo
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
