"use client"

import React, { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Calendar,
  Clock,
  Share2,
  Copy,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Bell,
  Bus,
  LayoutDashboard,
  Sparkles,
  Bot,
  Users,
  ShieldCheck,
  Building2,
  HelpCircle,
  GraduationCap,
  Home,
  MessageSquare,
  Cpu,
  Layers,
  HeartHandshake,
  CheckSquare,
  Zap,
  X,
  FileText
} from "lucide-react"
import ErpGetDemoSection from "@/components/new-home/erp-get-demo-section"
import Footer from "@/components/new-home/footer"

// Editorial Table of Contents (Standard Blog Navigation)
const TABLE_OF_CONTENTS = [
  {
    num: "01",
    id: "core-vision",
    label: "Strategic Vision",
    subtitle: "Connecting learning, leadership, and digital infrastructure",
    icon: Sparkles,
  },
  {
    num: "02",
    id: "morning-challenge",
    label: "The Morning Reality",
    subtitle: "Why schools need connected tech instead of fragmented tools",
    icon: Clock,
  },
  {
    num: "03",
    id: "core-pillars",
    label: "6 Core Pillars",
    subtitle: "Attendance, timetables, assignments, dashboards & transport",
    icon: Layers,
  },
  {
    num: "04",
    id: "sofisto-ai",
    label: "SOFISTO AI Assistant",
    subtitle: "Plain-English conversational retrieval across school databases",
    icon: Bot,
  },
  {
    num: "05",
    id: "teacher-support",
    label: "Supporting Educators",
    subtitle: "How automated workflows relieve teacher administrative strain",
    icon: HeartHandshake,
  },
  {
    num: "06",
    id: "stakeholders",
    label: "Stakeholder Ecosystem",
    subtitle: "Connected portals for leaders, admins, teachers & parents",
    icon: Users,
  },
  {
    num: "07",
    id: "future-ready",
    label: "Future-Ready Schools",
    subtitle: "Beyond digitisation: evaluating technology by real utility",
    icon: GraduationCap,
  },
  {
    num: "08",
    id: "comparison",
    label: "Traditional vs SchoolsOS",
    subtitle: "A direct systemic comparison of siloed vs unified operations",
    icon: Building2,
  },
  {
    num: "09",
    id: "faqs",
    label: "Frequently Asked Questions",
    subtitle: "11 official answers regarding features, privacy, and rollouts",
    icon: HelpCircle,
  },
]

// Visual Chapter Cards displayed on Hero Section (matching Oteria 3-card grid design)
const HERO_CHAPTER_CARDS = [
  {
    id: "core-vision",
    chapterNum: "01",
    badge: "Strategic Vision",
    category: "Architecture & Vision",
    title: "Building Smarter, Connected Schools",
    description: "Connecting school leadership, teachers, and digital infrastructure into a cohesive campus ecosystem.",
    image: "/images/blog/blog_img-001.png",
    imageAlt: "SchoolsOS Strategic Vision and Connected Digital Ecosystem",
    readTime: "2 min read",
  },
  {
    id: "morning-challenge",
    chapterNum: "02",
    badge: "Daily Reality",
    category: "Operational Challenge",
    title: "The Morning Reality in School Management",
    description: "Overcoming the friction of paper rosters, scattered spreadsheets, and disconnected school software.",
    image: "/images/blog/blog_img-002.png",
    imageAlt: "A typical morning in school operations with connected technology",
    readTime: "2 min read",
  },
  {
    id: "sofisto-ai",
    chapterNum: "03",
    badge: "Conversational AI",
    category: "SOFISTO Assistant",
    title: "Plain-English Retrieval with SOFISTO AI",
    description: "Ask questions in conversational natural language to retrieve attendance, timetables, and student details in seconds.",
    image: "/images/blog/blog_img-003.png",
    imageAlt: "SOFISTO AI Conversational School Assistant Interface",
    readTime: "2 min read",
  },
  {
    id: "teacher-support",
    chapterNum: "04",
    badge: "Educator Support",
    category: "Human-Centric Tech",
    title: "Empowering Administrators & Supporting Teachers",
    description: "Automating routine paperwork so educators can focus their energy on human empathy, mentorship, and teaching.",
    image: "/images/blog/blog_img-004.png",
    imageAlt: "Educators and teachers using digital classroom technology",
    readTime: "2 min read",
  },
  {
    id: "stakeholders",
    chapterNum: "05",
    badge: "Community",
    category: "Stakeholder Ecosystem",
    title: "Connected Portals for the Entire School Community",
    description: "Dedicated, secure mobile and web experiences designed for school leaders, teachers, students, and parents.",
    image: "/images/blog/blog_img-005.png",
    imageAlt: "Stakeholder portal interfaces for school community",
    readTime: "2 min read",
  },
  {
    id: "future-ready",
    chapterNum: "06",
    badge: "Future-Ready",
    category: "Forward-Looking",
    title: "What Truly Makes a School 'Future-Ready'?",
    description: "Evaluating educational technology by real utility and long-term learning outcomes rather than just screens.",
    image: "/images/blog/blog_img-006.png",
    imageAlt: "Future-ready modern school campus with robotics and STEM learning",
    readTime: "2 min read",
  },
]

// 6 Core Pillars from PDF
const CORE_PILLARS = [
  {
    icon: CheckSquare,
    title: "Attendance Management",
    category: "Daily Operations",
    description:
      "Attendance is one of the most regular administrative activities in any school. Digitising attendance makes records easier to maintain and access for authorised staff, creating an organized, transparent flow of information across the wider school ecosystem.",
    benefits: ["Zero paperwork friction", "Real-time daily view", "Role-based authorization"]
  },
  {
    icon: CalendarDays,
    title: "Timetable Access",
    category: "Academic Planning",
    description:
      "A timetable affects almost every part of the academic day. Easy digital access helps teachers and students understand schedules instantly without relying on printed copies or searching through scattered records.",
    benefits: ["Instant schedule lookup", "Substitution updates", "No physical print dependency"]
  },
  {
    icon: BookOpen,
    title: "Homework & Assignments",
    category: "Curriculum Continuity",
    description:
      "Learning does not stop when a lesson ends. Making homework and assignment information accessible digitally maintains seamless continuity between classroom teaching and work completed at home.",
    benefits: ["Structured submission tracking", "Parental homework visibility", "Deadlines & task alerts"]
  },
  {
    icon: LayoutDashboard,
    title: "Student & Teacher Dashboards",
    category: "Role Intelligence",
    description:
      "Different people within a school need different information. Role-tailored dashboards provide administrators, teachers, parents, and students with clean, personalized interfaces suited to their specific responsibilities.",
    benefits: ["Personalized student records", "Teacher workload overview", "Admin-level KPI cards"]
  },
  {
    icon: Bell,
    title: "School Notifications & Updates",
    category: "Unified Communication",
    description:
      "Important information loses value when it reaches people too late. Digital notifications communicate announcements, circulars, and emergencies through a centralized, dependable communication channel.",
    benefits: ["Targeted broadcast lists", "Eliminate lost paper notices", "Instant push delivery"]
  },
  {
    icon: Bus,
    title: "Transport Management",
    category: "Commute & Logistics",
    description:
      "School management extends beyond classrooms. Integrating student transport routes, bus boarding attendance, and fleet tracking into the core ecosystem removes the overhead of managing transport as an isolated process.",
    benefits: ["Route-wise student rosters", "Punch In / Punch Out logs", "Audit-ready safety records"]
  }
]

