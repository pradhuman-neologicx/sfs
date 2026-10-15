"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Home, 
  ChevronRight, 
  Calendar as CalendarIcon, 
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
  Tag,
  Palette,
  Sun,
  PartyPopper,
  ListOrdered,
  CalendarDays,
  Bell,
  Eye,
  Image as ImageIcon
} from 'lucide-react';

interface EventsHolidaysFrameworkProps {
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

export default function EventsHolidaysFramework({ onTabChange, activeTab = "events-holidays" }: EventsHolidaysFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeDeepDiveIndex, setActiveDeepDiveIndex] = useState(0);

  const keyFeatures = [
    {
      title: "Monthly Calendar View",
      description: "Displays school events within a month-based calendar",
    },
    {
      title: "Events & Holidays",
      description: "Provides visibility into scheduled events and holidays",
    },
    {
      title: "Month Navigation",
      description: "Allows users to move between previous and next months",
    },
    {
      title: "Event Labels",
      description: "Displays events directly against relevant calendar dates",
    },
    {
      title: "Colour-Coded Events",
      description: "Uses colour-coded labels to distinguish calendar events",
    },
    {
      title: "Today Highlight",
      description: "Highlights the current date on the calendar",
    },
    {
      title: "Upcoming Events",
      description: "Allows users to view upcoming school events",
    },
    {
      title: "Mobile Calendar",
      description: "Provides event calendar access through mobile",
    },
    {
      title: "Events List & Holidays",
      description: "Displays event and holiday information beneath the mobile calendar",
    },
  ];

  const walkthroughSteps = [
    {
      step: 1,
      title: "Open Events & Calendars",
      description: "Go to Events & Calendars from the SchoolsOS navigation menu. The Events Calendar opens in a monthly calendar format. The SchoolsOS training material describes this as a monthly calendar of all school events.",
      src: "/Schoolos Section/Events & Holidays/1.png"
    },
    {
      step: 2,
      title: "View the Current Month",
      description: "The calendar displays the dates for the selected month. Any available school event or holiday is shown against its corresponding date. This allows users to review the month's schedule from one calendar view rather than checking dates separately.",
      src: "/Schoolos Section/Events & Holidays/2.png"
    },
    {
      step: 3,
      title: "Identify Events and Holidays",
      description: "Events appear as labels or chips on their scheduled calendar dates. The SchoolsOS documentation describes these as colour-coded event labels on calendar dates. For example, a holiday can appear directly within the relevant date box, making it easy to identify when reviewing the calendar.",
      src: "/Schoolos Section/Events & Holidays/3.png"
    },
    {
      step: 4,
      title: "Move to the Previous or Next Month",
      description: "Use the Previous and Next buttons to navigate through different months. This allows teachers and other users to review earlier or upcoming school schedules without leaving the Events & Calendars module. Month navigation is specifically included in the documented Events & Calendars interface.",
      src: "/Schoolos Section/Events & Holidays/4.png"
    },
    {
      step: 5,
      title: "Check the Current Date",
      description: "The calendar also identifies the current date with a visual highlight. This helps users quickly understand where they are within the current month's schedule. SchoolsOS documentation specifically identifies a Today Highlight as part of the calendar interface.",
      src: "/Schoolos Section/Events & Holidays/5.png"
    },
    {
      step: 6,
      title: "View Events & Holidays on Mobile",
      description: "SchoolsOS also makes events available through the mobile interface. Users can open the Events area and view a monthly calendar from their mobile device. The mobile calendar displays the selected month and provides navigation controls to move between months. Below the calendar, users can see an Events List & Holidays section containing scheduled information for the selected period.",
      src: "/Schoolos Section/Events & Holidays/6.png"
    },
    {
      step: 7,
      title: "View Events from Recent Updates",
      description: "Within the mobile interface, Events can also be accessed from the Recent Updates area. This gives users a direct path to the school events calendar from the mobile home experience.",
      src: "/Schoolos Section/Events & Holidays/7.png"
    },
    {
      step: 8,
      title: "View the Events List & Holidays",
      description: "Along with the calendar view, SchoolsOS can display an Events List & Holidays section. This provides a more detailed list of scheduled items below the calendar. The training material confirms that users can view a list of events and holidays from the Events & Calendars module, giving users both a calendar-based view and a list-based view of scheduled school activities.",
      src: "/Schoolos Section/Events & Holidays/8.png"
    }
  ];

