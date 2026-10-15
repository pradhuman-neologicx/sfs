"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Home, 
  ChevronRight, 
  Calendar, 
  BookOpen, 
  Users, 
  Smartphone, 
  PieChart, 
  ListOrdered, 
  GraduationCap, 
  CheckSquare,
  ChevronDown,
  Filter,
  Percent,
  FileText,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

interface CourseProgressFrameworkProps {
  onTabChange?: (tab: string) => void;
  activeTab?: string;
}

export default function CourseProgressFramework({ onTabChange, activeTab = "course-progress" }: CourseProgressFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqItems = [
    {
      question: "What is SchoolsOS Course Progress?",
      answer: "SchoolsOS Course Progress is a feature that allows authorized users to view curriculum progress for a selected class, section, and subject.",
      icon: BookOpen
    },
    {
      question: "Can teachers view course progress class-wise?",
      answer: "Yes. Teachers can select a specific class before loading the corresponding Course Progress view.",
      icon: GraduationCap
    },
    {
      question: "Can Course Progress be viewed section-wise?",
      answer: "Yes. SchoolsOS allows users to select the required section along with the class and subject.",
      icon: Users
    },
    {
      question: "Can teachers track progress by subject?",
      answer: "Yes. Teachers can choose the required subject and view its course progress for the selected class and section.",
      icon: BookOpen
    },
    {
      question: "Does SchoolsOS show course completion percentage?",
      answer: "Yes. The Course Progress interface displays curriculum completion information in percentage form.",
      icon: PieChart
    },
    {
      question: "Can teachers view chapter-wise progress?",
      answer: "Yes. SchoolsOS displays individual curriculum chapters with their respective completion percentages.",
      icon: ListOrdered
    },
    {
      question: "What chapter statuses are available in Course Progress?",
      answer: "The SchoolsOS documentation describes chapter statuses as Complete, In Progress, or Pending.",
      icon: CheckSquare
    },
    {
      question: "Can teachers view Course Progress on mobile?",
      answer: "Yes. The SchoolsOS mobile workflow includes Course Progress and allows teachers to select a class, section, and subject before viewing the progress information.",
      icon: Smartphone
    },
    {
      question: "Can teachers view progress for a specific class, section and subject together?",
      answer: "Yes. SchoolsOS allows all three filters to be selected so users can access progress for the exact academic combination required.",
      icon: Calendar
    },
    {
      question: "What information is shown in the Course Progress view?",
      answer: "The Course Progress view includes curriculum information, chapter or topic listings, completion percentages, and chapter progress status.",
      icon: PieChart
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
                "name": "SchoolsOS Course Progress Tracking Software",
                "operatingSystem": "Web-based, Android, iOS",
                "applicationCategory": "EducationalApplication",
                "description": "Track course progress by class, section and subject with SchoolsOS. View curriculum completion, chapter progress and syllabus status.",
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
                    "name": "Course Progress",
                    "item": "https://yourwebsite.com/framework?section=course-progress"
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
                  <span className="text-primary font-bold">Feature: Course Progress</span>
                </nav>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm border border-surface-container">
                  <span className="w-2 h-2 rounded-full bg-[#f48120] animate-pulse"></span>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-extrabold">SchoolsOS Curriculum Intelligence • Progress Console</span>
                </div>
              </div>

              {/* Hero Header & Copy */}
              <div className="flex flex-col gap-space-md max-w-4xl">
                <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface font-extrabold leading-tight">
                  Course Progress Tracking Software <span className="text-[#f48120]">for</span> Schools
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  Track course progress by class, section and subject with SchoolsOS. View curriculum completion, chapter progress and syllabus status.
                </p>
                <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed pt-space-xs">
                  <p>
                    Keeping track of curriculum progress across different classes, sections, and subjects can become difficult when information is spread across different records.
                  </p>
                  <p>
                    SchoolsOS Course Progress provides teachers with a structured way to view course progress for a specific class, section, and subject. Teachers can select the required academic combination and review curriculum progress along with chapter-level completion percentages.
                  </p>
                </div>
              </div>

              {/* Center Course Progress Overview Image */}
              <div className="w-full mt-space-md flex justify-center">
                <div className="w-full rounded-2xl overflow-hidden bg-surface-container-lowest border border-surface-container shadow-sm p-2 sm:p-4">
                  <img 
                    src="/Schoolos Section/Course Progress/overview.png" 
                    alt="SchoolsOS Course Progress Tracking Software Overview" 
                    className="w-full h-auto object-contain rounded-xl"
                  />
                </div>
              </div>

            </div>
          </section>

          {/* Module Overview Section */}
          <section className="w-full py-margin-lg bg-surface-container-low" id="overview">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-md max-w-4xl">
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  What is <span className="text-[#f48120]">SchoolsOS Course Progress</span>?
                </h2>
                <div className="space-y-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  <p>
                    SchoolsOS Course Progress is a curriculum tracking feature that allows authorized users to view the progress of a particular subject for a selected class and section.
                  </p>
                  <p className="font-medium text-on-surface">
                    Teachers can filter the course progress according to:
                  </p>
                  <ul className="space-y-1.5 pl-2">
                    <li className="flex items-center gap-2 text-on-surface font-title-sm text-title-sm font-bold">
                      <span className="w-2 h-2 rounded-full bg-[#f48120] shrink-0"></span>
                      <span>Class</span>
                    </li>
                    <li className="flex items-center gap-2 text-on-surface font-title-sm text-title-sm font-bold">
                      <span className="w-2 h-2 rounded-full bg-[#f48120] shrink-0"></span>
                      <span>Section</span>
                    </li>
                    <li className="flex items-center gap-2 text-on-surface font-title-sm text-title-sm font-bold">
                      <span className="w-2 h-2 rounded-full bg-[#f48120] shrink-0"></span>
                      <span>Subject</span>
                    </li>
                  </ul>
                  <p>
                    After making the required selections, the system displays the corresponding curriculum progress. The SchoolsOS training material specifically states that users can view course progress for a specific subject, class, and section.
                  </p>
                </div>
              </div>
            </div>
          </section>
          {/* Curriculum Architecture & Governance / Deep Dive Section */}
          <section className="w-full py-16 md:py-24 bg-[#f8f6f2]" id="deep-dive">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-10">
              

              {/* 4 Simple Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
                
                {/* Card 1 */}
                <div className="bg-white rounded-2xl p-7 md:p-8 border border-stone-200/80 shadow-sm flex flex-col gap-6 hover:shadow-md transition-all duration-300 h-full">
                  <div className="flex justify-end items-center">
                    <span className="px-3 py-1 bg-stone-100/80 text-stone-500 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider border border-stone-200/50">
                      TIER 01
                    </span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-xl font-bold text-stone-900 tracking-tight leading-snug">
                      Class, Section, and Subject
                    </h3>
                    <p className="text-stone-600 text-sm leading-relaxed">
                      Filter the course progress according to class, section, and subject to access relevant curriculum information.
                    </p>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="bg-white rounded-2xl p-7 md:p-8 border border-stone-200/80 shadow-sm flex flex-col gap-6 hover:shadow-md transition-all duration-300 h-full">
                  <div className="flex justify-end items-center">
                    <span className="px-3 py-1 bg-stone-100/80 text-stone-500 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider border border-stone-200/50">
                      TIER 02
                    </span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-xl font-bold text-stone-900 tracking-tight leading-snug">
                      Curriculum Completion Percentage
                    </h3>
                    <p className="text-stone-600 text-sm leading-relaxed">
                      The Course Progress view displays completion information in percentage form to easily understand how much of the curriculum is completed.
                    </p>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="bg-white rounded-2xl p-7 md:p-8 border border-stone-200/80 shadow-sm flex flex-col gap-6 hover:shadow-md transition-all duration-300 h-full">
                  <div className="flex justify-end items-center">
                    <span className="px-3 py-1 bg-stone-100/80 text-stone-500 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider border border-stone-200/50">
                      TIER 03
                    </span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-xl font-bold text-stone-900 tracking-tight leading-snug">
                      Chapter-Level Progress
                    </h3>
                    <p className="text-stone-600 text-sm leading-relaxed">
                      SchoolsOS displays individual chapters along with their progress percentages to provide a detailed view of curriculum progress.
                    </p>
                  </div>
                </div>

                {/* Card 4 */}
                <div className="bg-white rounded-2xl p-7 md:p-8 border border-stone-200/80 shadow-sm flex flex-col gap-6 hover:shadow-md transition-all duration-300 h-full">
                  <div className="flex justify-end items-center">
                    <span className="px-3 py-1 bg-stone-100/80 text-stone-500 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider border border-stone-200/50">
                      TIER 04
                    </span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-xl font-bold text-stone-900 tracking-tight leading-snug">
                      Course Progress on Mobile
                    </h3>
                    <p className="text-stone-600 text-sm leading-relaxed">
                      SchoolsOS Course Progress is also available through the mobile interface by opening the Academics section.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </section>
          {/* 6 Core Feature Cards Grid */}
          <section className="w-full py-margin-lg bg-surface-container-low" id="features">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  Key Features of SchoolsOS Course Progress
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Class-Wise Course Progress</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      Teachers can select the required class before viewing course progress. This helps organize curriculum information according to the academic level being taught.
                    </p>
                  </div>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                      <Users className="w-6 h-6" />
                    </div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Section-Wise Progress Tracking</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      SchoolsOS also allows teachers to choose the required section within the selected class. This is useful when the same class contains multiple sections and course progress needs to be viewed for a particular group.
                    </p>
                  </div>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Subject-Wise Course Progress</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      After selecting the class and section, teachers can choose the relevant subject. The system then loads the course progress associated with that subject, class, and section.
                    </p>
                  </div>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                      <PieChart className="w-6 h-6" />
                    </div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Curriculum Completion Percentage</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      The Course Progress view displays completion information in percentage form. This makes it easier to understand how much of the selected curriculum has been completed.
                    </p>
                  </div>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                      <ListOrdered className="w-6 h-6" />
                    </div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Chapter-Level Progress</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      SchoolsOS displays individual chapters along with their progress percentages. The source material describes the Course Progress view as containing curriculum data with a topic list and completion percentages.
                    </p>
                  </div>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                      <CheckSquare className="w-6 h-6" />
                    </div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Chapter Status</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-space-xs">
                      Course progress can also reflect the status of curriculum chapters. The documented chapter statuses include:
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-surface-container-highest text-on-surface font-label-xs text-label-xs font-bold uppercase shadow-sm">Complete</span>
                      <span className="px-2.5 py-1 rounded-full bg-[#f48120] text-white font-label-xs text-label-xs font-bold uppercase shadow-sm">In Progress</span>
                      <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-xs text-label-xs font-bold uppercase shadow-sm">Pending</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 7 Step Walkthrough */}
          <section className="w-full py-margin-lg bg-surface" id="walkthrough">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  How to View Course Progress in SchoolsOS
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Follow a simple step-by-step workflow to select classes, filter subjects, review curriculum completion, and check chapter progress.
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
                      Open Course Progress
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Open Course Progress from the SchoolsOS navigation menu and select My Course Progress.</p>
                      <p>The Course Progress screen displays the filters required to find the relevant curriculum information.</p>
                      <p>The screen provides separate dropdowns for class, section, and subject, followed by a Next button to load the progress view.</p>
                    </div>
                  </div>
                  {/* Step 1 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/Course Progress/1.png" 
                      alt="Step 1: Open Course Progress" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  {/* Step 2 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl order-2 lg:order-1 flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/Course Progress/2.png" 
                      alt="Step 2: Select the Class" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                  <div className="lg:col-span-8 flex flex-col gap-space-md order-1 lg:order-2">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">2</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 2: Class Selection</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Select the Class
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Open the Class dropdown and choose the required class.</p>
                      <p>Selecting the class determines which academic group the course progress information should be displayed for.</p>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  <div className="lg:col-span-8 flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">3</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 3: Section Selection</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Select the Section
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>After selecting the class, open the Section dropdown.</p>
                      <p>Choose the required section from the available options.</p>
                      <p>SchoolsOS allows the Course Progress view to be filtered by class section.</p>
                    </div>
                  </div>
                  {/* Step 3 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/Course Progress/3.png" 
                      alt="Step 3: Select the Section" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                </div>

                {/* Step 4 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  {/* Step 4 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl order-2 lg:order-1 flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/Course Progress/4.png" 
                      alt="Step 4: Select the Subject" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                  <div className="lg:col-span-8 flex flex-col gap-space-md order-1 lg:order-2">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">4</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 4: Subject Selection</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Select the Subject
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Open the Subject dropdown and select the subject whose progress you want to view.</p>
                      <p>This allows teachers to access course progress for a particular subject rather than viewing unrelated curriculum information.</p>
                    </div>
                  </div>
                </div>

                {/* Step 5 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md border border-surface-container">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">5</span>
                    <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 5: Load View</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Load the Course Progress
                  </h3>
                  <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    <p>Once the class, section, and subject have been selected, click Next.</p>
                    <p>SchoolsOS uses the selected filters to load the relevant course progress view.</p>
                  </div>
                </div>

                {/* Step 6 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  {/* Step 6 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl order-2 lg:order-1 flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/Course Progress/6.png" 
                      alt="Step 6: View Overall Course Progress" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                  <div className="lg:col-span-8 flex flex-col gap-space-md order-1 lg:order-2">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">6</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 6: Overall Completion</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      View Overall Course Progress
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>The Course Progress screen displays the selected subject along with its overall completion percentage.</p>
                      <p>Teachers can use this view to understand the current progress of the curriculum for the selected subject, class, and section.</p>
                    </div>
                  </div>
                </div>

                {/* Step 7 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md border border-surface-container">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">7</span>
                    <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 7: Chapter Detail</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Review Chapter-Wise Progress
                  </h3>
                  <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    <p>Below the overall subject progress, individual chapters can be reviewed separately.</p>
                    <p>Each chapter displays its own completion percentage, allowing users to see which parts of the curriculum have progressed further and which are still pending.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Frequently Asked Questions Section */}
          <section className="w-full py-margin-lg bg-surface-container-low/70 border-t border-surface-container" id="faq">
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

          {/* CTA Banner */}
          <section className="w-full py-margin-lg bg-surface">
            <div className="max-w-7xl mx-auto px-margin">
              <div className="relative rounded-xl bg-gray-900 text-white p-space-lg lg:p-margin-md overflow-hidden shadow-xl">
                <div className="relative z-10 max-w-3xl flex flex-col gap-space-md">
                  <h2 className="font-headline-lg text-headline-lg font-extrabold tracking-tight leading-tight text-white">
                    Keep Curriculum Progress Clear with SchoolsOS
                  </h2>
                  <p className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    View curriculum progress according to the class, section, and subject you need. With SchoolsOS Course Progress, teachers can review overall subject progress, monitor chapter-level completion, and access curriculum progress from web and mobile interfaces.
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
