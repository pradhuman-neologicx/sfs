"use client"

import React, { useState, useEffect, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Clock,
  ArrowRight,
  ChevronDown,
} from "lucide-react"
import {
  CHAPTERS,
  parseStrapiFaqs,
  parseBlogIntro,
  type StrapiFaqItem,
  type BlogScreenIntro,
} from "@/lib/blog-data"
import { fetchStrapi, getStrapiMediaUrl } from "@/lib/strapi"
import ErpGetDemoSection from "@/components/new-home/erp-get-demo-section"
import Footer from "@/components/new-home/footer"
import BlogAskAiWidget from "@/components/blog/blog-ask-ai-widget"

export interface BlogScreenItem {
  id?: number
  documentId?: string
  Title?: string
  title?: string
  SLUG?: string
  slug?: string
  category?: string
  Category?: string
  readTime?: string
  read_time?: string
  Brief_Information?: string
  brief_information?: string
  content?: string
  coverImage?: any
  attributes?: any
}

interface BlogDirectoryProps {
  initialBlogScreens?: BlogScreenItem[] | null
  initialFaqs?: StrapiFaqItem[] | null
  initialIntro?: BlogScreenIntro | null
}

export default function BlogDirectory({
  initialBlogScreens,
  initialFaqs,
  initialIntro,
}: BlogDirectoryProps = {}) {
  const [blogScreens, setBlogScreens] = useState<BlogScreenItem[] | null>(initialBlogScreens || null)
  const [faqs, setFaqs] = useState<StrapiFaqItem[] | null>(initialFaqs || null)
  const [intro, setIntro] = useState<BlogScreenIntro | null>(initialIntro || null)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)

  // Always refresh latest Strapi data on mount so new entries appear immediately
  useEffect(() => {
    let isMounted = true

    async function loadBlogScreens() {
      try {
        const res = await fetchStrapi<any>("/api/blog-screens?populate=*&pagination[pageSize]=100")
        if (isMounted && res?.data) {
          const list = Array.isArray(res.data) ? res.data : [res.data]
          if (list.length > 0) {
            setBlogScreens(list)
            return
          }
        }

        const localRes = await fetch("/api/blog-screens", { cache: "no-store" })
        if (localRes.ok) {
          const localJson = await localRes.json()
          if (isMounted && localJson?.data) {
            const list = Array.isArray(localJson.data) ? localJson.data : [localJson.data]
            if (list.length > 0) {
              setBlogScreens(list)
            }
          }
        }
      } catch (err) {
        console.error("Failed to load blog-screens:", err)
      }
    }

    async function loadFaqs() {
      try {
        const res = await fetchStrapi<any>("/api/blog-frequently-asked-questions?populate=*&pagination[pageSize]=100")
        const parsed = parseStrapiFaqs(res)
        if (isMounted && parsed.length > 0) {
          setFaqs(parsed)
          return
        }

        const localRes = await fetch("/api/blog-faqs", { cache: "no-store" })
        if (localRes.ok) {
          const localJson = await localRes.json()
          const localParsed = parseStrapiFaqs(localJson)
          if (isMounted && localParsed.length > 0) {
            setFaqs(localParsed)
          }
        }
      } catch (err) {
        console.error("Failed to load blog FAQs:", err)
      }
    }

    async function loadIntro() {
      try {
        const res = await fetchStrapi<any>("/api/blog-screen-intros?populate=*")
        const parsed = parseBlogIntro(res)
        if (isMounted && (parsed.title || parsed.description)) {
          setIntro(parsed)
          return
        }

        const localRes = await fetch("/api/blog-intros", { cache: "no-store" })
        if (localRes.ok) {
          const localJson = await localRes.json()
          const localParsed = parseBlogIntro(localJson)
          if (isMounted && (localParsed.title || localParsed.description)) {
            setIntro(localParsed)
          }
        }
      } catch (err) {
        console.error("Failed to load blog-screen-intros:", err)
      }
    }

    loadBlogScreens()
    loadFaqs()
    loadIntro()

    return () => {
      isMounted = false
    }
  }, [])

  // Dynamically compute cards from live Strapi data so any newly added entries appear automatically
  const displayCards = useMemo(() => {
    if (blogScreens && blogScreens.length > 0) {
      return blogScreens.map((item: any, index: number) => {
        const data = item?.attributes ? { ...item.attributes, id: item.id, documentId: item.documentId } : item
        const itemSlug = (data.SLUG || data.slug || "").trim()

        // Match with predefined CHAPTERS metadata if applicable (for icons, aliases, etc.)
        const matchedChapter = CHAPTERS.find((c) => {
          const cSlug = c.slug.toLowerCase().trim()
          const cId = c.id.toLowerCase().trim()
          const s = itemSlug.toLowerCase()
          return s === cSlug || s === cId || c.aliases?.some((a) => a.toLowerCase().trim() === s)
        }) || (index < CHAPTERS.length ? CHAPTERS[index] : null)

        const title = data.Title ?? data.title ?? matchedChapter?.title ?? "Untitled Guide Section"
        const category = data.category ?? data.Category ?? matchedChapter?.category ?? ""
        const readTime = data.readTime ?? data.read_time ?? matchedChapter?.readTime ?? ""
        const description = data.Brief_Information ?? data.brief_information ?? matchedChapter?.subtitle ?? ""
        const slug = itemSlug || matchedChapter?.slug || `chapter-${index + 1}`

        // Cover image: strictly only show if an image actually exists in Strapi, or fallback for initial chapters
        let imageUrl: string | null = null
        if (data.coverImage) {
          const cover = data.coverImage
          const rawUrl =
            cover?.url ||
            cover?.data?.attributes?.url ||
            (typeof cover === "string" ? cover : "")
          if (rawUrl) {
            imageUrl = getStrapiMediaUrl(rawUrl)
          }
        } else if (matchedChapter && index < CHAPTERS.length && matchedChapter.image) {
          imageUrl = matchedChapter.image
        }

        return {
          id: data.id || data.documentId || `card-${index}`,
          slug,
          title,
          category,
          readTime,
          description,
          imageUrl,
          chapterNum: String(index + 1).padStart(2, "0"),
        }
      })
    }

    // Fallback to static CHAPTERS if Strapi returns empty or fails
    return CHAPTERS.map((chapter, index) => ({
      id: chapter.id,
      slug: chapter.slug,
      title: chapter.title,
      category: chapter.category,
      readTime: chapter.readTime,
      description: chapter.subtitle,
      imageUrl: chapter.image,
      chapterNum: chapter.chapterNum || String(index + 1).padStart(2, "0"),
    }))
  }, [blogScreens])

  const heroTitle = intro?.title || "What is School For Schools? AI-Powered School Management"
  const heroDescription =
    intro?.description ||
    "Discover School For Schools and SchoolsOS, an AI-powered school management ecosystem built to simplify school operations, communication and learning."
  const heroImageUrl = intro?.imageUrl || null

  return (
    <div className="min-h-screen bg-[#FCFCFD] text-neutral-900 font-sans selection:bg-[#F48120]/15 selection:text-[#F48120] pt-16">
      {/* ========================================================================= */}
      {/* 1. TOP HERO / OVERVIEW BANNER (DRIVEN FROM STRAPI /blog-screen-intros)     */}
      {/* ========================================================================= */}
      <section className="relative w-full border-b border-neutral-200/70 bg-gradient-to-b from-[#FFFBF7] via-white to-transparent pt-10 sm:pt-14 pb-10 sm:pb-14 overflow-hidden">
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

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 lg:gap-10 mt-2">
              <div className="max-w-2xl">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 leading-[1.15]">
                  {heroTitle}
                </h1>
                <p className="mt-3 text-sm sm:text-base md:text-lg text-neutral-600 leading-relaxed">
                  {heroDescription}
                </p>
              </div>

              {/* Cover Image from Strapi */}
              {heroImageUrl && (
                <div className="w-full md:w-[320px] lg:w-[370px] shrink-0">
                  <div className="relative aspect-[16/11] rounded-2xl bg-orange-50/40 border border-orange-100 overflow-hidden shadow-sm flex items-center justify-center p-3">
                    <Image
                      src={heroImageUrl}
                      alt={heroTitle}
                      fill
                      sizes="(max-width: 768px) 100vw, 370px"
                      className="object-contain p-2"
                      priority
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. DYNAMIC CHAPTER DIRECTORY (ANY STRAPI CARD IS AUTOMATICALLY SHOWN)     */}
      {/* ========================================================================= */}
      <section className="w-full py-10 sm:py-14 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:gap-8">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-neutral-200/80">
            <div className="flex flex-col gap-1.5">
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-neutral-900 tracking-tight leading-tight">
                Explore Guide Sections
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 font-normal">
                Click any chapter card below to jump directly to that in-depth section in the article.
              </p>
            </div>

            {/* Right Meta Counter */}
            <div className="flex items-center gap-2 text-xs sm:text-sm text-neutral-500 font-medium shrink-0 self-start md:self-end pb-1">
              <Clock className="w-4 h-4 text-neutral-400" />
              <span>{displayCards.length} Visual Chapters &bull; Click to Jump</span>
            </div>
          </div>

          {/* Dynamic Card Grid (3 columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
            {displayCards.map((card) => {
              return (
                <Link
                  key={card.id}
                  href={`/blog/${card.slug}`}
                  className="group bg-white rounded-2xl border border-neutral-200/80 hover:border-[#f48120]/50 p-5 sm:p-6 shadow-2xs hover:shadow-xl hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between"
                  aria-label={`Read chapter: ${card.title || "chapter"}`}
                >
                  <div className="flex flex-col">
                    {/* Top image container - only shown if an image actually exists in Strapi or static chapter */}
                    {card.imageUrl && (
                      <div className="w-full aspect-[16/11] rounded-xl bg-[#F6F4EE] group-hover:bg-[#F1EAE0] transition-colors relative overflow-hidden flex items-center justify-center p-3 mb-4 sm:mb-5 border border-neutral-100">
                        <Image
                          src={card.imageUrl}
                          alt={card.title || "Chapter cover"}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                          className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}

                    {/* Category Tag & Read Time */}
                    {(card.category || card.readTime) && (
                      <div className="flex items-center justify-between text-xs mb-2">
                        {card.category ? (
                          <span className="text-[#f48120] font-bold text-[11px] sm:text-xs uppercase tracking-wider">
                            {card.category}
                          </span>
                        ) : (
                          <span />
                        )}
                        {card.readTime && (
                          <span className="text-neutral-400 text-xs font-normal">
                            {card.readTime}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Card Title */}
                    {card.title && (
                      <h3 className="text-[15px] sm:text-[17px] font-bold text-neutral-900 group-hover:text-[#f48120] transition-colors mb-2 leading-snug">
                        {card.title}
                      </h3>
                    )}

                    {/* Card Description */}
                    {card.description && (
                      <p className="text-xs sm:text-[13px] text-neutral-500 leading-relaxed font-normal line-clamp-2">
                        {card.description}
                      </p>
                    )}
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
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. FREQUENTLY ASKED QUESTIONS (FETCHED LIVE FROM STRAPI)                  */}
      {/* ========================================================================= */}
      {faqs && faqs.length > 0 && (
        <section id="faqs" className="w-full py-12 sm:py-16 bg-[#FFFBF7]/60 border-t border-neutral-200/80 scroll-mt-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Clean Section Header (No Orange Badge Pill) */}
            <div className="flex flex-col items-center text-center gap-3 mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>

            {/* Accordion list */}
            <div className="space-y-3 sm:space-y-3.5">
              {faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index
                return (
                  <div
                    key={faq.id || index}
                    className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? "bg-white border-[#f48120]/50 shadow-sm"
                        : "bg-white hover:bg-white border-neutral-200/90 shadow-2xs hover:border-[#f48120]/30"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="text-sm sm:text-base font-bold text-neutral-900 leading-snug">
                        {faq.q}
                      </span>
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all ${
                          isOpen ? "bg-[#FFF5EA] text-[#f48120] rotate-180" : "bg-neutral-100 text-neutral-500"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4 transition-transform" />
                      </div>
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 text-xs sm:text-sm text-neutral-600 leading-relaxed border-t border-neutral-100 mt-1 pt-3.5 whitespace-pre-line font-normal">
                        {faq.a}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 4. FULL-WIDTH LEAD CONVERSION & FOOTER                                    */}
      {/* ========================================================================= */}
      <div className="w-full relative z-20">
        <ErpGetDemoSection />
        <Footer />
      </div>

      {/* Floating Ask SOFISTO AI Widget */}
      <BlogAskAiWidget />
    </div>
  )
}
