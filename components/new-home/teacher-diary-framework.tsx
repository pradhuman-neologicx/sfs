"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Home, 
  ChevronRight, 
  Zap, 
  Calendar, 
  ShieldCheck, 
  CheckCircle2, 
  FileText, 
  Grid, 
  Users, 
  Smartphone, 
  HelpCircle, 
  Layers, 
  CheckCircle, 
  ChevronDown, 
  ArrowRight,
  BookOpen,
  User,
  GraduationCap,
  Sliders,
  Sparkles,
  Clock,
  ListOrdered,
  FileSpreadsheet,
  CheckSquare,
  Edit3,
  BookmarkCheck,
  Search,
  Filter,
  BarChart3,
  Download,
  FolderCheck,
  Send,
  Bell
} from 'lucide-react';

interface TeacherDiaryFrameworkProps {
  onTabChange?: (tab: string) => void;
  activeTab?: string;
}

export default function TeacherDiaryFramework({ onTabChange, activeTab = "teacher-diary" }: TeacherDiaryFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const keyFeatures = [
    {
      title: "Class Selection",
      description: "Select the designated class for logging daily teaching progress.",
      icon: GraduationCap
    },
    {
      title: "Section Selection",
      description: "Choose the specific section/division taught during the period.",
      icon: Users
    },
    {
      title: "Subject Selection",
      description: "Assign the entry to the relevant academic subject.",
      icon: BookOpen
    },
    {
      title: "Lesson Selection",
      description: "Select the specific chapter/lesson taught from the syllabus hierarchy.",
      icon: FileText
    },
    {
      title: "Number of Periods",
      description: "Record the number of periods dedicated to the lesson session.",
      icon: Clock
    },
    {
      title: "Topics Covered",
      description: "Check off exact topics and sub-topics completed during the period.",
      icon: CheckSquare
    },
    {
      title: "Modules Covered",
      description: "Select digital modules, lab activities, or teaching aids used.",
      icon: Layers
    },
    {
      title: "Homework Status",
      description: "Indicate whether homework was assigned and record assignment details.",
      icon: Edit3
    },
    {
      title: "Notebook Collection",
      description: "Log physical notebook collection status for grading.",
      icon: BookmarkCheck
    },
    {
      title: "Notebook Dates",
      description: "Track specific notebook collection and scheduled return dates.",
      icon: Calendar
    },
    {
      title: "Existing Diary Records",
      description: "Search, filter, and review historical diary entries anytime.",
      icon: Search
    },
    {
      title: "Edit Diary",
      description: "Update or correct submitted diary entries within administrative permissions.",
      icon: Sliders
    }
  ];

  const walkthroughSteps = [
    {
      step: "01",
      title: "Open Teacher Diary",
      description: "Navigate to Curriculum Management -> Teacher Diary from the main navigation menu."
    },
    {
      step: "02",
      title: "Select the Class",
      description: "Choose the class from the drop-down menu (e.g., Class 9, Class 10)."
    },
    {
      step: "03",
      title: "Select the Section",
      description: "Select the section assigned for the period (e.g., Section A, Section B)."
    },
    {
      step: "04",
      title: "Select the Subject",
      description: "Choose the subject taught during the session (e.g., Mathematics, Physics, English)."
    },
    {
      step: "05",
      title: "Select the Lesson",
      description: "Pick the active lesson/chapter from the pre-populated syllabus tree."
    },
    {
      step: "06",
      title: "Enter Number of Periods",
      description: "Specify the duration or number of periods spent on the topic (e.g., 1 Period, 2 Periods)."
    },
    {
      step: "07",
      title: "Record Notebook Collection Details",
      description: "Check Is Notebook Collected if student notebooks were collected. If enabled, specify the Notebook Collection Date and Notebook Return Date."
    },
    {
      step: "08",
      title: "Select Topics Covered",
      description: "Select the exact sub-topics taught during the class session."
    },
    {
      step: "09",
      title: "Select Modules Covered",
      description: "Mark digital learning modules or practical experiments presented."
    },
    {
      step: "10",
      title: "Record Homework Information",
      description: "Indicate whether homework was assigned (Homework Given). Enter homework details or instructions if applicable. Click Submit to finalize the entry."
    }
  ];

  const deepDives = [
    {
      title: "View Existing Teacher Diary Entries",
      paragraphs: [
        "Teachers and administrators can view all logged diary entries filtered by date range, class, section, or subject.",
        "History logs provide real-time updates on completed topics, past homework, and notebook return schedules.",
        "Helps academic auditors and substitution teachers quickly understand where a class stands in the syllabus."
      ],
      icon: Search
    },
    {
      title: "Edit an Existing Teacher Diary",
      paragraphs: [
        "Built-in flexibility allows educators to update or modify past entries to correct mistakes or add supplementary notes.",
        "Role-based permissions ensure log edits remain subject to administrative approval or time-window policies.",
        "Complete audit logs preserve version history for compliance and inspection."
      ],
      icon: Edit3
    },
    {
      title: "Maintain Class and Section-Wise Teaching Records",
      paragraphs: [
        "Multi-section handling ensures identical subjects in different sections maintain distinct progress logs.",
        "Helps HODs compare teaching pace across different sections of the same grade.",
        "Prevents uneven syllabus completion before mid-term or annual examinations."
      ],
      icon: FolderCheck
    },
    {
      title: "Record Lessons and Topics Covered",
      paragraphs: [
        "Granular topic tracking ensures alignment with annual lesson plans and board requirements.",
        "Teachers mark specific sub-topics as completed, in-progress, or carried over to the next period.",
        "Gives academic coordinators real-time indicators on curriculum execution against target schedules."
      ],
      icon: FileText
    },
    {
      title: "Track Modules Covered",
      paragraphs: [
        "Record use of smart class content, digital lab simulations, audio-visual presentations, or physical kits.",
        "Monitors utilization of school instructional infrastructure and digital learning assets.",
        "Provides analytics on blended learning adoption across academic departments."
      ],
      icon: Layers
    },
    {
      title: "Record Homework Information",
      paragraphs: [
        "Direct integration between daily teacher diary and student/parent communication channels.",
        "Entering homework details automatically updates student diaries and parent portal notifications.",
        "Eliminates discrepancy between classroom announcements and parent visibility."
      ],
      icon: Send
    },
    {
      title: "Manage Notebook Collection and Return Dates",
      paragraphs: [
        "Dedicated workflow to track physical notebook distribution and evaluation cycles.",
        "Captures collection date, target correction date, and actual return date to students.",
        "Prevents delayed correction cycles and misplaced student exercise books."
      ],
      icon: Calendar
    },
    {
      title: "Teacher Diary on Mobile",
      paragraphs: [
        "Responsive web and mobile app interface allows teachers to log periods on smartphones or tablets right inside the classroom.",
        "Offline buffering lets teachers draft entries during internet outages and sync automatically when connected.",
        "Minimizes administrative workload after school hours."
      ],
      icon: Smartphone
    }
  ];

  const benefits = [
    {
      title: "100% Digital & Paperless Operations",
      description: "Replaces physical paper diaries with structured cloud records accessible anywhere."
    },
    {
      title: "Real-Time Syllabus Tracking",
      description: "HODs and Principals monitor live curriculum coverage without visiting classrooms."
    },
    {
      title: "Seamless Parent Communication",
      description: "Homework and assignments logged in the diary flow directly to parent mobile apps."
    },
    {
      title: "Enhanced Teacher Accountability",
      description: "Clear, timestamped logs reduce missing period entries and ensure consistency."
    },
    {
      title: "Streamlined Notebook Audits",
      description: "Systematizes notebook collection and return dates for effective homework checking."
    },
    {
      title: "Subsitution Ready",
      description: "Replacement teachers immediately view previous period entries to continue teaching seamlessly."
    }
  ];

  const faqItems = [
    {
      question: "What is the SchoolsOS Teacher Diary?",
      answer: "It is a digital logging tool within SchoolsOS ERP that allows teachers to record daily classroom activities, topics taught, periods spent, homework assigned, and notebook collection details."
    },
    {
      question: "Can teachers edit a diary entry after submitting it?",
      answer: "Yes, teachers can edit submitted entries based on school permissions and configured time-window policies."
    },
    {
      question: "How does the system track notebook collection?",
      answer: "Teachers check Is Notebook Collected when logging a period and enter the collection date alongside the planned return date."
    },
    {
      question: "Can HODs and Principals review teacher diaries online?",
      answer: "Yes, academic leaders have dedicated dashboards to view, search, and approve diary entries across all classes and subjects in real time."
    },
    {
      question: "Is the Teacher Diary linked with the syllabus plan?",
      answer: "Yes, lessons, topics, and modules available in the drop-down menus are mapped directly from the school's configured curriculum database."
    },
    {
      question: "Does homework entered in the Teacher Diary notify parents?",
      answer: "Yes, homework logged in the teacher diary automatically syncs with the student diary and sends alerts via the parent mobile app."
    },
    {
      question: "Can teachers select multiple topics or modules for a single period?",
      answer: "Yes, teachers can select multiple sub-topics and teaching modules completed during a single classroom session."
    },
    {
      question: "How does the Teacher Diary assist substitute teachers?",
      answer: "Substitute teachers can view historical diary entries for any class and subject to determine exactly where the last lesson ended."
    },
    {
      question: "Can diary records be accessed on mobile devices?",
      answer: "Yes, SchoolsOS Teacher Diary is fully responsive and accessible on smartphones, tablets, laptops, and desktop computers."
    },
    {
      question: "Can diary reports be exported for academic audits?",
      answer: "Yes, administrators can export complete teacher diary logs and curriculum coverage reports in PDF or Excel formats."
    }
  ];

  return (
    <>
      {/* Framework Navigation Sub-Header */}
      <div className="w-full bg-surface-container-low border-b border-outline-variant/30 sticky top-16 z-30 shadow-sm backdrop-blur-md bg-opacity-90">
        <div className="max-w-[1280px] mx-auto px-gutter py-2.5 flex items-center justify-between overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5 text-xs font-title-sm shrink-0">
            <span className="text-outline font-semibold">SchoolsOS Modules:</span>
            <Link 
              href="/SchoolsOS/student-attendance" 
              className="px-3 py-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
            >
              Student Attendance
            </Link>
            <Link 
              href="/SchoolsOS/course-progress" 
              className="px-3 py-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
            >
              Course Progress
            </Link>
            <Link 
              href="/SchoolsOS/circular-messages" 
              className="px-3 py-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
            >
              Circular Messages
            </Link>
            <Link 
              href="/SchoolsOS/school-polls" 
              className="px-3 py-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
            >
              School Polls
            </Link>
            <Link 
              href="/SchoolsOS/teacher-diary" 
              className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary font-bold border border-primary/20"
            >
              Teacher Diary
            </Link>
          </div>
          
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-[11px] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Academic System
            </span>
          </div>
        </div>
      </div>

      <main className="min-h-screen bg-surface-container-lowest text-on-surface">
        {/* Breadcrumb Section */}
        <div className="w-full bg-surface-container-low/50 border-b border-outline-variant/10">
          <div className="max-w-[1280px] mx-auto px-gutter py-3">
            <nav className="flex items-center gap-2 text-xs text-on-surface-variant font-body-sm">
              <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-outline" />
              <Link href="/SchoolsOS" className="hover:text-primary transition-colors">
                SchoolsOS
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-outline" />
              <span className="text-on-surface font-semibold">Feature: Teacher Diary</span>
            </nav>
          </div>
        </div>

        <div className="space-y-margin-lg py-margin-md">
          
          {/* Section 1: Hero & Intro */}
          <section className="w-full">
            <div className="max-w-[1280px] mx-auto px-gutter">
              <div className="flex flex-col lg:flex-row items-start justify-between gap-space-xl">
                <div className="flex-1 space-y-space-md max-w-3xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-title-sm">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>SchoolsOS Curriculum Intelligence • Teacher Diary</span>
                  </div>

                  <h1 className="font-display-2xl text-3xl sm:text-4xl lg:text-5xl font-extrabold text-on-surface tracking-tight leading-tight">
                    Digital Teacher Diary Management System for Schools
                  </h1>

                  <p className="font-body-lg text-lg text-on-surface-variant font-medium leading-relaxed">
                    Manage daily teaching records with SchoolsOS Teacher Diary. Record class, section, subject, lessons, topics covered, modules, homework and notebook details.
                  </p>

                  <div className="p-space-md rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-space-sm text-sm text-on-surface-variant leading-relaxed">
                    <p>
                      Maintaining an accurate, daily log of teaching activities is essential for school academic management, lesson tracking, and curriculum coverage verification. Traditional paper teacher diaries are prone to missing entries, incomplete details, lack of real-time HOD review, and tedious physical record keeping.
                    </p>
                    <p>
                      The SchoolsOS Teacher Diary Management System digitizes the entire process, enabling educators to log their daily classroom activities, periods taught, topics and modules covered, homework details, and notebook collection records directly from a unified digital interface.
                    </p>
                    <p>
                      Designed for modern educational institutions, SchoolsOS simplifies lesson logging for teachers while providing academic coordinators, Head of Departments (HODs), and school leaders with instant visibility into curriculum completion and classroom progress.
                    </p>
                  </div>
                </div>

                {/* Quick Info Card */}
                <div className="w-full lg:w-80 shrink-0 space-y-space-sm bg-surface-container-low p-space-md rounded-2xl border border-outline-variant/30 shadow-sm">
                  <h3 className="font-title-md text-base font-bold text-on-surface border-b border-outline-variant/30 pb-2">
                    Module Specifications
                  </h3>
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-on-surface-variant block font-medium">System URL:</span>
                      <span className="font-mono text-primary font-semibold">/SchoolsOS/teacher-diary</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Primary Target Keyword:</span>
                      <span className="font-semibold text-on-surface">teacher diary management system</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Category:</span>
                      <span className="font-semibold text-on-surface">Academic & Curriculum Logging</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Supported Platforms:</span>
                      <span className="font-semibold text-on-surface">Web, Mobile App (Android/iOS), Tablet</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: What is SchoolsOS Teacher Diary */}
          <section className="w-full py-margin-md bg-surface-container-low/40">
            <div className="max-w-[1280px] mx-auto px-gutter">
              <div className="max-w-4xl mx-auto space-y-space-md text-center">
                <h2 className="font-display-lg text-2xl sm:text-3xl font-bold text-on-surface">
                  What is the SchoolsOS Teacher Diary?
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed text-left bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/20 shadow-sm">
                  <p>
                    The SchoolsOS Teacher Diary is a comprehensive digital curriculum and classroom activity logging tool integrated into the SchoolsOS academic ERP suite. It enables teachers to maintain daily period-by-period teaching records across assigned classes, sections, and subjects.
                  </p>
                  <p>
                    Instead of writing manual notes in physical logs, teachers select pre-configured lessons, units, topics, and digital learning modules from the centralized syllabus database. The system records period counts, homework status, and physical notebook tracking in a single structured submission.
                  </p>
                  <p>
                    By bridging daily classroom delivery with institutional curriculum planning, the Teacher Diary ensures complete transparency, streamlines academic audits, and facilitates seamless substitute management.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: 12 Key Features */}
          <section className="w-full py-margin-md">
            <div className="max-w-[1280px] mx-auto px-gutter space-y-space-lg">
              <div className="text-center max-w-3xl mx-auto space-y-space-xs">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                  Core Capabilities
                </span>
                <h2 className="font-display-lg text-2xl sm:text-3xl font-bold text-on-surface">
                  Key Features of SchoolsOS Teacher Diary Management System
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-space-sm">
                {keyFeatures.map((feature, idx) => {
                  const Icon = feature.icon;
                  return (
                    <div 
                      key={idx} 
                      className="p-space-md rounded-2xl bg-surface-container-low border border-outline-variant/30 hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div className="space-y-space-xs">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-title-md text-base font-bold text-on-surface">
                          {feature.title}
                        </h3>
                        <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Section 4: 10 Step Walkthrough */}
          <section className="w-full py-margin-md bg-surface-container-low/50">
            <div className="max-w-[1280px] mx-auto px-gutter space-y-space-lg">
              <div className="text-center max-w-3xl mx-auto space-y-space-xs">
                <span className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-wider">
                  Workflow Guide
                </span>
                <h2 className="font-display-lg text-2xl sm:text-3xl font-bold text-on-surface">
                  How to Create a Teacher Diary Entry in SchoolsOS
                </h2>
                <p className="font-body-md text-sm text-on-surface-variant">
                  Logging daily classroom activities in SchoolsOS is quick and intuitive:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-sm">
                {walkthroughSteps.map((item, idx) => (
                  <div 
                    key={idx}
                    className="p-space-md rounded-2xl bg-surface-container-lowest border border-outline-variant/30 flex gap-4 items-start shadow-sm"
                  >
                    <span className="px-3 py-1.5 rounded-xl bg-primary text-on-primary font-mono text-xs font-bold shrink-0">
                      Step {item.step}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-title-sm text-sm font-bold text-on-surface">
                        {item.title}
                      </h3>
                      <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 5: 8 Deep Dives */}
          <section className="w-full py-margin-md">
            <div className="max-w-[1280px] mx-auto px-gutter space-y-space-lg">
              <div className="text-center max-w-3xl mx-auto space-y-space-xs">
                <span className="px-3 py-1 rounded-full bg-tertiary/10 text-tertiary text-xs font-bold uppercase tracking-wider">
                  Detailed Functionality
                </span>
                <h2 className="font-display-lg text-2xl sm:text-3xl font-bold text-on-surface">
                  In-Depth Feature Analysis
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                {deepDives.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div 
                      key={idx}
                      className="p-space-lg rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-space-xs hover:border-primary/30 transition-colors shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-title-md text-base font-bold text-on-surface">
                          {item.title}
                        </h3>
                      </div>
                      <div className="space-y-2 pt-2 text-xs text-on-surface-variant leading-relaxed">
                        {item.paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>• {p}</p>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Section 6: Benefits */}
          <section className="w-full py-margin-md bg-surface-container-low/40">
            <div className="max-w-[1280px] mx-auto px-gutter space-y-space-lg">
              <div className="text-center max-w-3xl mx-auto space-y-space-xs">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-bold uppercase tracking-wider">
                  Institutional Value
                </span>
                <h2 className="font-display-lg text-2xl sm:text-3xl font-bold text-on-surface">
                  Benefits of SchoolsOS Teacher Diary
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-sm">
                {benefits.map((benefit, idx) => (
                  <div 
                    key={idx}
                    className="p-space-md rounded-2xl bg-surface-container-lowest border border-outline-variant/30 space-y-2 shadow-sm"
                  >
                    <div className="flex items-center gap-2 text-emerald-600">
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
          </section>

          {/* Section 7: FAQs */}
          <section className="w-full py-margin-md">
            <div className="max-w-[1280px] mx-auto px-gutter space-y-space-lg">
              <div className="text-center max-w-3xl mx-auto space-y-space-xs">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                  Got Questions?
                </span>
                <h2 className="font-display-lg text-2xl sm:text-3xl font-bold text-on-surface">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="max-w-3xl mx-auto space-y-3">
                {faqItems.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div 
                      key={idx}
                      className="rounded-xl border border-outline-variant/30 bg-surface-container-low overflow-hidden transition-colors"
                    >
                      <button
                        onClick={() => toggleFaq(idx)}
                        className="w-full p-4 text-left flex items-start justify-between gap-4 font-title-sm text-sm font-bold text-on-surface hover:text-primary transition-colors"
                      >
                        <span>{item.question}</span>
                        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform mt-0.5 ${isOpen ? 'rotate-180 text-primary' : 'text-on-surface-variant'}`} />
                      </button>
                      
                      {isOpen && (
                        <div className="px-4 pb-4 text-xs text-on-surface-variant leading-relaxed border-t border-outline-variant/20 pt-3">
                          <p>{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Section 8: CTA Banner */}
          <section className="w-full py-margin-md">
            <div className="max-w-[1280px] mx-auto px-gutter">
              <div className="p-space-xl rounded-3xl bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white shadow-2xl border border-white/10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-space-lg">
                <div className="space-y-space-xs max-w-2xl relative z-10">
                  <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
                    Digitalize Educator Workflows
                  </span>
                  <h2 className="font-display-xl text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    Keep Daily Teaching Records Organized with SchoolsOS
                  </h2>
                  <p className="font-body-md text-slate-300 text-sm sm:text-base">
                    Streamline lesson logging, track notebook collection, and ensure timely syllabus completion across all departments.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-space-sm relative z-10 shrink-0">
                  <Link 
                    href="/contact" 
                    className="px-6 py-3.5 rounded-xl bg-[#ff6b2b] text-white font-title-sm text-sm font-bold shadow-lg hover:bg-[#e05a1f] transition-all flex items-center justify-center gap-2"
                  >
                    <span>Book a SchoolsOS Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
