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
  LayoutTemplate,
  FileDown,
  Printer,
  History,
  Image as ImageIcon
} from 'lucide-react';

interface DigitalReportCardsFrameworkProps {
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

export default function DigitalReportCardsFramework({ onTabChange, activeTab = "digital-report-cards" }: DigitalReportCardsFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeDeepDiveIndex, setActiveDeepDiveIndex] = useState(0);

  const keyFeatures = [
    {
      title: "Digital Report Card List",
      description: "Displays existing student report cards",
    },
    {
      title: "Generate Report Card",
      description: "Allows users to create a new examination report card",
    },
    {
      title: "Class Selection",
      description: "Generates report cards for the required class",
    },
    {
      title: "Section Selection",
      description: "Narrows report card generation to a specific section",
    },
    {
      title: "Term Selection",
      description: "Associates the report card with the selected examination term",
    },
    {
      title: "Report Card Templates",
      description: "Allows the required report card template to be selected",
    },
    {
      title: "Previous Term Selection",
      description: "Provides previous-term selection when required",
    },
    {
      title: "Term-Wise Date",
      description: "Allows a relevant date to be selected",
    },
    {
      title: "Specific Student Selection",
      description: "Allows a report card to be generated for a selected student",
    },
    {
      title: "Report Card Files",
      description: "Existing report cards are displayed as digital files in the report card list",
    },
    {
      title: "Report Card Status",
      description: "The list interface displays report card status information",
    },
    {
      title: "Published Information",
      description: "The interface provides a Published On field for generated report cards",
    },
  ];

  const walkthroughSteps = [
    {
      step: 1,
      title: "Open Student Report Card",
      description: "Go to Examination Management and select Student Report Card. The Report Card screen displays the existing student report cards available within the system. SchoolsOS documentation confirms that the list of Student Report Cards is visible from this section. The report card interface can display information such as the student, examination term, digital report card file, status, and published information.",
      src: "/Schoolos Section/Digital Report Cards/1.png"
    },
    {
      step: 2,
      title: "Click Generate",
      description: "To create a new digital report card, click Generate. The Examination Report Card creation screen opens with the fields required to prepare the report card. Generating a new report card is specifically included in the SchoolsOS Examination Report Card workflow.",
      src: "/Schoolos Section/Digital Report Cards/2.png"
    },
    {
      step: 3,
      title: "Select the Class",
      description: "Choose the class for which the report card needs to be generated. Class selection is one of the documented steps when creating a new report card.",
      src: "/Schoolos Section/Digital Report Cards/3.png"
    },
    {
      step: 4,
      title: "Select the Section",
      description: "After selecting the class, choose the required section. SchoolsOS requires the relevant class and section to be selected before completing the rest of the report card information.",
      src: "/Schoolos Section/Digital Report Cards/4.png"
    },
    {
      step: 5,
      title: "Select the Examination Term",
      description: "Choose the examination term for which the report card should be generated. The Report Card workflow includes a dedicated Term field so the report card can be associated with the required assessment period.",
      src: "/Schoolos Section/Digital Report Cards/5.png"
    },
    {
      step: 6,
      title: "Select the Report Card Template",
      description: "Choose the required Report Card Template. SchoolsOS allows the template to be selected according to the report card being generated. The training material specifically identifies Report Card Template selection as part of the report card creation process.",
      src: "/Schoolos Section/Digital Report Cards/6.png"
    },
    {
      step: 7,
      title: "Select the Previous Term",
      description: "Where applicable, select the relevant Previous Term. This information appears within the Term-wise Dates section of the report card creation screen. Previous Term selection is explicitly included in the documented report card workflow.",
      src: "/Schoolos Section/Digital Report Cards/7.png"
    },
    {
      step: 8,
      title: "Select the Date",
      description: "Use the date field to choose the required date for the report card. The SchoolsOS documentation identifies date selection as another step in report card creation.",
      src: "/Schoolos Section/Digital Report Cards/8.png"
    },
    {
      step: 9,
      title: "Generate a Report Card for a Specific Student",
      description: "SchoolsOS also provides the option to create a report card for a particular student. Enable “Would you like to generate a report card for a specific student?” A Select Student field then becomes available. Choose the required student from the list. The supplied SchoolsOS training material specifically documents a Select Student step for choosing the desired student.",
      src: "/Schoolos Section/Digital Report Cards/9.png"
    },
    {
      step: 10,
      title: "Save the Report Card",
      description: "After completing the required information, click Save. The generated report card can then become part of the Student Report Card records available through the Examination Management section.",
      src: "/Schoolos Section/Digital Report Cards/10.png"
    }
  ];

