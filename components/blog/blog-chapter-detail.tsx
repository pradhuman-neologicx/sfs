"use client"

import React, { useState, useEffect, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  HeartHandshake,
  ShieldCheck,
  Building2,
  Users,
  GraduationCap,
  Sparkles,
  ChevronDown,
  XCircle,
  Share2,
} from "lucide-react"
import {
  CHAPTERS,
  CORE_PILLARS,
  COMPARISON_ROWS,
  FAQS,
  findChapterBySlug,
  parseStrapiFaqs,
  type StrapiFaqItem,
} from "@/lib/blog-data"
import { fetchStrapi, getStrapiMediaUrl } from "@/lib/strapi"
import ErpGetDemoSection from "@/components/new-home/erp-get-demo-section"
import Footer from "@/components/new-home/footer"
import BlogSearchModal from "@/components/blog/blog-search-modal"
import BlogAskAiWidget from "@/components/blog/blog-ask-ai-widget"

interface BlogChapterDetailProps {
  slug: string
  initialBlogScreens?: any[]
  initialStrapiData?: any
}

function renderInlineFormatting(text: string) {
  const parts = text.split(/(\*\*.*?\*\*|\*.*?\*)/g)
  return parts.map((part, pIdx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={pIdx} className="text-neutral-900 font-bold">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={pIdx} className="text-neutral-900 font-medium italic">
          {part.slice(1, -1)}
        </em>
      )
    }
    return part
  })
}

