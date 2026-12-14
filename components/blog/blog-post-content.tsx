"use client"

import React, { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  XCircle,
  Sparkles,
  Users,
  ShieldCheck,
  Building2,
  GraduationCap,
  HeartHandshake,
  Zap,
  X,
} from "lucide-react"
import ErpGetDemoSection from "@/components/new-home/erp-get-demo-section"
import Footer from "@/components/new-home/footer"
import BlogLeftSidebar from "@/components/blog/blog-left-sidebar"
import BlogSearchModal from "@/components/blog/blog-search-modal"
import BlogAskAiWidget from "@/components/blog/blog-ask-ai-widget"
import BlogPostLaterSections from "@/components/blog/blog-post-later-sections"

import { CORE_PILLARS, HERO_CHAPTER_CARDS, TABLE_OF_CONTENTS } from "@/components/blog/blog-post-content-data"

export default function BlogPostContent() {
  const [activeNav, setActiveNav] = useState<string>("overview")
  const [showFloatingToc, setShowFloatingToc] = useState(false)
  const [isTocOpen, setIsTocOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)
  const [isFooterVisible, setIsFooterVisible] = useState(false)
  const footerContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setIsSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  // Scroll tracking: updates Active Chapter (ScrollSpy) + detects Footer proximity
  useEffect(() => {
    const handleScrollAndPosition = () => {
      const scrollPos = window.scrollY
      setShowFloatingToc(scrollPos > 450)

      // 1. Chapter Scroll Spy
      if (scrollPos < 250) {
        setActiveNav("overview")
      } else {
        const targetPos = scrollPos + 180
        for (let i = TABLE_OF_CONTENTS.length - 1; i >= 0; i--) {
          const sec = document.getElementById(TABLE_OF_CONTENTS[i].id)
          if (sec && sec.offsetTop <= targetPos) {
            setActiveNav(TABLE_OF_CONTENTS[i].id)
            break
          }
        }
      }

      // 2. High-precision Footer detection
      // When the top of footerContainerRef is within or entering the viewport
      if (footerContainerRef.current) {
        const rect = footerContainerRef.current.getBoundingClientRect()
        const footerReached = rect.top <= window.innerHeight
        setIsFooterVisible(footerReached)
      }
    }

    window.addEventListener("scroll", handleScrollAndPosition, { passive: true })
    window.addEventListener("resize", handleScrollAndPosition, { passive: true })
    handleScrollAndPosition()

    // IntersectionObserver as backup detection
    let observer: IntersectionObserver | null = null
    if (footerContainerRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          if (entry) {
            const rect = entry.boundingClientRect
            setIsFooterVisible(entry.isIntersecting || rect.top <= window.innerHeight)
          }
        },
        {
          root: null,
          threshold: [0, 0.05, 0.2],
        }
      )
      observer.observe(footerContainerRef.current)
    }

    return () => {
      window.removeEventListener("scroll", handleScrollAndPosition)
      window.removeEventListener("resize", handleScrollAndPosition)
      observer?.disconnect()
    }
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
    <div className="min-h-screen bg-background text-on-surface font-sans selection:bg-[#F48120]/15 selection:text-[#F48120] pt-16">
      {/* ========================================================================= */}
      {/* Documentation Hub Section (Sticky Left Sidebar + Center Documentation)     */}
      {/* ========================================================================= */}
      <div className="flex w-full relative">
        {/* Left Sidebar (Sticky during reading, hides at footer) */}
        <BlogLeftSidebar
          activeId={activeNav}
          onSelectSection={scrollToSection}
          isFooterVisible={isFooterVisible}
        />

        {/* Center Content Area */}
        <main className="flex-1 min-w-0 lg:pl-64 xl:pl-72">
          {/* ========================================================================= */}
          {/* 1. HERO SECTION & COMMANDBAR-STYLE 6-CARD GRID                            */}
          {/* ========================================================================= */}
          <section
            id="overview"
            className="relative w-full overflow-hidden bg-[#FAFAFA] pt-8 sm:pt-10 md:pt-12 pb-12 sm:pb-16 lg:pb-20 border-b border-neutral-200/80"
          >
            {/* Primary Brand Orange Geometric Background Frame Lines */}
            <svg
              className="absolute top-0 right-0 w-full h-full pointer-events-none select-none -z-0"
              viewBox="0 0 1000 650"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="520" y="30" width="280" height="210" rx="28" stroke="#f48120" strokeWidth="1.5" strokeDasharray="6 6" strokeOpacity="0.3" />
              <rect x="640" y="90" width="260" height="190" rx="24" stroke="#f48120" strokeWidth="1.5" strokeOpacity="0.45" />
              <rect x="440" y="150" width="240" height="170" rx="22" stroke="#f48120" strokeWidth="1.5" strokeOpacity="0.25" />
              <rect x="700" y="220" width="260" height="190" rx="24" stroke="#f48120" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.35" />
            </svg>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10 flex flex-col">
              {/* Category Tag matching CommandBar */}
              <div className="mb-2">
                <span className="text-[#f48120] font-semibold text-xs sm:text-sm tracking-wide">
                  Documentation
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-neutral-900 tracking-tight leading-tight mb-2.5">
                All about School For Schools
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base md:text-[17px] text-neutral-500 font-normal leading-relaxed max-w-2xl">
                Learn how SchoolsOS connects everyday school operations, empowers educators, and brings conversational AI into education.
              </p>

              {/* Meta & Share Row */}
              <div className="flex flex-wrap items-center gap-3 pt-4 mt-2 border-t border-neutral-200/60 text-xs text-neutral-400 font-medium">
                <span className="text-neutral-700 font-semibold">School For Schools Team</span>
                <span>&bull;</span>
                <span>9 min read</span>
                <span>&bull;</span>
                <span>Updated October 2024</span>
                <span className="hidden sm:inline">&bull;</span>
                <button
                  onClick={copyUrlToClipboard}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-neutral-200 bg-white text-neutral-600 hover:text-[#f48120] hover:border-[#f48120]/40 transition-colors cursor-pointer"
                  aria-label="Copy link"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600 font-bold">Link Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-neutral-400" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>

              {/* ========================================================================= */}
              {/* CommandBar-Style 6-Card Grid (3 cols x 2 rows)                             */}
              {/* ========================================================================= */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mt-8 sm:mt-10">
                {HERO_CHAPTER_CARDS.map((card) => {
                  const Icon = card.icon
                  return (
                    <button
                      key={card.id}
                      onClick={() => scrollToSection(card.id)}
                      className="group text-left w-full bg-white rounded-2xl border border-neutral-200/80 hover:border-neutral-300 p-5 sm:p-6 lg:p-7 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col justify-between"
                      aria-label={`Explore chapter: ${card.title}`}
                    >
                      <div>
                        {/* Clean Stroke Icon */}
                        <div className="text-neutral-400 group-hover:text-[#f48120] transition-colors">
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.6]" />
                        </div>

                        {/* Card Title */}
                        <h2 className="text-[15px] sm:text-[17px] font-semibold text-neutral-900 mt-4 sm:mt-5 mb-2 group-hover:text-[#f48120] transition-colors tracking-tight">
                          {card.title}
                        </h2>

                        {/* Card Description */}
                        <p className="text-[13px] sm:text-sm text-neutral-500 leading-relaxed font-normal">
                          {card.description}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>


            </div>
          </section>

          {/* ========================================================================= */}
          {/* 2. SECTION: STRATEGIC VISION & WHAT IS SCHOOL FOR SCHOOLS                  */}
          {/* ========================================================================= */}
          <section id="core-vision" className="relative w-full py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-surface via-surface-container-lowest to-surface overflow-hidden scroll-mt-20 sm:scroll-mt-24">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#f48120]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8 sm:gap-10 lg:gap-12">
              <div className="max-w-3xl flex flex-col gap-2.5 sm:gap-3">
                <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                  STRATEGIC VISION
                </span>
                <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight leading-[1.2]">
                  Building Smarter, More Connected and <span className="text-[#f48120]">Future-Ready Schools</span>
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-on-surface-variant leading-relaxed font-normal">
                  Running a school involves far more than delivering lessons in a classroom. Every day, school leaders, administrators and teachers manage attendance, timetables, student information, academic progress, communication, transport and countless other activities that keep the institution moving.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5 text-on-surface-variant leading-relaxed text-sm sm:text-base">
                  <p>
                    When these processes are spread across paperwork, spreadsheets and disconnected systems, even simple tasks can become unnecessarily time-consuming.
                  </p>
                  <p>
                    <strong className="font-bold text-on-surface">School For Schools</strong> is an education technology company focused on helping schools bring technology and learning together. Through <strong className="font-bold text-on-surface">SchoolsOS</strong>, its school management ecosystem, School For Schools aims to make everyday school operations simpler, more connected and easier for administrators, teachers, students and parents to navigate.
                  </p>

                  {/* Editorial Pull Quote - Exact text from Doc */}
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
                    School For Schools is built around the evolving needs of modern schools. Education is changing quickly. Parents expect timely information, teachers are balancing classroom responsibilities with administrative work, and school leaders need easier access to reliable information while students grow up in an increasingly digital and AI-driven world.
                  </p>
                  <p>
                    Its broader vision is reflected in its message of allowing technology and learning to evolve <em className="italic text-on-surface font-medium">hand in hand</em>, positioning technology as something that works alongside education rather than distract from it. A major part of that approach is SchoolsOS, which brings commonly used school functions into a connected digital environment.
                  </p>
                </div>

                {/* Right Architectural Visual Card */}
                <div className="lg:col-span-5 flex flex-col gap-3 w-full max-w-lg mx-auto lg:max-w-none">
                  <div className="relative rounded-2xl sm:rounded-3xl bg-surface-container-lowest border border-surface-container shadow-md p-3 sm:p-4 flex flex-col gap-3">
                    <div className="relative w-full aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-gradient-to-b from-surface-container-low/80 to-surface-container-low border border-surface-container/60 group">
                      <Image
                        src="/images/blog/blog_img-001.png"
                        alt="SchoolsOS Connected School Management Ecosystem"
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 500px, 450px"
                        className="object-contain p-3 sm:p-4 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-1 text-xs px-1 text-on-surface-variant">
                      <span className="font-semibold text-primary">SchoolsOS Digital Ecosystem</span>
                      <span className="italic text-[11px] text-on-surface-variant/80">Classroom • Administration • Transport • Mobile</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chapter Pagination Footer */}
              <div className="pt-6 border-t border-neutral-200/80 flex items-center justify-between">
                <span className="text-xs font-mono text-neutral-400">Chapter 01 &bull; Strategic Vision</span>
                <button
                  type="button"
                  onClick={() => scrollToSection("morning-challenge")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f48120] hover:underline cursor-pointer group"
                >
                  <span>Next: Connected Technology</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 3. SECTION: THE MORNING CHALLENGE & WHY CONNECTED TECH                     */}
          {/* ========================================================================= */}
          <section id="morning-challenge" className="w-full py-12 sm:py-16 lg:py-20 bg-surface-container-low scroll-mt-20 sm:scroll-mt-24">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8 sm:gap-10 lg:gap-12">
              <div className="max-w-3xl flex flex-col gap-2.5 sm:gap-3">
                <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                  OPERATIONAL REALITY
                </span>
                <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight">
                  Why Do Modern Schools Need <span className="text-[#f48120]">Connected Technology</span>?
                </h2>
                <p className="font-body-lg text-sm sm:text-base md:text-lg text-on-surface-variant leading-relaxed">
                  Digital transformation in education is not simply about replacing registers with screens. The more important question is whether technology can make the school day easier.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {/* Card 1: Disconnected */}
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
                      Consider a typical school morning. Teachers may need to record attendance, check their timetable, communicate an update, review assignments and access information about students. Administrators may simultaneously be monitoring attendance, coordinating transport, reviewing academic information or responding to queries.
                    </p>
                    <p>
                      When different processes live in separate places, staff spend valuable time finding information instead of acting on it.
                    </p>
                  </div>

                  <ul className="text-xs space-y-2 text-on-surface-variant pt-3 border-t border-surface-container mt-auto">
                    <li className="flex items-center gap-2 text-red-600">
                      <span>✕</span> Repeatedly moving between registers, files and disconnected apps
                    </li>
                    <li className="flex items-center gap-2 text-red-600">
                      <span>✕</span> Finding information instead of acting on it
                    </li>
                    <li className="flex items-center gap-2 text-red-600">
                      <span>✕</span> Unnecessarily time-consuming routine tasks
                    </li>
                  </ul>
                </div>

                {/* Card 2: Connected */}
                <div className="p-4 sm:p-6 lg:p-8 rounded-2xl bg-surface-container-lowest border-2 border-[#f48120]/30 shadow-md flex flex-col gap-4 sm:gap-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-28 h-28 bg-[#f48120]/10 rounded-bl-full pointer-events-none" />

                  <div className="flex items-center gap-3 border-b border-surface-container pb-3 sm:pb-4">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#f48120] text-white flex items-center justify-center font-bold shadow-xs shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-title-md text-base sm:text-lg font-bold text-on-surface">
                        What is SchoolsOS?
                      </h3>
                      <p className="text-xs text-[#f48120] font-semibold">Unified school management platform</p>
                    </div>
                  </div>

                  <div className="space-y-3 font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    <p>
                      SchoolsOS is designed to connect important academic and administrative activities within a unified system, bringing students, parents and teachers together on a single platform.
                    </p>
                    <p>
                      Attendance should not exist in isolation from student information. Timetables should be readily available to the people who need them. Information should move efficiently between the different parts of the school ecosystem.
                    </p>
                  </div>

                  <ul className="text-xs space-y-2 text-on-surface-variant pt-3 border-t border-surface-container mt-auto">
                    <li className="flex items-center gap-2 text-emerald-600 font-medium">
                      <Check className="w-3.5 h-3.5" /> Access to attendance, timetables, homework &amp; transport
                    </li>
                    <li className="flex items-center gap-2 text-emerald-600 font-medium">
                      <Check className="w-3.5 h-3.5" /> Technology designed around actual everyday workflows
                    </li>
                    <li className="flex items-center gap-2 text-emerald-600 font-medium">
                      <Check className="w-3.5 h-3.5" /> Important school information easily accessible in one place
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
                    CONNECTED EXPERIENCE
                  </span>
                  <h3 className="font-headline-sm text-lg sm:text-xl font-bold text-on-surface">
                    Reducing Friction Across the Entire School Day
                  </h3>
                  <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    A connected school management system helps reduce friction. Rather than expecting staff to move between registers, files and disconnected applications, a well-designed digital ecosystem makes important school information easier to access from one place. That is the problem SchoolsOS is designed to address.
                  </p>
                </div>
              </div>

              {/* Chapter Pagination Footer */}
              <div className="pt-6 border-t border-neutral-200/80 flex items-center justify-between">
                <span className="text-xs font-mono text-neutral-400">Chapter 02 &bull; Connected Tech</span>
                <button
                  type="button"
                  onClick={() => scrollToSection("core-pillars")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f48120] hover:underline cursor-pointer group"
                >
                  <span>Next: Everyday Management (6 Pillars)</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 4. SECTION: 6 CORE EVERYDAY MANAGEMENT PILLARS                             */}
          {/* ========================================================================= */}
          <section id="core-pillars" className="w-full py-12 sm:py-16 lg:py-20 bg-surface scroll-mt-20 sm:scroll-mt-24">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8 sm:gap-10 lg:gap-12">
              <div className="max-w-3xl flex flex-col gap-2.5 sm:gap-3">
                <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                  PRACTICAL FUNCTIONS
                </span>
                <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight leading-tight">
                  How Can SchoolsOS Simplify{" "}
                  <span className="text-[#f48120] inline-block">Everyday School Management?</span>
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-on-surface-variant leading-relaxed max-w-3xl">
                  Good education technology should not require teachers to become technology experts. It should feel intuitive enough to become part of the normal school day. SchoolsOS supports this approach by bringing several frequently used school functions into a digital environment:
                </p>
              </div>

              {/* 6 Feature Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
                {CORE_PILLARS.map((pillar, idx) => {
                  const IconComp = pillar.icon
                  return (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 lg:p-6 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm hover:shadow-md hover:border-[#f48120]/50 transition-all flex flex-col justify-between group"
                    >
                      <div className="flex flex-col">
                        <div className="flex items-center justify-between mb-3.5 sm:mb-4">
                          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-orange-50 text-[#f48120] border border-orange-200/60 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <IconComp className="w-5 h-5 text-[#f48120]" />
                          </div>
                          <span className="text-[10px] uppercase font-bold tracking-wider text-on-surface-variant px-2.5 py-1 rounded-full bg-surface-container border border-surface-container/60">
                            {pillar.category}
                          </span>
                        </div>

                        <h3 className="font-title-md text-base sm:text-lg font-bold text-on-surface group-hover:text-[#f48120] transition-colors mb-2">
                          {pillar.title}
                        </h3>

                        <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed min-h-0 sm:min-h-[5.5rem] mb-4">
                          {pillar.description}
                        </p>
                      </div>

                      <div className="pt-3.5 border-t border-surface-container space-y-2 mt-auto">
                        {pillar.points.map((pt, pIdx) => (
                          <div key={pIdx} className="flex items-center gap-2 text-xs text-on-surface font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#f48120] shrink-0" />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Chapter Pagination Footer */}
              <div className="pt-6 border-t border-neutral-200/80 flex items-center justify-between">
                <span className="text-xs font-mono text-neutral-400">Section 03 &bull; Everyday Management</span>
                <button
                  type="button"
                  onClick={() => scrollToSection("sofisto-ai")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f48120] hover:underline cursor-pointer group"
                >
                  <span>Next: Meet SOFISTO AI</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 5. SECTION: SOFISTO CONVERSATIONAL AI                                      */}
          {/* ========================================================================= */}
          <section id="sofisto-ai" className="w-full py-12 sm:py-16 lg:py-20 bg-surface-container-low border-y border-surface-container scroll-mt-20 sm:scroll-mt-24">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8 sm:gap-10 lg:gap-12">
              <div className="max-w-3xl flex flex-col gap-2.5 sm:gap-3">
                <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                  CONVERSATIONAL INTELLIGENCE
                </span>
                <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight leading-tight">
                  How is AI Used in SchoolsOS? Meet <span className="text-[#f48120]">SOFISTO</span>
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-on-surface-variant leading-relaxed">
                  One of the more distinctive aspects of SchoolsOS is the integration of artificial intelligence into everyday information access.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-5 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  <p>
                    SchoolsOS includes <strong>SOFISTO</strong>, a built-in AI chatbot designed to help teachers and administrators find school information more quickly. Users can ask SOFISTO questions in plain English instead of searching through multiple screens.
                  </p>
                  <p>
                    The platform identifies student details, timetables, attendance summaries, exam marks and transport information as examples of information the chatbot can help users access.
                  </p>

                  {/* Pull Quote from Doc */}
                  <div className="p-4 sm:p-6 rounded-2xl bg-orange-50/50 border-l-4 border-[#f48120] border-y border-r border-orange-200/60 shadow-xs">
                    <p className="font-medium text-on-surface italic text-sm sm:text-base leading-relaxed">
                      &ldquo;Instead of thinking about where the information is stored, the user can focus on what they want to know. That is one practical way AI can become useful in school administration.&rdquo;
                    </p>
                    <span className="text-xs font-bold text-[#f48120] uppercase tracking-wider block mt-2.5">
                      &mdash; School For Schools AI Philosophy
                    </span>
                  </div>

                  <p>
                    AI in a school management system should not exist merely because artificial intelligence is popular. Its value depends on whether it can remove unnecessary steps from genuine tasks.
                  </p>
                  <p>
                    For school technology, this conversational approach is particularly meaningful because not every member of staff has the same level of technical confidence. A system that understands natural questions reduces steps without requiring complex software training.
                  </p>

                  {/* 3 Real Principles */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-surface-container-lowest border border-surface-container shadow-2xs">
                      <h4 className="font-title-sm text-xs font-bold text-on-surface mb-1 text-[#f48120]">
                        Plain English
                      </h4>
                      <p className="text-[11px] text-on-surface-variant leading-relaxed">
                        Ask questions directly without opening or searching multiple screens.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-surface-container-lowest border border-surface-container shadow-2xs">
                      <h4 className="font-title-sm text-xs font-bold text-on-surface mb-1 text-[#f48120]">
                        Real Tasks
                      </h4>
                      <p className="text-[11px] text-on-surface-variant leading-relaxed">
                        Supports daily queries across attendance, timetables, marks and transport.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-surface-container-lowest border border-surface-container shadow-2xs">
                      <h4 className="font-title-sm text-xs font-bold text-on-surface mb-1 text-[#f48120]">
                        Ease of Use
                      </h4>
                      <p className="text-[11px] text-on-surface-variant leading-relaxed">
                        Makes technology easier to use rather than making the job more complicated.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column Showcase */}
                <div className="lg:col-span-6 flex flex-col gap-3 w-full max-w-lg mx-auto lg:max-w-none">
                  <div className="p-3 sm:p-4 rounded-2xl sm:rounded-3xl bg-surface-container-lowest border border-surface-container shadow-md flex flex-col gap-3">
                    <div className="relative w-full aspect-[16/10] sm:aspect-[3/2] rounded-xl sm:rounded-2xl overflow-hidden bg-surface-container-low border border-surface-container/80 shadow-xs">
                      <Image
                        src="/images/blog/blog_img-003.png"
                        alt="SOFISTO AI chatbot in SchoolsOS"
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 500px, 600px"
                        className="object-cover"
                        priority
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between text-xs px-1 gap-1 text-on-surface-variant">
                      <span className="font-semibold text-primary">SOFISTO Conversational AI</span>
                      <span className="italic text-[11px] text-on-surface-variant/80">Attendance • Timetables • Marks • Transport</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chapter Pagination Footer */}
              <div className="pt-6 border-t border-neutral-200/80 flex items-center justify-between">
                <span className="text-xs font-mono text-neutral-400">Section 04 &bull; SOFISTO AI</span>
                <button
                  type="button"
                  onClick={() => scrollToSection("teacher-support")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f48120] hover:underline cursor-pointer group"
                >
                  <span>Next: Supporting Educators</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 6. SECTION: SUPPORTING TEACHERS & ADMINS                                   */}
          {/* ========================================================================= */}
          <section id="teacher-support" className="w-full py-12 sm:py-16 lg:py-20 bg-surface scroll-mt-20 sm:scroll-mt-24">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8 sm:gap-10 lg:gap-12">
              <div className="max-w-3xl flex flex-col gap-2.5 sm:gap-3">
                <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                  HUMAN-CENTRIC PHILOSOPHY
                </span>
                <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight">
                  Empowering Administrators and <span className="text-[#f48120]">Supporting Teachers</span>
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-on-surface-variant leading-relaxed">
                  Alongside teaching, lesson preparation and student support, teachers regularly interact with attendance records, timetables, assignments, marks, reports, messages and other administrative information.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-5 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  <p>
                    Technology should reduce the effort involved in these activities. When frequently used information and functions are accessible through one system, teachers can spend less time moving between different processes.
                  </p>
                  <p>
                    Administration is essential to the functioning of a school, but administrative complexity can consume significant time. AI-assisted access takes friction out of finding information, allowing people to concentrate on decisions, communication and responsibilities that require human judgement.
                  </p>

                  {/* Core Philosophy Card from Doc */}
                  <div className="p-4 sm:p-6 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm space-y-2">
                    <h3 className="font-title-md text-base sm:text-lg font-bold text-on-surface flex items-center gap-2">
                      <HeartHandshake className="w-5 h-5 text-[#f48120] shrink-0" />
                      <span>Technology Supports Strengths, It Does Not Replace Them</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      The goal is not to automate the role of a teacher. Teaching depends on judgement, empathy, subject expertise and human relationships. Technology is most useful when it supports those strengths by making routine digital and administrative tasks easier to manage.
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
                    Technology is most useful when it supports educators by making routine administrative tasks effortless.
                  </p>
                </div>
              </div>

              {/* Chapter Pagination Footer */}
              <div className="pt-6 border-t border-neutral-200/80 flex items-center justify-between">
                <span className="text-xs font-mono text-neutral-400">Section 05 &bull; Educator Support</span>
                <button
                  type="button"
                  onClick={() => scrollToSection("stakeholders")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f48120] hover:underline cursor-pointer group"
                >
                  <span>Next: Stakeholder Ecosystem</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 7. SECTION: STAKEHOLDER BENEFIT ECOSYSTEM                                  */}
          {/* ========================================================================= */}
          <BlogPostLaterSections
            scrollToSection={scrollToSection}
            openFaqIndex={openFaqIndex}
            onFaqToggle={setOpenFaqIndex}
          />

        </main>
      </div>

      {/* ========================================================================= */}
      {/* Full-Width Footer & Demo Section (Occupies 100% of Screen Width)          */}
      {/* ========================================================================= */}
      <div ref={footerContainerRef} className="w-full relative z-30">
        {/* Demo Lead Capture Section */}
        <ErpGetDemoSection />

        {/* Global Footer */}
        <Footer />
      </div>

      {/* Floating Table of Contents for seamless reading navigation (mobile only, hides at footer) */}
      <AnimatePresence>
        {showFloatingToc && !isFooterVisible && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 lg:hidden"
          >
            <div className="relative">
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
                        className={`w-full text-left p-2.5 rounded-xl text-xs font-medium transition-colors flex items-center justify-between gap-2 cursor-pointer ${activeNav === item.id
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

      {/* Interactive ⌘K Command Palette Search Modal */}
      <BlogSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelect={scrollToSection}
      />

      {/* Floating CommandBar-style "Ask AI" SOFISTO Assistant */}
      <BlogAskAiWidget />
    </div>
  )
}