  const deepDives = [
    {
      id: "view-existing",
      step: "01",
      title: "View Existing Student Report Cards",
      description: "SchoolsOS keeps generated Student Report Cards in an organized digital list. The report card screen allows users to review report cards associated with different students and examination terms. The documentation confirms that existing report cards are visible from the Student Report Card section. The interface shown in SchoolsOS also presents the generated report card as a digital file alongside report card status and publication information.",
      icon: FileSpreadsheet,
    },
    {
      id: "student-term",
      step: "02",
      title: "Access Report Cards by Student and Term",
      description: "A student may have different report cards for different examination periods. SchoolsOS organizes the report card list so student and term information can be viewed together. This helps users distinguish between report cards created for different examination terms instead of treating all student reports as a single record.",
      icon: Calendar,
    },
    {
      id: "class-section",
      step: "03",
      title: "Generate Class and Section-Wise Report Cards",
      description: "Report card creation begins with class and section selection. SchoolsOS allows the appropriate class and section to be selected before the term and report card template are chosen. This creates a structured workflow for preparing report cards for the correct student group.",
      icon: Users,
    },
    {
      id: "templates",
      step: "04",
      title: "Use Different Report Card Templates",
      description: "Different academic levels or examination periods may require different report card formats. The SchoolsOS workflow provides a Report Card Template field where the required template can be selected before the report card is generated.",
      icon: LayoutTemplate,
    },
    {
      id: "individual-student",
      step: "05",
      title: "Generate Individual Student Report Cards",
      description: "SchoolsOS is not limited to creating report cards only at class or section level. The report card creation interface also includes an option to select a specific student. When this option is enabled, the user can choose the desired student from the available list. This allows report card creation to be narrowed to an individual student when required.",
      icon: UserCheck,
    },
    {
      id: "term-dates",
      step: "06",
      title: "Manage Term-Wise Report Card Information",
      description: "SchoolsOS supports term-specific report card generation. Users select the examination term and can also work with previous-term and date information as part of the report card setup. This keeps the report card connected with the relevant examination period.",
      icon: History,
    },
    {
      id: "digital-files",
      step: "07",
      title: "Access Digital Report Card Files",
      description: "The Student Report Card list displays generated report cards as digital files. From the interface shown in SchoolsOS, each record can include the student's information, examination term, report card file, status, and publication date. A download control is also displayed alongside report card files, making the generated document available from the report card list.",
      icon: Download,
    }
  ];