  const deepDives = [
    {
      id: "month-by-month",
      step: "01",
      title: "View Upcoming School Events Month by Month",
      description: "The Events & Calendars module is organized around monthly scheduling. Users can open a month, review the events scheduled within it, and then move forward or backward to check another month. The SchoolsOS mobile documentation specifically states that users can view upcoming events in the calendar for each month.",
      icon: CalendarDays,
    },
    {
      id: "holidays-visibility",
      step: "02",
      title: "Keep Holidays Visible Alongside School Events",
      description: "School holidays are important dates that affect classes, activities, and everyday school schedules. SchoolsOS keeps holiday information connected with the wider school calendar. The Dashboard documentation also identifies Upcoming Events as a school events and holiday calendar, reinforcing the connection between event scheduling and holiday visibility within SchoolsOS.",
      icon: PartyPopper,
    },
    {
      id: "colour-coded",
      step: "03",
      title: "Use Colour-Coded Calendar Events",
      description: "SchoolsOS uses event chips or labels to make scheduled items visible directly on calendar dates. These event labels are colour-coded, helping users visually identify scheduled items as they review the month. This gives the calendar more context than a date-only view.",
      icon: Palette,
    },
    {
      id: "omnichannel",
      step: "04",
      title: "Access Events Across Web and Mobile",
      description: "SchoolsOS provides Events & Calendars through both the web interface and mobile workflow. On the web, users can view the full monthly Events Calendar and navigate between months. On mobile, users can access the calendar together with an Events List & Holidays area and review upcoming dates while away from a desktop.",
      icon: Smartphone,
    }
  ];

