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
  UserCheck, 
  Grid, 
  Users, 
  Smartphone, 
  HelpCircle, 
  Layers, 
  CheckCircle, 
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
  Check,
  Sparkles,
  CheckSquare,
  Search,
  Contact,
  Image as ImageIcon
} from 'lucide-react';

interface StudentManagementFrameworkProps {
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

export default function StudentManagementFramework({ onTabChange, activeTab = "student-management" }: StudentManagementFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeDeepDiveIndex, setActiveDeepDiveIndex] = useState(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const keyFeatures = [
    {
      title: "Students List",
      description: "Displays enrolled students available to the authorized user",
      icon: Users
    },
    {
      title: "Class-Wise Organization",
      description: "Organizes student records according to their assigned academic class",
      icon: GraduationCap
    },
    {
      title: "Section-Wise Student Access",
      description: "Allows students to be viewed and managed within their specific section",
      icon: Layers
    },
    {
      title: "Student Strength",
      description: "Shows live counts of students enrolled in each class and section",
      icon: PieChart
    },
    {
      title: "Student Cards",
      description: "Displays key student information in an easy-to-view card format with photo and roll details",
      icon: User
    },
    {
      title: "Student Search",
      description: "Helps users quickly find specific students by name from the active list",
      icon: Search
    },
    {
      title: "Individual Student Profiles",
      description: "Opens comprehensive record details for a selected student",
      icon: FileText
    },
    {
      title: "Student Status",
      description: "Profile interface indicates the student's current enrollment status",
      icon: CheckCircle2
    },
    {
      title: "Personal Information",
      description: "Displays demographic, biological, and identity information in the profile",
      icon: UserCheck
    },
    {
      title: "Contact Information",
      description: "Provides primary phone, address, and emergency contact details",
      icon: Contact
    },
    {
      title: "Mobile Student Details",
      description: "Gives teachers instant access to student records and headcounts via smartphone",
      icon: Smartphone
    }
  ];

  const walkthroughSteps = [
    {
      step: 1,
      title: "Open Students Management",
      description: "Go to Students Management from the SchoolsOS navigation menu and select Students List. The Students List screen organizes student information by class and section. SchoolsOS documentation describes the Student List as a list of enrolled students with class information.",
      src: "/Schoolos Section/Student Management/step-1.png"
    },
    {
      step: 2,
      title: "Review Available Classes",
      description: "The Students List first displays the classes available to the user. For each class, the interface shows the number of sections within that class. SchoolsOS documentation describes Class & Section Access as the list of classes and section counts the user has permission to access.",
      src: "/Schoolos Section/Student Management/step-2.png"
    },
    {
      step: 3,
      title: "Expand the Required Class",
      description: "Select the required class to expand its available sections. The interface displays the sections belonging to that class along with student information, keeping students grouped according to the school's actual structure.",
      src: "/Schoolos Section/Student Management/step-3.png"
    },
    {
      step: 4,
      title: "View Students in a Section",
      description: "Open the relevant section to access the student roster. The web Students List displays student name, admission number, roll number, and primary guardian contact details.",
      src: "/Schoolos Section/Student Management/step-4.png"
    },
    {
      step: 5,
      title: "View Student Strength by Class and Section",
      description: "On mobile or web, the Student Details screen displays the available class-section combinations together with the number of students in each group, helping teachers review group sizes at a glance.",
      src: "/Schoolos Section/Student Management/step-5.png"
    },
    {
      step: 6,
      title: "Open a Class and Section",
      description: "Select the class-section combination whose students you want to inspect. SchoolsOS opens the full roster associated with that group for browsing profiles and attendance.",
      src: "/Schoolos Section/Student Management/step-6.png"
    },
    {
      step: 7,
      title: "Search and Browse Students",
      description: "The mobile and web roster provides interactive student cards containing name, photograph, admission number, class, section, and roll number, with a search field to locate students instantly.",
      src: "/Schoolos Section/Student Management/step-7.png"
    },
    {
      step: 8,
      title: "Open an Individual Student Profile",
      description: "Select any student from the roster to open their detailed profile, revealing comprehensive academic, personal, guardian, and contact records in one structured view.",
      src: "/Schoolos Section/Student Management/step-8.png"
    }
  ];

  const deepDives = [
    {
      id: "profiles-one-place",
      step: "01",
      title: "View Student Profiles in One Place",
      description: "An individual student profile provides complete context: photograph, admission number, class and section, roll number, active status, personal demographic data, primary contact info, and parent/guardian records.",
      icon: User
    },
    {
      id: "class-section-hierarchy",
      step: "02",
      title: "Organize Students by Class and Section",
      description: "Large campuses maintain thousands of learners. SchoolsOS enforces a clean academic hierarchy: Class → Section → Student List → Student Profile, eliminating data confusion across departments.",
      icon: Layers
    },
    {
      id: "student-strength",
      step: "03",
      title: "View Student Strength Before Opening Records",
      description: "Educators and coordinators can verify class strength counts and section quotas prior to opening rosters, ensuring balanced teacher-student ratios and accurate headcount tracking.",
      icon: PieChart
    },
    {
      id: "instant-search",
      step: "04",
      title: "Search Students by Name",
      description: "With sections containing 30–50 students, the integrated instant search bar filters rosters keystroke-by-keystroke, allowing teachers to pull up learner records in seconds.",
      icon: Search
    },
    {
      id: "granular-details",
      step: "05",
      title: "Access Individual Student Information",
      description: "Teachers transition smoothly from aggregate class statistics down to individual learner files. Every student card maintains permanent links to academic marks, diary remarks, and attendance logs.",
      icon: FileSpreadsheet
    },
    {
      id: "web-mobile-sync",
      step: "06",
      title: "Unified Web and Mobile Access",
      description: "Administrative staff manage rosters and enrollment from the web portal, while teachers browse student cards, verify emergency contacts, and inspect profiles on their mobile phones on the go.",
      icon: Smartphone
    }
  ];

  const benefits = [
    {
      title: "Structured Academic Hierarchy",
      description: "Organizes students cleanly by Class and Section, ensuring teachers only see the learners assigned to their specific timetable and responsibilities."
    },
    {
      title: "Instant Live Student Strength",
      description: "Displays real-time enrollment counts per section, providing coordinators with immediate visibility into classroom capacity and headcounts."
    },
    {
      title: "Comprehensive Student Profiles",
      description: "Consolidates academic, demographic, attendance, medical, and parent guardian contact information within a single digital file."
    },
    {
      title: "High-Speed Name Search",
      description: "Quick filter capabilities allow staff to find any student instantly without scrolling through long rosters."
    },
    {
      title: "Visual Student Cards",
      description: "Modern cards featuring student photographs, roll numbers, and admission IDs help educators identify learners quickly."
    },
    {
      title: "Seamless Mobile Experience",
      description: "Empowers educators to look up student profiles, verify parent contacts, and review details right from the classroom on mobile."
    }
  ];

  const faqItems = [
    {
      question: "What is SchoolsOS Student Management?",
      answer: "SchoolsOS Student Management is a feature that helps authorized users access student information according to class and section and view individual student profiles.",
      icon: Users
    },
    {
      question: "Can teachers view students class-wise?",
      answer: "Yes. SchoolsOS organizes the Students List according to class, with available sections shown under the relevant class.",
      icon: GraduationCap
    },
    {
      question: "Can students be viewed section-wise?",
      answer: "Yes. Users can open a particular section and view the students belonging to that class and section.",
      icon: Layers
    },
    {
      question: "Can teachers view student strength?",
      answer: "Yes. SchoolsOS allows users to see student strength by class and section.",
      icon: PieChart
    },
    {
      question: "What information is available in the student list?",
      answer: "The supplied SchoolsOS interfaces show student details such as name, photo, class and section information, and additional information including admission and roll details.",
      icon: User
    },
    {
      question: "Can teachers search for a student?",
      answer: "Yes. The mobile Student Details interface includes a search field for finding students by name within the selected student list.",
      icon: Search
    },
    {
      question: "Can teachers open an individual student profile?",
      answer: "Yes. SchoolsOS allows users to open specific student details from the student list.",
      icon: FileText
    },
    {
      question: "What information can an individual student profile contain?",
      answer: "The supplied SchoolsOS interface shows areas for student academic information, personal information, contact information, and parent information.",
      icon: Contact
    },
    {
      question: "Is Student Management available on mobile?",
      answer: "Yes. Teachers can access Student Details from the mobile interface, view student strength, open student lists, and access specific student details.",
      icon: Smartphone
    },
    {
      question: "Is student attendance also part of Students Management?",
      answer: "The SchoolsOS Student Management area includes both Attendance and Students List. Attendance provides class- and section-wise student attendance functionality, while Students List focuses on student records and details.",
      icon: CheckCircle2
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
                  <span className="text-primary font-bold">Feature: Student Management</span>
                </nav>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm border border-surface-container">
                  <span className="w-2 h-2 rounded-full bg-[#f48120] animate-pulse"></span>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-extrabold">SchoolsOS Student Information Module • Student Records Cockpit</span>
                </div>
              </div>

              {/* Hero Header & Value Proposition */}
              <div className="flex flex-col lg:flex-row items-start justify-between gap-space-xl">
                {/* Left Hero Copy */}
                <div className="flex flex-col gap-space-md max-w-3xl">
                  <h1 className="font-display-xl text-3xl sm:text-4xl lg:text-[44px] tracking-tight text-on-surface font-extrabold leading-tight">
                    Student Management System for <span className="text-[#f48120]">Organized Student Records</span>
                  </h1>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                      Schools manage student information across multiple classes, sections, and academic groups. Teachers need a simple way to identify the students assigned to them and access relevant student information when required.
                    </p>
                    <p>
                      <strong>SchoolsOS Student Management</strong> provides a structured digital view of students according to class and section.
                    </p>
                    <p>
                      Users can access enrolled student lists, review class and section information, view student strength, and open individual student profiles for complete academic, personal, and guardian details.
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
                      <span className="font-mono text-primary font-semibold">/SchoolsOS/student-management</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Primary Keyword:</span>
                      <span className="font-semibold text-on-surface">student management system for schools</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Category:</span>
                      <span className="font-semibold text-on-surface">Student Records & Operations</span>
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
                  What is <span className="text-[#f48120]">SchoolsOS Student Management</span>?
                </h2>
                <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  <p>
                    SchoolsOS Student Management is a digital student-information feature that helps authorized users access student records according to the classes and sections available to them.
                  </p>
                  <p>
                    The Students List organizes information first by class and section. Users can then open a section to see the students belonging to that group along with photo cards, admission numbers, and roll IDs.
                  </p>
                  <p>
                    On mobile, teachers can open Student Details, view real-time student strength by class and section, search students by name, and open detailed individual profiles.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Key Features Section */}
          <section className="w-full py-margin-xl bg-surface" id="features">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                  FUNCTIONAL CAPABILITIES
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  Key Features of <span className="text-[#f48120]">SchoolsOS Student Management</span>
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  A standardized architecture for maintaining accurate learner records and class rosters:
                </p>
              </div>

              {/* Structured Key Features Table matching PDF */}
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

          {/* Practical Walkthrough & Workflow Section */}
          <section className="w-full py-margin-xl bg-surface-container-low" id="walkthrough">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                  STEP-BY-STEP WORKFLOW GUIDE
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  How to Use Student Management in <span className="text-[#f48120]">SchoolsOS</span>
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Follow this standardized 8-step guide to navigate classes, sections, strength counts, and individual student profiles.
                </p>
              </div>

              {/* 8 Step Cards Stack with Alternating Layout */}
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
                  Explore how SchoolsOS structures class hierarchies, student strength calculations, and mobile student profiles.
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
                      <span>{deepDive.title.replace("View ", "").replace("Search ", "").replace("Access ", "").replace("Organize ", "")}</span>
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
                        <span className="text-xs font-medium text-on-surface">Class & Section Hierarchy</span>
                      </div>
                      <div className="p-3 rounded-xl bg-surface-container-low/70 border border-surface-container flex items-center gap-2.5">
                        <div className="w-2 h-2 rounded-full bg-[#f48120]"></div>
                        <span className="text-xs font-medium text-on-surface">Live Enrolled Strength Counts</span>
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
                    Benefits of SchoolsOS Student Management
                  </h2>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-2">
                    <p>
                      SchoolsOS Student Management brings class-wise, section-wise, and individual student information into one structured student-management workflow.
                    </p>
                    <p>
                      Teachers can view student strength before opening student records, browse enrolled students by section, search learners quickly by name, and access complete individual student profiles on web and mobile.
                    </p>
                    <p>
                      By connecting student records with classes, sections, and individual learner details, SchoolsOS keeps student information accurate, accessible, and organized across everyday school operations.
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
                    Keep Student Information Organized with SchoolsOS
                  </h2>
                  <p className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    Bring class-wise, section-wise, and individual student information into one structured student-management workflow. With SchoolsOS Student Management, teachers can view student strength, browse student lists, search for students, and access detailed student profiles through web and mobile interfaces.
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
