"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Home, 
  ChevronRight, 
  ChevronLeft,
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
  Bell,
  Maximize2,
  X,
  Eye,
  Check,
  Image as ImageIcon
} from 'lucide-react';

interface TeacherDiaryFrameworkProps {
  onTabChange?: (tab: string) => void;
  activeTab?: string;
}

interface StepImagePlaceholderProps {
  stepNum: number;
  title: string;
  src: string;
  onOpenZoom?: (src: string, title: string) => void;
}

function StepImagePlaceholder({ stepNum, title, src, onOpenZoom }: StepImagePlaceholderProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="w-full bg-surface-container-low p-3 sm:p-4 rounded-2xl flex flex-col items-center justify-center border border-surface-container overflow-hidden shadow-xs">
      {/* Sleek Browser / Window Frame Mockup Header */}
      <div className="w-full flex items-center justify-between pb-2 mb-2 border-b border-surface-container px-1">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80 inline-block"></span>
        </div>
        <div className="text-[11px] font-mono text-on-surface-variant/70 truncate max-w-[200px] sm:max-w-xs">
          SchoolsOS • Step {stepNum}
        </div>
        <div className="flex items-center text-on-surface-variant/50">
          <Maximize2 className="w-3.5 h-3.5" />
        </div>
      </div>

      {!imageError ? (
        <div 
          onClick={() => onOpenZoom && onOpenZoom(src, `Step ${stepNum}: ${title}`)}
          className="relative w-full flex items-center justify-center group cursor-zoom-in overflow-hidden rounded-xl bg-surface-container-lowest"
        >
          <img
            src={src}
            alt={`Step ${stepNum}: ${title}`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`w-full max-h-[340px] sm:max-h-[380px] object-contain rounded-xl border border-surface-container/60 transition-all duration-300 group-hover:scale-[1.02] ${
              imageLoaded ? "opacity-100" : "opacity-0 absolute"
            }`}
          />

          {/* Zoom Overlay Hint */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-xl pointer-events-none">
            <span className="px-3 py-1.5 rounded-full bg-black/75 text-white text-xs font-medium flex items-center gap-1.5 shadow-lg backdrop-blur-xs">
              <Eye className="w-3.5 h-3.5" />
              <span>Click to view full screen</span>
            </span>
          </div>

          {!imageLoaded && (
            <div className="w-full aspect-[16/10] min-h-[220px] rounded-xl border-2 border-dashed border-[#f48120]/30 bg-surface-container-lowest/80 flex flex-col items-center justify-center p-6 text-center transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#f48120]/10 text-[#f48120] flex items-center justify-center mb-2.5 shadow-xs">
                <ImageIcon className="w-6 h-6 animate-pulse" />
              </div>
              <span className="font-label-xs text-xs uppercase tracking-wider font-bold text-[#f48120]">
                Step {stepNum} UI Screenshot
              </span>
              <p className="text-xs text-on-surface-variant mt-1.5 max-w-xs font-medium">
                {title}
              </p>
              <div className="mt-3 px-2.5 py-1 rounded-md bg-surface-container text-[11px] font-mono text-on-surface-variant border border-surface-container-high/60">
                Asset: {src}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="w-full aspect-[16/10] min-h-[220px] rounded-xl border-2 border-dashed border-[#f48120]/30 bg-surface-container-lowest/80 flex flex-col items-center justify-center p-6 text-center">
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
            Image path: {src}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TeacherDiaryFramework({ onTabChange, activeTab = "teacher-diary" }: TeacherDiaryFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeDeepDiveIndex, setActiveDeepDiveIndex] = useState(0);
  const [zoomModal, setZoomModal] = useState<{ isOpen: boolean; src: string; title: string }>({
    isOpen: false,
    src: '',
    title: '',
  });

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const openZoom = (src: string, title: string) => {
    setZoomModal({ isOpen: true, src, title });
  };

  const closeZoom = () => {
    setZoomModal({ isOpen: false, src: '', title: '' });
  };

  const keyFeatures = [
    {
      title: "Class Selection",
      description: "Records the class for which the diary entry is being created",
      icon: GraduationCap
    },
    {
      title: "Section Selection",
      description: "Associates the entry with the required class section",
      icon: Users
    },
    {
      title: "Subject Selection",
      description: "Connects the diary entry with the relevant subject",
      icon: BookOpen
    },
    {
      title: "Lesson Selection",
      description: "Allows teachers to select the lesson being taught",
      icon: FileText
    },
    {
      title: "Number of Periods",
      description: "Records how many periods were used",
      icon: Clock
    },
    {
      title: "Topics Covered",
      description: "Records the topics covered during teaching",
      icon: CheckSquare
    },
    {
      title: "Modules Covered",
      description: "Records the module or modules covered",
      icon: Layers
    },
    {
      title: "Homework Status",
      description: "Records whether homework was given",
      icon: Edit3
    },
    {
      title: "Notebook Collection",
      description: "Records whether notebooks were collected",
      icon: BookmarkCheck
    },
    {
      title: "Notebook Dates",
      description: "Stores notebook collection and return dates",
      icon: Calendar
    },
    {
      title: "Existing Diary Records",
      description: "Provides access to previously created entries",
      icon: Search
    },
    {
      title: "Edit Diary",
      description: "Allows an existing Teacher Diary entry to be updated",
      icon: Sliders
    }
  ];

  const walkthroughSteps = [
    {
      step: 1,
      title: "Open Teacher Diary",
      description: "Go to Curriculum Management and select Teacher Diary. Choose the option to create a new Teacher Diary entry. The Create Teacher Diary screen provides all the fields required to record the teaching activity for a class.",
      src: "/Schoolos Section/Teacher Diary/1.png"
    },
    {
      step: 2,
      title: "Select the Class",
      description: "Choose the class for which the Teacher Diary entry is being created. The SchoolsOS Teacher Diary workflow begins by selecting the relevant class before moving to the section and subject.",
      src: "/Schoolos Section/Teacher Diary/2.png"
    },
    {
      step: 3,
      title: "Select the Section",
      description: "After selecting the class, choose the required section. SchoolsOS allows the Teacher Diary record to be associated with the correct class and section, helping teachers maintain teaching records for the appropriate student group. Class and section selection are both part of the documented Teacher Diary creation process.",
      src: "/Schoolos Section/Teacher Diary/3.png"
    },
    {
      step: 4,
      title: "Select the Subject",
      description: "Choose the subject for which the teaching activity is being recorded. The subject field connects the diary entry with the relevant academic subject.",
      src: "/Schoolos Section/Teacher Diary/4.png"
    },
    {
      step: 5,
      title: "Select the Lesson",
      description: "Once the subject is selected, choose the relevant Lesson Name. The lesson list can contain the lessons or chapters available for the selected subject. SchoolsOS specifically includes lesson selection as part of the Teacher Diary workflow.",
      src: "/Schoolos Section/Teacher Diary/5.png"
    },
    {
      step: 6,
      title: "Enter the Number of Periods",
      description: "Enter the number of periods used for the selected lesson. This provides a record of how many classroom periods were associated with that Teacher Diary entry. The SchoolsOS source material identifies No. of Period(s) as part of the Teacher Diary information recorded by the teacher.",
      src: "/Schoolos Section/Teacher Diary/6.png"
    },
    {
      step: 7,
      title: "Record Notebook Collection",
      description: "If notebooks were collected, enable the Is Notebook Collected option. When notebook collection is enabled, SchoolsOS provides fields for recording the Notebook Collection Date and Notebook Return Date. The Teacher Diary workflow specifically includes notebook collection status along with collection and return dates.",
      src: "/Schoolos Section/Teacher Diary/7.png"
    },
    {
      step: 8,
      title: "Select the Topics Covered",
      description: "Choose the topic or topics covered during the teaching session. This allows the diary entry to contain a more detailed record of what was taught during the selected lesson. Topic Covered is included as part of the documented Teacher Diary creation workflow.",
      src: "/Schoolos Section/Teacher Diary/8.png"
    },
    {
      step: 9,
      title: "Select the Modules Covered",
      description: "Choose the module or modules covered during the classroom session. SchoolsOS specifically includes a Module Covered field when creating the Teacher Diary.",
      src: "/Schoolos Section/Teacher Diary/9.png"
    },
    {
      step: 10,
      title: "Record Whether Homework Was Given",
      description: "Use the Homework Given field to record whether homework was assigned as part of the teaching session. The Teacher Diary workflow includes the option to select whether homework was given or not. Once all required details are completed, the Teacher Diary entry can be saved.",
      src: "/Schoolos Section/Teacher Diary/10.png"
    }
  ];

  const deepDives = [
    {
      id: "view-entries",
      step: "01",
      title: "View Existing Teacher Diary Entries",
      description: "SchoolsOS provides a dedicated Teacher Diary list where existing records can be accessed. Teachers can review previously created diary entries instead of creating a new record every time they need to check earlier teaching information. The SchoolsOS training material confirms that the Teacher Diary tab provides access to the list of existing diary records along with an edit option.",
      image: "/Schoolos Section/Teacher Diary/view-existing-entries.png",
      imageCaption: "Teacher Diary records repository showing class, section, lesson name, periods, notebook collection, homework, coverage status, and actions.",
      icon: Search
    },
    {
      id: "edit-entry",
      step: "02",
      title: "Edit an Existing Teacher Diary",
      description: "If information in a Teacher Diary entry needs to be updated, teachers can open the existing record and use the Edit option. The edit screen provides the diary information associated with that entry so the teacher can update the required fields. Editing an existing Teacher Diary is specifically included in the SchoolsOS Teacher Diary workflow.",
      image: "/Schoolos Section/Teacher Diary/edit-existing-diary.png",
      imageCaption: "Edit Teacher Diary screen allowing teachers to modify recorded periods, topics, modules, or homework entries.",
      icon: Edit3
    },
    {
      id: "class-section",
      step: "03",
      title: "Maintain Class and Section-Wise Teaching Records",
      description: "A teacher may teach the same subject across different classes or sections. SchoolsOS allows a Teacher Diary entry to be connected with a particular class and section before the subject and lesson are selected. This keeps diary records associated with the appropriate classroom context.",
      icon: FolderCheck
    },
    {
      id: "lessons-topics",
      step: "04",
      title: "Record Lessons and Topics Covered",
      description: "The Teacher Diary allows users to move beyond simply recording that a class took place. Teachers can select the lesson and record the topics covered within that teaching session. This provides a structured record of classroom teaching activity within Curriculum Management.",
      icon: FileText
    },
    {
      id: "modules-covered",
      step: "05",
      title: "Track Modules Covered",
      description: "Teachers can also record the modules covered during the selected lesson. The Module Covered field allows relevant module information to be included directly within the diary entry, ensuring that smart boards, lab sessions, and digital activities are tracked.",
      icon: Layers
    },
    {
      id: "homework-info",
      step: "06",
      title: "Record Homework Information",
      description: "SchoolsOS Teacher Diary includes a dedicated Homework Given field. Teachers can record whether homework was assigned during the teaching session. Keeping this information alongside the lesson and topics covered gives the diary entry additional classroom context.",
      icon: Send
    },
    {
      id: "notebook-management",
      step: "07",
      title: "Manage Notebook Collection and Return Dates",
      description: "When notebooks are collected from students, teachers can enable notebook collection within the Teacher Diary. SchoolsOS then allows the teacher to record both the collection date and the return date. This keeps notebook-related information connected with the relevant teaching record.",
      icon: Calendar
    },
    {
      id: "mobile-workflow",
      step: "08",
      title: "Teacher Diary on Mobile",
      description: "SchoolsOS also provides access to Teacher Diary through its mobile interface. Teachers can open the Diary section to access existing Teacher Diary entries or add and edit diary records on the go. The mobile Teacher Diary interface presents lesson-related information within a compact teacher-friendly view.",
      image: "/Schoolos Section/Teacher Diary/mobile-teacher-diary-card.png",
      imageCaption: "Compact mobile view showing lesson diary, subject, chapter, class, coverage bar, NCERT textbook, topics, and homework status.",
      icon: Smartphone
    }
  ];

  const benefits = [
    {
      title: "100% Structured Digital Records",
      description: "SchoolsOS Teacher Diary brings classroom teaching records into a structured digital format, eliminating missing physical logs and disorganized notebooks."
    },
    {
      title: "Granular Period & Topic Tracking",
      description: "Teachers can record which class and section were taught, select the subject and lesson, enter periods, document topics and modules covered, record homework, and maintain notebook collection information."
    },
    {
      title: "Complete Historical Continuity",
      description: "Previously created records remain available for viewing and editing, allowing teachers to maintain their teaching diary within the same curriculum-management system rather than relying only on separate manual records."
    },
    {
      title: "Seamless Substitute Preparation",
      description: "When a teacher is absent, substitute teachers can immediately inspect previous diary entries to determine where the lesson was left and resume seamlessly."
    },
    {
      title: "Notebook Collection & Audit Cycles",
      description: "Tracks exact dates when notebooks were taken for correction and when they must be returned, preventing delayed evaluation cycles."
    },
    {
      title: "Direct Parent & Student Visibility",
      description: "Homework and topics recorded in the digital diary automatically link to student portals and parent notification feeds."
    }
  ];

  const faqItems = [
    {
      question: "What is SchoolsOS Teacher Diary?",
      answer: "SchoolsOS Teacher Diary is a digital curriculum-management feature that allows teachers to create and maintain classroom teaching records for specific classes, sections, subjects, and lessons.",
      icon: BookOpen
    },
    {
      question: "Can teachers create new Teacher Diary entries?",
      answer: "Yes. SchoolsOS provides a Create Teacher Diary workflow where teachers can enter the required teaching information.",
      icon: Edit3
    },
    {
      question: "Can Teacher Diary entries be maintained class-wise and section-wise?",
      answer: "Yes. Teachers select both the class and section while creating a Teacher Diary entry.",
      icon: Users
    },
    {
      question: "Can teachers select the subject and lesson?",
      answer: "Yes. The Teacher Diary workflow includes separate fields for selecting the subject and lesson name.",
      icon: FileText
    },
    {
      question: "Can teachers record the number of periods?",
      answer: "Yes. SchoolsOS includes a field for recording the number of periods associated with the diary entry.",
      icon: Clock
    },
    {
      question: "Can teachers record the topics and modules covered?",
      answer: "Yes. Teacher Diary includes options to record both the topics covered and the modules covered during the teaching session.",
      icon: Layers
    },
    {
      question: "Can homework information be recorded?",
      answer: "Yes. Teachers can record whether homework was given as part of the Teacher Diary entry.",
      icon: Send
    },
    {
      question: "Can notebook collection details be recorded?",
      answer: "Yes. SchoolsOS allows teachers to record whether notebooks were collected and includes notebook collection and return dates.",
      icon: BookmarkCheck
    },
    {
      question: "Can existing Teacher Diary entries be edited?",
      answer: "Yes. Teachers can access existing diary records and use the Edit option to update an entry.",
      icon: Sliders
    },
    {
      question: "Is Teacher Diary available on mobile?",
      answer: "Yes. The SchoolsOS mobile workflow allows teachers to access existing Teacher Diary entries and add or edit diary records.",
      icon: Smartphone
    }
  ];

  return (
    <>
      {/* Lightbox Modal for Fullscreen Image Zoom */}
      {zoomModal.isOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={closeZoom}
        >
          <div 
            className="relative max-w-5xl w-full bg-surface-container-lowest rounded-2xl shadow-2xl overflow-hidden border border-surface-container flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-surface-container bg-surface-container-low">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#f48120]"></span>
                <h3 className="font-title-sm text-sm font-bold text-on-surface">
                  {zoomModal.title}
                </h3>
              </div>
              <button 
                onClick={closeZoom}
                className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-surface-container-lowest flex items-center justify-center max-h-[80vh] overflow-auto">
              <img 
                src={zoomModal.src} 
                alt={zoomModal.title} 
                className="w-auto h-auto max-h-[75vh] max-w-full object-contain rounded-lg shadow-sm"
              />
            </div>
          </div>
        </div>
      )}

      <main className="w-full pt-6 bg-background">
        <div className="flex flex-col w-full">

          {/* Top Breadcrumb & Hero Area */}
          <section className="relative w-full overflow-hidden bg-surface py-margin-md lg:py-margin-lg">
            {/* Subtle architectural background glow */}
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
                  <span className="text-primary font-bold">Feature: Teacher Diary</span>
                </nav>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm border border-surface-container">
                  <span className="w-2 h-2 rounded-full bg-[#f48120] animate-pulse"></span>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-extrabold">SchoolsOS Curriculum Intelligence • Teacher Diary Cockpit</span>
                </div>
              </div>

              {/* Hero Header & Value Proposition */}
              <div className="max-w-4xl flex flex-col gap-space-md">
                <h1 className="font-display-2xl text-3xl sm:text-4xl lg:text-5xl font-extrabold text-on-surface tracking-tight leading-tight">
                  Digital Teacher Diary Management System for Schools
                </h1>

                <p className="font-body-lg text-base sm:text-lg text-on-surface-variant font-medium leading-relaxed">
                  Manage daily teaching records with SchoolsOS Teacher Diary. Record class, section, subject, lessons, topics covered, modules, homework and notebook details.
                </p>

                <div className="p-space-md sm:p-space-lg rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-space-sm text-sm text-on-surface-variant leading-relaxed">
                  <p>
                    A teacher's daily work includes more than completing lessons. Schools also need a structured way to record what was taught, which topics were covered, how many periods were taken, whether homework was assigned, and whether student notebooks were collected.
                  </p>
                  <p>
                    <strong>SchoolsOS Teacher Diary</strong> brings these teaching records into one digital system. Teachers can create diary entries for a particular class, section, subject, and lesson while recording periods, topics covered, modules covered, homework status, and notebook collection information.
                  </p>
                  <p>
                    Existing diary entries can also be viewed and edited when required, giving HODs and academic leaders live visibility into daily classroom delivery.
                  </p>
                </div>
              </div>

              {/* Hero Overview Showcase Screenshot */}
              <div className="mt-4 pt-2">
                <div className="p-3 sm:p-5 rounded-3xl bg-surface-container-low border border-surface-container shadow-sm">
                  <div className="flex items-center justify-between pb-3 px-2 border-b border-surface-container">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-rose-400"></span>
                      <span className="w-3 h-3 rounded-full bg-amber-400"></span>
                      <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
                      <span className="ml-2 text-xs font-mono text-on-surface-variant font-medium">SchoolsOS ERP • Create Teacher Diary Overview</span>
                    </div>
                    <span className="text-xs text-on-surface-variant font-medium hidden sm:inline">
                      Curriculum Management
                    </span>
                  </div>
                  <div 
                    onClick={() => openZoom("/Schoolos Section/Teacher Diary/hero-overview.png", "Create Teacher Diary Overview")}
                    className="relative mt-3 rounded-2xl overflow-hidden bg-surface-container-lowest border border-surface-container cursor-zoom-in group"
                  >
                    <img 
                      src="/Schoolos Section/Teacher Diary/hero-overview.png" 
                      alt="Digital Teacher Diary Management System for Schools Overview" 
                      className="w-full h-auto object-contain max-h-[500px] transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <span className="px-4 py-2 rounded-full bg-black/80 text-white text-xs font-semibold flex items-center gap-2 shadow-lg">
                        <Eye className="w-4 h-4" />
                        <span>Click to expand software interface</span>
                      </span>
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
                <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed text-left bg-surface-container-lowest p-6 sm:p-8 rounded-2xl border border-outline-variant/20 shadow-xs">
                  <p>
                    <strong>SchoolsOS Teacher Diary</strong> is a digital curriculum-management feature that helps teachers maintain structured records of classroom teaching activities.
                  </p>
                  <p>
                    A teacher can create an entry by selecting the relevant <strong>class, section, subject, and lesson</strong> and then add information such as the number of periods, topics covered, modules covered, notebook collection details, and whether homework was given.
                  </p>
                  <p>
                    The Teacher Diary also provides access to existing records so teachers can review or edit previously created entries at any time, ensuring total transparency across departments.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Key Features (Table & Grid) */}
          <section className="w-full py-margin-md">
            <div className="max-w-[1280px] mx-auto px-gutter space-y-space-lg">
              <div className="text-center max-w-3xl mx-auto space-y-space-xs">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                  Core Capabilities
                </span>
                <h2 className="font-display-lg text-2xl sm:text-3xl font-bold text-on-surface">
                  Key Features of SchoolsOS Teacher Diary
                </h2>
                <p className="font-body-md text-sm text-on-surface-variant">
                  Comprehensive tracking tools designed for structured daily teaching documentation:
                </p>
              </div>

              {/* Structured Key Features Table matching PDF Page 2 */}
              <div className="overflow-hidden rounded-2xl border border-surface-container bg-surface-container-lowest shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-surface-container-low border-b border-surface-container text-xs font-bold uppercase tracking-wider text-on-surface">
                        <th className="py-3.5 px-4 sm:px-6 w-1/3">Feature</th>
                        <th className="py-3.5 px-4 sm:px-6 w-2/3">What It Does</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container text-xs sm:text-sm">
                      {keyFeatures.map((feature, idx) => {
                        const Icon = feature.icon;
                        return (
                          <tr key={idx} className="hover:bg-surface-container-low/60 transition-colors">
                            <td className="py-3.5 px-4 sm:px-6 font-bold text-on-surface flex items-center gap-2.5">
                              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                <Icon className="w-4 h-4 text-[#f48120]" />
                              </span>
                              <span>{feature.title}</span>
                            </td>
                            <td className="py-3.5 px-4 sm:px-6 text-on-surface-variant leading-relaxed">
                              {feature.description}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: 10-Step Workflow Guide (The Core Redesign with Step Images) */}
          <section className="w-full py-margin-lg bg-surface-container-low/50" id="walkthrough">
            <div className="max-w-[1280px] mx-auto px-gutter flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                  STEP-BY-STEP WORKFLOW GUIDE
                </span>
                <h2 className="font-display-lg text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
                  How to Create a Teacher Diary in SchoolsOS
                </h2>
                <p className="font-body-lg text-sm sm:text-base text-on-surface-variant">
                  Follow the standardized 10-step process to record lessons, syllabus topics, modules, notebook cycles, and homework submissions.
                </p>
              </div>

              {/* 10 Step Cards Stack with Alternating Layout */}
              <div className="flex flex-col gap-gutter-lg">
                {walkthroughSteps.map((item, idx) => {
                  const isEven = idx % 2 === 1;

                  return (
                    <div 
                      key={item.step}
                      className="p-space-lg sm:p-space-xl rounded-2xl bg-surface-container-lowest shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container hover:shadow-md transition-shadow"
                    >
                      {/* If even index, image on left for desktop */}
                      {isEven && (
                        <div className="lg:col-span-6 order-2 lg:order-1">
                          <StepImagePlaceholder 
                            stepNum={item.step} 
                            title={item.title} 
                            src={item.src}
                            onOpenZoom={openZoom}
                          />
                        </div>
                      )}

                      <div className={`lg:col-span-6 flex flex-col gap-space-md ${isEven ? 'order-1 lg:order-2' : ''}`}>
                        <div className="flex items-center gap-space-sm">
                          <span className="w-8 h-8 rounded-full bg-[#f48120] text-white font-bold flex items-center justify-center text-xs shadow-xs shrink-0">
                            {item.step}
                          </span>
                          <span className="font-label-xs text-xs uppercase tracking-wider text-primary font-bold">
                            Step {item.step}: Workflow
                          </span>
                        </div>
                        <h3 className="font-headline-sm text-lg sm:text-xl text-on-surface font-bold">
                          {item.title}
                        </h3>
                        <div className="flex flex-col gap-space-xs font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                          <p>{item.description}</p>
                        </div>
                      </div>

                      {/* If odd index, image on right for desktop */}
                      {!isEven && (
                        <div className="lg:col-span-6">
                          <StepImagePlaceholder 
                            stepNum={item.step} 
                            title={item.title} 
                            src={item.src}
                            onOpenZoom={openZoom}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Section 5: Operational Deep Dive - Interactive Studio & Stepper */}
          <section className="w-full py-margin-lg bg-surface-container-low/40 border-y border-surface-container/60" id="deep-dive">
            <div className="max-w-[1280px] mx-auto px-gutter flex flex-col gap-space-xl">
              {/* Section Header */}
              <div className="max-w-3xl flex flex-col gap-space-xs">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary w-fit text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-[#f48120]" />
                  OPERATIONAL ARCHITECTURE
                </div>
                <h2 className="font-display-lg text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
                  In-Depth Feature Analysis & Operations
                </h2>
                <p className="font-body-lg text-sm sm:text-base text-on-surface-variant">
                  Explore how SchoolsOS organizes historical diary archives, facilitates edits, and integrates mobile interfaces.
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
                      className={`px-4 py-2 rounded-full text-xs font-bold shrink-0 transition-all flex items-center gap-2 cursor-pointer ${
                        isActive
                          ? "bg-[#f48120] text-white shadow-xs"
                          : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface border border-surface-container"
                      }`}
                    >
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? "bg-white/20 text-white" : "bg-surface-container text-on-surface-variant"}`}>
                        {deepDive.step}
                      </span>
                      <span>{deepDive.title.replace("Maintain ", "").replace("Record ", "").replace("Track ", "").replace("Manage ", "")}</span>
                    </button>
                  );
                })}
              </div>

              {/* Main Interactive Studio (Desktop Split Layout) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Side: Connected Step Navigator (Hidden on Mobile) */}
                <div className="hidden lg:flex lg:col-span-5 flex-col relative pr-2">
                  <div className="flex flex-col gap-2 relative z-10">
                    {deepDives.map((deepDive, idx) => {
                      const isActive = activeDeepDiveIndex === idx;

                      return (
                        <button
                          key={deepDive.id}
                          onClick={() => setActiveDeepDiveIndex(idx)}
                          className={`w-full text-left p-3 rounded-xl transition-all duration-200 flex items-center gap-3 cursor-pointer group ${
                            isActive
                              ? "bg-surface-container-lowest shadow-xs ring-1 ring-[#f48120]/30 border-l-4 border-l-[#f48120]"
                              : "hover:bg-surface-container-lowest/70 border border-transparent opacity-80 hover:opacity-100"
                          }`}
                        >
                          <div 
                            className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-all ${
                              isActive
                                ? "bg-[#f48120] text-white shadow-xs scale-105"
                                : "bg-surface-container text-on-surface-variant group-hover:bg-primary/10 group-hover:text-primary"
                            }`}
                          >
                            {deepDive.step}
                          </div>

                          <div className="flex flex-col min-w-0">
                            <h4 className={`text-xs font-bold truncate ${
                              isActive ? "text-on-surface" : "text-on-surface-variant group-hover:text-on-surface"
                            }`}>
                              {deepDive.title}
                            </h4>
                          </div>

                          {isActive && (
                            <ChevronRight className="w-4 h-4 text-[#f48120] ml-auto shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right Side: Active Operational Studio Panel */}
                <div className="lg:col-span-7 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 border border-surface-container/70 shadow-xs flex flex-col justify-between min-h-[420px]">
                  <div className="flex flex-col gap-5">
                    {/* Top Meta Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-surface-container pb-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f48120]/10 text-[#f48120] font-label-xs text-xs font-bold uppercase tracking-wider">
                        <span>WORKFLOW {deepDives[activeDeepDiveIndex].step} OF 08</span>
                      </div>

                      <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        {React.createElement(deepDives[activeDeepDiveIndex].icon, { className: "w-5 h-5 text-[#f48120]" })}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl sm:text-2xl font-extrabold text-on-surface tracking-tight leading-snug">
                      {deepDives[activeDeepDiveIndex].title}
                    </h3>

                    {/* Narrative Description */}
                    <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                      {deepDives[activeDeepDiveIndex].description}
                    </p>

                    {/* Associated Screenshot If Available */}
                    {deepDives[activeDeepDiveIndex].image && (
                      <div className="mt-3 p-3 rounded-2xl bg-surface-container-low border border-surface-container space-y-2">
                        <div 
                          onClick={() => openZoom(deepDives[activeDeepDiveIndex].image!, deepDives[activeDeepDiveIndex].title)}
                          className="relative rounded-xl overflow-hidden bg-surface-container-lowest border border-surface-container cursor-zoom-in group"
                        >
                          <img 
                            src={deepDives[activeDeepDiveIndex].image} 
                            alt={deepDives[activeDeepDiveIndex].title} 
                            className="w-full h-auto max-h-[300px] object-contain transition-transform group-hover:scale-[1.01]"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                            <span className="px-3 py-1 rounded-full bg-black/80 text-white text-xs font-medium flex items-center gap-1.5">
                              <Eye className="w-3.5 h-3.5" />
                              <span>Click to enlarge</span>
                            </span>
                          </div>
                        </div>
                        {deepDives[activeDeepDiveIndex].imageCaption && (
                          <p className="text-[11px] text-on-surface-variant font-medium text-center">
                            {deepDives[activeDeepDiveIndex].imageCaption}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Bottom Navigation Switcher */}
                  <div className="flex items-center justify-between border-t border-surface-container pt-4 mt-6">
                    <button
                      onClick={() => setActiveDeepDiveIndex(prev => Math.max(0, prev - 1))}
                      disabled={activeDeepDiveIndex === 0}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold text-on-surface-variant hover:text-on-surface disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>

                    <span className="text-xs font-mono text-on-surface-variant font-semibold">
                      {activeDeepDiveIndex + 1} / {deepDives.length}
                    </span>

                    <button
                      onClick={() => setActiveDeepDiveIndex(prev => Math.min(deepDives.length - 1, prev + 1))}
                      disabled={activeDeepDiveIndex === deepDives.length - 1}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold text-[#f48120] hover:text-[#e05a1f] disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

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
                    className="p-space-md rounded-2xl bg-surface-container-lowest border border-outline-variant/30 space-y-2 shadow-xs"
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
                          : "bg-surface-container-lowest border-surface-container hover:border-surface-container-high shadow-xs"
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
                            <IconComponent className="w-5 h-5 text-[#f48120]" />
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
                    Keep Daily Teaching Records Organized with SchoolsOS
                  </h2>
                  <p className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    Bring lessons, topics, periods, homework, notebook tracking, and curriculum information into one structured digital Teacher Diary. With SchoolsOS Teacher Diary, teachers can create, review, and edit teaching records for their classes and maintain important classroom information within the wider Curriculum Management system.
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
