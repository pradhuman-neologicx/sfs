"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Home, 
  ChevronRight, 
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
  CheckSquare,
  Upload,
  Save,
  MessageSquare,
  TrendingUp,
  FileCheck,
  Image as ImageIcon
} from 'lucide-react';

interface MarksEntryFrameworkProps {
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

export default function MarksEntryFramework({ onTabChange, activeTab = "marks-entry-on-the-go" }: MarksEntryFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeDeepDiveIndex, setActiveDeepDiveIndex] = useState(0);

  const keyFeatures = [
    {
      title: "Marks Entry Overview",
      description: "Displays existing marks-entry records",
    },
    {
      title: "Progress Tracking",
      description: "Shows the percentage of marks entered",
    },
    {
      title: "Term Selection",
      description: "Allows teachers to select the relevant examination term",
    },
    {
      title: "Class Selection",
      description: "Connects marks with the required class",
    },
    {
      title: "Section Selection",
      description: "Allows marks to be entered for a specific section",
    },
    {
      title: "Subject Selection",
      description: "Opens marks entry for the selected subject",
    },
    {
      title: "Student-Wise Marks Entry",
      description: "Provides marks fields against individual students",
    },
    {
      title: "Remarks",
      description: "Provides space for marks-related remarks",
    },
    {
      title: "Marks File Import",
      description: "Allows marks records to be imported",
    },
    {
      title: "Save Marks",
      description: "Saves entered student marks",
    },
    {
      title: "Marks Report",
      description: "Supports downloading student marks reports",
    },
  ];

  const walkthroughSteps = [
    {
      step: 1,
      title: "Open Marks Entry",
      description: "Go to Examination Management and select Marks Entry. The Marks Entry page displays existing examination records according to class, section, term, and subject. Teachers can view existing records for different terms and subjects and review the marks-entry completion percentage.",
      src: "/Schoolos Section/Marks Entry/1.png"
    },
    {
      step: 2,
      title: "Review Marks Entry Progress",
      description: "The Marks Entry overview includes a Progress column. This displays the percentage of marks already entered for the corresponding class, section, term, and subject. This helps users see the current status of marks entry before opening a particular record. The training material specifically describes this as a way to track the overall progress of marks entry.",
      src: "/Schoolos Section/Marks Entry/2.png"
    },
    {
      step: 3,
      title: "Select the Examination Term",
      description: "Click Enter Marks and select the required examination term. The available term options are displayed in the Term dropdown. SchoolsOS identifies term selection as the first filtering step before marks are entered.",
      src: "/Schoolos Section/Marks Entry/3.png"
    },
    {
      step: 4,
      title: "Select the Class",
      description: "After selecting the term, choose the required class. The marks entered later in the workflow are then associated with the selected examination term and class.",
      src: "/Schoolos Section/Marks Entry/4.png"
    },
    {
      step: 5,
      title: "Select the Section",
      description: "Choose the required section from the Section dropdown. Section selection allows the marks-entry workflow to be narrowed to the appropriate student group. The source documentation specifically includes section selection as part of Marks Entry.",
      src: "/Schoolos Section/Marks Entry/5.png"
    },
    {
      step: 6,
      title: "Select the Subject",
      description: "Select the subject for which marks need to be entered. Once the required term, class, section, and subject are selected, proceed to the student marks-entry screen.",
      src: "/Schoolos Section/Marks Entry/6.png"
    },
    {
      step: 7,
      title: "Enter Student Marks",
      description: "The Examination Marks Entry screen displays the students belonging to the selected class and section. Teachers can enter the required marks against individual student records. SchoolsOS supports entering student marks manually and saving the records.",
      src: "/Schoolos Section/Marks Entry/7.png"
    },
    {
      step: 8,
      title: "Add Remarks Where Required",
      description: "The marks-entry screen also includes a Remarks area alongside the student marks fields. Teachers can use the available remarks field when additional information needs to be recorded with the student's marks. This keeps marks and related remarks together within the same examination record.",
      src: "/Schoolos Section/Marks Entry/8.png"
    },
    {
      step: 9,
      title: "Import a Marks File",
      description: "SchoolsOS also provides an Import option on the Marks Entry screen. Instead of entering every record manually, the source material confirms that teachers can import a marks file and save the resulting records. This gives users another method for adding marks when an appropriate marks file is already available.",
      src: "/Schoolos Section/Marks Entry/9.png"
    },
    {
      step: 10,
      title: "Save the Marks",
      description: "After entering or importing the required marks, use Save Marks to save the records. The Marks Entry screen keeps the marks associated with the selected term, class, section, and subject.",
      src: "/Schoolos Section/Marks Entry/10.png"
    }
  ];

