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
  LogIn,
  LogOut,
  RefreshCw,
  Timer,
  Image as ImageIcon
} from 'lucide-react';

interface SelfAttendanceFrameworkProps {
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
      {/* Sleek Mobile Frame Mockup Header */}
      <div className="w-full flex items-center justify-between pb-2 mb-2 border-b border-surface-container px-1">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80 inline-block"></span>
        </div>
        <div className="text-[11px] font-mono text-on-surface-variant/70 truncate max-w-[200px] sm:max-w-xs">
          SchoolsOS Mobile • Step {stepNum}
        </div>
        <div className="flex items-center text-on-surface-variant/50">
          <Maximize2 className="w-3.5 h-3.5" />
        </div>
      </div>

      {!imageError ? (
        <div 
          onClick={() => onOpenZoom && onOpenZoom(src, `Step ${stepNum}: ${title}`)}
          className="relative w-full flex items-center justify-center group cursor-zoom-in overflow-hidden rounded-xl bg-surface-container-lowest py-2"
        >
          <img
            src={src}
            alt={`Step ${stepNum}: ${title}`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`w-auto max-h-[380px] sm:max-h-[440px] object-contain rounded-xl border border-surface-container/60 transition-all duration-300 group-hover:scale-[1.02] shadow-sm ${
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
            <div className="w-full aspect-[9/16] max-w-[260px] min-h-[300px] rounded-xl border-2 border-dashed border-[#f48120]/30 bg-surface-container-lowest/80 flex flex-col items-center justify-center p-6 text-center transition-all">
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
        <div className="w-full aspect-[9/16] max-w-[260px] min-h-[300px] rounded-xl border-2 border-dashed border-[#f48120]/30 bg-surface-container-lowest/80 flex flex-col items-center justify-center p-6 text-center">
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

export default function SelfAttendanceFramework({ onTabChange, activeTab = "self-attendance" }: SelfAttendanceFrameworkProps) {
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
      title: "Slide to Check In",
      description: "Digital slider control allowing teachers to mark arrival time with a single swipe",
      icon: LogIn
    },
    {
      title: "Slide to Check Out",
      description: "Frictionless checkout slider to register departure time and conclude the workday",
      icon: LogOut
    },
    {
      title: "Slide to Update",
      description: "Allows staff to update their recorded daily attendance when needed through standard workflow",
      icon: RefreshCw
    },
    {
      title: "Today's Attendance Overview",
      description: "Live dashboard presenting current date, check-in timestamp, check-out status, and working hours",
      icon: Clock
    },
    {
      title: "Monthly Attendance Summary",
      description: "Aggregated monthly metrics including total recorded days, present days, and absent days",
      icon: BarChart3
    },
    {
      title: "Attendance Rate Percentage",
      description: "Real-time calculation indicating overall attendance percentage for the selected month",
      icon: Sparkles
    },
    {
      title: "Working Hours Calculation",
      description: "Automatic display of total hours and minutes served during the recorded day",
      icon: Timer
    },
    {
      title: "Calendar Daily Attendance Log",
      description: "Interactive calendar view organizing historical attendance records date by date",
      icon: Calendar
    },
    {
      title: "Detailed Attendance Records",
      description: "Deep inspection view displaying check-in times, check-outs, shift information, and status",
      icon: FileText
    },
    {
      title: "Native Mobile Integration",
      description: "Frictionless access directly from the teacher's frequently used mobile tools on the home screen",
      icon: Smartphone
    }
  ];

  const walkthroughSteps = [
    {
      step: 1,
      title: "Open My Attendance",
      description: "From the SchoolsOS mobile home screen, open My Attendance. The My Attendance option is available within the teacher's frequently used functions. The SchoolsOS training material specifically identifies My Attendance as the tab teachers can use to access their attendance.",
      src: "/Schoolos Section/Self Attendance/step-1.png"
    },
    {
      step: 2,
      title: "View Today's Attendance",
      description: "The My Attendance screen opens with the current attendance information. The Today's Attendance section shows the attendance date together with Check In and Check Out information. Before attendance is marked, the screen indicates that the teacher has not yet checked in.",
      src: "/Schoolos Section/Self Attendance/step-2.png"
    },
    {
      step: 3,
      title: "Slide to Check In",
      description: "To mark attendance, use the Slide to Check In control. Once the check-in is recorded, the check-in time appears within Today's Attendance. SchoolsOS documentation confirms that users can mark their attendance by sliding the Check-in slider.",
      src: "/Schoolos Section/Self Attendance/step-3.png"
    },
    {
      step: 4,
      title: "Review the Monthly Attendance Summary",
      description: "The My Attendance screen also provides a monthly summary. The interface displays recorded attendance days, present days, absent days, attendance rate, and attendance status breakdown. This gives teachers a quick overview of their attendance for the selected month.",
      src: "/Schoolos Section/Self Attendance/step-4.png"
    },
    {
      step: 5,
      title: "Slide to Check Out",
      description: "When required, use the Slide to Check Out control. The system then records the teacher's check-out information. The SchoolsOS training material confirms that teachers can mark their attendance using the Check-out slider.",
      src: "/Schoolos Section/Self Attendance/step-5.png"
    },
    {
      step: 6,
      title: "View Working Hours",
      description: "Once check-in and check-out information is available, the attendance screen can display the teacher's working hours for that day. This gives the teacher a simple way to review the day's recorded attendance information from the same screen.",
      src: "/Schoolos Section/Self Attendance/step-6.png"
    },
    {
      step: 7,
      title: "Update Attendance",
      description: "SchoolsOS also provides a Slide to Update control within the attendance screen. Teachers can use this slider when the attendance record needs to be updated through the available workflow. The training documentation specifically confirms that teachers can update attendance by using the Slide to Update slider.",
      src: "/Schoolos Section/Self Attendance/step-7.png"
    },
    {
      step: 8,
      title: "Review the Daily Attendance Log",
      description: "Scroll to the Daily Log section to review date-wise attendance information. The calendar-style log helps teachers see their attendance records across the selected month. The SchoolsOS source confirms that teachers can view their attendance and access individual attendance records and details.",
      src: "/Schoolos Section/Self Attendance/step-8.png"
    },
    {
      step: 9,
      title: "View Attendance Details",
      description: "Select an available attendance date from the Daily Log to open the detailed record. The attendance detail view can show information such as the attendance date, attendance status, check-in time, check-out information, and working-hour status. The SchoolsOS training material confirms that teachers can view their attendance records and their details.",
      src: "/Schoolos Section/Self Attendance/step-9.png"
    }
  ];

  const deepDives = [
    {
      id: "check-in-out",
      step: "01",
      title: "Check in and Check Out Digitally",
      description: "SchoolsOS provides separate Check In and Check Out controls within Today's Attendance. Teachers can mark the beginning of their attendance using the Check-in slider and later record their check-out through the Check-out slider. This keeps both actions together in the same Self Attendance workflow.",
      image: "/Schoolos Section/Self Attendance/step-2.png",
      imageCaption: "Mobile interface with dedicated Check In and Check Out sliders within Today's Attendance.",
      icon: LogIn
    },
    {
      id: "personal-attendance",
      step: "02",
      title: "View Personal Attendance at a Glance",
      description: "The My Attendance screen gives teachers more than a single check-in record. Teachers can view their attendance summary and attendance records from the same area. The interface provides monthly summary information together with a Daily Log for date-wise review. SchoolsOS documentation confirms that teachers can view their own attendance directly through this feature.",
      image: "/Schoolos Section/Self Attendance/step-1.png",
      imageCaption: "My Attendance shortcut on the SchoolsOS teacher mobile home screen.",
      icon: Smartphone
    },
    {
      id: "monthly-summary",
      step: "03",
      title: "Review Monthly Attendance Status",
      description: "The monthly attendance summary gives teachers a quick way to review how their attendance has been recorded during the selected month. The interface displays recorded days together with present and absent information and a visual status breakdown. This helps teachers understand their monthly attendance without opening every individual day.",
      image: "/Schoolos Section/Self Attendance/step-4.png",
      imageCaption: "Aggregated monthly summary showing recorded days, present days, absent days, and attendance rate.",
      icon: BarChart3
    },
    {
      id: "date-wise-history",
      step: "04",
      title: "Access Date-Wise Attendance History",
      description: "The Daily Log organizes attendance information by date. Teachers can use the monthly calendar view to identify recorded attendance days and open an individual date when additional information is needed. The SchoolsOS documentation confirms that teachers can access attendance records and their details.",
      icon: Calendar
    },
    {
      id: "working-hours-info",
      step: "05",
      title: "View Check-In, Check-Out and Working-Time Information",
      description: "Today's Attendance brings the day's key attendance information into one view. After attendance has been marked, teachers can review the available check-in and check-out information and the working-hours information displayed by the interface. This keeps daily attendance information easy to access without moving through multiple screens.",
      image: "/Schoolos Section/Self Attendance/step-5.png",
      imageCaption: "Complete breakdown showing morning check-in time, evening check-out time, and total working hours.",
      icon: Clock
    },
    {
      id: "slide-update",
      step: "06",
      title: "Update Attendance with Slide to Update",
      description: "SchoolsOS provides a dedicated Slide to Update control within the attendance screen. Teachers can use this slider when the attendance record needs to be updated through the available workflow. The training documentation specifically confirms that teachers can update attendance by using the Slide to Update slider.",
      image: "/Schoolos Section/Self Attendance/step-7.png",
      imageCaption: "Slide to Update interactive control for revising recorded logs on the go.",
      icon: RefreshCw
    },
    {
      id: "record-details",
      step: "07",
      title: "View Individual Attendance Record Details",
      description: "Select an available attendance date from the Daily Log to open the detailed record. The attendance detail view displays key parameters including attendance date, attendance status, check-in time, check-out information, and working-hour status, ensuring complete transparency.",
      image: "/Schoolos Section/Self Attendance/step-9.png",
      imageCaption: "Detailed attendance inspector card displaying granular shift and timing parameters.",
      icon: FileText
    }
  ];

  const benefits = [
    {
      title: "100% Mobile Self-Service",
      description: "Teachers mark and manage their attendance directly from their mobile phone, removing bottlenecks at manual registers and hardware biometric scanners."
    },
    {
      title: "Frictionless Slide-to-Confirm",
      description: "Prevents accidental or erroneous touches by requiring an intentional sliding motion for check-in, check-out, and attendance updates."
    },
    {
      title: "Transparent Monthly Summaries",
      description: "Provides teachers with immediate insight into their present days, absent days, and monthly attendance percentages in real time."
    },
    {
      title: "Automated Working Hours Calculation",
      description: "Calculates daily active duty duration automatically from check-in and check-out timestamps, giving teachers full transparency."
    },
    {
      title: "Complete Historical Daily Log",
      description: "A calendar-style historical log allows staff to review previous records, track compliance, and resolve any discrepancies easily."
    },
    {
      title: "Unified School Operations Hub",
      description: "Keeps personal attendance inside the same SchoolsOS platform teachers use for Teacher Diary, marks entry, report cards, and communication."
    }
  ];

  const faqItems = [
    {
      question: "What is SchoolsOS Self Attendance?",
      answer: "SchoolsOS Self Attendance is a mobile attendance feature that allows teachers to mark and review their own attendance through the My Attendance section.",
      icon: Clock
    },
    {
      question: "How can teachers access Self Attendance?",
      answer: "Teachers can open the My Attendance tab from the SchoolsOS mobile interface.",
      icon: Smartphone
    },
    {
      question: "Can teachers check in using SchoolsOS?",
      answer: "Yes. Teachers can mark their attendance by using the Check-in slider.",
      icon: LogIn
    },
    {
      question: "Can teachers check out through SchoolsOS?",
      answer: "Yes. The Self Attendance workflow includes a Check-out slider that teachers can use to record their check-out.",
      icon: LogOut
    },
    {
      question: "Can teachers view their own attendance?",
      answer: "Yes. SchoolsOS allows teachers to view their attendance within the My Attendance section.",
      icon: Eye
    },
    {
      question: "Does SchoolsOS provide a monthly attendance summary?",
      answer: "Yes. The My Attendance interface includes a monthly summary showing recorded attendance information such as present and absent status.",
      icon: BarChart3
    },
    {
      question: "Can teachers review attendance date-wise?",
      answer: "Yes. The interface provides a Daily Log where attendance can be reviewed according to date.",
      icon: Calendar
    },
    {
      question: "Can teachers see individual attendance record details?",
      answer: "Yes. SchoolsOS documentation confirms that teachers can view attendance records and their details.",
      icon: FileText
    },
    {
      question: "Can teachers update their attendance?",
      answer: "Yes. SchoolsOS provides a Slide to Update control for updating attendance through the available workflow.",
      icon: RefreshCw
    },
    {
      question: "Does Self Attendance show check-in and check-out information?",
      answer: "Yes. Today's Attendance displays Check In and Check Out information so teachers can review the day's recorded attendance from one screen.",
      icon: CheckCircle2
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
            className="relative max-w-4xl w-full bg-surface-container-lowest rounded-2xl shadow-2xl overflow-hidden border border-surface-container flex flex-col"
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
                  <span className="text-primary font-bold">Feature: Self Attendance</span>
                </nav>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm border border-surface-container">
                  <span className="w-2 h-2 rounded-full bg-[#f48120] animate-pulse"></span>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-extrabold">SchoolsOS Attendance Intelligence • Teacher Self Attendance Cockpit</span>
                </div>
              </div>

              {/* Hero Header & Value Proposition */}
              <div className="flex flex-col lg:flex-row items-start justify-between gap-space-xl">
                {/* Left Hero Copy */}
                <div className="flex flex-col gap-space-md max-w-3xl">
                  <h1 className="font-display-xl text-3xl sm:text-4xl lg:text-[44px] tracking-tight text-on-surface font-extrabold leading-tight">
                    Digital Self Attendance System for <span className="text-[#f48120]">Teachers</span>
                  </h1>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                      Teachers need an effortless, reliable way to mark and track their own daily attendance without relying on paper registers or crowded biometric readers.
                    </p>
                    <p>
                      <strong>SchoolsOS Self Attendance</strong> empowers teachers to check in and check out digitally using intuitive slide controls, review their daily working hours, access a comprehensive calendar log, and inspect granular attendance record details right from their mobile device.
                    </p>
                    <p>
                      With monthly status summaries, automated present/absent calculations, and on-the-go update workflows, SchoolsOS makes staff attendance completely transparent and hassle-free.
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
                      <span className="font-mono text-primary font-semibold">/SchoolsOS/self-attendance</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Primary Keyword:</span>
                      <span className="font-semibold text-on-surface">teacher self attendance system</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Category:</span>
                      <span className="font-semibold text-on-surface">Attendance & Operations</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: What is SchoolsOS Self Attendance */}
          <section className="w-full py-margin-md bg-surface-container-low/40">
            <div className="max-w-[1280px] mx-auto px-gutter">
              <div className="max-w-4xl mx-auto space-y-space-md text-center">
                <h2 className="font-display-lg text-2xl sm:text-3xl font-bold text-on-surface">
                  What is SchoolsOS Self Attendance?
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed text-left bg-surface-container-lowest p-6 sm:p-8 rounded-2xl border border-outline-variant/20 shadow-xs">
                  <p>
                    <strong>SchoolsOS Self Attendance</strong> is a mobile attendance feature that allows teachers to mark and review their own attendance through the My Attendance section.
                  </p>
                  <p>
                    Teachers can mark the beginning of their workday using the <strong>Check-in slider</strong> and later register their check-out through the <strong>Check-out slider</strong>. The system automatically computes working hours, summarizes monthly attendance metrics, and compiles a date-wise Daily Log.
                  </p>
                  <p>
                    Integrated directly into the SchoolsOS mobile app, it ensures teachers stay in complete control of their attendance logs, monthly summaries, and compliance without needing separate attendance software.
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
                  Key Features of SchoolsOS Self Attendance
                </h2>
                <p className="font-body-md text-sm text-on-surface-variant">
                  Standardized tools designed for streamlined staff attendance, tracking, and monthly verification:
                </p>
              </div>

              {/* Structured Key Features Table */}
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

          {/* Section 4: 9-Step Workflow Guide (With Step Screenshots) */}
          <section className="w-full py-margin-lg bg-surface-container-low/50" id="walkthrough">
            <div className="max-w-[1280px] mx-auto px-gutter flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                  STEP-BY-STEP WORKFLOW GUIDE
                </span>
                <h2 className="font-display-lg text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
                  How to Use Self Attendance in SchoolsOS
                </h2>
                <p className="font-body-lg text-sm sm:text-base text-on-surface-variant">
                  Follow the standardized 9-step workflow to check in, track daily hours, review monthly summaries, and inspect attendance records.
                </p>
              </div>

              {/* 9 Step Cards Stack with Alternating Layout */}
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
                        <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center">
                          <StepImagePlaceholder 
                            stepNum={item.step} 
                            title={item.title} 
                            src={item.src}
                            onOpenZoom={openZoom}
                          />
                        </div>
                      )}

                      <div className={`lg:col-span-7 flex flex-col gap-space-md ${isEven ? 'order-1 lg:order-2' : ''}`}>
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
                        <div className="lg:col-span-5 flex justify-center">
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
                  Explore how SchoolsOS organizes digital check-ins, monthly attendance aggregations, and individual date logs.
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
                      <span>{deepDive.title.replace("Check in and Check Out ", "Check-In ").replace("View ", "").replace("Review ", "").replace("Access ", "")}</span>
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
                        <span>WORKFLOW {deepDives[activeDeepDiveIndex].step} OF 07</span>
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
                      <div className="mt-3 p-3 rounded-2xl bg-surface-container-low border border-surface-container space-y-2 flex flex-col items-center">
                        <div 
                          onClick={() => openZoom(deepDives[activeDeepDiveIndex].image!, deepDives[activeDeepDiveIndex].title)}
                          className="relative rounded-xl overflow-hidden bg-surface-container-lowest border border-surface-container cursor-zoom-in group max-w-[280px] p-2"
                        >
                          <img 
                            src={deepDives[activeDeepDiveIndex].image} 
                            alt={deepDives[activeDeepDiveIndex].title} 
                            className="w-full h-auto max-h-[340px] object-contain transition-transform group-hover:scale-[1.01]"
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
                  Benefits of SchoolsOS Self Attendance
                </h2>
                <p className="font-body-md text-sm text-on-surface-variant">
                  Empower educators with clear, transparent, and mobile-friendly self-attendance workflows:
                </p>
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
                    Manage Your Attendance Easily with SchoolsOS
                  </h2>
                  <p className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    Keep daily teacher attendance easy to access and review. With SchoolsOS Self Attendance, teachers can check in, check out, view attendance summaries, review daily attendance records, access attendance details, and keep track of their personal attendance directly from mobile.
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