  const faqItems = [
    {
      question: "What are SchoolsOS Digital Report Cards?",
      answer: "SchoolsOS Digital Report Cards is an Examination Management feature that allows authorized users to generate new student report cards and access existing report card records digitally.",
      icon: FileSpreadsheet
    },
    {
      question: "Can schools generate new student report cards in SchoolsOS?",
      answer: "Yes. SchoolsOS includes an Examination Report Card feature that allows users to generate a new report card.",
      icon: Sparkles
    },
    {
      question: "Can report cards be created class-wise?",
      answer: "Yes. Users select the required class while creating the Examination Report Card.",
      icon: GraduationCap
    },
    {
      question: "Can digital report cards be generated section-wise?",
      answer: "Yes. Section selection is part of the SchoolsOS report card generation workflow.",
      icon: Sliders
    },
    {
      question: "Can users select an examination term?",
      answer: "Yes. SchoolsOS includes a Term field that allows the appropriate examination term to be selected before report card generation.",
      icon: Calendar
    },
    {
      question: "Can schools choose a report card template?",
      answer: "Yes. Users can select the required Report Card Template while creating the report card.",
      icon: LayoutTemplate
    },
    {
      question: "Can a previous term be selected for the report card?",
      answer: "Yes. The report card creation workflow includes a Previous Term option within the term-wise information section.",
      icon: History
    },
    {
      question: "Can a report card be created for one specific student?",
      answer: "Yes. SchoolsOS provides an option to select a specific student when generating an examination report card.",
      icon: UserCheck
    },
    {
      question: "Can existing student report cards be viewed later?",
      answer: "Yes. The Student Report Card section displays a list of existing report cards.",
      icon: FileCheck
    },
    {
      question: "Are report cards available as digital files?",
      answer: "The SchoolsOS interface shows generated student report cards as digital report card files within the Student Report Card list, together with term and status information.",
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
                "name": "SchoolsOS Digital Report Card System for Schools",
                "operatingSystem": "Web-based, Android, iOS",
                "applicationCategory": "EducationalApplication",
                "description": "Create and manage digital student report cards with SchoolsOS. Select class, section, term and template, generate report cards and access them online.",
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
                    "name": "Digital Report Cards",
                    "item": "https://schoolforschools.ai/framework?section=digital-report-cards"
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
                  <span className="text-primary font-bold">Feature: Digital Report Cards</span>
                </nav>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm border border-surface-container">
                  <span className="w-2 h-2 rounded-full bg-[#f48120] animate-pulse"></span>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-extrabold">SchoolsOS Examination Management Module • Report Cards Cockpit</span>
                </div>
              </div>

              {/* Hero Header & Value Proposition */}
              <div className="flex flex-col lg:flex-row items-start justify-between gap-space-xl">
                {/* Left Hero Copy */}
                <div className="flex flex-col gap-space-md max-w-3xl">
                  <h1 className="font-display-xl text-3xl sm:text-4xl lg:text-[44px] tracking-tight text-on-surface font-extrabold leading-tight">
                    Digital Report Cards for <span className="text-[#f48120]">Smarter Student Result Management</span>
                  </h1>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                      Creating report cards for different classes, sections, students, and examination terms requires a clear and organized workflow.
                    </p>
                    <p>
                      SchoolsOS Digital Report Cards provides schools with a structured way to generate and manage student examination report cards within the Examination Management system.
                    </p>
                    <p>
                      Teachers can access existing report cards or create a new report card by selecting the required class, section, term, report card template, and other relevant details. The SchoolsOS training material confirms that users can generate new Examination Report Cards and view the existing list of Student Report Cards.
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
                      <span className="font-mono text-primary font-semibold">/SchoolsOS/digital-report-cards</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Primary Keyword:</span>
                      <span className="font-semibold text-on-surface">digital report card system for schools</span>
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
                  What Are <span className="text-[#f48120]">SchoolsOS Digital Report Cards</span>?
                </h2>
                <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-space-xs">
                  <p>
                    SchoolsOS Digital Report Cards is an Examination Management feature that allows authorized users to generate and access student report cards digitally.
                  </p>
                  <p>
                    The system provides a list of existing report cards while also allowing new examination report cards to be created.
                  </p>
                  <p>
                    When creating a new report card, teachers can select the class and section, choose the relevant examination term, select a report card template, and complete the required term-related information. The system also provides an option to generate a report card for a specific student.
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
                  Key Features of SchoolsOS Digital Report Cards
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Explore the 12 integrated capabilities designed for streamlined report card generation, template styling, and secure publication.
                </p>
              </div>

              <div className="overflow-x-auto rounded-xl shadow-sm bg-surface-container-lowest border border-surface-container">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container text-on-surface-variant font-label-xs text-label-xs uppercase tracking-wider">
                      <th className="py-space-md px-space-lg font-bold w-1/3">Report Card Feature</th>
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
                  How to Create a Digital Report Card in SchoolsOS
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Follow the standardized 10-step process to generate, configure, and publish academic report cards for classes or individual students.
                </p>
              </div>

              {/* 10 Step Cards Stack with alternating layout */}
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
                  Deep analysis of how SchoolsOS maintains result integrity, enables template customization, and organizes term-wise report card archives.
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
                      <span>{deepDive.title.replace("Generate ", "").replace("Access ", "").replace("Manage ", "").replace("Use ", "")}</span>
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
                        <span>WORKFLOW {deepDives[activeDeepDiveIndex].step} OF 07</span>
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
                    Benefits of SchoolsOS Digital Report Cards
                  </h2>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-2">
                    <p>
                      SchoolsOS Digital Report Cards brings report card generation and access into the same Examination Management environment used for student marks.
                    </p>
                    <p>
                      Teachers can generate new report cards, work with class and section information, select examination terms and templates, include term-wise information, and generate a report card for a specific student when required.
                    </p>
                    <p>
                      Existing digital report cards remain available through an organized list, helping schools maintain report card records within one connected platform.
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
                    Make Student Report Cards Easier to Manage with SchoolsOS
                  </h2>
                  <p className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    Bring report card generation and student result records into one structured digital workflow. With SchoolsOS Digital Report Cards, schools can generate report cards by class, section, term, and template, create reports for specific students, and keep generated report cards accessible within the Examination Management system.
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