function renderStrapiContent(content: string, title?: string) {
  if (!content) return null

  const paragraphs = content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)

  return paragraphs.map((para, idx) => {
    // Avoid repeating article headline if it appears as the first line of content
    if (
      title &&
      (para.toLowerCase().trim() === title.toLowerCase().trim() ||
        para.replace(/^#+\s*/, "").toLowerCase().trim() === title.toLowerCase().trim() ||
        (idx === 0 && para.length < 120 && para.toLowerCase().includes(title.toLowerCase().slice(0, 30))))
    ) {
      return null
    }

    // Markdown H3
    if (para.startsWith("### ")) {
      const headingText = para.replace(/^###\s*/, "")
      return (
        <h3
          key={idx}
          className="text-lg sm:text-xl font-bold text-neutral-900 mt-6 mb-2 tracking-tight"
        >
          {headingText}
        </h3>
      )
    }

    // Markdown H2 or question line or section title
    const isHeading =
      para.startsWith("## ") ||
      para.startsWith("# ") ||
      ((para.length < 75 || para.trim().endsWith("?")) &&
        !para.endsWith(".") &&
        !para.endsWith(",") &&
        !para.endsWith(";") &&
        !para.includes("\n") &&
        (para.trim().endsWith("?") ||
          para.includes(":") ||
          /^(What|Why|How|Who|Is|SchoolsOS|School For Schools)/i.test(para)))

    if (isHeading) {
      const headingText = para.replace(/^#+\s*/, "")
      return (
        <h2
          key={idx}
          className="text-xl sm:text-2xl font-bold text-neutral-900 mt-8 mb-3 tracking-tight"
        >
          {headingText}
        </h2>
      )
    }

    // Pull quote block
    if (
      para.includes("Instead of treating technology as another layer of complexity") ||
      para.includes("Technology should solve problems before it creates new possibilities")
    ) {
      return (
        <div
          key={idx}
          className="relative my-6 p-5 sm:p-6 rounded-2xl bg-orange-50/60 border-l-4 border-[#f48120] border-y border-r border-orange-200/60"
        >
          <blockquote className="text-base sm:text-lg font-serif italic text-neutral-900 leading-relaxed">
            &ldquo;{para.replace(/^["“”]|["“”]$/g, "")}&rdquo;
          </blockquote>
          <div className="mt-2 text-xs uppercase font-mono tracking-wider text-[#f48120] font-bold">
            Core Guiding Principle &bull; SchoolsOS Architecture
          </div>
        </div>
      )
    }

    // Standard paragraph with bold/italic inline parsing
    return (
      <p
        key={idx}
        className="text-sm sm:text-base text-neutral-700 leading-relaxed font-normal"
      >
        {renderInlineFormatting(para)}
      </p>
    )
  })
}

export default function BlogChapterDetail({
  slug,
  initialBlogScreens,
  initialStrapiData,
}: BlogChapterDetailProps) {
  const [copied, setCopied] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)

  const initialList = initialBlogScreens || (initialStrapiData ? (Array.isArray(initialStrapiData) ? initialStrapiData : [initialStrapiData]) : null)
  const [blogScreens, setBlogScreens] = useState<any[] | null>(initialList)
  const [strapiFaqs, setStrapiFaqs] = useState<StrapiFaqItem[] | null>(null)

  const chapter = findChapterBySlug(slug)
  const isCorePillars = slug === "core-pillars" || slug === "everyday-management-pillars"
  const isComparison = slug === "comparison" || slug === "schoolsos-vs-traditional"
  const isFaqs = slug === "faqs" || slug === "frequently-asked-questions"

  useEffect(() => {
    let isMounted = true

    if (!blogScreens || blogScreens.length === 0) {
      async function loadStrapi() {
        try {
          const res = await fetchStrapi<any>("/api/blog-screens?populate=*")
          if (isMounted && res?.data) {
            const list = Array.isArray(res.data) ? res.data : [res.data]
            if (list.length > 0) {
              setBlogScreens(list)
              return
            }
          }
          const localRes = await fetch("/api/blog-screens")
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
          console.error("Failed to load strapi data in BlogChapterDetail:", err)
        }
      }
      loadStrapi()
    }

    if (isFaqs) {
      async function loadFaqs() {
        try {
          const res = await fetchStrapi<any>("/api/blog-frequently-asked-questions?populate=*")
          const parsed = parseStrapiFaqs(res)
          if (isMounted && parsed.length > 0) {
            setStrapiFaqs(parsed)
            return
          }
          const localRes = await fetch("/api/blog-faqs")
          if (localRes.ok) {
            const localJson = await localRes.json()
            const localParsed = parseStrapiFaqs(localJson)
            if (isMounted && localParsed.length > 0) {
              setStrapiFaqs(localParsed)
            }
          }
        } catch (err) {
          console.error("Failed to load FAQs in BlogChapterDetail:", err)
        }
      }
      loadFaqs()
    }

    return () => {
      isMounted = false
    }
  }, [blogScreens, isFaqs])

  // Find matching Strapi entry for current chapter/slug
  const currentStrapiMatch = blogScreens?.find((item: any) => {
    const s = (item.SLUG || item.slug || "").toLowerCase().trim()
    const currentSlug = slug.toLowerCase().trim()
    return (
      s === currentSlug ||
      (chapter && (
        s === chapter.slug.toLowerCase().trim() ||
        s === chapter.id.toLowerCase().trim() ||
        chapter.aliases?.some((a) => a.toLowerCase().trim() === s)
      ))
    )
  })

  const strapiItem = currentStrapiMatch?.attributes
    ? { ...currentStrapiMatch.attributes, ...currentStrapiMatch }
    : currentStrapiMatch

  // Find the resolved chapter (either direct or by matching strapi item)
  const currentChapter =
    chapter ||
    CHAPTERS.find((c, idx) => {
      const sItem = blogScreens?.[idx]
      if (!sItem) return false
      const s = (sItem.SLUG || sItem.slug || "").toLowerCase().trim()
      return s === slug.toLowerCase().trim()
    })

  // Dynamically compute all cards from live Strapi data (fallback to CHAPTERS)
  const allCards = useMemo(() => {
    if (blogScreens && blogScreens.length > 0) {
      return blogScreens.map((item: any, idx: number) => {
        const data = item?.attributes ? { ...item.attributes, id: item.id, documentId: item.documentId } : item
        const s = (data.SLUG || data.slug || "").toLowerCase().trim()
        const matched = CHAPTERS.find((c) => {
          const cSlug = c.slug.toLowerCase().trim()
          const cId = c.id.toLowerCase().trim()
          return s === cSlug || s === cId || c.aliases?.some((a) => a.toLowerCase().trim() === s)
        })

        let imgUrl: string | null = null
        if (data.coverImage) {
          const raw =
            data.coverImage?.url ||
            data.coverImage?.data?.attributes?.url ||
            (typeof data.coverImage === "string" ? data.coverImage : "")
          if (raw) imgUrl = getStrapiMediaUrl(raw)
        } else if (matched?.image) {
          imgUrl = matched.image
        }

        return {
          id: data.id || data.documentId || `card-${idx}`,
          slug: data.SLUG || data.slug || matched?.slug || `chapter-${idx + 1}`,
          title: data.Title || data.title || matched?.title || "Untitled Guide Section",
          category: data.category || data.Category || matched?.category || "",
          readTime: data.readTime || data.read_time || matched?.readTime || "",
          imageUrl: imgUrl,
          chapterNum: String(idx + 1).padStart(2, "0"),
        }
      })
    }
    return CHAPTERS.map((c, idx) => ({
      id: c.id,
      slug: c.slug,
      title: c.title,
      category: c.category,
      readTime: c.readTime,
      imageUrl: c.image,
      chapterNum: c.chapterNum || String(idx + 1).padStart(2, "0"),
    }))
  }, [blogScreens])

  const currentCardSlug = (strapiItem?.SLUG || strapiItem?.slug || currentChapter?.slug || slug || "").toLowerCase().trim()
  const unselectedChapters = allCards.filter(
    (c) => c.slug.toLowerCase().trim() !== currentCardSlug
  )

  const currentStrapiIndex = blogScreens?.findIndex((item: any) => {
    const s = (item.SLUG || item.slug || "").toLowerCase().trim()
    return s === currentCardSlug
  }) ?? -1

  const chapterNumDisplay =
    currentChapter?.chapterNum ||
    (currentStrapiIndex >= 0 ? String(currentStrapiIndex + 1).padStart(2, "0") : "")

  const copyUrlToClipboard = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  const currentTitle = strapiItem?.Title
    ? strapiItem.Title
    : currentChapter
    ? currentChapter.title
    : isCorePillars
    ? "6 Core Everyday Management Pillars"
    : isComparison
    ? "SchoolsOS vs Traditional Administration"
    : isFaqs
    ? "11 Frequently Asked Questions"
    : "Guide Chapter"

  return (
    <div className="min-h-screen bg-[#FBFBFC] text-neutral-900 font-sans selection:bg-[#F48120]/15 selection:text-[#F48120] pt-16">
      {/* ========================================================================= */}
      {/* 1. TOP SUB-NAVBAR WITH BACK BUTTON & SHARE                                */}
      {/* ========================================================================= */}
      <div className="sticky top-16 z-30 w-full bg-white/95 backdrop-blur-md border-b border-neutral-200/80 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
          {/* Back button */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-700 hover:text-[#f48120] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 text-neutral-400 group-hover:text-[#f48120] group-hover:-translate-x-1 transition-transform" />
            <span>Back to Guide Directory</span>
          </Link>

          {/* Chapter indicator & Share */}
          <div className="flex items-center gap-3">
            {currentChapter && (
              <span className="hidden sm:inline-block text-xs font-mono text-neutral-500 bg-neutral-100 px-2.5 py-1 rounded-full border border-neutral-200">
                Chapter {currentChapter.chapterNum} of 06
              </span>
            )}
            <button
              onClick={copyUrlToClipboard}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-200 bg-white text-xs font-medium text-neutral-600 hover:text-[#f48120] hover:border-[#f48120]/40 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-600 font-bold">Copied!</span>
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

      {/* ========================================================================= */}
      {/* 2. MAIN 2-COLUMN CONTAINER (ARTICLE ON LEFT + UNSELECTED ON RIGHT)        */}
      {/* ========================================================================= */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Breadcrumb matching reference image */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-neutral-500 mb-6 font-medium">
          <Link href="/" className="hover:text-[#f48120] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-[#f48120] transition-colors">
            Blog
          </Link>
          <span>/</span>
          <span className="text-neutral-800 font-semibold line-clamp-1">
            {currentTitle}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ========================================================================= */}
          {/* LEFT COLUMN: MAIN ARTICLE CARD CONTAINER                                  */}
          {/* ========================================================================= */}
          <div className="lg:col-span-8 min-w-0">
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-neutral-200/90 p-6 sm:p-8 lg:p-10 shadow-xs">
              {/* If this chapter has real data from Strapi, render dynamically */}
              {(currentChapter || strapiItem) && strapiItem && (
                <article className="flex flex-col gap-6 sm:gap-8">
                  {/* Category & Title */}
                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#f48120]">
                      {chapterNumDisplay ? `CHAPTER ${chapterNumDisplay} • ` : ""}
                      {strapiItem.category || currentChapter?.category || "GUIDE SECTION"}
                    </span>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                      {strapiItem.Title || currentChapter?.longTitle || currentChapter?.title}
                    </h1>
                    <div className="flex items-center gap-3 text-xs text-neutral-400 font-medium pt-1">
                      <span>October 2024</span>
                      <span>&bull;</span>
                      <span>{strapiItem.readTime || currentChapter?.readTime || "2 min read"}</span>
                      <span>&bull;</span>
                      <span className="text-neutral-700 font-semibold">School For Schools</span>
                    </div>
                  </div>

                  {/* Featured Image - STRICTLY only render if uploaded in Strapi */}
                  {(() => {
                    let featuredImageUrl: string | null = null
                    if (strapiItem.coverImage) {
                      const raw =
                        strapiItem.coverImage?.url ||
                        strapiItem.coverImage?.data?.attributes?.url ||
                        (typeof strapiItem.coverImage === "string" ? strapiItem.coverImage : "")
                      if (raw) {
                        featuredImageUrl = getStrapiMediaUrl(raw)
                      }
                    }

                    if (!featuredImageUrl) return null

                    return (
                      <div className="w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl bg-[#F6F4EE] border border-neutral-200/80 relative overflow-hidden flex items-center justify-center p-4 sm:p-6">
                        <Image
                          src={featuredImageUrl}
                          alt={strapiItem.Title || "Featured cover"}
                          fill
                          sizes="(max-width: 1024px) 100vw, 750px"
                          className="object-contain p-3"
                          priority
                        />
                      </div>
                    )
                  })()}

                  {/* Share button row */}
                  <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
                    <button
                      onClick={copyUrlToClipboard}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-[#f48120] transition-colors cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{copied ? "Link Copied!" : "Share Chapter"}</span>
                    </button>
                    <span className="text-xs text-neutral-400 italic">SchoolsOS Architecture</span>
                  </div>

                  {/* Editorial Prose from Strapi */}
                  {strapiItem.content && (
                    <div className="space-y-5 text-sm sm:text-base text-neutral-700 leading-relaxed font-normal">
                      {renderStrapiContent(strapiItem.content, strapiItem.Title)}

                      {/* 3 Guiding Principles for Chapter 1 */}
                      {currentChapter?.id === "core-vision" && (
                        <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                          <div className="p-4 rounded-xl bg-neutral-50/80 border border-neutral-200 space-y-1.5">
                            <span className="font-mono text-[11px] font-bold text-[#f48120]">01 / PURPOSE-BUILT</span>
                            <h4 className="text-sm font-bold text-neutral-900">Specific to Schools</h4>
                            <p className="text-xs text-neutral-600 leading-relaxed">
                              Designed specifically for modern school campuses and realistic administrative workflows.
                            </p>
                          </div>
                          <div className="p-4 rounded-xl bg-neutral-50/80 border border-neutral-200 space-y-1.5">
                            <span className="font-mono text-[11px] font-bold text-[#f48120]">02 / PRACTICAL TOOLS</span>
                            <h4 className="text-sm font-bold text-neutral-900">Supporting Real Users</h4>
                            <p className="text-xs text-neutral-600 leading-relaxed">
                              Intuitive tools for administrators, educators, students, and parents in daily routines.
                            </p>
                          </div>
                          <div className="p-4 rounded-xl bg-neutral-50/80 border border-neutral-200 space-y-1.5">
                            <span className="font-mono text-[11px] font-bold text-[#f48120]">03 / HAND IN HAND</span>
                            <h4 className="text-sm font-bold text-neutral-900">Technology &amp; Learning</h4>
                            <p className="text-xs text-neutral-600 leading-relaxed">
                              Allowing technology and learning to evolve together without disrupting human teaching.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {!strapiItem.content && (
                    <div className="py-8 text-neutral-500 text-sm leading-relaxed">
                      <p>{strapiItem.Brief_Information || "Detailed content for this guide section will be published soon."}</p>
                    </div>
                  )}
                </article>
              )}

              {/* Static Chapter Fallback (if no Strapi entry exists for this chapter) */}
              {chapter && !strapiItem && chapter.id === "core-vision" && (
                <article className="flex flex-col gap-6 sm:gap-8">
                  {/* Category & Title */}
                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#f48120]">
                      CHAPTER 01 &bull; {chapter.category}
                    </span>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                      {chapter.longTitle}
                    </h1>
                    <div className="flex items-center gap-3 text-xs text-neutral-400 font-medium pt-1">
                      <span>October 2024</span>
                      <span>&bull;</span>
                      <span>{chapter.readTime}</span>
                      <span>&bull;</span>
                      <span className="text-neutral-700 font-semibold">School For Schools</span>
                    </div>
                  </div>

                  {/* Share button row */}
                  <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
                    <button
                      onClick={copyUrlToClipboard}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-[#f48120] transition-colors cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{copied ? "Link Copied!" : "Share Chapter"}</span>
                    </button>
                    <span className="text-xs text-neutral-400 italic">SchoolsOS Architecture</span>
                  </div>

                  <div className="space-y-5 text-sm sm:text-base text-neutral-700 leading-relaxed font-normal">
                    <p>
                      Running a school involves far more than delivering lessons in a classroom. Every day, school leaders, administrators and teachers manage attendance, timetables, student information, academic progress, communication, transport and countless other activities that keep the institution moving.
                    </p>
                    <p>
                      When these processes are spread across paperwork, spreadsheets and disconnected systems, even simple tasks can become unnecessarily time-consuming.
                    </p>
                    <p>
                      <strong className="text-neutral-900 font-bold">School For Schools</strong> is an education technology company focused on helping schools bring technology and learning together. Through <strong className="text-neutral-900 font-bold">SchoolsOS</strong>, its school management ecosystem, School For Schools aims to make everyday school operations simpler, more connected and easier for administrators, teachers, students and parents to navigate.
                    </p>

                    {/* Pull Quote */}
                    <div className="relative my-4 p-5 sm:p-6 rounded-2xl bg-orange-50/60 border-l-4 border-[#f48120] border-y border-r border-orange-200/60">
                      <blockquote className="text-base sm:text-lg font-serif italic text-neutral-900 leading-relaxed">
                        &ldquo;Instead of treating technology as another layer of complexity, the idea is straightforward: give schools practical digital tools that support the people who use them every day.&rdquo;
                      </blockquote>
                      <div className="mt-2 text-xs uppercase font-mono tracking-wider text-[#f48120] font-bold">
                        Core Guiding Principle &bull; SchoolsOS Architecture
                      </div>
                    </div>

                    <p>
                      School For Schools is built around the evolving needs of modern schools. Education is changing quickly. Parents expect timely information, teachers are balancing classroom responsibilities with administrative work, and school leaders need easier access to reliable information while students grow up in an increasingly digital and AI-driven world.
                    </p>
                    <p>
                      Its broader vision is reflected in its message of allowing technology and learning to evolve <em className="text-neutral-900 font-medium">hand in hand</em>, positioning technology as something that works alongside education rather than distract from it.
                    </p>

                    {/* 3 Guiding Principles */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div className="p-4 rounded-xl bg-neutral-50/80 border border-neutral-200 space-y-1.5">
                        <span className="font-mono text-[11px] font-bold text-[#f48120]">01 / PURPOSE-BUILT</span>
                        <h4 className="text-sm font-bold text-neutral-900">Specific to Schools</h4>
                        <p className="text-xs text-neutral-600 leading-relaxed">
                          Designed specifically for modern school campuses and realistic administrative workflows.
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-neutral-50/80 border border-neutral-200 space-y-1.5">
                        <span className="font-mono text-[11px] font-bold text-[#f48120]">02 / PRACTICAL TOOLS</span>
                        <h4 className="text-sm font-bold text-neutral-900">Supporting Real Users</h4>
                        <p className="text-xs text-neutral-600 leading-relaxed">
                          Intuitive tools for administrators, educators, students, and parents in daily routines.
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-neutral-50/80 border border-neutral-200 space-y-1.5">
                        <span className="font-mono text-[11px] font-bold text-[#f48120]">03 / HAND IN HAND</span>
                        <h4 className="text-sm font-bold text-neutral-900">Technology &amp; Learning</h4>
                        <p className="text-xs text-neutral-600 leading-relaxed">
                          Allowing technology and learning to evolve together without disrupting human teaching.
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              )}

              {chapter && !strapiItem && chapter.id === "morning-challenge" && (
                <article className="flex flex-col gap-6 sm:gap-8">
                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#f48120]">
                      CHAPTER 02 &bull; {chapter.category}
                    </span>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                      {chapter.longTitle}
                    </h1>
                    <div className="flex items-center gap-3 text-xs text-neutral-400 font-medium pt-1">
                      <span>October 2024</span>
                      <span>&bull;</span>
                      <span>{chapter.readTime}</span>
                      <span>&bull;</span>
                      <span className="text-neutral-700 font-semibold">School For Schools</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl bg-white border border-rose-200 shadow-xs flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2.5 border-b border-rose-100 pb-3 mb-3">
                          <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center font-bold shrink-0">
                            <XCircle className="w-4 h-4" />
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-neutral-900">The Disconnected Morning</h3>
                            <p className="text-[11px] text-rose-600 font-medium">Friction across separate tools</p>
                          </div>
                        </div>
                        <p className="text-xs text-neutral-600 leading-relaxed">
                          Teachers record attendance, check timetables, communicate notices, and review assignments across different apps. Staff spend valuable time finding information instead of acting on it.
                        </p>
                      </div>
                      <ul className="text-[11px] space-y-1.5 text-neutral-600 pt-2 border-t border-rose-100">
                        <li className="flex items-center gap-1.5 text-rose-600">
                          <span>✕</span> Repeatedly moving between registers &amp; apps
                        </li>
                        <li className="flex items-center gap-1.5 text-rose-600">
                          <span>✕</span> Information stored in isolated spreadsheets
                        </li>
                      </ul>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border-2 border-[#f48120]/40 shadow-xs flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2.5 border-b border-orange-100 pb-3 mb-3">
                          <div className="w-8 h-8 rounded-lg bg-[#f48120] text-white flex items-center justify-center font-bold shrink-0 shadow-xs">
                            <CheckCircle2 className="w-4 h-4" />
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-neutral-900">What is SchoolsOS?</h3>
                            <p className="text-[11px] text-[#f48120] font-semibold">Unified school ecosystem</p>
                          </div>
                        </div>
                        <p className="text-xs text-neutral-600 leading-relaxed">
                          SchoolsOS connects important academic and administrative activities within a unified system, bringing students, parents and teachers together on a single platform.
                        </p>
                      </div>
                      <ul className="text-[11px] space-y-1.5 text-neutral-600 pt-2 border-t border-orange-100">
                        <li className="flex items-center gap-1.5 text-emerald-600 font-semibold">
                          <Check className="w-3.5 h-3.5" /> Integrated attendance, timetable &amp; transport
                        </li>
                        <li className="flex items-center gap-1.5 text-emerald-600 font-semibold">
                          <Check className="w-3.5 h-3.5" /> Important school data in one place
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl bg-[#F6F4EE] border border-neutral-200/80 relative overflow-hidden flex items-center justify-center p-4">
                    <Image
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 750px"
                      className="object-contain p-2"
                    />
                  </div>

                  <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-2">
                    <span className="text-xs uppercase font-bold text-[#f48120] tracking-wider">
                      CONNECTED EXPERIENCE
                    </span>
                    <h3 className="text-base font-bold text-neutral-900">
                      Reducing Friction Across the Entire School Day
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      Rather than expecting staff to move between registers, files and disconnected applications, a well-designed digital ecosystem makes important school information easier to access from one place.
                    </p>
                  </div>
                </article>
              )}

              {chapter && !strapiItem && chapter.id === "sofisto-ai" && (
                <article className="flex flex-col gap-6 sm:gap-8">
                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#f48120]">
                      CHAPTER 03 &bull; {chapter.category}
                    </span>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                      {chapter.longTitle}
                    </h1>
                    <div className="flex items-center gap-3 text-xs text-neutral-400 font-medium pt-1">
                      <span>October 2024</span>
                      <span>&bull;</span>
                      <span>{chapter.readTime}</span>
                      <span>&bull;</span>
                      <span className="text-neutral-700 font-semibold">School For Schools</span>
                    </div>
                  </div>

                  <div className="w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl bg-[#F6F4EE] border border-neutral-200/80 relative overflow-hidden flex items-center justify-center p-4">
                    <Image
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 750px"
                      className="object-contain p-2"
                      priority
                    />
                  </div>

                  <div className="space-y-4 text-sm sm:text-base text-neutral-700 leading-relaxed">
                    <p>
                      SchoolsOS includes <strong className="text-neutral-900 font-bold">SOFISTO</strong>, a built-in AI chatbot designed to help teachers and administrators find school information more quickly. Users can ask SOFISTO questions in plain English instead of searching through multiple screens.
                    </p>
                    <p>
                      The platform identifies student details, timetables, attendance summaries, exam marks and transport information as examples of information the chatbot can help users access.
                    </p>

                    <div className="p-5 rounded-2xl bg-orange-50/60 border-l-4 border-[#f48120] border-y border-r border-orange-200/60">
                      <blockquote className="text-base font-serif italic text-neutral-900 leading-relaxed">
                        &ldquo;Instead of thinking about where the information is stored, the user can focus on what they want to know. That is one practical way AI can become useful in school administration.&rdquo;
                      </blockquote>
                      <div className="mt-2 text-xs uppercase font-mono tracking-wider text-[#f48120] font-bold">
                        School For Schools AI Philosophy
                      </div>
                    </div>

                    <p>
                      AI in a school management system should not exist merely because artificial intelligence is popular. Its value depends on whether it can remove unnecessary steps from genuine tasks.
                    </p>
                  </div>
                </article>
              )}

              {chapter && !strapiItem && chapter.id === "teacher-support" && (
                <article className="flex flex-col gap-6 sm:gap-8">
                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#f48120]">
                      CHAPTER 04 &bull; {chapter.category}
                    </span>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                      {chapter.longTitle}
                    </h1>
                    <div className="flex items-center gap-3 text-xs text-neutral-400 font-medium pt-1">
                      <span>October 2024</span>
                      <span>&bull;</span>
                      <span>{chapter.readTime}</span>
                      <span>&bull;</span>
                      <span className="text-neutral-700 font-semibold">School For Schools</span>
                    </div>
                  </div>

                  <div className="w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl bg-[#F6F4EE] border border-neutral-200/80 relative overflow-hidden flex items-center justify-center p-4">
                    <Image
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 750px"
                      className="object-contain p-2"
                      priority
                    />
                  </div>

                  <div className="space-y-4 text-sm sm:text-base text-neutral-700 leading-relaxed">
                    <p>
                      Alongside teaching, lesson preparation and student support, teachers regularly interact with attendance records, timetables, assignments, marks, reports, messages and other administrative information.
                    </p>
                    <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-2xs space-y-2">
                      <div className="flex items-center gap-2 text-neutral-900 font-bold text-sm sm:text-base">
                        <HeartHandshake className="w-4 h-4 text-[#f48120]" />
                        <span>Technology Supports Strengths, It Does Not Replace Them</span>
                      </div>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        The goal is not to automate the role of a teacher. Teaching depends on judgement, empathy, subject expertise and human relationships. Technology is most useful when it supports those strengths by making routine digital and administrative tasks easier to manage.
                      </p>
                    </div>
                  </div>
                </article>
              )}

              {chapter && !strapiItem && chapter.id === "stakeholders" && (
                <article className="flex flex-col gap-6 sm:gap-8">
                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#f48120]">
                      CHAPTER 05 &bull; {chapter.category}
                    </span>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                      {chapter.longTitle}
                    </h1>
                    <div className="flex items-center gap-3 text-xs text-neutral-400 font-medium pt-1">
                      <span>October 2024</span>
                      <span>&bull;</span>
                      <span>{chapter.readTime}</span>
                      <span>&bull;</span>
                      <span className="text-neutral-700 font-semibold">School For Schools</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                      <div className="flex items-center gap-2 font-bold text-xs text-neutral-900">
                        <Building2 className="w-4 h-4 text-[#f48120]" />
                        <span>For School Leaders</span>
                      </div>
                      <p className="text-[11px] text-neutral-500 leading-relaxed">
                        Operational visibility across school processes to guide institutional direction with reliable information.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                      <div className="flex items-center gap-2 font-bold text-xs text-neutral-900">
                        <ShieldCheck className="w-4 h-4 text-[#f48120]" />
                        <span>For Administrators</span>
                      </div>
                      <p className="text-[11px] text-neutral-500 leading-relaxed">
                        Easier access to information throughout the day without repetitive searching across separate files.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                      <div className="flex items-center gap-2 font-bold text-xs text-neutral-900">
                        <GraduationCap className="w-4 h-4 text-[#f48120]" />
                        <span>For Teachers</span>
                      </div>
                      <p className="text-[11px] text-neutral-500 leading-relaxed">
                        Frequently used functions—attendance, timetables, and homework—in a straightforward digital environment.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                      <div className="flex items-center gap-2 font-bold text-xs text-neutral-900">
                        <Users className="w-4 h-4 text-[#f48120]" />
                        <span>For Parents &amp; Students</span>
                      </div>
                      <p className="text-[11px] text-neutral-500 leading-relaxed">
                        Clear access to timetables, homework, transport updates, and notifications through the mobile application.
                      </p>
                    </div>
                  </div>

                  <div className="w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl bg-[#F6F4EE] border border-neutral-200/80 relative overflow-hidden flex items-center justify-center p-4">
                    <Image
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 750px"
                      className="object-contain p-2"
                    />
                  </div>
                </article>
              )}

              {chapter && !strapiItem && chapter.id === "future-ready" && (
                <article className="flex flex-col gap-6 sm:gap-8">
                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#f48120]">
                      CHAPTER 06 &bull; {chapter.category}
                    </span>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                      {chapter.longTitle}
                    </h1>
                    <div className="flex items-center gap-3 text-xs text-neutral-400 font-medium pt-1">
                      <span>October 2024</span>
                      <span>&bull;</span>
                      <span>{chapter.readTime}</span>
                      <span>&bull;</span>
                      <span className="text-neutral-700 font-semibold">School For Schools</span>
                    </div>
                  </div>

                  <div className="w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl bg-[#F6F4EE] border border-neutral-200/80 relative overflow-hidden flex items-center justify-center p-4">
                    <Image
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 750px"
                      className="object-contain p-2"
                    />
                  </div>

                  <div className="space-y-4 text-sm sm:text-base text-neutral-700 leading-relaxed">
                    <p>
                      A future-ready school adopts useful technologies without losing sight of what education is ultimately about: <em className="text-neutral-900 font-medium">students, teachers, learning and human development.</em>
                    </p>
                    <div className="p-5 rounded-2xl bg-white border-l-4 border-[#f48120] border-y border-r border-neutral-200 shadow-2xs">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#f48120] block mb-1">
                        The Evaluative Standard
                      </span>
                      <p className="font-semibold text-neutral-900 italic text-sm sm:text-base leading-relaxed">
                        &ldquo;Technology should solve problems before it creates new possibilities. That is a useful standard against which any school management system can be evaluated.&rdquo;
                      </p>
                    </div>
                  </div>
                </article>
              )}

              {/* Additional Sections Rendering */}
              {isCorePillars && (
                <article className="flex flex-col gap-6 sm:gap-8">
                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#f48120]">
                      EVERYDAY MANAGEMENT
                    </span>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                      6 Core Everyday Management Pillars
                    </h1>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      Intuitive tools bringing frequently used school functions into a unified digital environment:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {CORE_PILLARS.map((pillar, idx) => {
                      const IconComp = pillar.icon
                      return (
                        <div
                          key={idx}
                          className="p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200 shadow-2xs flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-3">
                              <div className="w-8 h-8 rounded-lg bg-orange-50 text-[#f48120] flex items-center justify-center shrink-0">
                                <IconComp className="w-4 h-4 text-[#f48120]" />
                              </div>
                              <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-500 px-2 py-0.5 rounded bg-neutral-100">
                                {pillar.category}
                              </span>
                            </div>
                            <h3 className="text-sm font-bold text-neutral-900 mb-1.5">{pillar.title}</h3>
                            <p className="text-xs text-neutral-500 leading-relaxed mb-3">
                              {pillar.description}
                            </p>
                          </div>
                          <div className="pt-2.5 border-t border-neutral-100 space-y-1">
                            {pillar.points.map((pt, pIdx) => (
                              <div key={pIdx} className="flex items-center gap-1.5 text-xs text-neutral-700">
                                <CheckCircle2 className="w-3 h-3 text-[#f48120] shrink-0" />
                                <span>{pt}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </article>
              )}

              {isComparison && (
                <article className="flex flex-col gap-6 sm:gap-8">
                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#f48120]">
                      SYSTEMIC COMPARISON
                    </span>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                      SchoolsOS vs Traditional Administration
                    </h1>
                  </div>

                  <div className="space-y-3">
                    {COMPARISON_ROWS.map((col, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-neutral-50/70 border border-neutral-200/90 grid grid-cols-1 md:grid-cols-2 gap-3"
                      >
                        <div className="space-y-1">
                          <span className="text-[10px] uppercase font-mono text-rose-600 font-bold">Traditional</span>
                          <h4 className="text-xs font-bold text-neutral-900">{col.traditionalTitle}</h4>
                          <p className="text-xs text-neutral-600">{col.traditionalDesc}</p>
                        </div>
                        <div className="space-y-1 md:border-l md:border-neutral-200 md:pl-3">
                          <span className="text-[10px] uppercase font-mono text-emerald-600 font-bold">SchoolsOS</span>
                          <h4 className="text-xs font-bold text-neutral-900">{col.schoolsOSTitle}</h4>
                          <p className="text-xs text-neutral-700">{col.schoolsOSDesc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              )}

              {isFaqs && (
                <article className="flex flex-col gap-6 sm:gap-8">
                  <div className="flex flex-col gap-2.5">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight">
                      {(strapiFaqs && strapiFaqs.length > 0 ? strapiFaqs.length : FAQS.length)} Official FAQs
                    </h1>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {(strapiFaqs && strapiFaqs.length > 0 ? strapiFaqs : FAQS).map((faq, index) => {
                      const isOpen = openFaqIndex === index
                      return (
                        <div
                          key={index}
                          className="rounded-xl border border-neutral-200 bg-white overflow-hidden transition-all"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                            className="w-full p-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                          >
                            <h3 className="text-xs sm:text-sm font-bold text-neutral-900">{faq.q}</h3>
                            <ChevronDown
                              className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform ${
                                isOpen ? "rotate-180 text-[#f48120]" : ""
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-4 pb-4 pt-0 border-t border-neutral-100 text-xs text-neutral-600 leading-relaxed pt-2">
                              {faq.a}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </article>
              )}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: SIDEBAR WITH UNSELECTED CHAPTER CARDS (LIKE REFERENCE)      */}
          {/* ========================================================================= */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Unselected Chapters Card Container */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-neutral-200/90 p-5 sm:p-6 shadow-xs">
              <div className="flex items-center justify-between pb-3.5 border-b border-neutral-100 mb-2">
                <h3 className="font-bold text-neutral-900 text-sm sm:text-base">
                  {currentChapter ? "Other Chapters" : "Guide Chapters"}
                </h3>
                <Link
                  href="/blog"
                  className="text-xs text-[#f48120] font-semibold hover:underline"
                >
                  All ({allCards.length})
                </Link>
              </div>

              {/* List of unselected chapter cards */}
              <div className="divide-y divide-neutral-100">
                {unselectedChapters.map((item) => {
                  return (
                    <Link
                      key={item.id}
                      href={`/blog/${item.slug}`}
                      className="flex items-center gap-3.5 py-3.5 group first:pt-2 last:pb-0 transition-colors"
                    >
                      {/* Small square/rounded thumbnail image */}
                      <div className="relative w-16 h-16 rounded-xl bg-[#F6F4EE] group-hover:bg-[#F0ECE1] shrink-0 overflow-hidden border border-neutral-100 flex items-center justify-center p-1 transition-colors">
                        {item.imageUrl ? (
                          <Image
                            src={item.imageUrl}
                            alt={item.title}
                            fill
                            sizes="64px"
                            className="object-contain p-1 group-hover:scale-105 transition-transform"
                          />
                        ) : (
                          <BookOpen className="w-6 h-6 text-[#f48120]/70" />
                        )}
                      </div>

                      {/* Title & Metadata */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold text-neutral-900 group-hover:text-[#f48120] transition-colors line-clamp-2 leading-snug">
                          {item.title}
                        </h4>
                        {(item.category || item.readTime) && (
                          <div className="flex items-center gap-1.5 mt-1.5 text-[11px] text-neutral-400">
                            {item.category && (
                              <span className="text-[#f48120] font-semibold uppercase tracking-wider text-[10px]">
                                {item.category}
                              </span>
                            )}
                            {item.category && item.readTime && <span>&bull;</span>}
                            {item.readTime && <span>{item.readTime}</span>}
                          </div>
                        )}
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* ========================================================================= */}
      {/* 3. FULL-WIDTH LEAD CONVERSION & FOOTER                                    */}
      {/* ========================================================================= */}
      <div className="w-full relative z-20">
        <ErpGetDemoSection />
        <Footer />
      </div>

      {/* Search modal & AI widget */}
      <BlogSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelect={(sectionId) => {
          window.location.href = `/blog/${sectionId}`
        }}
      />
      <BlogAskAiWidget />
    </div>
  )
}