  const deepDives = [
    {
      id: "progress",
      step: "01",
      title: "Track Marks Entry Completion",
      description: "Marks entry may involve several subjects within the same examination term. SchoolsOS provides a progress indicator against marks-entry records so users can see the percentage completed for each record. A record can therefore be reviewed from the Marks Entry overview without first opening every individual subject. The SchoolsOS source material states that the system can display the percentage of marks entered and track overall marks-entry progress.",
      icon: TrendingUp,
    },
    {
      id: "term",
      step: "02",
      title: "Manage Marks by Term",
      description: "Different examinations or assessment periods can require separate marks records. SchoolsOS includes a Term selector so teachers can choose the required examination period before proceeding with marks entry. The source screenshots show that different terms can be available within the Term dropdown, while the documentation confirms that teachers select the desired term before entering marks.",
      icon: Calendar,
    },
    {
      id: "hierarchy",
      step: "03",
      title: "Enter Marks by Class and Section",
      description: "SchoolsOS organizes examination marks according to both class and section. After selecting the term, teachers select the required class and then the required section. This ensures that the student list displayed during marks entry corresponds to the selected academic group.",
      icon: Users,
    },
    {
      id: "subject",
      step: "04",
      title: "Manage Subject-Wise Marks",
      description: "Marks can also be entered according to subject. The subject is selected after the term, class, and section, allowing the system to open the appropriate student marks-entry record. This structure helps keep marks records separated by the academic subject they belong to.",
      icon: BookOpen,
    },
    {
      id: "input-methods",
      step: "05",
      title: "Enter Marks Manually or Import Records",
      description: "SchoolsOS supports two methods documented in the supplied training material. Teachers can enter student marks manually on the student-wise Marks Entry screen, or they can use the available import function to import a marks file. Both methods lead to marks records that can then be saved within the system.",
      icon: Upload,
    },
    {
      id: "reports",
      step: "06",
      title: "Download Student Marks Reports",
      description: "The SchoolsOS Marks Entry workflow also supports student marks reporting. The training material specifically states that the student marks report can be downloaded after working with the marks-entry records. This provides a way to retrieve marks information from the Examination Management module when required.",
      icon: Download,
    }
  ];

