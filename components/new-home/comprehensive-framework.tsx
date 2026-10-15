"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import CenteredContactForm from "@/components/contact/CenteredContactForm";
import { 
  Home, 
  ChevronRight, 
  Share2, 
  Zap, 
  Cake, 
  Calendar, 
  ShieldCheck, 
  CheckCircle2, 
  CheckSquare, 
  FileText, 
  TrendingUp, 
  MessageSquare, 
  BookOpen, 
  Building2, 
  Award, 
  UserCheck, 
  Grid, 
  History, 
  UserCog, 
  GraduationCap, 
  Briefcase, 
  Sliders, 
  Presentation, 
  User, 
  Users, 
  Sparkles, 
  Laptop, 
  Smartphone, 
  Check, 
  HelpCircle, 
  Activity, 
  Layers, 
  Search,
  CheckCircle,
  Menu,
  PartyPopper,
  DollarSign,
  Truck,
  Library,
  BarChart3,
  Flame,
  Shield,
  ChevronDown,
  ArrowRight
} from 'lucide-react';

interface ComprehensiveFrameworkProps {
  onTabChange?: (tab: string) => void;
  activeTab?: string;
}

export default function ComprehensiveFramework({ onTabChange, activeTab = "dashboard" }: ComprehensiveFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqItems = [
    {
      question: "What is a school ERP dashboard?",
      answer: "A school ERP dashboard is a centralized interface that helps users access the school functions, information, and actions relevant to their responsibilities from one place.",
      icon: HelpCircle
    },
    {
      question: "What is the SchoolsOS Dashboard?",
      answer: "The SchoolsOS Dashboard brings important modules, shortcuts, student information, and school updates together in one easy-to-access workspace.",
      icon: Grid
    },
    {
      question: "What are Quick Actions in the SchoolsOS Dashboard?",
      answer: "Quick Actions provide shortcuts to frequently used areas, helping users reach common tasks faster and reducing the number of steps needed to access common functions.",
      icon: Zap
    },
    {
      question: "Can teachers see student birthdays on the Dashboard?",
      answer: "Yes. The Student Birthdays section displays today's and upcoming student birthdays, showing relevant information such as student name, class information, date, and birthday status.",
      icon: Cake
    },
    {
      question: "Does the SchoolsOS Dashboard show school events and holidays?",
      answer: "Yes. The Upcoming Events section displays upcoming school events and holidays to help users stay informed about the school calendar directly from the Dashboard.",
      icon: Calendar
    },
    {
      question: "Is the SchoolsOS Dashboard role-based?",
      answer: "Yes. SchoolsOS uses role-based access control so that modules and features can be displayed according to the permissions assigned to each user.",
      icon: ShieldCheck
    },
    {
      question: "Can school administrators control what users can access?",
      answer: "Yes. School administrators can manage role-based access control and permissions across personal, class, department, and school-wide levels.",
      icon: UserCog
    },
    {
      question: "Can SchoolsOS be accessed on mobile devices?",
      answer: "Yes. SchoolsOS can be accessed through desktop and laptop web browsers as well as mobile interfaces for Android and iOS users.",
      icon: Smartphone
    },
    {
      question: "What school modules can be accessed through the Dashboard?",
      answer: "Depending on user permissions, the Dashboard can provide access to modules such as Approvals, Assignment, Course Progress, Communications, Curriculum Management, Events & Calendars, Examination Management, HR Management, Study Room, Library Management, Reports, Student Management, and Time Table.",
      icon: BookOpen
    },
    {
      question: "How can a school ERP dashboard help teachers?",
      answer: "It provides teachers with a centralized starting point for their day, offering quicker access to academic and communication functions, shortcuts to common tasks, and important daily updates without moving through multiple disconnected systems.",
      icon: User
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
                "name": "SchoolsOS ERP Dashboard",
                "operatingSystem": "Web-based, Android, iOS",
                "applicationCategory": "EducationalApplication",
                "description": "Use the SchoolsOS ERP dashboard to access school modules, quick actions, student birthdays, and events.",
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
                    "name": "Dashboard",
                    "item": "https://yourwebsite.com/SchoolsOS/dashboard"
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
            {/* Subtle architectural background glow */}
            <div className="absolute -top-32 right-0 w-[550px] h-[550px] bg-gradient-to-br from-primary-fixed/25 via-primary-container/10 to-transparent rounded-full blur-3xl pointer-events-none -z-0"></div>
            
            <div className="max-w-7xl mx-auto px-margin relative z-10 flex flex-col gap-space-lg">
              {/* Breadcrumb Bar */}
              <nav aria-label="Breadcrumb" className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
                <Link className="hover:text-primary transition-colors flex items-center gap-1" href="/">
                  <Home className="w-4 h-4" />
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-outline-variant" />
                <Link className="hover:text-primary transition-colors" href="/SchoolsOS#schoolos-in-action">SchoolsOS</Link>
                <ChevronRight className="w-3.5 h-3.5 text-outline-variant" />
                <span className="text-primary font-bold">Feature: Dashboard</span>
              </nav>

              {/* Hero Header & Value Proposition */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
                <div className="lg:col-span-12 flex flex-col gap-space-md">
                  <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface font-extrabold leading-tight">
                    School ERP Dashboard for <span className="text-[#f48120]">Smarter</span> Daily School Management
                  </h1>
                  <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
                    Managing a school involves dozens of daily academic and administrative activities. The SchoolsOS school ERP dashboard brings important modules, shortcuts, student information, and school updates together in one easy-to-access workspace.
                  </p>

                  {/* Highlight Callout Card */}
                  <div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex items-start gap-space-md mt-space-sm border border-surface-container">
                    <div className="w-10 h-10 rounded-lg bg-primary-container/15 text-primary flex items-center justify-center shrink-0">
                      <Share2 className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        Instead of moving through multiple disconnected systems, teachers and other authorized users can use the Dashboard as a central starting point for their day.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4 Quick Highlight Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter mt-space-md">
                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow flex flex-col gap-space-sm border border-surface-container">
                  <div className="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                    <Grid className="w-6 h-6" />
                  </div>
                  <span className="font-title-lg text-title-lg text-on-surface font-bold">Navigation Sidebar</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Provides access to the main SchoolsOS modules available to the user
                  </p>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary mt-auto font-bold">Main Modules</span>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow flex flex-col gap-space-sm border border-surface-container">
                  <div className="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                    <Zap className="w-6 h-6" />
                  </div>
                  <span className="font-title-lg text-title-lg text-on-surface font-bold">Quick Actions</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Provides shortcuts to frequently used areas
                  </p>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary mt-auto font-bold">Shortcuts</span>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow flex flex-col gap-space-sm border border-surface-container">
                  <div className="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                    <Cake className="w-6 h-6" />
                  </div>
                  <span className="font-title-lg text-title-lg text-on-surface font-bold">Student Birthdays</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Displays today's and upcoming student birthdays
                  </p>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary mt-auto font-bold">Student Birthdays</span>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow flex flex-col gap-space-sm border border-surface-container">
                  <div className="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <span className="font-title-lg text-title-lg text-on-surface font-bold">Upcoming Events</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Displays upcoming school events and holidays
                  </p>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary mt-auto font-bold">Events & Holidays</span>
                </div>
              </div>

              {/* Center Dashboard Overview Image */}
              <div className="w-full mt-space-md flex justify-center">
                <div className="w-full rounded-2xl overflow-hidden bg-surface-container-lowest border border-surface-container shadow-sm p-2 sm:p-4">
                  <img 
                    src="/Schoolos Section/dashboard-overview.png" 
                    alt="SchoolsOS School ERP Dashboard Overview" 
                    className="w-full h-auto object-contain rounded-xl"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Definition & Key Features Section */}
          <section className="w-full py-margin-lg bg-surface-container-low" id="matrix">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-full">
                <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">DEFINITION & ARCHITECTURE</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  What is a <span className="text-[#f48120]">School ERP</span> Dashboard?
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-xs">
                  A school ERP dashboard is a centralized interface that helps users access the school functions, information, and actions relevant to their responsibilities from one place. In SchoolsOS, the Dashboard provides quick navigation to school modules while surfacing useful daily information such as student birthdays and upcoming school events. Because SchoolsOS uses role-based access control, modules and features can be displayed according to the permissions assigned to each user.
                </p>
              </div>

              {/* Role-Based Governance Callout Card */}
              <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-lg border border-surface-container">
                <div className="flex items-center gap-space-md">
                  <div className="w-12 h-12 rounded-full bg-primary-container text-white flex items-center justify-center shrink-0 shadow-sm">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-title-md text-title-lg text-on-surface font-bold">Role-Based Visibility</span>
                    <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
                      This means a teacher does not necessarily need the same view or permissions as a school administrator, coordinator, or management user.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-space-xs">
                  <span className="px-space-md py-1.5 rounded-full bg-surface-container font-label-md text-label-md text-on-surface">Teachers</span>
                  <span className="px-space-md py-1.5 rounded-full bg-surface-container font-label-md text-label-md text-on-surface">Administrators</span>
                  <span className="px-space-md py-1.5 rounded-full bg-surface-container font-label-md text-label-md text-on-surface">Coordinators</span>
                  <span className="px-space-md py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md font-bold">Management</span>
                </div>
              </div>

              {/* Core Capabilities Matrix Table */}
              <div className="flex flex-col gap-space-md">
                <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-space-xs">
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Key Features of the SchoolsOS Dashboard</h3>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-xl shadow-sm bg-surface-container-lowest border border-surface-container">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-surface-container text-on-surface-variant font-label-xs text-label-xs uppercase tracking-wider">
                        <th className="py-space-md px-space-lg font-bold">Dashboard Feature</th>
                        <th className="py-space-md px-space-lg font-bold">What It Does</th>
                        <th className="py-space-md px-space-lg font-bold">Why It Helps</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container-high font-body-md text-body-md text-on-surface">
                      <tr className="hover:bg-surface-container-low transition-colors">
                        <td className="py-space-md px-space-lg font-title-sm text-title-sm font-bold text-on-surface flex items-center gap-space-sm">
                          <Grid className="w-5 h-5 text-primary shrink-0" />
                          Navigation Sidebar
                        </td>
                        <td className="py-space-md px-space-lg text-on-surface-variant">
                          Provides access to the main SchoolsOS modules available to the user
                        </td>
                        <td className="py-space-md px-space-lg">
                          <span className="inline-flex items-center gap-1 font-bold text-primary">
                            <CheckCircle2 className="w-4 h-4 text-[#f48120] shrink-0" />
                            Reduces time spent searching for different functions
                          </span>
                        </td>
                      </tr>
                      <tr className="hover:bg-surface-container-low transition-colors">
                        <td className="py-space-md px-space-lg font-title-sm text-title-sm font-bold text-on-surface flex items-center gap-space-sm">
                          <Zap className="w-5 h-5 text-primary shrink-0" />
                          Quick Actions
                        </td>
                        <td className="py-space-md px-space-lg text-on-surface-variant">
                          Provides shortcuts to frequently used areas
                        </td>
                        <td className="py-space-md px-space-lg">
                          <span className="inline-flex items-center gap-1 font-bold text-primary">
                            <CheckCircle2 className="w-4 h-4 text-[#f48120] shrink-0" />
                            Helps users reach common tasks faster
                          </span>
                        </td>
                      </tr>
                      <tr className="hover:bg-surface-container-low transition-colors">
                        <td className="py-space-md px-space-lg font-title-sm text-title-sm font-bold text-on-surface flex items-center gap-space-sm">
                          <Cake className="w-5 h-5 text-primary shrink-0" />
                          Student Birthdays
                        </td>
                        <td className="py-space-md px-space-lg text-on-surface-variant">
                          Displays today's and upcoming student birthdays
                        </td>
                        <td className="py-space-md px-space-lg">
                          <span className="inline-flex items-center gap-1 font-bold text-primary">
                            <CheckCircle2 className="w-4 h-4 text-[#f48120] shrink-0" />
                            Helps teachers stay aware of important student occasions
                          </span>
                        </td>
                      </tr>
                      <tr className="hover:bg-surface-container-low transition-colors">
                        <td className="py-space-md px-space-lg font-title-sm text-title-sm font-bold text-on-surface flex items-center gap-space-sm">
                          <Calendar className="w-5 h-5 text-primary shrink-0" />
                          Upcoming Events
                        </td>
                        <td className="py-space-md px-space-lg text-on-surface-variant">
                          Displays upcoming school events and holidays
                        </td>
                        <td className="py-space-md px-space-lg">
                          <span className="inline-flex items-center gap-1 font-bold text-primary">
                            <CheckCircle2 className="w-4 h-4 text-[#f48120] shrink-0" />
                            Helps users stay informed about the school calendar
                          </span>
                        </td>
                      </tr>
                      <tr className="hover:bg-surface-container-low transition-colors">
                        <td className="py-space-md px-space-lg font-title-sm text-title-sm font-bold text-on-surface flex items-center gap-space-sm">
                          <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                          Role-Based Visibility
                        </td>
                        <td className="py-space-md px-space-lg text-on-surface-variant">
                          Displays modules according to authorized user permissions
                        </td>
                        <td className="py-space-md px-space-lg">
                          <span className="inline-flex items-center gap-1 font-bold text-primary">
                            <CheckCircle2 className="w-4 h-4 text-[#f48120] shrink-0" />
                            Keeps each user's workspace relevant and controlled
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* Practical Walkthrough & Workflow Section */}
          <section className="w-full py-margin-lg bg-surface">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">PRACTICAL WALKTHROUGH & WORKFLOW</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  How to Use the SchoolsOS Dashboard
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Follow a simple flow to access modules, review important student information, and stay updated with school activities.
                </p>
              </div>

              {/* Steps Stack */}
              <div className="flex flex-col gap-gutter-lg">
                {/* Step 1 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  <div className="lg:col-span-8 flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">1</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 1: Navigation Sidebar</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Use the Navigation Sidebar to Find School Modules
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      The left-hand navigation sidebar provides access to the main SchoolsOS modules available to the user. Depending on permissions, the Dashboard can provide access to areas such as Approvals, Assignment, Course Progress, Communications, Curriculum Management, Events & Calendars, Examination Management, HR Management, Study Room, Library Management, Reports, Student Management, and Time Table.
                    </p>
                  </div>
                  {/* Step 1 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/Dashboard step 1.png" 
                      alt="Step 1: Navigation Sidebar" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  {/* Step 2 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl order-2 lg:order-1 flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/Dashboard step 2.png" 
                      alt="Step 2: Quick Actions" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                  <div className="lg:col-span-8 flex flex-col gap-space-md order-1 lg:order-2">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">2</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 2: Quick Actions</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Open Frequently Used Modules with Quick Actions
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      Quick Actions provide shortcuts to frequently used areas, helping users reach common tasks faster and reducing the number of steps needed to access common functions. From the Dashboard, users can jump directly into functions such as Approvals, Assignment, Course Progress, Communications, Curriculum Management, Estate Management, and Events & Calendars.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  <div className="lg:col-span-8 flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">3</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 3: Student Birthdays</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Check Student Birthdays
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      The Student Birthdays section displays today's and upcoming student birthdays to help teachers and authorized users stay aware of important student occasions. It shows relevant student information such as student name, class information, date, and birthday status directly from the Dashboard.
                    </p>
                  </div>
                  {/* Step 3 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/Dashboard step 3.png" 
                      alt="Step 3: Student Birthdays" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                </div>

                {/* Step 4 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  {/* Step 4 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl order-2 lg:order-1 flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/Dashboard step 4.png" 
                      alt="Step 4: Upcoming Events" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                  <div className="lg:col-span-8 flex flex-col gap-space-md order-1 lg:order-2">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">4</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 4: Upcoming Events</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Review Upcoming School Events and Holidays
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      The Upcoming Events section displays upcoming school events and holidays, surfacing scheduled activities and holidays to help users stay informed about the school calendar directly from the Dashboard.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Centralized Management & Control Section */}
          <section className="w-full py-margin-lg bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-full">
                <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">CENTRALIZED MANAGEMENT & CONTROL</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  Why Schools Need a <span className="text-[#f48120]">Centralized School Management</span> Dashboard
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  A centralized dashboard can reduce unnecessary navigation and make daily information easier to find. For teachers, this means quicker access to academic and communication functions. For management teams, role-based access can help ensure that users interact only with the modules and actions relevant to their responsibilities. SchoolsOS supports access control at personal, class, department, and school-wide levels. The platform documentation also states that critical actions can be logged with user details, timestamps, and change history for traceability. That makes the Dashboard part of a broader school ERP environment rather than an isolated home screen.
                </p>
              </div>

              {/* 4-Tier Access Control Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm border border-surface-container">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded bg-primary-fixed text-primary font-bold flex items-center justify-center text-label-md">L1</span>
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-title-lg text-title-lg font-bold text-on-surface">Personal Level</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    SchoolsOS supports access control at this level.
                  </p>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm border border-surface-container">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded bg-primary-fixed text-primary font-bold flex items-center justify-center text-label-md">L2</span>
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-title-lg text-title-lg font-bold text-on-surface">Class Level</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    SchoolsOS supports access control at this level.
                  </p>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm border border-surface-container">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded bg-primary-fixed text-primary font-bold flex items-center justify-center text-label-md">L3</span>
                    <Building2 className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-title-lg text-title-lg font-bold text-on-surface">Department Level</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    SchoolsOS supports access control at this level.
                  </p>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm border border-surface-container">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded bg-primary-fixed text-primary font-bold flex items-center justify-center text-label-md">L4</span>
                    <GraduationCap className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-title-lg text-title-lg font-bold text-on-surface">School-Wide Level</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    SchoolsOS supports access control at this level.
                  </p>
                </div>
              </div>

              {/* Audit Logging & Traceability Callout */}
              <div className="p-space-md rounded-lg bg-surface-container-highest flex items-center gap-space-md border border-surface-container">
                <History className="w-6 h-6 text-primary shrink-0" />
                <p className="font-body-sm text-body-sm text-on-surface">
                  <strong>Action Traceability:</strong> Critical actions can be logged with user details, timestamps, and change history for traceability.
                </p>
              </div>
            </div>
          </section>

          {/* Multi-Stakeholder Architecture Section */}
          <section className="w-full py-margin-lg bg-surface">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">MULTI-STAKEHOLDER ARCHITECTURE</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  A Dashboard Designed Around Different School Roles
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Schools do not operate with a one-size-fits-all workflow. Different school users may require different information and different levels of system access. SchoolsOS addresses this through role-based access control across roles such as Super Admin, Admin, Principal, management roles, HM/coordinators, teachers, staff, students, and parents.
                </p>
              </div>

              {/* 9 Roles Mosaic Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter">
                <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-sm border border-surface-container">
                  <div className="p-2 rounded bg-surface-container-lowest text-primary">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-title-sm text-title-sm font-bold text-on-surface">Super Admin</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Different information and system access based on role.</p>
                  </div>
                </div>

                <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-sm border border-surface-container">
                  <div className="p-2 rounded bg-surface-container-lowest text-primary">
                    <UserCog className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-title-sm text-title-sm font-bold text-on-surface">Admin</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Different information and system access based on role.</p>
                  </div>
                </div>

                <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-sm border border-surface-container">
                  <div className="p-2 rounded bg-surface-container-lowest text-primary">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-title-sm text-title-sm font-bold text-on-surface">Principal</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Different information and system access based on role.</p>
                  </div>
                </div>

                <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-sm border border-surface-container">
                  <div className="p-2 rounded bg-surface-container-lowest text-primary">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-title-sm text-title-sm font-bold text-on-surface">Management Roles</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Different information and system access based on role.</p>
                  </div>
                </div>

                <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-sm border border-surface-container">
                  <div className="p-2 rounded bg-surface-container-lowest text-primary">
                    <Sliders className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-title-sm text-title-sm font-bold text-on-surface">HM / Coordinators</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Different information and system access based on role.</p>
                  </div>
                </div>

                <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-sm border border-surface-container">
                  <div className="p-2 rounded bg-surface-container-lowest text-primary">
                    <Presentation className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-title-sm text-title-sm font-bold text-on-surface">Teachers</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Different information and system access based on role.</p>
                  </div>
                </div>

                <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-sm border border-surface-container">
                  <div className="p-2 rounded bg-surface-container-lowest text-primary">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-title-sm text-title-sm font-bold text-on-surface">Staff</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Different information and system access based on role.</p>
                  </div>
                </div>

                <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-sm border border-surface-container">
                  <div className="p-2 rounded bg-surface-container-lowest text-primary">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-title-sm text-title-sm font-bold text-on-surface">Students</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Different information and system access based on role.</p>
                  </div>
                </div>

                <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-sm border border-surface-container">
                  <div className="p-2 rounded bg-surface-container-lowest text-primary">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-title-sm text-title-sm font-bold text-on-surface">Parents</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Different information and system access based on role.</p>
                  </div>
                </div>
              </div>

              {/* Training Flow Highlight Pods */}
              <div className="p-space-lg rounded-xl bg-surface-container flex flex-col md:flex-row items-center justify-between gap-space-md border border-surface-container-high">
                <div className="flex items-center gap-space-md">
                  <div className="w-10 h-10 rounded-lg bg-primary-container text-white flex items-center justify-center">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-title-sm text-title-sm font-bold text-on-surface">Dashboard Training Flows</span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">The Dashboard training flow is repeated for Class Teacher, Class Representative, and HM sections.</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-space-xs">
                  <span className="px-space-md py-1 rounded bg-surface-container-lowest font-label-md text-label-md text-primary font-bold">Class Teacher Flow</span>
                  <span className="px-space-md py-1 rounded bg-surface-container-lowest font-label-md text-label-md text-primary font-bold">Class Representative Flow</span>
                  <span className="px-space-md py-1 rounded bg-surface-container-lowest font-label-md text-label-md text-primary font-bold">HM Flow</span>
                </div>
              </div>
            </div>
          </section>

          {/* Cross-Platform Availability Section */}
          <section className="w-full py-margin-lg bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">CROSS-PLATFORM AVAILABILITY</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  Access SchoolsOS Across Desktop and Mobile
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  SchoolsOS is designed around multiple ways of accessing the ERP platform. The product training material shows a web interface for desktop and laptop users and a mobile interface for Android and iOS users, helping school users access relevant system functions based on where and how they work.
                </p>
              </div>

              {/* Side-by-Side Presentation */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
                {/* Desktop Card */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between gap-space-lg border border-surface-container">
                  <div className="flex flex-col gap-space-md">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-fixed font-label-xs text-label-xs font-bold uppercase tracking-wider">Web Portal</span>
                      <Laptop className="w-7 h-7 text-secondary" />
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Desktop & Laptop Web Interface</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Engineered for administrative deep-dives, grade book compilation, and comprehensive scheduling. Offers expanded multi-pane workspaces and detailed analytical reports.
                    </p>
                    <ul className="flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface-variant pt-space-xs">
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary shrink-0" /> Full multi-window curriculum planning tools
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary shrink-0" /> Batch document processing and report card exports
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary shrink-0" /> Complex timetable conflict resolution engines
                      </li>
                    </ul>
                  </div>
                  <div className="p-space-md rounded-lg bg-surface-container-low flex items-center justify-between">
                    <span className="font-body-sm text-body-sm font-semibold text-on-surface">Browser Support</span>
                    <span className="font-label-md text-label-md text-on-surface-variant">Chrome, Edge, Safari, Firefox</span>
                  </div>
                </div>

                {/* Mobile Card */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between gap-space-lg border border-surface-container">
                  <div className="flex flex-col gap-space-md">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-xs text-label-xs font-bold uppercase tracking-wider">Native Apps</span>
                      <Smartphone className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Mobile Interface (Android & iOS)</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Designed for educators on the move. Log attendance from the field, review urgent broadcast circulars, and approve emergency pass requests between class periods.
                    </p>
                    <ul className="flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface-variant pt-space-xs">
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary shrink-0" /> 1-tap rapid daily student roll-call
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary shrink-0" /> Push notifications for pending staff approvals
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary shrink-0" /> Instant campus broadcast and emergency communication
                      </li>
                    </ul>
                  </div>
                  <div className="p-space-md rounded-lg bg-surface-container-low flex items-center justify-between">
                    <span className="font-body-sm text-body-sm font-semibold text-on-surface">Operating Ecosystems</span>
                    <span className="font-label-md text-label-md text-on-surface-variant">Google Play & Apple App Store</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Ecosystem Integration Section */}
          <section className="w-full py-margin-lg bg-surface">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">ECOSYSTEM INTEGRATION</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  How the Dashboard Fits into SchoolsOS
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  The Dashboard is one part of the wider SchoolsOS school ERP platform. SchoolsOS is positioned as a unified platform covering academic and school operations, with the broader system including key areas:
                </p>
              </div>

              {/* 14 Module Ecosystem Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-gutter-sm">
                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 hover:bg-surface-container transition-colors border border-surface-container">
                  <BookOpen className="w-7 h-7 text-primary" />
                  <span className="font-title-sm text-body-sm font-bold text-on-surface">Curriculum</span>
                </div>
                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 hover:bg-surface-container transition-colors border border-surface-container">
                  <FileText className="w-7 h-7 text-primary" />
                  <span className="font-title-sm text-body-sm font-bold text-on-surface">Assignment</span>
                </div>
                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 hover:bg-surface-container transition-colors border border-surface-container">
                  <GraduationCap className="w-7 h-7 text-primary" />
                  <span className="font-title-sm text-body-sm font-bold text-on-surface">Student Mgmt</span>
                </div>
                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 hover:bg-surface-container transition-colors border border-surface-container">
                  <MessageSquare className="w-7 h-7 text-primary" />
                  <span className="font-title-sm text-body-sm font-bold text-on-surface">Communications</span>
                </div>
                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 hover:bg-surface-container transition-colors border border-surface-container">
                  <Award className="w-7 h-7 text-primary" />
                  <span className="font-title-sm text-body-sm font-bold text-on-surface">Examinations</span>
                </div>
                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 hover:bg-surface-container transition-colors border border-surface-container">
                  <Grid className="w-7 h-7 text-primary" />
                  <span className="font-title-sm text-body-sm font-bold text-on-surface">Timetable</span>
                </div>
                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 hover:bg-surface-container transition-colors border border-surface-container">
                  <UserCheck className="w-7 h-7 text-primary" />
                  <span className="font-title-sm text-body-sm font-bold text-on-surface">HR & Payroll</span>
                </div>

                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 hover:bg-surface-container transition-colors border border-surface-container">
                  <Truck className="w-7 h-7 text-primary" />
                  <span className="font-title-sm text-body-sm font-bold text-on-surface">Transport</span>
                </div>
                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 hover:bg-surface-container transition-colors border border-surface-container">
                  <DollarSign className="w-7 h-7 text-primary" />
                  <span className="font-title-sm text-body-sm font-bold text-on-surface">Finance</span>
                </div>
                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 hover:bg-surface-container transition-colors border border-surface-container">
                  <Building2 className="w-7 h-7 text-primary" />
                  <span className="font-title-sm text-body-sm font-bold text-on-surface">Inventory</span>
                </div>
                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 hover:bg-surface-container transition-colors border border-surface-container">
                  <Library className="w-7 h-7 text-primary" />
                  <span className="font-title-sm text-body-sm font-bold text-on-surface">Library</span>
                </div>
                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 hover:bg-surface-container transition-colors border border-surface-container">
                  <BarChart3 className="w-7 h-7 text-primary" />
                  <span className="font-title-sm text-body-sm font-bold text-on-surface">Reports</span>
                </div>
                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 hover:bg-surface-container transition-colors border border-surface-container">
                  <Calendar className="w-7 h-7 text-primary" />
                  <span className="font-title-sm text-body-sm font-bold text-on-surface">Events</span>
                </div>
                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 hover:bg-surface-container transition-colors border border-surface-container">
                  <CheckSquare className="w-7 h-7 text-primary" />
                  <span className="font-title-sm text-body-sm font-bold text-on-surface">Approvals</span>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Frequently Asked Questions Section */}
          <section className="w-full py-margin-lg bg-surface-container-low/70 border-t border-surface-container">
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

          {/* High-Impact CTA & Contact Form Section */}
          <section id="contact" className="w-full py-margin-lg bg-surface relative overflow-hidden border-t border-surface-container">
            {/* Architectural Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-primary-fixed/30 via-primary-container/15 to-transparent rounded-full blur-3xl pointer-events-none -z-0"></div>

            <div className="max-w-7xl mx-auto px-margin relative z-10 flex flex-col gap-space-xl">
              {/* High Impact Hero CTA Box */}
              <div className="p-space-xl md:p-12 rounded-3xl bg-gradient-to-br from-surface-container-highest via-surface-container-low to-surface-container-lowest border border-primary-fixed/60 shadow-lg flex flex-col lg:flex-row items-center justify-between gap-space-xl">
                <div className="flex flex-col gap-space-md max-w-2xl text-center lg:text-left">
                  <div className="inline-flex items-center gap-space-xs px-space-md py-1 rounded-full bg-primary-fixed text-on-primary-fixed w-fit font-label-xs text-label-xs uppercase tracking-wider font-bold mx-auto lg:mx-0">
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    TRANSFORM YOUR INSTITUTION
                  </div>
                  <h2 className="font-display-xl text-headline-lg md:text-display-xl font-extrabold text-on-surface tracking-tight leading-tight">
                    Bring Your School Operations Together with SchoolsOS
                  </h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    Give teachers, administrators, and school teams a more organized way to access the information and tools they use every day.
                  </p>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    Explore SchoolsOS and discover how one integrated school ERP platform can support academics, administration, communication, and everyday school operations.
                  </p>
                </div>

                {/* Direct CTA Buttons Pod */}
                <div className="flex flex-col sm:flex-row lg:flex-col gap-space-sm w-full lg:w-auto shrink-0">
                  <a
                    href="#contact-form"
                    className="w-full sm:w-auto px-space-xl py-space-md bg-primary-container text-white font-title-sm text-title-sm font-bold rounded-xl hover:bg-primary transition-all shadow-md text-center flex items-center justify-center gap-2"
                  >
                    Book a SchoolsOS Demo <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Centered Contact Form Integration */}
              <div id="contact-form" className="w-full pt-space-md">
                <CenteredContactForm />
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