  const faqItems = [
    {
      question: "What are SchoolsOS Events & Holidays?",
      answer: "SchoolsOS Events & Holidays is a calendar feature that allows users to view school events, upcoming activities, and holidays according to month and date.",
      icon: CalendarDays
    },
    {
      question: "Can users view school events in a monthly calendar?",
      answer: "Yes. SchoolsOS provides a monthly calendar showing school events.",
      icon: CalendarIcon
    },
    {
      question: "Can users view school holidays?",
      answer: "Yes. SchoolsOS supports viewing events and holidays within the calendar workflow, and the mobile interface includes an Events List & Holidays section.",
      icon: PartyPopper
    },
    {
      question: "Can users move between different months?",
      answer: "Yes. The Events Calendar includes Previous and Next controls that allow users to change the displayed month.",
      icon: RefreshCw
    },
    {
      question: "How are events displayed on the calendar?",
      answer: "Events are displayed as labels or event chips on their corresponding calendar dates.",
      icon: Tag
    },
    {
      question: "Are calendar events colour-coded?",
      answer: "Yes. The SchoolsOS documentation describes event chips as colour-coded event labels on calendar dates.",
      icon: Palette
    },
    {
      question: "Does SchoolsOS highlight the current date?",
      answer: "Yes. The Events Calendar includes a Today Highlight to make the current date easier to identify.",
      icon: Sun
    },
    {
      question: "Can users see upcoming events?",
      answer: "Yes. SchoolsOS allows users to view upcoming events in the calendar for each month.",
      icon: Clock
    },
    {
      question: "Can Events & Holidays be viewed on mobile?",
      answer: "Yes. SchoolsOS includes a mobile Events workflow where users can view the monthly calendar and upcoming event information.",
      icon: Smartphone
    },
    {
      question: "Does SchoolsOS provide an events and holidays list?",
      answer: "Yes. The mobile workflow includes an Events List & Holidays section, and the SchoolsOS training material confirms that users can view the list of events and holidays.",
      icon: ListOrdered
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
                "name": "SchoolsOS School Events & Holiday Calendar",
                "operatingSystem": "Web-based, Android, iOS",
                "applicationCategory": "EducationalApplication",
                "description": "View school events and holidays with SchoolsOS. Check monthly calendars, upcoming events, holiday dates and event details from web and mobile.",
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
                    "name": "Events & Holidays",
                    "item": "https://schoolforschools.ai/framework?section=events-holidays"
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
                  <span className="text-primary font-bold">Feature: Events & Holidays</span>
                </nav>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm border border-surface-container">
                  <span className="w-2 h-2 rounded-full bg-[#f48120] animate-pulse"></span>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-extrabold">SchoolsOS Communication & Scheduling Module • Events Cockpit</span>
                </div>
              </div>

              {/* Hero Header & Value Proposition */}
              <div className="flex flex-col lg:flex-row items-start justify-between gap-space-xl">
                {/* Left Hero Copy */}
                <div className="flex flex-col gap-space-md max-w-3xl">
                  <h1 className="font-display-xl text-3xl sm:text-4xl lg:text-[44px] tracking-tight text-on-surface font-extrabold leading-tight">
                    School Events & Holiday Calendar for <span className="text-[#f48120]">Better Schedule Visibility</span>
                  </h1>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                      School schedules include events, holidays, academic activities, and important dates that teachers and other users need to stay aware of throughout the year.
                    </p>
                    <p>
                      SchoolsOS Events & Holidays provides a digital calendar where users can view school events and holidays month by month.
                    </p>
                    <p>
                      The Events & Calendars module displays a monthly calendar of school events, provides Previous and Next controls for changing months, and uses event labels directly on calendar dates. Users can also access upcoming events through the SchoolsOS mobile interface.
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
                      <span className="font-mono text-primary font-semibold">/SchoolsOS/events-holidays</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Primary Keyword:</span>
                      <span className="font-semibold text-on-surface">school events and holiday calendar</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block font-medium">Category:</span>
                      <span className="font-semibold text-on-surface">Events & Calendars</span>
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
                  What is the <span className="text-[#f48120]">SchoolsOS Events & Holidays Calendar</span>?
                </h2>
                <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-space-xs">
                  <p>
                    SchoolsOS Events & Holidays is a digital school calendar feature that allows users to view important school events and holidays according to month and date.
                  </p>
                  <p>
                    The web interface presents events in a monthly calendar format, while the mobile interface provides a calendar together with an Events List & Holidays section.
                  </p>
                  <p>
                    The SchoolsOS documentation confirms that users can view the Events & Calendars module and access upcoming events for each month. For applicable users, the mobile workflow also provides a list of events and holidays.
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
                  Key Features of SchoolsOS Events & Holidays
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Explore the 9 integrated capabilities that make school calendars transparent, navigable, and easy to consult on any device.
                </p>
              </div>

              <div className="overflow-x-auto rounded-xl shadow-sm bg-surface-container-lowest border border-surface-container">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container text-on-surface-variant font-label-xs text-label-xs uppercase tracking-wider">
                      <th className="py-space-md px-space-lg font-bold w-1/3">Calendar Feature</th>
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
                  How to View Events & Holidays in SchoolsOS
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Follow a simple step-by-step workflow to open calendars, identify colour-coded dates, navigate months, and check mobile event lists.
                </p>
              </div>

              {/* 8 Step Cards Stack with alternating layout */}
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
                  Deep analysis of how SchoolsOS maintains schedule synchronicity, visual distinction, and universal access across devices.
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
                      <span>{deepDive.title.replace("View ", "").replace("Keep ", "").replace("Use ", "").replace("Access ", "")}</span>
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
                <div className="lg:col-span-7 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 lg:p-10 border border-surface-container/70 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[360px]">
                  {/* Ambient corner gradient */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary-fixed/20 via-transparent to-transparent rounded-bl-full pointer-events-none"></div>

                  <div className="flex flex-col gap-6 relative z-10">
                    {/* Top Meta Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-surface-container pb-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f48120]/10 text-[#f48120] font-label-xs text-xs font-bold uppercase tracking-wider">
                        <span>WORKFLOW {deepDives[activeDeepDiveIndex].step} OF 04</span>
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
                    Benefits of SchoolsOS Events & Holidays
                  </h2>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-2">
                    <p>
                      SchoolsOS Events & Holidays gives users one structured place to check important school dates.
                    </p>
                    <p>
                      Teachers and other authorized users can view events month by month, identify holidays, move between different months, see event labels against specific dates, and access upcoming events through mobile.
                    </p>
                    <p>
                      By presenting events and holidays together in a calendar, SchoolsOS makes important schedule information easier to review as part of everyday school operations.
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
                    Stay Updated with School Events & Holidays in SchoolsOS
                  </h2>
                  <p className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    Keep important school dates visible through one organized digital calendar. With SchoolsOS Events & Holidays, users can view monthly calendars, check upcoming events and holidays, navigate across months, and access school schedule information through both web and mobile.
                  </p>
                  <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                    <Link href="/SchoolsOS" className="px-space-xl py-space-md rounded-lg bg-[#f48120] text-white font-title-sm text-title-sm font-bold shadow-md hover:bg-[#d97018] transition-all active:scale-[0.98] flex items-center gap-2">
                      <CalendarDays className="w-5 h-5" /> Book a SchoolsOS Demo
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