  const faqItems = [
    {
      question: "What is SchoolsOS Marks Entry On-The-Go?",
      answer: "SchoolsOS Marks Entry is an Examination Management feature that allows teachers to manage student marks according to term, class, section, and subject.",
      icon: FileSpreadsheet
    },
    {
      question: "Can teachers see marks-entry progress?",
      answer: "Yes. SchoolsOS displays the percentage of marks entered and allows users to track the overall marks-entry progress.",
      icon: TrendingUp
    },
    {
      question: "Can marks be entered term-wise?",
      answer: "Yes. Teachers select the required examination term before proceeding to the marks-entry screen.",
      icon: Calendar
    },
    {
      question: "Can teachers enter marks class-wise and section-wise?",
      answer: "Yes. The Marks Entry workflow requires the relevant class and section to be selected before opening the student marks record.",
      icon: Users
    },
    {
      question: "Can marks be managed subject-wise?",
      answer: "Yes. Teachers select the required subject along with the term, class, and section before entering marks.",
      icon: BookOpen
    },
    {
      question: "Can teachers enter marks manually?",
      answer: "Yes. SchoolsOS allows student marks to be entered manually on the Marks Entry screen.",
      icon: UserCheck
    },
    {
      question: "Can marks be imported from a file?",
      answer: "Yes. The SchoolsOS training material confirms that a marks file can be imported before the records are saved.",
      icon: Upload
    },
    {
      question: "Can teachers add remarks with student marks?",
      answer: "The Marks Entry interface includes a Remarks field alongside individual student marks, allowing remarks to be recorded within the marks-entry screen.",
      icon: MessageSquare
    },
    {
      question: "Can teachers save entered marks?",
      answer: "Yes. The Marks Entry screen includes a Save Marks function for saving the entered student records.",
      icon: Save
    },
    {
      question: "Can student marks reports be downloaded?",
      answer: "Yes. SchoolsOS documentation states that the student marks report can be downloaded from the Marks Entry workflow.",
      icon: Download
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
                "name": "SchoolsOS Online Marks Entry System for Schools",
                "operatingSystem": "Web-based, Android, iOS",
                "applicationCategory": "EducationalApplication",
                "description": "Enter and manage student marks digitally with SchoolsOS. Select term, class, section and subject, track marks entry progress, import marks and download reports.",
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
                    "item": "https://schoolforschools.ai/"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "SchoolsOS",
                    "item": "https://schoolforschools.ai/SchoolsOS"
                  },
                  {
                    "@type": "ListItem",
                    "position": 3,
                    "name": "Marks Entry On-The-Go",
                    "item": "https://schoolforschools.ai/framework?section=marks-entry-on-the-go"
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
                  <span className="text-primary font-bold">Feature: Marks Entry On-The-Go</span>
                </nav>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm border border-surface-container">
                  <span className="w-2 h-2 rounded-full bg-[#f48120] animate-pulse"></span>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-extrabold">SchoolsOS Examination Management Module • Marks Entry Cockpit</span>
                </div>
              </div>

              {/* Hero Header & Value Proposition */}
              <div className="flex flex-col lg:flex-row items-start justify-between gap-space-xl">
                {/* Left Hero Copy */}
                <div className="flex flex-col gap-space-md max-w-3xl">
                  <h1 className="font-display-xl text-3xl sm:text-4xl lg:text-[44px] tracking-tight text-on-surface font-extrabold leading-tight">
                    Marks Entry On-The-Go: <span className="text-[#f48120]">Online Marks Entry System</span> for Schools
                  </h1>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                      Entering examination marks requires accuracy, clear organization, and an easy way to work across different terms, classes, sections, and subjects.
                    </p>
                    <p>
                      SchoolsOS Marks Entry On-The-Go provides teachers with a structured digital marks-entry workflow inside Examination Management. Teachers can review marks-entry records, track completion progress, select the required term and class, choose a section and subject, enter student marks, import marks records, save entries, and download student marks reports.
                    </p>
                    <p>
                      The SchoolsOS training material confirms that Marks Entry provides a list of records across different terms and subjects and displays the percentage of marks entered so teachers can track overall marks-entry progress.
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
                      <span className="font-mono text-primary font-semibold">/SchoolsOS/marks-entry-on-the-go</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Primary Keyword:</span>
                      <span className="font-semibold text-on-surface">online marks entry system for schools</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Category:</span>
                      <span className="font-semibold text-on-surface">Examination Management</span>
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
                  What is <span className="text-[#f48120]">SchoolsOS Marks Entry On-The-Go</span>?
                </h2>
                <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-space-xs">
                  <p>
                    SchoolsOS Marks Entry On-The-Go is a digital examination-management feature that helps teachers enter and manage student marks for the required term, class, section, and subject.
                  </p>
                  <p>
                    The marks-entry workflow first allows the teacher to select the relevant academic combination. After the selection is complete, the student marks-entry screen opens so marks can be entered and saved.
                  </p>
                  <p>
                    SchoolsOS also supports importing a marks file and downloading the student marks report.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Key Features Section */}
          <section className="w-full py-margin-lg bg-surface" id="features">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="max-w-3xl flex flex-col gap-space-xs">
                <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">CORE CAPABILITIES</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  Key Features of SchoolsOS Marks Entry
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Explore the 11 integrated tools designed for structured marks entry, progress monitoring, and grading.
                </p>
              </div>

              <div className="overflow-x-auto rounded-xl shadow-sm bg-surface-container-lowest border border-surface-container">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container text-on-surface-variant font-label-xs text-label-xs uppercase tracking-wider">
                      <th className="py-space-md px-space-lg font-bold w-1/3">Marks Entry Feature</th>
                      <th className="py-space-md px-space-lg font-bold w-2/3">What It Does</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container-high font-body-md text-body-md text-on-surface">
                    {keyFeatures.map((feature, idx) => (
                      <tr key={idx} className="hover:bg-surface-container-low transition-colors">
                        <td className="py-space-md px-space-lg font-title-sm text-title-sm font-bold text-on-surface whitespace-nowrap align-top">
                          {feature.title}
                        </td>
                        <td className="py-space-md px-space-lg text-on-surface-variant leading-relaxed">
                          {feature.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Practical Walkthrough & Workflow Section */}
          <section className="w-full py-margin-lg bg-surface-container-low" id="walkthrough">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">STEP-BY-STEP WORKFLOW GUIDE</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  How to Enter Student Marks in SchoolsOS
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Follow the standardized 10-step workflow to select examination terms, filter classes and sections, enter marks, add remarks, and export reports.
                </p>
              </div>

              {/* 10 Step Cards Stack - Dashboard Grid Style with alternating layout */}
              <div className="flex flex-col gap-gutter-lg">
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
                            Step {item.step}: Workflow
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
          </section>          {/* Operational Deep Dive - Interactive Studio & Stepper (Non-Card Layout) */}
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
                  Deep analysis of how SchoolsOS maintains examination integrity, isolates academic terms, and streamlines marks entry through structured digital workflows.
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
                      <span>{deepDive.title.replace("Manage ", "").replace("Download ", "").replace("Enter Marks by ", "")}</span>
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
                      const Icon = deepDive.icon;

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
                  {/* Subtle ambient corner gradient */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary-fixed/20 via-transparent to-transparent rounded-bl-full pointer-events-none"></div>

                  <div className="flex flex-col gap-6 relative z-10">
                    {/* Top Meta Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-surface-container pb-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f48120]/10 text-[#f48120] font-label-xs text-xs font-bold uppercase tracking-wider">
                        <span>WORKFLOW {deepDives[activeDeepDiveIndex].step} OF 06</span>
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
                    Benefits of SchoolsOS Marks Entry On-The-Go
                  </h2>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-2">
                    <p>
                      SchoolsOS Marks Entry provides a structured way to manage examination marks without mixing records across unrelated classes, terms, sections, or subjects.
                    </p>
                    <p>
                      Teachers can see marks-entry progress, choose the correct academic combination, enter marks student-wise, add remarks, import records when required, save marks, and download the resulting marks report.
                    </p>
                    <p>
                      The marks-entry overview also gives teachers a quick view of which records are complete and which still require marks to be entered.
                    </p>
                  </div>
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
                    Make Examination Marks Entry More Organized with SchoolsOS
                  </h2>
                  <p className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    Manage student marks through a clear term, class, section, and subject-based workflow. With SchoolsOS Marks Entry On-The-Go, teachers can track marks-entry progress, enter student marks, import records, save marks, and download reports through one connected Examination Management system.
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
