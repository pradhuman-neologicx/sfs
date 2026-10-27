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
  Upload,
  Save,
  Trash2,
  Paperclip,
  Send,
  Image as ImageIcon
} from 'lucide-react';

interface LeaveManagementFrameworkProps {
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

export default function LeaveManagementFramework({ onTabChange, activeTab = "leave-management" }: LeaveManagementFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeDeepDiveIndex, setActiveDeepDiveIndex] = useState(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const keyFeatures = [
    {
      title: "Leave Request History",
      description: "Displays previously submitted leave requests and their historical audit trail",
      icon: Clock
    },
    {
      title: "Leave Balance",
      description: "Shows live available leave counts such as LWP, EL, and CL",
      icon: PieChart
    },
    {
      title: "Apply Leave",
      description: "Enables teachers and staff to submit new leave requests via digital forms",
      icon: Send
    },
    {
      title: "Leave Station Status",
      description: "Records whether the applicant will be In Station or Out Station during the leave",
      icon: Briefcase
    },
    {
      title: "Leave Duration",
      description: "Supports Full Day, First Half, and Second Half selections",
      icon: Calendar
    },
    {
      title: "Leave Type Selection",
      description: "Allows the appropriate leave category to be chosen with real-time balance indication",
      icon: Layers
    },
    {
      title: "Date Selection",
      description: "Records exact From and To dates defining the period covered by the request",
      icon: CheckSquare
    },
    {
      title: "Alternative Incharge",
      description: "Facilitates selection of an alternative incharge for bus or transport duties where applicable",
      icon: UserCheck
    },
    {
      title: "Reason for Leave",
      description: "Provides structured description space to record justifications for the application",
      icon: FileText
    },
    {
      title: "Supporting Attachments",
      description: "Supports photo, medical certificate, and document attachments on mobile and web",
      icon: Paperclip
    },
    {
      title: "Leave Status Tracking",
      description: "Allows staff to monitor approval progression through Pending, Approved, and Rejected states",
      icon: CheckCircle2
    },
    {
      title: "Leave Request Details",
      description: "Presents full inspection details including applicant, dates, station status, and reason",
      icon: FileSpreadsheet
    },
    {
      title: "Delete Leave Request",
      description: "Permits cancellation of applicable leave requests with a documented deletion reason",
      icon: Trash2
    }
  ];

  const walkthroughSteps = [
    {
      step: 1,
      title: "Open Leave Request",
      description: "Go to HR Management and select Leave Request. The Leave Request page displays the user's existing leave records, including leave dates, leave type, status, and creation date. SchoolsOS describes this section as the place to view and manage leave-request history with live approval status.",
      src: "/Schoolos Section/Leave Management/step-1.png"
    },
    {
      step: 2,
      title: "Click Apply Leave",
      description: "Select Apply Leave to create a new request. The Create Leave Request screen opens with all fields required to complete the digital application.",
      src: "/Schoolos Section/Leave Management/step-2.png"
    },
    {
      step: 3,
      title: "Select Leave Station Status",
      description: "Choose the appropriate Leave Station Status. The available options documented in SchoolsOS are In Station and Out Station. Leave Station Status is one of the foundational selections in the leave-request workflow.",
      src: "/Schoolos Section/Leave Management/step-3.png"
    },
    {
      step: 4,
      title: "Select the Leave Duration",
      description: "Choose how the leave should be applied. The interface includes First Half, Second Half, and Full Day. SchoolsOS specifically documents these duration options within the leave-request process.",
      src: "/Schoolos Section/Leave Management/step-4.png"
    },
    {
      step: 5,
      title: "Select the Leave Type",
      description: "Choose the appropriate Leave Type from the available options (CL, EL, LWP). The interface can also display the available balance alongside the applicable leave type.",
      src: "/Schoolos Section/Leave Management/step-5.png"
    },
    {
      step: 6,
      title: "Select the Leave Dates",
      description: "Choose the required From and To dates for the leave. The selected dates define the exact calendar duration covered by the request.",
      src: "/Schoolos Section/Leave Management/step-6.png"
    },
    {
      step: 7,
      title: "Select an Alternative Incharge When Applicable",
      description: "Some users may see a Choose Alternative Incharges field. The SchoolsOS training material specifies this requirement for users acting as Bus or Transport Incharges so duties are formally handed over during leave.",
      src: "/Schoolos Section/Leave Management/step-7.png"
    },
    {
      step: 8,
      title: "Enter the Reason for Leave",
      description: "Use the Reason field to describe why the leave is being requested. The reason becomes part of the submitted leave application and is visible in the detailed inspection drawer.",
      src: "/Schoolos Section/Leave Management/step-8.png"
    },
    {
      step: 9,
      title: "Add Supporting Attachments",
      description: "If supporting material is required, add an attachment before saving the request. The mobile screen provides dedicated options for attaching Photos or Documents as supporting material.",
      src: "/Schoolos Section/Leave Management/step-9.png"
    },
    {
      step: 10,
      title: "Save or Apply for Leave",
      description: "Once all required information has been completed, submit the leave request. The request enters the user's leave history where its current approval state can be tracked in real time.",
      src: "/Schoolos Section/Leave Management/step-10.png"
    }
  ];

  const deepDives = [
    {
      id: "leave-balance-history",
      step: "01",
      title: "View Leave Balance and Leave History",
      description: "SchoolsOS provides teachers with a clear leave overview on mobile and web. The Leave Balance section displays real-time counts for categories such as LWP, EL, and CL. Directly below, users can inspect their Leave History to review all past submissions and their current approval outcomes.",
      icon: PieChart
    },
    {
      id: "track-status",
      step: "02",
      title: "Track Leave Request Status",
      description: "After a leave request has been submitted, teachers can follow its progress through clear visual badges. The mobile workflow supports status states including Pending, Withdrawn, and Rejected, while the web dashboard indicates Approved, Pending, and Deleted records.",
      icon: CheckCircle2
    },
    {
      id: "view-details",
      step: "03",
      title: "View Complete Leave Request Details",
      description: "Opening any leave record presents full granular context: employee name, leave type, duration, dates, station status, creation date, recorded reason, and any supporting files or medical proofs uploaded.",
      icon: FileSpreadsheet
    },
    {
      id: "delete-request",
      step: "04",
      title: "Delete or Withdraw a Leave Request",
      description: "Where authorized by workflow rules, a leave request can be withdrawn or deleted directly from the action menu. SchoolsOS provides a Delete Leave Request dialog where users can record a specific reason before confirming deletion.",
      icon: Trash2
    },
    {
      id: "mobile-apply",
      step: "05",
      title: "Apply for Leave from Mobile",
      description: "Teachers can complete the entire application journey directly on their smartphone. The responsive mobile interface includes streamlined pickers for dates, station status, leave category, and full/half day durations.",
      icon: Smartphone
    },
    {
      id: "mobile-attachments",
      step: "06",
      title: "Add Reason and Supporting Documents on Mobile",
      description: "The mobile Apply Leave screen provides dedicated fields for explanations along with quick camera photo capture or PDF document upload buttons, keeping supporting evidence permanently linked with the request.",
      icon: Paperclip
    },
    {
      id: "centralized-hub",
      step: "07",
      title: "Manage Leave Requests in One Central Hub",
      description: "SchoolsOS unifies personal leave management within the broader HR Management module. Submissions, balance deductions, supervisor approvals, and historical logs remain synchronized without disparate spreadsheets.",
      icon: Briefcase
    },
    {
      id: "half-day-options",
      step: "08",
      title: "Flexible Full-Day and Half-Day Configuration",
      description: "Accommodating diverse educator schedules, SchoolsOS enables selections between Full Day, First Half, and Second Half leave. This ensures attendance registers and timetable adjustments accurately match the teacher's actual absence window.",
      icon: Clock
    }
  ];

  const benefits = [
    {
      title: "Transparent Balance Visibility",
      description: "Educators can view their real-time leave entitlement across Casual Leave (CL), Earned Leave (EL), and Leave Without Pay (LWP) before applying."
    },
    {
      title: "Granular Full & Half Day Options",
      description: "Supports First Half, Second Half, and Full Day durations to accurately reflect personal scheduling needs and ensure school operational coverage."
    },
    {
      title: "Mobile-First Application Flow",
      description: "Teachers can submit requests, upload medical certificates or documents, and check approval states directly from their smartphones."
    },
    {
      title: "Seamless Incharge Handover",
      description: "Enables transport and bus incharges to designate alternative personnel for their duties, maintaining campus safety during staff absence."
    },
    {
      title: "Live Approval Tracking",
      description: "Real-time status badges keep educators informed of Pending, Approved, Withdrawn, and Rejected decisions with documented reasons."
    },
    {
      title: "Integrated HR Ecosystem",
      description: "Leave records connect directly with SchoolsOS attendance calculation, daily timetable adjustments, and staff payroll records."
    }
  ];

  const faqItems = [
    {
      question: "What is SchoolsOS Leave Management?",
      answer: "SchoolsOS Leave Management is an HR Management feature that allows teachers and staff to create, review, and manage their personal leave requests digitally.",
      icon: Briefcase
    },
    {
      question: "Can teachers check their leave balance?",
      answer: "Yes. The Leave Request section displays real-time leave-balance counts for categories such as LWP, EL, and CL.",
      icon: PieChart
    },
    {
      question: "Can teachers apply for leave online?",
      answer: "Yes. Teachers can create a new leave request by entering the required leave information and submitting it through SchoolsOS web or mobile.",
      icon: Send
    },
    {
      question: "Can teachers apply for half-day leave?",
      answer: "Yes. SchoolsOS includes First Half and Second Half options in addition to Full Day leave.",
      icon: Clock
    },
    {
      question: "Can teachers choose whether they are In Station or Out Station?",
      answer: "Yes. The Leave Station Status field includes In Station and Out Station options.",
      icon: MapPinIcon
    },
    {
      question: "Can supporting documents be attached to a leave request?",
      answer: "Yes. SchoolsOS supports attachments as part of the leave application workflow. The mobile interface provides dedicated Photo and Document attachment options.",
      icon: Paperclip
    },
    {
      question: "Can teachers view their previous leave requests?",
      answer: "Yes. Teachers can view leave history and previously submitted requests within the Leave Request section.",
      icon: Clock
    },
    {
      question: "Can teachers track leave-request status?",
      answer: "Yes. SchoolsOS allows users to follow the status of leave requests, with documented states including Pending, Approved, Withdrawn, and Rejected.",
      icon: CheckCircle2
    },
    {
      question: "Can teachers view complete details of a leave request?",
      answer: "Yes. SchoolsOS provides a detailed leave view where users can review all information associated with an individual request.",
      icon: FileSpreadsheet
    },
    {
      question: "Can an existing leave request be deleted?",
      answer: "The supplied SchoolsOS workflow includes a Delete action for applicable leave requests and allows the user to provide a reason when deleting the request.",
      icon: Trash2
    }
  ];

  function MapPinIcon(props: any) {
    return (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    );
  }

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
                  <span className="text-primary font-bold">Feature: Leave Management</span>
                </nav>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm border border-surface-container">
                  <span className="w-2 h-2 rounded-full bg-[#f48120] animate-pulse"></span>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-extrabold">SchoolsOS HR Management Module • Leave Cockpit</span>
                </div>
              </div>

              {/* Hero Header & Value Proposition */}
              <div className="flex flex-col lg:flex-row items-start justify-between gap-space-xl">
                {/* Left Hero Copy */}
                <div className="flex flex-col gap-space-md max-w-3xl">
                  <h1 className="font-display-xl text-3xl sm:text-4xl lg:text-[44px] tracking-tight text-on-surface font-extrabold leading-tight">
                    Digital Leave Management System for <span className="text-[#f48120]">Teachers & School Staff</span>
                  </h1>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                      Managing staff leave requires more than simply submitting a request. Teachers need to know their available leave balance, specify the correct leave duration, add relevant details, and track what happens to the request after submission.
                    </p>
                    <p>
                      <strong>SchoolsOS Leave Management</strong> provides a structured digital workflow where teachers can submit leave requests and maintain their leave information within the HR Management module.
                    </p>
                    <p>
                      Users can view leave request history, check submitted requests and their approval status, create new leave requests, add supporting attachments, view complete leave details, and manage existing requests across web and mobile.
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
                      <span className="font-mono text-primary font-semibold">/SchoolsOS/leave-management</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Primary Keyword:</span>
                      <span className="font-semibold text-on-surface">school leave management system</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Category:</span>
                      <span className="font-semibold text-on-surface">HR & Staff Management</span>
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
                  What is <span className="text-[#f48120]">SchoolsOS Leave Management</span>?
                </h2>
                <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  <p>
                    SchoolsOS Leave Management is a digital leave-request feature within HR Management that helps teachers manage their own leave applications.
                  </p>
                  <p>
                    Teachers can create a request by selecting their leave station status, leave duration, leave type, and applicable dates. They can also provide a reason and attach supporting files where required.
                  </p>
                  <p>
                    On mobile, SchoolsOS provides live leave-balance counts (LWP, EL, CL) and a leave-history summary, helping educators review both available quotas and past decisions from a single dashboard.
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
                  Key Features of <span className="text-[#f48120]">SchoolsOS Leave Management</span>
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  A comprehensive, auditable system for managing faculty absences, balances, and documentation:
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
                  How to Apply for Leave in <span className="text-[#f48120]">SchoolsOS</span>
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Follow this standardized 10-step process to apply, submit justifications, attach documents, and monitor approval states.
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
                  Explore how SchoolsOS handles balances, approval workflows, attachments, and responsibilities.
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
                      <span>{deepDive.title.replace("View ", "").replace("Track ", "").replace("Delete a ", "").replace("Apply for ", "")}</span>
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
                        <span className="text-xs font-medium text-on-surface">Digital Leave Balancing</span>
                      </div>
                      <div className="p-3 rounded-xl bg-surface-container-low/70 border border-surface-container flex items-center gap-2.5">
                        <div className="w-2 h-2 rounded-full bg-[#f48120]"></div>
                        <span className="text-xs font-medium text-on-surface">Live Approval Status Tracking</span>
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
                    Benefits of SchoolsOS Leave Management
                  </h2>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-2">
                    <p>
                      SchoolsOS Leave Management gives schools a transparent, centralized system for handling faculty absence and leave entitlements.
                    </p>
                    <p>
                      Teachers can submit requests digitally, monitor real-time leave balances across casual, earned, and unpaid leave categories, attach medical certificates or supporting documents, and assign alternative in-charges.
                    </p>
                    <p>
                      Automated sync with timetables and staff registers eliminates manual reconciliation, ensures seamless classroom coverage, and preserves institutional operational continuity.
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
                    Simplify Teacher Leave Management with SchoolsOS
                  </h2>
                  <p className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    Bring leave balances, applications, supporting documents, leave history and request tracking into one connected system. With SchoolsOS Leave Management, teachers can apply for leave, review their available balance, track request status, access previous leave records and manage leave information through web and mobile.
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