// 11 FAQs from official School For Schools documentation with category tags
const FAQS = [
  {
    category: "SchoolsOS Platform",
    q: "What is School For Schools?",
    a: "School For Schools is an education technology company focused on helping schools use digital technology to support school management and the wider education ecosystem. Its technology offering includes SchoolsOS, a platform designed around everyday school operations."
  },
  {
    category: "SchoolsOS Platform",
    q: "What is SchoolsOS?",
    a: "SchoolsOS is School For Schools' school management ecosystem. It brings school-related functions and information into a connected digital platform, with capabilities associated with areas such as attendance, timetables, student information, academic activity, communication and transport."
  },
  {
    category: "SchoolsOS Platform",
    q: "Is SchoolsOS a school management system?",
    a: "Yes. SchoolsOS is designed to support digital school management by bringing important operational and academic functions into one ecosystem."
  },
  {
    category: "SOFISTO AI",
    q: "Does SchoolsOS use artificial intelligence?",
    a: "Yes. SchoolsOS includes an AI chatbot called SOFISTO. The School For Schools website states that teachers and administrators can use it to ask questions in plain English about supported school information."
  },
  {
    category: "SOFISTO AI",
    q: "What is SOFISTO?",
    a: "SOFISTO is the AI chatbot built into SchoolsOS. It is designed to help teachers and administrators retrieve information more easily without having to navigate multiple screens."
  },
  {
    category: "SOFISTO AI",
    q: "What information can SOFISTO provide?",
    a: "School For Schools currently identifies student details, timetables, attendance summaries, exam marks and transport information as examples of information that SOFISTO can help users access."
  },
  {
    category: "Daily Operations",
    q: "Can School For Schools help with attendance management?",
    a: "Attendance is among the capabilities identified for the School For Schools application, alongside timetable tracking and other school-management functions."
  },
  {
    category: "Stakeholders & Safety",
    q: "Can parents and students use School For Schools?",
    a: "The School For Schools application is described as connecting students, parents and teachers through a single platform, with access to relevant school information and updates."
  },
  {
    category: "SOFISTO AI",
    q: "Why is AI useful in school management?",
    a: "AI can be useful when it reduces unnecessary administrative steps. Conversational tools, for example, can allow authorised users to ask for information naturally instead of manually searching through several screens."
  },
  {
    category: "Daily Operations",
    q: "What is a future-ready school?",
    a: "A future-ready school is one that uses technology purposefully to improve operations, support educators and prepare students for an increasingly digital world while keeping people and learning at the centre of education."
  },
  {
    category: "SchoolsOS Platform",
    q: "How can a school learn more about School For Schools?",
    a: "Schools interested in School For Schools can explore SchoolsOS to understand the platform and use the School For Schools contact channel to discuss their institution's requirements."
  }
]


// 5 Systemic Comparison Pillars
const COMPARISON_PILLARS = [
  {
    category: "Data Architecture",
    traditional: {
      title: "Separate, Disconnected Systems",
      desc: "One tool for attendance, separate files for marks, spreadsheets for transport. Zero cross-module sync.",
      tag: "Siloed Information",
    },
    schoolsOS: {
      title: "Single Connected Cloud Database",
      desc: "All modules—attendance, fees, timetables, and transport—talk to each other seamlessly in real time.",
      tag: "Unified Cloud Hub",
    },
  },
  {
    category: "Information Retrieval",
    traditional: {
      title: "Cumbersome Menu Navigation",
      desc: "Locating a student record requires opening multiple modules, navigating nested menus, and applying manual filters.",
      tag: "Manual Overhead",
    },
    schoolsOS: {
      title: "SOFISTO AI Natural Retrieval",
      desc: "Ask in plain English: 'Show me Route 4 bus attendance' or 'Who is absent today?' and get instant verified answers.",
      tag: "Instant Conversational AI",
    },
  },
  {
    category: "Daily Operations",
    traditional: {
      title: "Repetitive Manual Data Entry",
      desc: "Teachers and clerks enter identical student information across multiple spreadsheets and physical paperwork logs.",
      tag: "Prone to Duplication",
    },
    schoolsOS: {
      title: "Automatic Workflow Triggers",
      desc: "Attendance automatically notifies parents via SMS/app, and timetable adjustments instantly update teacher diaries.",
      tag: "Automated Workflows",
    },
  },
  {
    category: "Parent & Staff Engagement",
    traditional: {
      title: "Delayed & Fragmented Communication",
      desc: "Circulars and notices are sent late or lost in schoolbags; urgent updates scatter across unmonitored WhatsApp groups.",
      tag: "Communication Gaps",
    },
    schoolsOS: {
      title: "Role-Tailored Web & Mobile Portals",
      desc: "Dedicated secure apps for Admins, Teachers, Parents, and Students ensure each group sees exactly what they need.",
      tag: "Personalized Access",
    },
  },
  {
    category: "Safety & Transportation",
    traditional: {
      title: "Paper Roster Roll Calls",
      desc: "Bus stops and classroom headcounts tracked on physical paper, making real-time emergency tracking difficult.",
      tag: "Audit Blindspots",
    },
    schoolsOS: {
      title: "Live GPS Fleet & RFID Tracking",
      desc: "Real-time boarding telematics, student check-in alerts to parents, and audit-ready safety logs.",
      tag: "Audit-Ready Safety",
    },
  },
]

// Categorized Educational & Platform Topics
const TOPIC_CATEGORIES = [
  {
    category: "School ERP & Administration",
    description: "Core institutional operations, student records, and logistics.",
    topics: [
      { name: "School Management System", href: "/SchoolsOS" },
      { name: "SchoolsOS Cloud ERP", href: "/SchoolsOS" },
      { name: "Digital Student Records", href: "/SchoolsOS" },
      { name: "Daily Attendance Automation", href: "/SchoolsOS" },
      { name: "Timetable Scheduling", href: "/SchoolsOS" },
      { name: "Bus Logistics & Student Safety", href: "/SchoolsOS" },
    ],
    actionLabel: "Explore SchoolsOS ERP",
    actionHref: "/SchoolsOS",
  },
  {
    category: "Educational Artificial Intelligence",
    description: "Conversational retrieval, smart automation, and assistive tools.",
    topics: [
      { name: "AI in School Management", href: "#sofisto-ai" },
      { name: "SOFISTO AI Copilot", href: "#sofisto-ai" },
      { name: "Natural Language Retrieval", href: "#sofisto-ai" },
      { name: "Automated Communication Triggers", href: "#sofisto-ai" },
      { name: "Smart Campus Analytics", href: "#sofisto-ai" },
      { name: "AI for Educators", href: "#sofisto-ai" },
    ],
    actionLabel: "Meet SOFISTO AI",
    actionHref: "#sofisto-ai",
  },
  {
    category: "Future-Ready Education & STEM",
    description: "Pedagogy, technological literacy, and stakeholder connection.",
    topics: [
      { name: "Future-Ready Schools", href: "#future-ready" },
      { name: "Robotics & STEM Labs", href: "/robotics-ai-stem" },
      { name: "Classroom Digital Continuity", href: "/SchoolsOS" },
      { name: "Parent-Teacher Portals", href: "/SchoolsOS" },
      { name: "Digital Gradebooks & Marks", href: "/SchoolsOS" },
      { name: "Experiential Learning Architecture", href: "/robotics-ai-stem" },
    ],
    actionLabel: "Explore Robotics & STEM",
    actionHref: "/robotics-ai-stem",
  },
]

// Secondary keywords for SEO indexing
const TAGS = [
  "School For Schools",
  "SchoolsOS",
  "AI-powered school management system",
  "school management system",
  "school ERP software",
  "AI in school management",
  "digital school management",
  "smart school management system",
  "education technology solutions",
  "school administration software",
  "future-ready schools",
  "AI for schools",
  "school management software",
]

