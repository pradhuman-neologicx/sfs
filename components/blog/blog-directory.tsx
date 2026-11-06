"use client"

import React, { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  BookOpen,
  Clock,
  ArrowRight,
  Sparkles,
  LayoutDashboard,
  Building2,
  HelpCircle,
  Copy,
  Check,
  Search,
} from "lucide-react"
import { CHAPTERS } from "@/lib/blog-data"
import ErpGetDemoSection from "@/components/new-home/erp-get-demo-section"
import Footer from "@/components/new-home/footer"
import BlogSearchModal from "@/components/blog/blog-search-modal"
import BlogAskAiWidget from "@/components/blog/blog-ask-ai-widget"

export default function BlogDirectory() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [copied, setCopied] = useState(false)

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

  const copyUrlToClipboard = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  return (
    <div className="min-h-screen bg-[#FCFCFD] text-neutral-900 font-sans selection:bg-[#F48120]/15 selection:text-[#F48120] pt-16">
      {/* ========================================================================= */}
      {/* 1. TOP HERO / OVERVIEW BANNER                                             */}
      {/* ========================================================================= */}
      <section className="relative w-full border-b border-neutral-200/70 bg-gradient-to-b from-[#FFFBF7] via-white to-transparent pt-10 sm:pt-14 pb-10 sm:pb-12 overflow-hidden">
        {/* Subtle geometric framing */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#f48120]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3">
            {/* Top pill breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
              <Link href="/" className="hover:text-[#f48120] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#f48120] font-semibold">Knowledge Hub</span>
              <span>/</span>
              <span className="text-neutral-700">Guide Directory</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mt-2">
              <div className="max-w-2xl">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 leading-[1.15]">
                  What is School For Schools?
                </h1>
                <p className="mt-3 text-sm sm:text-base md:text-lg text-neutral-600 leading-relaxed">
                  An in-depth guide to SchoolsOS, everyday school management, and how conversational AI helps administrators, educators, students, and parents.
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-neutral-200 bg-white text-xs sm:text-sm font-medium text-neutral-700 shadow-2xs hover:border-[#f48120]/40 hover:text-[#f48120] transition-colors cursor-pointer"
                  aria-label="Search guide (⌘K)"
                >
                  <Search className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Search guide</span>
                  <kbd className="hidden sm:inline-block font-mono text-[10px] bg-neutral-100 text-neutral-500 px-1.5 py-0.5 rounded border border-neutral-200">
                    ⌘K
                  </kbd>
                </button>

                <button
                  onClick={copyUrlToClipboard}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-neutral-200 bg-white text-xs sm:text-sm font-medium text-neutral-600 shadow-2xs hover:border-[#f48120]/40 hover:text-[#f48120] transition-colors cursor-pointer"
                  aria-label="Copy link"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600 font-semibold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-neutral-400" />
                      <span>Share</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. INTERACTIVE CHAPTER DIRECTORY (MATCHING REFERENCE DESIGN)              */}
      {/* ========================================================================= */}
      <section className="w-full py-10 sm:py-14 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:gap-8">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-neutral-200/80">
            <div className="flex flex-col gap-2">
              {/* Pill badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF5EA] border border-[#FDBA74]/50 text-[#EA580C] text-[11px] sm:text-xs font-bold uppercase tracking-wider w-fit">
                <BookOpen className="w-3.5 h-3.5 text-[#EA580C]" />
                <span>INTERACTIVE CHAPTER DIRECTORY</span>
              </div>

              {/* Main Headline */}
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-neutral-900 tracking-tight leading-tight">
                Explore Guide Sections
              </h2>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm text-neutral-500 font-normal">
                Click any chapter card below to jump directly to that in-depth section in the article.
              </p>
            </div>

            {/* Right Meta Counter */}
            <div className="flex items-center gap-2 text-xs sm:text-sm text-neutral-500 font-medium shrink-0 self-start md:self-end pb-1">
              <Clock className="w-4 h-4 text-neutral-400" />
              <span>6 Visual Chapters &bull; Click to Jump</span>
            </div>
          </div>

          {/* 6-Card Grid (3 columns x 2 rows) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
            {CHAPTERS.map((chapter) => {
              return (
                <Link
                  key={chapter.id}
                  href={`/blog/${chapter.slug}`}
                  className="group bg-white rounded-2xl border border-neutral-200/80 hover:border-[#f48120]/50 p-5 sm:p-6 shadow-2xs hover:shadow-xl hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between"
                  aria-label={`Read chapter: ${chapter.title}`}
                >
                  <div className="flex flex-col">
                    {/* Top beige framed image container */}
                    <div className="w-full aspect-[16/11] rounded-xl bg-[#F6F4EE] group-hover:bg-[#F1EAE0] transition-colors relative overflow-hidden flex items-center justify-center p-3 mb-4 sm:mb-5 border border-neutral-100">
                      <Image
                        src={chapter.image}
                        alt={chapter.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                        className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Category Tag & Read Time */}
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-[#f48120] font-bold text-[11px] sm:text-xs uppercase tracking-wider">
                        {chapter.category}
                      </span>
                      <span className="text-neutral-400 text-xs font-normal">
                        {chapter.readTime}
                      </span>
                    </div>

                    {/* Card Title */}
                    <h3 className="text-[15px] sm:text-[17px] font-bold text-neutral-900 group-hover:text-[#f48120] transition-colors mb-2 leading-snug">
                      {chapter.title}
                    </h3>

                    {/* Card Description */}
                    <p className="text-xs sm:text-[13px] text-neutral-500 leading-relaxed font-normal line-clamp-2">
                      {chapter.subtitle}
                    </p>
                  </div>

                  {/* Read Chapter Link */}
                  <div className="mt-4 sm:mt-5 pt-3.5 border-t border-neutral-100/90 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#f48120] group-hover:gap-2.5 transition-all">
                    <span>Read Chapter</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              )
            })}
          </div>

          {/* Bottom Bar: Additional Guide Sections */}
          <div className="mt-4 sm:mt-6 p-4 sm:p-5 rounded-2xl border border-neutral-200/80 bg-neutral-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-semibold text-neutral-800">
              <BookOpen className="w-4 h-4 text-[#f48120]" />
              <span>Additional Guide Sections:</span>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <Link
                href="/blog/core-pillars"
                className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-orange-50/60 hover:text-[#f48120] hover:border-[#f48120]/40 border border-neutral-200/90 text-neutral-700 font-semibold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#f48120]" />
                <span>6 Core Pillars</span>
              </Link>

              <Link
                href="/blog/comparison"
                className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-orange-50/60 hover:text-[#f48120] hover:border-[#f48120]/40 border border-neutral-200/90 text-neutral-700 font-semibold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs"
              >
                <Building2 className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#f48120]" />
                <span>Systemic Comparison</span>
              </Link>

              <Link
                href="/blog/faqs"
                className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-orange-50/60 hover:text-[#f48120] hover:border-[#f48120]/40 border border-neutral-200/90 text-neutral-700 font-semibold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs"
              >
                <HelpCircle className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#f48120]" />
                <span>11 FAQs</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. FULL-WIDTH LEAD CONVERSION & FOOTER                                    */}
      {/* ========================================================================= */}
      <div className="w-full relative z-20">
        <ErpGetDemoSection />
        <Footer />
      </div>

      {/* Search Modal */}
      <BlogSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelect={(sectionId) => {
          window.location.href = `/blog/${sectionId}`
        }}
      />

      {/* Floating Ask SOFISTO AI Widget */}
      <BlogAskAiWidget />
    </div>
  )
}

