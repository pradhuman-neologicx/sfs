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
  BookOpen,
  GraduationCap,
  Layers,
  Search,
  Image as ImageIcon,
  CalendarDays,
  Table,
  CalendarRange,
  LayoutGrid,
  Timer,
  BookMarked
} from 'lucide-react';

interface TimetableFrameworkProps {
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

export default function TimetableFramework({ onTabChange, activeTab = "timetable" }: TimetableFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeDeepDiveIndex, setActiveDeepDiveIndex] = useState(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const keyFeatures = [
    {
      title: "My Time Table",
      description: "Gives teachers direct access to their own timetable without searching across the entire school schedule",
      icon: Table
    },
    {
      title: "Weekly Timetable View",
      description: "Displays the complete teaching schedule across the school week in a structured multi-day layout",
      icon: CalendarRange
    },
    {
      title: "Daily Period Schedule",
      description: "Helps teachers review the specific periods scheduled for a particular day at a glance",
      icon: LayoutGrid
    },
    {
      title: "Period Timings",
      description: "Shows exact start and end times associated with each scheduled teaching slot and non-teaching breaks",
      icon: Timer
    },
    {
      title: "Subject Information",
      description: "Displays the subject assigned to each period so educators know what they are teaching beforehand",
      icon: BookOpen
    },
    {
      title: "Class Information",
      description: "Identifies the specific class and student group connected with each scheduled period slot",
      icon: GraduationCap
    },
    {
      title: "Date-Based Timetable",
      description: "Allows teachers to view the timetable according to specific calendar dates on mobile",
      icon: CalendarDays
    },
    {
      title: "Week Navigation",
      description: "Provides intuitive Previous and Next navigation to review schedules across different weeks on the web",
      icon: Clock
    },
    {
      title: "Mobile Timetable",
      description: "Allows teachers to check their timetable, periods, and room schedules on smartphones on the go",
      icon: Smartphone
    },
    {
      title: "Daily Period Count",
      description: "Provides a concise overview of total periods and timetable commitments for any selected day",
      icon: Layers
    }
  ];

  const walkthroughSteps = [
    {
      step: 1,
      title: "Open Time Table",
      description: "From the SchoolsOS navigation menu, open the Time Table and select My Time Table. The teacher's timetable opens on the screen. SchoolsOS documentation identifies the Time Table function as allowing users to view their own timetable.",
      src: "/Schoolos Section/Timetable/step-1.png"
    },
    {
      step: 2,
      title: "Review the Weekly Timetable",
      description: "The timetable is displayed in a structured weekly layout. Teachers can review their scheduled periods across the available days of the week from one screen. The timetable view organizes each teaching slot according to its period and day, helping teachers understand their schedule across the week.",
      src: "/Schoolos Section/Timetable/step-2.png"
    },
    {
      step: 3,
      title: "Check Period Timings",
      description: "Each timetable row represents a scheduled period or school activity along with its time. This allows teachers to identify when a particular teaching period begins and ends. The schedule can also include non-teaching time blocks, such as a break, alongside regular periods.",
      src: "/Schoolos Section/Timetable/step-3.png"
    },
    {
      step: 4,
      title: "Check the Assigned Subject",
      description: "Scheduled teaching slots display the relevant subject within the timetable. Teachers can use the timetable to check the subject assigned to a particular period before moving to their next class. This provides a clear view of how different subjects are distributed across the school day.",
      src: "/Schoolos Section/Timetable/step-4.png"
    },
    {
      step: 5,
      title: "Check the Assigned Class",
      description: "The timetable also connects scheduled periods with the relevant class information. This helps teachers identify not only what they are teaching but also which student group is associated with the period. The class and subject information together make each timetable slot easier to understand.",
      src: "/Schoolos Section/Timetable/step-5.png"
    },
    {
      step: 6,
      title: "Navigate Between Timetable Periods",
      description: "The web timetable provides Previous and Next navigation. Teachers can use these controls to move between different timetable periods and review schedules beyond the currently displayed week.",
      src: "/Schoolos Section/Timetable/step-6.png"
    },
    {
      step: 7,
      title: "Select the Required Date on Mobile",
      description: "SchoolsOS also provides teacher timetable access through mobile. From the teacher's home screen, open the Time Table. The mobile timetable displays dates across the top of the screen. Choose the required date to review the schedule for that particular day. SchoolsOS specifically documents that the timetable can be viewed by date.",
      src: "/Schoolos Section/Timetable/step-7.png"
    },
    {
      step: 8,
      title: "Review the Day's Periods on Mobile",
      description: "Once a date is selected, the timetable displays the periods scheduled for that day. Each available timetable entry can provide information about the scheduled lesson, class, teacher, and period. This gives teachers a focused daily schedule without requiring them to review the complete weekly timetable.",
      src: "/Schoolos Section/Timetable/step-8.png"
    }
  ];

  const deepDives = [
    {
      id: "personal-schedule",
      step: "01",
      title: "View Your Own Teaching Schedule",
      description: "SchoolsOS gives teachers access to their personal timetable rather than requiring them to search through the entire school's schedule. The supplied documentation specifically states that users can view their own timetable. This provides teachers with a schedule focused on the classes and periods relevant to their responsibilities.",
      icon: Table
    },
    {
      id: "timetable-by-date",
      step: "02",
      title: "Check the Timetable by Date",
      description: "A teacher may need to know today's schedule or check what is planned for another date. The SchoolsOS mobile workflow allows timetable information to be viewed according to the selected date. This makes it easier to focus on one day's schedule at a time.",
      icon: CalendarDays
    },
    {
      id: "period-wise-schedules",
      step: "03",
      title: "Review Period-Wise School Schedules",
      description: "The SchoolsOS timetable interface organizes the day into individual periods. Teachers can use this structure to see how their classes are distributed throughout the day and check the relevant period before the next teaching slot begins. The weekly timetable also provides a broader view of how teaching periods are distributed across multiple days.",
      icon: Timer
    },
    {
      id: "subjects-classes-together",
      step: "04",
      title: "View Subjects and Classes Together",
      description: "A useful teacher timetable needs to answer two important questions: What am I teaching? Which class am I teaching? The SchoolsOS timetable interface presents schedule information in a format that connects teaching periods with their associated subject and class. This helps teachers understand each slot without referring to separate schedules.",
      icon: BookOpen
    },
    {
      id: "web-mobile-access",
      step: "05",
      title: "Access Time Table on Web and Mobile",
      description: "SchoolsOS provides timetable access through both web and mobile interfaces. On the web, teachers can view their own timetable in a weekly format. On mobile, teachers can open a Time Table and view their schedule according to date. This allows teachers to access their timetable in different working environments.",
      icon: Smartphone
    }
  ];

  const benefits = [
    {
      title: "Personal Teaching Schedule",
      description: "Gives educators immediate visibility into their own assigned timetable without wading through institution-wide master schedules."
    },
    {
      title: "Date-Wise Mobile Access",
      description: "Teachers can tap any calendar date on their smartphone to review period sequences, classroom assignments, and subjects on the go."
    },
    {
      title: "Integrated Period Timings",
      description: "Displays clear bell timings and interval blocks alongside academic periods, ensuring punctual lesson transitions."
    },
    {
      title: "Class & Subject Association",
      description: "Each timetable block clearly pairs the subject name with the assigned section, preventing confusion between multiple cohorts."
    },
    {
      title: "Multi-Week Web Navigation",
      description: "Allows staff to scroll forward and backward across academic terms to plan lessons, revisions, and assessment schedules in advance."
    },
    {
      title: "Unified Platform Ecosystem",
      description: "Keeps timetable data synchronized with attendance logs, teacher diaries, course progress, and report card workflows."
    }
  ];

  const faqItems = [
    {
      question: "What is the SchoolsOS Time Table?",
      answer: "SchoolsOS Time Table is a digital timetable feature that allows teachers to view their own teaching schedule through the SchoolsOS platform.",
      icon: Table
    },
    {
      question: "Can teachers view their own timetable?",
      answer: "Yes. The SchoolsOS training material specifically states that users can view their own timetable directly from My Time Table.",
      icon: GraduationCap
    },
    {
      question: "Can teachers view the timetable by date?",
      answer: "Yes. The SchoolsOS mobile workflow allows teachers to view their timetable according to date by selecting calendar days across the top.",
      icon: CalendarDays
    },
    {
      question: "Does the timetable show different periods?",
      answer: "Yes. The supplied SchoolsOS timetable interface displays the teacher's schedule period-wise throughout the school day.",
      icon: LayoutGrid
    },
    {
      question: "Can teachers see period timings?",
      answer: "Yes. Period timings are displayed alongside the scheduled timetable slots in the supplied SchoolsOS interface, including breaks.",
      icon: Timer
    },
    {
      question: "Does the timetable show subjects?",
      answer: "Yes. Scheduled subjects are displayed within the relevant timetable periods so teachers know what subject is assigned to each slot.",
      icon: BookOpen
    },
    {
      question: "Can teachers see which class is assigned to a period?",
      answer: "The supplied SchoolsOS timetable interface displays class information within scheduled timetable entries so teachers can identify the relevant student group.",
      icon: Users
    },
    {
      question: "Can teachers review a weekly timetable?",
      answer: "Yes. The web interface presents the teacher's timetable across the days of the week, providing a comprehensive weekly schedule view.",
      icon: CalendarRange
    },
    {
      question: "Is Time Table available on mobile?",
      answer: "Yes. Teachers can access Time Table from the SchoolsOS mobile interface and review their schedule by date on their smartphone.",
      icon: Smartphone
    },
    {
      question: "Can teachers move between different timetable dates or weeks?",
      answer: "The supplied SchoolsOS interfaces include date selection on mobile and Previous/Next navigation on the web, allowing teachers to review different parts of their timetable.",
      icon: Clock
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
                  <span className="text-primary font-bold">Feature: Time Table</span>
                </nav>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm border border-surface-container">
                  <span className="w-2 h-2 rounded-full bg-[#f48120] animate-pulse"></span>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-extrabold">SchoolsOS Academic Schedule Module • Teacher Timetable Cockpit</span>
                </div>
              </div>

              {/* Hero Header & Value Proposition */}
              <div className="flex flex-col lg:flex-row items-start justify-between gap-space-xl">
                {/* Left Hero Copy */}
                <div className="flex flex-col gap-space-md max-w-3xl">
                  <h1 className="font-display-xl text-3xl sm:text-4xl lg:text-[44px] tracking-tight text-on-surface font-extrabold leading-tight">
                    Digital School Timetable for <span className="text-[#f48120]">Teachers</span>
                  </h1>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                      A teacher's school day can include multiple classes, subjects, periods, and time slots. Having the complete teaching schedule available digitally makes it easier to check what comes next without relying only on printed timetables.
                    </p>
                    <p>
                      <strong>SchoolsOS Time Table</strong> gives teachers direct access to their own timetable through the school management platform. Teachers can open My Time Table on the web to view their assigned schedule and use the mobile Time Table to check their timetable according to date.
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
                      <span className="font-mono text-primary font-semibold">/SchoolsOS/time-table</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Primary Keyword:</span>
                      <span className="font-semibold text-on-surface">school timetable software</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Category:</span>
                      <span className="font-semibold text-on-surface">Academic Scheduling & Timetable</span>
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
                  What is the <span className="text-[#f48120]">SchoolsOS Time Table</span>?
                </h2>
                <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  <p>
                    SchoolsOS Time Table is a digital timetable feature that allows teachers to view their own teaching schedule from the SchoolsOS platform.
                  </p>
                  <p>
                    The web interface presents the teacher's timetable in a structured weekly view, while the mobile interface allows teachers to check their timetable according to the selected date.
                  </p>
                  <p>
                    The supplied SchoolsOS documentation confirms that teachers can view their own timetable and access timetable information by date.
                  </p>
                </div>
              </div>

              {/* Key Features Grid */}
              <div className="flex flex-col gap-space-md">
                <h3 className="font-title-lg text-title-lg text-on-surface font-bold">
                  Key Features of SchoolsOS Time Table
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

          {/* How to View Time Table (Step-by-Step Walkthrough) */}
          <section className="w-full py-margin-xl bg-surface" id="walkthrough">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-2xl">
              <div className="max-w-3xl flex flex-col gap-space-xs">
                <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                  STEP-BY-STEP WORKFLOW
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  How to View the Time Table in <span className="text-[#f48120]">SchoolsOS</span>
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Explore how teachers open their weekly schedules, review period timings, check subjects and classes, and access date-based views on mobile:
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
                            Step {item.step}: Timetable Procedure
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
                  Explore how SchoolsOS personalizes schedules, synchronizes date-based views, and provides period-wise teaching clarity.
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
                      <span>{deepDive.title.replace("View ", "").replace("Check ", "").replace("Review ", "").replace("Access ", "")}</span>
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
                        <span className="text-xs font-medium text-on-surface">Weekly & Daily Date Sync</span>
                      </div>
                      <div className="p-3 rounded-xl bg-surface-container-low/70 border border-surface-container flex items-center gap-2.5">
                        <div className="w-2 h-2 rounded-full bg-[#f48120]"></div>
                        <span className="text-xs font-medium text-on-surface">Class & Subject Pairing</span>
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
                    Benefits of SchoolsOS Time Table
                  </h2>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-2">
                    <p>
                      SchoolsOS Time Table gives teachers a clear digital view of their teaching schedule across the school week.
                    </p>
                    <p>
                      Teachers can review their own timetable, check scheduled periods, identify subjects and classes, move through the weekly schedule, and access a date-wise timetable from mobile.
                    </p>
                    <p>
                      By keeping timetable information inside SchoolsOS, teachers can access their teaching schedule from the same platform they use for attendance, course progress, student information, communication, and other daily school activities.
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
                        onClick={() => toggleFaq(index)}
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
                    Keep Your Teaching Schedule Easy to Access with SchoolsOS
                  </h2>
                  <p className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    Stay informed about classes, subjects, periods, and teaching timings through one digital timetable. With SchoolsOS Time Table, teachers can view their own weekly timetable on the web and access date-wise schedules on mobile, making everyday school scheduling easier to review.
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