export default function BlogPostContent() {
  const [activeNav, setActiveNav] = useState<string>("core-vision")
  const [showFloatingToc, setShowFloatingToc] = useState(false)
  const [isTocOpen, setIsTocOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)

  // Clean Scroll Spy without intrusive progress bar
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY
      setShowFloatingToc(scrollPos > 450)

      const targetPos = scrollPos + 180
      for (let i = TABLE_OF_CONTENTS.length - 1; i >= 0; i--) {
        const sec = document.getElementById(TABLE_OF_CONTENTS[i].id)
        if (sec && sec.offsetTop <= targetPos) {
          setActiveNav(TABLE_OF_CONTENTS[i].id)
          break
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const copyUrlToClipboard = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 85
      window.scrollTo({ top: y, behavior: "smooth" })
      setIsTocOpen(false)
    }
  }


  return (
    <div className="min-h-screen bg-background text-on-surface font-sans selection:bg-[#F48120]/15 selection:text-[#F48120] overflow-x-hidden">
      <main className="w-full">
        {/* ========================================================================= */}
        {/* 1. HERO SECTION & EDITORIAL COCKPIT                                        */}
        {/* ========================================================================= */}
        <section
          id="overview"
          className="relative w-full overflow-hidden bg-surface pt-20 sm:pt-28 md:pt-32 pb-12 sm:pb-16 lg:pb-20 border-b border-surface-container"
        >
          {/* Ambient Lighting Glows */}
          <div className="absolute -top-32 right-0 w-[550px] h-[550px] bg-gradient-to-br from-[#f48120]/15 via-primary-container/10 to-transparent rounded-full blur-3xl pointer-events-none -z-0" />
          <div className="absolute top-48 -left-32 w-[400px] h-[400px] bg-gradient-to-tr from-amber-400/10 via-orange-300/10 to-transparent rounded-full blur-3xl pointer-events-none -z-0" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col gap-6 sm:gap-8">
            {/* Breadcrumb Bar */}
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-on-surface-variant">
              <Link className="hover:text-primary transition-colors flex items-center gap-1" href="/">
                <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                Home
              </Link>
              <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-outline-variant" />
              <Link className="hover:text-primary transition-colors" href="/blog">
                Blog
              </Link>
              <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-outline-variant" />
              <span className="text-primary font-bold line-clamp-1">What is School For Schools?</span>
            </nav>

            {/* Hero Main Content */}
            <div className="flex flex-col gap-4 sm:gap-5 max-w-4xl pt-1 sm:pt-2">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-orange-50 text-[#f48120] border border-orange-200/80 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                  Comprehensive Guide
                </span>
                <span className="text-xs text-on-surface-variant font-medium">
                  8 min read
                </span>
                <span className="text-surface-container">•</span>
                <span className="text-xs text-on-surface-variant font-medium">
                  Updated October 2024
                </span>
              </div>

              <h1 className="font-display-xl text-2xl sm:text-3xl md:text-4xl lg:text-[44px] xl:text-[48px] tracking-tight text-on-surface font-extrabold leading-tight break-words">
                What is <span className="text-[#f48120]">School For Schools</span>? AI-Powered School Management
              </h1>

              <p className="font-body-lg text-sm sm:text-base md:text-lg text-on-surface-variant leading-relaxed">
                Discover School For Schools and SchoolsOS, an AI-powered school management ecosystem built to simplify school operations, communication and learning.
              </p>

              {/* Author & Share Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 mt-1 sm:mt-2 border-t border-surface-container">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#f48120] text-white flex items-center justify-center font-bold text-xs sm:text-sm shadow-xs shrink-0">
                    SFS
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-on-surface">School For Schools Team</p>
                    <p className="text-[11px] sm:text-xs text-on-surface-variant">EdTech Research &amp; Product Team</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={copyUrlToClipboard}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-surface-container bg-surface-container-lowest text-xs font-semibold text-on-surface hover:text-[#f48120] hover:border-[#f48120]/40 transition-colors shadow-xs"
                    aria-label="Copy link"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600 font-bold">Link Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#f48120]" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                      "What is School For Schools? AI-Powered School Management"
                    )}&url=${encodeURIComponent(
                      typeof window !== "undefined" ? window.location.href : "https://schoolforschools.ai/blog"
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-xl border border-surface-container bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-[#f48120] hover:border-[#f48120]/40 transition-colors shadow-xs"
                    aria-label="Share on X"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                      typeof window !== "undefined" ? window.location.href : "https://schoolforschools.ai/blog"
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-xl border border-surface-container bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-[#f48120] hover:border-[#f48120]/40 transition-colors shadow-xs"
                    aria-label="Share on LinkedIn"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.53 1.53 0 1 0 0-3.06 1.53 1.53 0 0 0 0 3.06m1.4 9.74v-8.37H5.06v8.37z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* ========================================================================= */}
            {/* Visual Chapter Cards Grid (Matching Reference Layout from Oteria)         */}
            {/* ========================================================================= */}
            <div className="mt-8 sm:mt-10 flex flex-col gap-6">
              {/* Directory Sub-Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-surface-container">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-[#f48120] border border-orange-200/80 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#f48120]" />
                    <span>Interactive Chapter Directory</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-on-surface tracking-tight">
                    Explore Guide Sections
                  </h2>
                  <p className="text-xs sm:text-sm text-on-surface-variant mt-1 leading-relaxed max-w-2xl">
                    Click any chapter card below to jump directly to that in-depth section in the article.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant font-medium shrink-0">
                  <Clock className="w-4 h-4 text-[#f48120]" />
                  <span>6 Visual Chapters &bull; Click to Jump</span>
                </div>
              </div>

              {/* 3-Column Responsive Grid (1 col mobile, 2 col sm/md, 3 col lg/xl) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
                {HERO_CHAPTER_CARDS.map((card) => (
                  <button
                    key={card.id}
                    onClick={() => scrollToSection(card.id)}
                    className="group text-left w-full flex flex-col gap-3.5 cursor-pointer rounded-2xl p-3 sm:p-3.5 bg-surface-container-lowest hover:bg-[#FAF5EE]/70 border border-surface-container hover:border-[#f48120]/60 shadow-xs hover:shadow-md transition-all duration-300"
                    aria-label={`Jump to chapter: ${card.title}`}
                  >
                    {/* Visual Card Image Frame */}
                    <div className="relative w-full aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden bg-gradient-to-br from-[#FAF5EE] via-[#F4EBE0] to-[#EAE0D2] border border-[#E4D7C8]/80 shadow-2xs group-hover:border-[#f48120]/40 transition-colors">
                      <Image
                        src={card.image}
                        alt={card.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain p-3 sm:p-4 group-hover:scale-105 transition-transform duration-300 ease-out"
                      />
                      {/* Hover Jump Indicator */}
                      <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#1B2533]/90 text-white text-[10px] sm:text-[11px] font-semibold backdrop-blur-md shadow-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1">
                        <span>Jump to Section</span>
                        <ArrowRight className="w-3 h-3 text-[#f48120]" />
                      </div>
                    </div>

                    {/* Content under Image matching Oteria reference */}
                    <div className="flex flex-col gap-1.5 px-0.5">
                      <div className="flex items-center justify-between text-[11px] text-on-surface-variant font-medium">
                        <span className="text-[#f48120] font-bold uppercase tracking-wider">
                          {card.category}
                        </span>
                        <span className="text-on-surface-variant/70">
                          {card.readTime}
                        </span>
                      </div>

                      <h3 className="font-serif lg:font-sans text-base sm:text-lg font-bold text-[#1B2533] leading-snug group-hover:text-[#f48120] transition-colors line-clamp-2">
                        {card.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#556070] leading-relaxed line-clamp-2 font-sans">
                        {card.description}
                      </p>

                      <div className="pt-1 flex items-center gap-1.5 text-xs font-semibold text-[#f48120] group-hover:translate-x-1 transition-transform">
                        <span>Read Chapter</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Quick Jump Bar for Non-visual Guide Sections */}
              <div className="mt-2 pt-4 border-t border-surface-container flex flex-col md:flex-row md:items-center justify-between gap-3 bg-surface-container-low/40 p-3.5 sm:p-4 rounded-2xl border border-surface-container">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#f48120] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-on-surface">
                    Additional Guide Sections:
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => scrollToSection("core-pillars")}
                    className="px-3 py-1.5 rounded-xl bg-white hover:bg-orange-50 hover:text-[#f48120] border border-surface-container text-xs font-semibold transition-all cursor-pointer shadow-2xs hover:border-[#f48120]/40 flex items-center gap-1.5"
                  >
                    <Layers className="w-3.5 h-3.5 text-[#f48120]" />
                    <span>6 Core Pillars</span>
                  </button>
                  <button
                    onClick={() => scrollToSection("comparison")}
                    className="px-3 py-1.5 rounded-xl bg-white hover:bg-orange-50 hover:text-[#f48120] border border-surface-container text-xs font-semibold transition-all cursor-pointer shadow-2xs hover:border-[#f48120]/40 flex items-center gap-1.5"
                  >
                    <Building2 className="w-3.5 h-3.5 text-[#f48120]" />
                    <span>Systemic Comparison</span>
                  </button>
                  <button
                    onClick={() => scrollToSection("faqs")}
                    className="px-3 py-1.5 rounded-xl bg-white hover:bg-orange-50 hover:text-[#f48120] border border-surface-container text-xs font-semibold transition-all cursor-pointer shadow-2xs hover:border-[#f48120]/40 flex items-center gap-1.5"
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-[#f48120]" />
                    <span>11 FAQs</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. SECTION: STRATEGIC VISION & WHAT IS SCHOOL FOR SCHOOLS                  */}
        {/* ========================================================================= */}
        {/* ========================================================================= */}
        {/* 3. SECTION: STRATEGIC VISION & WHAT IS SCHOOL FOR SCHOOLS                  */}
        {/* ========================================================================= */}
        <section id="core-vision" className="relative w-full py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-surface via-surface-container-lowest to-surface overflow-hidden scroll-mt-20 sm:scroll-mt-24">
          {/* Subtle ambient background glow */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#f48120]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 sm:gap-10 lg:gap-12">
            {/* Header: Title & Dek */}
            <div className="max-w-3xl flex flex-col gap-2.5 sm:gap-3">
              <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight leading-[1.2]">
                Building Smarter, More Connected and <span className="text-[#f48120]">Future-Ready Schools</span>
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-on-surface-variant leading-relaxed font-normal">
                Running a school involves far more than delivering lessons in a classroom. Every day, school leaders, administrators, and teachers manage attendance, timetables, student records, academic progress, communication, transport, and countless other activities that keep the institution moving forward.
              </p>
            </div>

            {/* Split Narrative & Ecosystem Visual */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Narrative & Editorial Pull-Quote */}
              <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5 text-on-surface-variant leading-relaxed text-sm sm:text-base">
                <p>
                  When these processes are spread across paperwork, spreadsheets, and disconnected systems, even simple tasks can become unnecessarily time-consuming.
                </p>
                <p>
                  <strong className="font-bold text-on-surface">School For Schools</strong> is an education technology company focused on helping schools bring technology and learning together. Through <strong className="font-bold text-on-surface">SchoolsOS</strong>, its school management ecosystem, School For Schools aims to make everyday school operations simpler, more connected, and easier for administrators, teachers, students, and parents to navigate.
                </p>

                {/* Editorial Pull Quote */}
                <div className="relative my-1 p-4 sm:p-6 rounded-2xl bg-surface-container-low/70 border border-surface-container shadow-xs overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#f48120]" />
                  <div className="text-2xl sm:text-3xl font-serif text-[#f48120]/30 select-none leading-none -mb-1 font-bold">
                    “
                  </div>
                  <blockquote className="relative text-sm sm:text-base md:text-lg font-serif italic text-on-surface font-medium leading-relaxed">
                    Instead of treating technology as another layer of complexity, the idea is straightforward: give schools practical digital tools that support the people who use them every day.
                  </blockquote>
                  <div className="mt-3 pt-2.5 border-t border-surface-container flex items-center justify-between text-[11px] sm:text-xs tracking-wider uppercase font-mono text-on-surface-variant">
                    <span className="font-semibold text-primary">Core Guiding Principle</span>
                    <span className="text-on-surface-variant/70">SchoolsOS Architecture</span>
                  </div>
                </div>

                <p>
                  Its broader vision is reflected in its message of allowing technology and learning to evolve <em className="italic text-on-surface font-medium">hand in hand</em>. School For Schools positions technology as something that works alongside education rather than distracting from it.
                </p>
              </div>

              {/* Right Column: Architectural Visual Card */}
              <div className="lg:col-span-5 flex flex-col gap-3 w-full max-w-lg mx-auto lg:max-w-none">
                <div className="relative rounded-2xl sm:rounded-3xl bg-surface-container-lowest border border-surface-container shadow-md p-3 sm:p-4 flex flex-col gap-3">
                  {/* Image Display */}
                  <div className="relative w-full aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-gradient-to-b from-surface-container-low/80 to-surface-container-low border border-surface-container/60 group">
                    <Image
                      src="/images/blog/blog_img-001.png"
                      alt="SchoolsOS Connected School Management Ecosystem"
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 500px, 450px"
                      className="object-contain p-3 sm:p-4 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Caption & Metadata */}
                  <div className="flex flex-wrap items-center justify-between gap-1 text-xs px-1 text-on-surface-variant">
                    <span className="font-semibold text-primary">SchoolsOS Digital Ecosystem</span>
                    <span className="italic text-[11px] text-on-surface-variant/80">Classroom • Fleet • Admin • Mobile</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Strategic Tenets */}
            <div className="pt-6 sm:pt-8 border-t border-surface-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
              <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-low/50 border border-surface-container/60 space-y-1.5">
                <span className="font-mono text-xs font-bold text-[#f48120]">01 / ARCHITECTURE</span>
                <h4 className="text-sm sm:text-base font-bold text-on-surface">Unified Records</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  A single synchronized source of truth replacing fragmented paper logs and siloed spreadsheets.
                </p>
              </div>
              <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-low/50 border border-surface-container/60 space-y-1.5">
                <span className="font-mono text-xs font-bold text-[#f48120]">02 / PURPOSE</span>
                <h4 className="text-sm sm:text-base font-bold text-on-surface">Quiet Utility</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Practical digital tools engineered to assist educators and staff rather than adding manual overhead.
                </p>
              </div>
              <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-low/50 border border-surface-container/60 space-y-1.5 sm:col-span-2 md:col-span-1">
                <span className="font-mono text-xs font-bold text-[#f48120]">03 / REACH</span>
                <h4 className="text-sm sm:text-base font-bold text-on-surface">Whole Campus Connectivity</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Real-time visibility seamlessly linking leadership, classroom teachers, school transport, and families.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. SECTION: THE MORNING CHALLENGE & WHY CONNECTED TECH                     */}
        {/* ========================================================================= */}
        <section id="morning-challenge" className="w-full py-12 sm:py-16 lg:py-20 bg-surface-container-low scroll-mt-20 sm:scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 sm:gap-10 lg:gap-12">
            {/* Header */}
            <div className="max-w-3xl flex flex-col gap-2.5 sm:gap-3">
              <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                THE MORNING REALITY
              </span>
              <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight">
                Why Do Modern Schools Need <span className="text-[#f48120]">Connected Technology</span>?
              </h2>
              <p className="font-body-lg text-sm sm:text-base md:text-lg text-on-surface-variant leading-relaxed">
                Digital transformation in education is not simply about replacing paper registers with screens. The more fundamental question is whether technology can make the school day genuinely easier.
              </p>
            </div>

            {/* Split Comparison: Fragmented Morning vs Connected SchoolsOS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Card 1: The Disconnected Reality */}
              <div className="p-4 sm:p-6 lg:p-8 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col gap-4 sm:gap-6">
                <div className="flex items-center gap-3 border-b border-surface-container pb-3 sm:pb-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center font-bold shrink-0">
                    <XCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-title-md text-base sm:text-lg font-bold text-on-surface">
                      The Disconnected School Morning
                    </h3>
                    <p className="text-xs text-on-surface-variant">Friction across separate tools</p>
                  </div>
                </div>

                <div className="space-y-3 font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  <p>
                    Teachers record attendance in paper registers. Timetables are pinned to noticeboards. Bus coordinators field phone calls regarding route delays. Administrators manually re-enter data into isolated spreadsheets.
                  </p>
                  <p>
                    When different processes live in separate places, staff spend valuable time finding information instead of acting on it.
                  </p>
                </div>

                <ul className="text-xs space-y-2 text-on-surface-variant pt-3 border-t border-surface-container mt-auto">
                  <li className="flex items-center gap-2 text-red-600">
                    <span>✕</span> Data silos between administration &amp; classrooms
                  </li>
                  <li className="flex items-center gap-2 text-red-600">
                    <span>✕</span> Communication gaps with parents during emergencies
                  </li>
                  <li className="flex items-center gap-2 text-red-600">
                    <span>✕</span> Repetitive manual record keeping
                  </li>
                </ul>
              </div>

              {/* Card 2: The SchoolsOS Connected Reality */}
              <div className="p-4 sm:p-6 lg:p-8 rounded-2xl bg-surface-container-lowest border-2 border-[#f48120]/30 shadow-md flex flex-col gap-4 sm:gap-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-28 h-28 bg-[#f48120]/10 rounded-bl-full pointer-events-none" />

                <div className="flex items-center gap-3 border-b border-surface-container pb-3 sm:pb-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#f48120] text-white flex items-center justify-center font-bold shadow-xs shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-title-md text-base sm:text-lg font-bold text-on-surface">
                      The SchoolsOS Connected Experience
                    </h3>
                    <p className="text-xs text-[#f48120] font-semibold">Unified single source of truth</p>
                  </div>
                </div>

                <div className="space-y-3 font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  <p>
                    Rather than expecting teachers and administrators to repeatedly move between registers, files, and disconnected applications, SchoolsOS unifies every core activity in one place.
                  </p>
                  <p>
                    Attendance flows into student profiles. Bus tracking notifies parents in real time. Timetables adapt automatically to teacher leaves.
                  </p>
                </div>

                <ul className="text-xs space-y-2 text-on-surface-variant pt-3 border-t border-surface-container mt-auto">
                  <li className="flex items-center gap-2 text-emerald-600 font-medium">
                    <Check className="w-3.5 h-3.5" /> Single sign-on for all academic &amp; administrative tasks
                  </li>
                  <li className="flex items-center gap-2 text-emerald-600 font-medium">
                    <Check className="w-3.5 h-3.5" /> Real-time mobile notifications for parents &amp; staff
                  </li>
                  <li className="flex items-center gap-2 text-emerald-600 font-medium">
                    <Check className="w-3.5 h-3.5" /> Instant data accessibility across every department
                  </li>
                </ul>
              </div>
            </div>

            {/* Inset Administrative Image Showcase */}
            <div className="p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl bg-surface-container-lowest border border-surface-container shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-5 relative w-full aspect-[16/10] sm:aspect-[16/11] rounded-xl sm:rounded-2xl overflow-hidden bg-surface-container-low border border-surface-container max-w-lg mx-auto lg:max-w-none">
                <Image
                  src="/images/blog/blog_img-002.png"
                  alt="Modern school administrators using connected technology"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 500px, 450px"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col gap-2.5 sm:gap-3">
                <span className="font-label-xs text-xs uppercase tracking-wider text-primary font-bold">
                  OPERATIONAL RESILIENCE
                </span>
                <h3 className="font-headline-sm text-lg sm:text-xl font-bold text-on-surface">
                  Reducing Administrative Friction Across the School Day
                </h3>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  School leaders need easy access to reliable information while students grow up in an increasingly AI-driven landscape. A well-designed digital ecosystem creates that connected experience without requiring teachers to become technical specialists.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. SECTION: 6 CORE EVERYDAY MANAGEMENT PILLARS                             */}
        {/* ========================================================================= */}
        <section id="core-pillars" className="w-full py-12 sm:py-16 lg:py-20 bg-surface scroll-mt-20 sm:scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 sm:gap-10 lg:gap-12">
            {/* Header with Perfect Wrapping & Spacing */}
            <div className="max-w-3xl flex flex-col gap-2.5 sm:gap-3">
              <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                UNIFIED WORKFLOW ARCHITECTURE
              </span>
              <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight leading-tight">
                How Can SchoolsOS Simplify{" "}
                <span className="text-[#f48120] inline-block">Everyday School Management?</span>
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-on-surface-variant leading-relaxed max-w-3xl">
                Good education technology should feel intuitive enough to become part of the natural school day. SchoolsOS supports this approach across six frequently used school functions:
              </p>
            </div>

            {/* 6 Feature Cards Grid with Strict Baseline & Content Alignment */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
              {CORE_PILLARS.map((pillar, idx) => {
                const IconComp = pillar.icon
                return (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 lg:p-6 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm hover:shadow-md hover:border-[#f48120]/50 transition-all flex flex-col justify-between group"
                  >
                    <div className="flex flex-col">
                      {/* Top Bar: Icon & Category Badge Aligned */}
                      <div className="flex items-center justify-between mb-3.5 sm:mb-4">
                        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-orange-50 text-[#f48120] border border-orange-200/60 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <IconComp className="w-5 h-5 text-[#f48120]" />
                        </div>
                        <span className="text-[10px] uppercase font-bold tracking-wider text-on-surface-variant px-2.5 py-1 rounded-full bg-surface-container border border-surface-container/60">
                          {pillar.category}
                        </span>
                      </div>

                      {/* Card Title */}
                      <h3 className="font-title-md text-base sm:text-lg font-bold text-on-surface group-hover:text-[#f48120] transition-colors mb-2">
                        {pillar.title}
                      </h3>

                      {/* Description with Uniform Baseline Height */}
                      <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed min-h-0 sm:min-h-[5rem] mb-4">
                        {pillar.description}
                      </p>
                    </div>

                    {/* Bottom Bullet Points at Symmetrical Position */}
                    <div className="pt-3.5 border-t border-surface-container space-y-2 mt-auto">
                      {pillar.benefits.map((b, bIdx) => (
                        <div key={bIdx} className="flex items-center gap-2 text-xs text-on-surface font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#f48120] shrink-0" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 6. SECTION: SOFISTO CONVERSATIONAL AI                                      */}
        {/* ========================================================================= */}
        <section id="sofisto-ai" className="w-full py-12 sm:py-16 lg:py-20 bg-surface-container-low border-y border-surface-container scroll-mt-20 sm:scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 sm:gap-10 lg:gap-12">
            {/* Header */}
            <div className="max-w-3xl flex flex-col gap-2.5 sm:gap-3">
              <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight leading-tight">
                How is AI Used in SchoolsOS? Meet <span className="text-[#f48120]">SOFISTO</span>
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-on-surface-variant leading-relaxed">
                One of the most distinctive aspects of SchoolsOS is integrating conversational artificial intelligence into everyday school operations—allowing educators and administrators to query complex school data in plain English.
              </p>
            </div>

            {/* Split Narrative & Visual Showcase */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Editorial Insights & Value Pillars */}
              <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-5 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                <p>
                  SchoolsOS includes <strong>SOFISTO</strong>, a built-in AI chatbot designed to help teachers, school leaders, and administrative staff find school information rapidly without having to navigate through multiple menus, screens, and date filters.
                </p>
                <p>
                  Instead of remembering where specific data is housed, users can ask SOFISTO queries in natural language regarding student records, timetables, attendance summaries, exam marks, and bus transport status.
                </p>

                {/* Highlight Quote Box */}
                <div className="p-4 sm:p-6 rounded-2xl bg-orange-50/50 border-l-4 border-[#f48120] border-y border-r border-orange-200/60 shadow-xs">
                  <p className="font-medium text-on-surface italic text-sm sm:text-base leading-relaxed">
                    &ldquo;Instead of thinking about where the information is stored, the user can focus on what they want to know. That is one practical way AI becomes genuinely useful in school administration.&rdquo;
                  </p>
                  <span className="text-xs font-bold text-[#f48120] uppercase tracking-wider block mt-2.5">
                    &mdash; School For Schools AI Philosophy
                  </span>
                </div>

                <p>
                  This is an essential distinction. AI in an educational management system should not exist merely because artificial intelligence is popular. Its genuine value depends on whether it removes unnecessary steps from routine school workflows.
                </p>

                {/* 3 Core Capability Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-surface-container-lowest border border-surface-container shadow-2xs">
                    <h4 className="font-title-sm text-xs font-bold text-on-surface mb-1 text-[#f48120]">
                      Zero-Menu Access
                    </h4>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed">
                      Instant direct answers without clicking nested filters or spreadsheets.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-surface-container-lowest border border-surface-container shadow-2xs">
                    <h4 className="font-title-sm text-xs font-bold text-on-surface mb-1 text-[#f48120]">
                      Cross-Module Context
                    </h4>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed">
                      Unifies attendance, schedules, exam marks, and transport into one flow.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-surface-container-lowest border border-surface-container shadow-2xs">
                    <h4 className="font-title-sm text-xs font-bold text-on-surface mb-1 text-[#f48120]">
                      Role-Aware Safety
                    </h4>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed">
                      Strict permission boundaries keep sensitive financial and staff data secure.
                    </p>
                  </div>
                </div>

                {/* Clean inline data scope text */}
                <div className="pt-1 text-xs text-on-surface-variant">
                  <span className="font-semibold text-on-surface">Supported Data Queries: </span>
                  <span className="italic">Student Records • Daily Attendance • Timetables • Exam Marks • Bus GPS Tracking</span>
                </div>
              </div>

              {/* Right Column: Visual Showcase Frame (Clean, standard, NO badges) */}
              <div className="lg:col-span-6 flex flex-col gap-3 w-full max-w-lg mx-auto lg:max-w-none">
                <div className="p-3 sm:p-4 rounded-2xl sm:rounded-3xl bg-surface-container-lowest border border-surface-container shadow-md flex flex-col gap-3">
                  {/* High Quality Photograph Container */}
                  <div className="relative w-full aspect-[16/10] sm:aspect-[3/2] rounded-xl sm:rounded-2xl overflow-hidden bg-surface-container-low border border-surface-container/80 shadow-xs">
                    <Image
                      src="/images/blog/blog_img-003.png"
                      alt="Educators, students, and administrators connected through SOFISTO AI and SchoolsOS"
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 500px, 600px"
                      className="object-cover"
                      priority
                    />
                  </div>

                  {/* Clean standard metadata caption, NO badges */}
                  <div className="flex flex-wrap items-center justify-between text-xs px-1 gap-1 text-on-surface-variant">
                    <span className="font-semibold text-primary">SOFISTO Natural Language Engine</span>
                    <span className="italic text-[11px] text-on-surface-variant/80">Conversational School Data &amp; Workflows</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 7. SECTION: SUPPORTING TEACHERS & ADMINS                                   */}
        {/* ========================================================================= */}
        <section id="teacher-support" className="w-full py-12 sm:py-16 lg:py-20 bg-surface scroll-mt-20 sm:scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 sm:gap-10 lg:gap-12">
            {/* Header */}
            <div className="max-w-3xl flex flex-col gap-2.5 sm:gap-3">
              <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                HUMAN-CENTRIC PHILOSOPHY
              </span>
              <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight">
                Empowering Administrators and <span className="text-[#f48120]">Supporting Teachers</span>
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-on-surface-variant leading-relaxed">
                Alongside teaching, lesson planning, and student pastoral care, educators regularly interact with attendance, timetables, assignments, exam marks, and messages.
              </p>
            </div>

            {/* Split: Narrative & Classroom Visual */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column Narrative */}
              <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-5 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                <p>
                  Technology should reduce the effort involved in these activities. When frequently used functions are accessible through one system, teachers spend far less time moving between fragmented tools.
                </p>

                {/* Big Core Philosophy Card */}
                <div className="p-4 sm:p-6 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm space-y-2">
                  <h3 className="font-title-md text-base sm:text-lg font-bold text-on-surface flex items-center gap-2">
                    <HeartHandshake className="w-5 h-5 text-[#f48120] shrink-0" />
                    <span>Technology Supports Strengths, It Does Not Replace Them</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    The goal is not to automate the role of a teacher. Teaching depends on judgement, empathy, subject expertise, and genuine human relationships.
                  </p>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl bg-surface-container-low border border-surface-container text-xs sm:text-sm text-on-surface font-medium">
                  The primary evaluation criterion when schools adopt AI:
                  <span className="block text-[#f48120] font-bold text-sm sm:text-base mt-1">
                    &ldquo;Does the AI solve a real problem for the people who will use it?&rdquo;
                  </span>
                </div>
              </div>

              {/* Right Column Photo */}
              <div className="lg:col-span-6 w-full max-w-lg mx-auto lg:max-w-none p-3 sm:p-4 lg:p-6 rounded-2xl sm:rounded-3xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col gap-3">
                <div className="relative w-full aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-surface-container-low border border-surface-container">
                  <Image
                    src="/images/blog/blog_img-004.png"
                    alt="Classroom teacher using digital tools with students"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 500px, 600px"
                    className="object-contain p-3 sm:p-4"
                  />
                </div>
                <p className="text-xs text-on-surface-variant italic text-center">
                  Technology supports educators by making routine digital and administrative tasks effortless.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 8. SECTION: STAKEHOLDER BENEFIT ECOSYSTEM                                  */}
        {/* ========================================================================= */}
        <section id="stakeholders" className="w-full py-12 sm:py-16 lg:py-20 bg-surface-container-low scroll-mt-20 sm:scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 sm:gap-10 lg:gap-12">
            {/* Header */}
            <div className="max-w-3xl flex flex-col gap-2.5 sm:gap-3">
              <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                COMMUNITY ENGAGEMENT
              </span>
              <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight">
                Who is School For Schools For? <span className="text-[#f48120]">Every Stakeholder</span>
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-on-surface-variant leading-relaxed">
                A school management ecosystem is not valuable only to administrators. Students and parents are active participants in the everyday flow of school life.
              </p>
            </div>

            {/* 4 Stakeholder Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {/* Leader */}
              <div className="p-4 sm:p-5 lg:p-6 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#f48120] border border-orange-200/60 flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5 text-[#f48120]" />
                </div>
                <h3 className="font-title-md text-base sm:text-lg font-bold text-on-surface">For School Leaders</h3>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  Improved operational visibility across campus processes, institutional analytics, and real-time oversight for confident leadership.
                </p>
              </div>

              {/* Admin */}
              <div className="p-4 sm:p-5 lg:p-6 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#f48120] border border-orange-200/60 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5 text-[#f48120]" />
                </div>
                <h3 className="font-title-md text-base sm:text-lg font-bold text-on-surface">For Administrators</h3>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  Friction-free access to attendance, fee collections, bus rosters, and student files without juggling physical registers and spreadsheets.
                </p>
              </div>

              {/* Teachers */}
              <div className="p-4 sm:p-5 lg:p-6 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#f48120] border border-orange-200/60 flex items-center justify-center font-bold">
                  <GraduationCap className="w-5 h-5 text-[#f48120]" />
                </div>
                <h3 className="font-title-md text-base sm:text-lg font-bold text-on-surface">For Teachers</h3>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  Brings frequently used academic functions—timetables, homework distribution, student diaries—into one straightforward interface.
                </p>
              </div>

              {/* Parents & Students */}
              <div className="p-4 sm:p-5 lg:p-6 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#f48120] border border-orange-200/60 flex items-center justify-center font-bold">
                  <Users className="w-5 h-5 text-[#f48120]" />
                </div>
                <h3 className="font-title-md text-base sm:text-lg font-bold text-on-surface">For Parents &amp; Students</h3>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  Clearer access to timetables, homework assignments, transport updates, and notifications through the dedicated mobile app.
                </p>
              </div>
            </div>

            {/* Stakeholder Circle Image */}
            <div className="p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl bg-surface-container-lowest border border-surface-container shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-5 relative w-full aspect-[16/11] rounded-xl sm:rounded-2xl overflow-hidden bg-surface-container-low border border-surface-container max-w-lg mx-auto lg:max-w-none">
                <Image
                  src="/images/blog/blog_img-005.png"
                  alt="School stakeholders collaborating smoothly"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 500px, 450px"
                  className="object-contain p-2 sm:p-3"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col gap-2.5 sm:gap-3">
                <span className="font-label-xs text-xs uppercase tracking-wider text-primary font-bold">
                  THE REAL BENEFIT
                </span>
                <h3 className="font-headline-sm text-lg sm:text-xl font-bold text-on-surface">
                  The Benefit is Not Simply Digitisation. It is a Connection.
                </h3>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  When different stakeholders access the information relevant to them through the same wider ecosystem, communication becomes less fragmented. Schools include people with diverse technical backgrounds—technology therefore needs to adapt to how people naturally communicate.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 9. SECTION: FUTURE-READY SCHOOLS & CRITERIA                                */}
        {/* ========================================================================= */}
        <section id="future-ready" className="w-full py-12 sm:py-16 lg:py-20 bg-surface scroll-mt-20 sm:scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 sm:gap-10 lg:gap-12">
            {/* Header */}
            <div className="max-w-3xl flex flex-col gap-2.5 sm:gap-3">
              <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                FORWARD-LOOKING EDUCATION
              </span>
              <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight">
                What Makes a School <span className="text-[#f48120]">&ldquo;Future-Ready&rdquo;</span>?
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-on-surface-variant leading-relaxed">
                A future-ready school is not necessarily the school with the greatest number of screens, applications, or devices. Technology alone does not make education better.
              </p>
            </div>

            {/* Inset Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                <p>
                  A future-ready school adopts useful technologies without losing sight of what education is ultimately about: <em>students, teachers, learning, and human development.</em>
                </p>
                <p>
                  That requires schools to think beyond short-term digitisation. They need systems that can support evolving expectations, growing amounts of information, and emerging technologies such as artificial intelligence.
                </p>
                <p>
                  School For Schools has signalled a broader commitment in areas such as <strong>Robotics, AI, and STEM</strong>, preparing students for tomorrow&apos;s technological landscape.
                </p>

                {/* Practical Standard Card */}
                <div className="p-4 sm:p-6 rounded-2xl bg-surface-container-lowest border-l-4 border-[#f48120] border border-surface-container shadow-sm">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#f48120] block mb-1">
                    The Evaluative Standard
                  </span>
                  <p className="font-semibold text-on-surface italic text-sm sm:text-base leading-relaxed">
                    &ldquo;Technology should solve problems before it creates new possibilities. That is a useful standard against which any school management system can be evaluated.&rdquo;
                  </p>
                </div>
              </div>

              {/* Right Image */}
              <div className="lg:col-span-5 w-full max-w-lg mx-auto lg:max-w-none p-3 sm:p-4 lg:p-6 rounded-2xl sm:rounded-3xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col gap-3">
                <div className="relative w-full aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-surface-container-low border border-surface-container">
                  <Image
                    src="/images/blog/blog_img-006.png"
                    alt="Future-Ready School Architecture"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 500px, 450px"
                    className="object-contain p-3 sm:p-4"
                  />
                </div>
                <p className="text-xs text-on-surface-variant italic text-center">
                  Comprehensive digital school architecture supporting long-term institutional evolution.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 10. SECTION: TRADITIONAL ERP VS SCHOOLSOS COMPARISON MATRIX               */}
        {/* ========================================================================= */}
        <section
          id="comparison"
          className="w-full py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-stone-50/70 via-white to-stone-50/40 border-y border-surface-container scroll-mt-20 sm:scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 sm:gap-10 lg:gap-12">
            {/* Header */}
            <div className="text-center flex flex-col items-center gap-2.5 max-w-3xl mx-auto">
              <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight">
                SchoolsOS vs <span className="text-[#f48120]">Traditional Administration</span>
              </h2>
              <p className="font-body-md text-xs sm:text-sm md:text-base text-on-surface-variant leading-relaxed max-w-2xl">
                Traditional administration often leads to a digital version of fragmentation. Here is how SchoolsOS transforms disconnected campus routines into a unified, intelligent workflow:
              </p>
            </div>

            {/* Side-by-Side Comparison Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
              {/* Left Column: Traditional Administration */}
              <div className="p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl bg-white border border-rose-200/80 shadow-xs flex flex-col justify-between gap-5 sm:gap-6">
                <div>
                  <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-rose-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200/80 flex items-center justify-center font-bold shadow-2xs">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-title-md text-base sm:text-lg font-bold text-gray-900">
                          Traditional Administration
                        </h3>
                        <p className="text-xs text-rose-600 font-medium">Siloed tools &amp; manual paperwork</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 font-semibold border border-rose-200">
                      Legacy Setup
                    </span>
                  </div>

                  <div className="space-y-3 sm:space-y-3.5 pt-4 sm:pt-5">
                    {COMPARISON_PILLARS.map((col, idx) => (
                      <div
                        key={idx}
                        className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-rose-50/40 border border-rose-100 flex items-start gap-3"
                      >
                        <div className="w-6 h-6 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                          <XCircle className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2 mb-0.5">
                            <h4 className="text-xs sm:text-sm font-bold text-gray-900">
                              {col.traditional.title}
                            </h4>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-rose-600 border border-rose-200 shrink-0">
                              {col.category}
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 leading-relaxed">
                            {col.traditional.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-rose-100 text-xs text-rose-700 font-medium flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                  <span>High friction, data duplication, and delayed communications</span>
                </div>
              </div>

              {/* Right Column: SchoolsOS Connected Ecosystem */}
              <div className="p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl bg-white border-2 border-[#f48120]/60 shadow-lg flex flex-col justify-between gap-5 sm:gap-6 relative overflow-hidden">
                <div>
                  <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-orange-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#f48120] to-[#e07212] text-white flex items-center justify-center font-bold shadow-xs">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-title-md text-base sm:text-lg font-bold text-gray-900">
                          SchoolsOS Connected Ecosystem
                        </h3>
                        <p className="text-xs text-[#f48120] font-bold">Unified AI-powered architecture</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-orange-50 text-[#f48120] font-bold border border-orange-200">
                      Connected Standard
                    </span>
                  </div>

                  <div className="space-y-3 sm:space-y-3.5 pt-4 sm:pt-5">
                    {COMPARISON_PILLARS.map((col, idx) => (
                      <div
                        key={idx}
                        className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-orange-50/40 border border-orange-200/70 flex items-start gap-3 hover:bg-orange-50/70 transition-colors"
                      >
                        <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2 mb-0.5">
                            <h4 className="text-xs sm:text-sm font-bold text-gray-900">
                              {col.schoolsOS.title}
                            </h4>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-[#f48120] border border-orange-200 font-semibold shrink-0">
                              {col.category}
                            </span>
                          </div>
                          <p className="text-xs text-gray-700 leading-relaxed">
                            {col.schoolsOS.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-orange-100 text-xs text-emerald-700 font-medium flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span>Real-time database sync, AI retrieval, and zero paperwork overhead</span>
                </div>
              </div>
            </div>

            {/* Bottom Key Takeaway Callout Banner */}
            <div className="p-4 sm:p-5 lg:p-6 rounded-2xl bg-white border border-surface-container shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#f48120] flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-on-surface">
                    The Measurable Institutional Impact
                  </h4>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    SchoolsOS consolidates 5+ disconnected tools, saving teachers and office staff an average of 4–6 administrative hours weekly.
                  </p>
                </div>
              </div>
              <Link
                href="/SchoolsOS"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#f48120] text-white text-xs font-bold hover:bg-[#e07212] transition-colors shrink-0 shadow-xs"
              >
                <span>Explore Architecture</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 11. SECTION: FREQUENTLY ASKED QUESTIONS (FAQ ACCORDION)                   */}
        {/* ========================================================================= */}
        <section id="faqs" className="w-full py-12 sm:py-16 lg:py-20 bg-surface border-t border-surface-container scroll-mt-20 sm:scroll-mt-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 sm:gap-10">
            {/* Header */}
            <div className="text-center flex flex-col items-center gap-2 max-w-2xl mx-auto">
              <span className="px-3 py-1 rounded-full bg-primary-fixed/40 text-primary font-label-xs text-xs font-bold uppercase tracking-wider">
                FREQUENTLY ASKED QUESTIONS
              </span>
              <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl font-extrabold text-on-surface tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>

            {/* Accordion List */}
            <div className="flex flex-col gap-3 sm:gap-4">
              {FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index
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
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="w-full p-4 sm:p-5 lg:p-6 text-left flex items-center justify-between gap-3 sm:gap-4 transition-colors cursor-pointer"
                    >
                      <h3 className="font-title-md text-sm sm:text-base font-bold text-on-surface pr-2">
                        {faq.q}
                      </h3>
                      <div
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? "bg-primary-fixed text-primary rotate-180"
                            : "bg-surface-container text-on-surface-variant"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-4 sm:px-6 sm:pb-6 pt-0 border-t border-surface-container-low/60 mt-1">
                        <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed pt-3 sm:pt-4">
                          {faq.a}
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 12. SECTION: EXPLORE RELATED TOPICS & ECOSYSTEM SOLUTIONS                  */}
        {/* ========================================================================= */}
        <section className="w-full py-12 sm:py-16 lg:py-20 bg-surface-container-low/70 border-t border-surface-container">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 sm:gap-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-surface-container pb-5 sm:pb-6">
              <div>
                <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl font-extrabold text-on-surface tracking-tight">
                  Explore Related Topics &amp; Solutions
                </h2>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-1.5 max-w-2xl leading-relaxed">
                  Deep dive into core education technologies, artificial intelligence architectures, and school management paradigms referenced in this guide.
                </p>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f48120] hover:underline shrink-0"
              >
                <span>View All Articles</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Categorized Topic Clusters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {TOPIC_CATEGORIES.map((cat, cIdx) => (
                <div
                  key={cIdx}
                  className="p-4 sm:p-5 lg:p-6 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-xs flex flex-col justify-between gap-4 sm:gap-5 hover:border-[#f48120]/30 transition-colors"
                >
                  <div className="space-y-3">
                    <h3 className="font-title-md text-sm sm:text-base font-bold text-on-surface flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#f48120]" />
                      {cat.category}
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {cat.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1.5 sm:pt-2">
                      {cat.topics.map((t, tIdx) => (
                        <Link
                          key={tIdx}
                          href={t.href}
                          className="inline-flex items-center px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl text-xs font-medium bg-surface-container-low/60 text-on-surface border border-surface-container hover:border-[#f48120] hover:text-[#f48120] transition-colors shadow-2xs"
                        >
                          {t.name}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-surface-container/70">
                    <Link
                      href={cat.actionHref}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f48120] hover:underline"
                    >
                      <span>{cat.actionLabel}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Ecosystem Action Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 pt-1 sm:pt-2">
              <Link
                href="/SchoolsOS"
                className="group p-4 sm:p-5 rounded-2xl bg-surface-container-lowest border border-surface-container hover:border-[#f48120]/40 transition-all shadow-xs flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#f48120] tracking-wider">
                    Core Platform
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-on-surface group-hover:text-[#f48120] transition-colors mt-1">
                    SchoolsOS Management ERP
                  </h4>
                  <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                    Unify attendance, timetables, bus logistics, and fees in one cloud ecosystem.
                  </p>
                </div>
                <div className="inline-flex items-center gap-1 text-xs font-bold text-primary group-hover:text-[#f48120]">
                  <span>Discover SchoolsOS</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>

              <Link
                href="/robotics-ai-stem"
                className="group p-4 sm:p-5 rounded-2xl bg-surface-container-lowest border border-surface-container hover:border-[#f48120]/40 transition-all shadow-xs flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#f48120] tracking-wider">
                    Future-Ready Curriculum
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-on-surface group-hover:text-[#f48120] transition-colors mt-1">
                    Robotics, AI &amp; STEM Labs
                  </h4>
                  <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                    Turnkey lab setups, hands-on hardware kits, and certified trainers.
                  </p>
                </div>
                <div className="inline-flex items-center gap-1 text-xs font-bold text-primary group-hover:text-[#f48120]">
                  <span>Explore STEM Labs</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>

              <Link
                href="/contact"
                className="group p-4 sm:p-5 rounded-2xl bg-surface-container-lowest border border-surface-container hover:border-[#f48120]/40 transition-all shadow-xs flex flex-col justify-between gap-3 sm:col-span-2 lg:col-span-1"
              >
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#f48120] tracking-wider">
                    Institutional Consultation
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-on-surface group-hover:text-[#f48120] transition-colors mt-1">
                    Request Live Campus Demo
                  </h4>
                  <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                    Schedule a tailored demonstration with an education technology specialist.
                  </p>
                </div>
                <div className="inline-flex items-center gap-1 text-xs font-bold text-primary group-hover:text-[#f48120]">
                  <span>Book Free Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 13. SECTION: ABOUT AUTHOR & SFS PLATFORM CARD                              */}
        {/* ========================================================================= */}
        <section className="w-full py-12 sm:py-16 lg:py-20 bg-surface border-t border-surface-container">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#f48120] text-white flex items-center justify-center font-bold text-lg sm:text-xl shrink-0 shadow-md">
                SFS
              </div>
              <div className="space-y-2 text-center sm:text-left">
                <h3 className="font-headline-sm text-base sm:text-lg font-bold text-on-surface">
                  About School For Schools
                </h3>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  School For Schools combines education domain expertise with cutting-edge artificial intelligence. Through SchoolsOS and conversational technology like SOFISTO, we build reliable, future-ready digital platforms that empower schools, administrators, teachers, parents, and students.
                </p>
                <div className="pt-2 sm:pt-3 flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4">
                  <Link
                    href="/SchoolsOS"
                    className="text-xs font-bold text-[#f48120] hover:underline flex items-center gap-1"
                  >
                    <span>Explore SchoolsOS Platform</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <span className="text-surface-container hidden sm:inline">•</span>
                  <Link
                    href="/about-us"
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    About Company
                  </Link>
                  <span className="text-surface-container hidden sm:inline">•</span>
                  <Link
                    href="/contact"
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    Contact Team
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Discreet Floating Table of Contents for seamless reading navigation */}
      <AnimatePresence>
        {showFloatingToc && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40"
          >
            <div className="relative">
              {/* Popover Menu */}
              {isTocOpen && (
                <div className="absolute bottom-12 sm:bottom-14 left-0 w-[calc(100vw-2rem)] sm:w-96 max-w-[380px] p-3.5 sm:p-4 rounded-2xl bg-white border border-surface-container shadow-2xl flex flex-col gap-2 max-h-[70vh] overflow-y-auto">
                  <div className="flex items-center justify-between pb-2 border-b border-surface-container">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#f48120]" />
                      Table of Contents
                    </span>
                    <button
                      onClick={() => setIsTocOpen(false)}
                      className="text-on-surface-variant hover:text-on-surface p-1 rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer"
                      aria-label="Close Table of Contents"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="space-y-1 pt-1">
                    {TABLE_OF_CONTENTS.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className={`w-full text-left p-2.5 rounded-xl text-xs font-medium transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                          activeNav === item.id
                            ? "bg-orange-50 text-[#f48120] font-bold"
                            : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-gray-400">
                            {item.num}
                          </span>
                          <span className="line-clamp-1">{item.label}</span>
                        </div>
                        {activeNav === item.id && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#f48120]" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Floating Pill Toggle Button */}
              <button
                onClick={() => setIsTocOpen(!isTocOpen)}
                className="inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-surface-container text-xs font-bold text-on-surface shadow-lg hover:border-[#f48120]/60 hover:text-[#f48120] transition-all cursor-pointer"
                aria-label="Toggle Table of Contents"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#f48120]" />
                <span>Contents</span>
                <ChevronUp className={`w-3.5 h-3.5 text-on-surface-variant transition-transform ${isTocOpen ? "rotate-180" : ""}`} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Demo Lead Capture Section */}
      <ErpGetDemoSection />

      {/* Global Footer */}
      <Footer />
    </div>
  )
}
