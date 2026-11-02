"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import {
  Search,
  X,
  ChevronDown,
  ChevronUp,
  Maximize2,
  Layers,
  ShieldCheck,
  UserCheck,
  GraduationCap,
  BookOpen,
  MessageSquare,
  Bus,
  Bot,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  FileText,
  ChevronsUpDown
} from "lucide-react"
import { FOOTER_DETAIL_SECTIONS, FooterDetailSection } from "./footer-detail-data"

const ICON_MAP: Record<string, React.ElementType> = {
  Layers,
  ShieldCheck,
  UserCheck,
  GraduationCap,
  BookOpen,
  MessageSquare,
  Bus,
  Bot,
  CheckCircle2,
  HelpCircle,
  FileText,
  Sparkles,
}

interface FooterDetailContainerProps {
  className?: string
}

export default function FooterDetailContainer({ className = "" }: FooterDetailContainerProps) {
  // Initially expand the first section (Overview)
  const [openSectionIds, setOpenSectionIds] = useState<Record<string, boolean>>({
    overview: true,
  })
  const [searchQuery, setSearchQuery] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Toggle single accordion
  const toggleSection = (id: string) => {
    setOpenSectionIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  // Expand / collapse all
  const toggleAll = () => {
    const allOpen = FOOTER_DETAIL_SECTIONS.every((sec) => openSectionIds[sec.id])
    const nextState: Record<string, boolean> = {}
    FOOTER_DETAIL_SECTIONS.forEach((sec) => {
      nextState[sec.id] = !allOpen
    })
    setOpenSectionIds(nextState)
  }

  // Filter sections based on search query
  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return FOOTER_DETAIL_SECTIONS

    return FOOTER_DETAIL_SECTIONS.filter((sec) => {
      if (sec.title.toLowerCase().includes(q)) return true
      if (sec.category.toLowerCase().includes(q)) return true
      if (sec.summary.toLowerCase().includes(q)) return true
      return sec.subItems.some(
        (sub) =>
          sub.title.toLowerCase().includes(q) ||
          (sub.description && sub.description.toLowerCase().includes(q)) ||
          (sub.points && sub.points.some((p) => p.toLowerCase().includes(q))) ||
          (sub.steps && sub.steps.some((s) => s.toLowerCase().includes(q))) ||
          (sub.tags && sub.tags.some((t) => t.toLowerCase().includes(q)))
      )
    })
  }, [searchQuery])

  // Render accordion content list
  const renderAccordionList = (isInsideModal = false) => (
    <div
      className={`divide-y divide-white/10 ${
        isInsideModal ? "space-y-4 divide-y-0" : "space-y-3 divide-y-0"
      }`}
    >
      {filteredSections.length === 0 ? (
        <div className="py-8 text-center text-sm text-gray-400">
          No matching SchoolsOS topics found for &ldquo;{searchQuery}&rdquo;.
        </div>
      ) : (
        filteredSections.map((section: FooterDetailSection) => {
          const isOpen = Boolean(openSectionIds[section.id]) || Boolean(searchQuery.trim())
          const IconComponent = ICON_MAP[section.iconName] || FileText

          return (
            <div
              key={section.id}
              className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                isOpen
                  ? "bg-[#201c1e] border-white/20 shadow-md ring-1 ring-[#f48120]/25"
                  : "bg-[#181516] border-white/10 hover:border-white/20 hover:bg-[#1e1a1c]"
              }`}
            >
              {/* Accordion Header */}
              <button
                type="button"
                onClick={() => toggleSection(section.id)}
                className="w-full text-left p-3.5 sm:p-4 flex items-start sm:items-center justify-between gap-3 group cursor-pointer transition-colors"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#f48120] text-white shadow-sm"
                        : "bg-white/5 text-[#f48120] group-hover:bg-[#f48120]/20"
                    }`}
                  >
                    <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="flex flex-col min-w-0 flex-1">
                    <span className="text-xs uppercase tracking-wider font-bold text-[#DDC28B]">
                      {section.category}
                    </span>
                    <h4 className="text-sm sm:text-base font-semibold text-white group-hover:text-[#f48120] transition-colors leading-snug">
                      {section.title}
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 ml-2">
                  {section.badge && (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-gray-200">
                      {section.badge}
                    </span>
                  )}
                  <div className="w-6 h-6 rounded-full flex items-center justify-center bg-white/10 text-gray-300 group-hover:text-white transition-transform">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </div>
              </button>

              {/* Accordion Body */}
              {isOpen && (
                <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-2 text-sm text-gray-200 border-t border-white/10 space-y-4">
                  <p className="text-gray-200 leading-relaxed font-normal text-sm sm:text-[15px]">
                    {section.summary}
                  </p>

                  {/* Sub items in a responsive grid */}
                  <div className={`grid gap-3 sm:gap-4 ${section.subItems.length > 1 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}>
                    {section.subItems.map((sub, sIdx) => (
                      <div
                        key={sIdx}
                        className="bg-black/35 rounded-xl p-3.5 sm:p-4 border border-white/10 space-y-2.5 flex flex-col justify-between"
                      >
                        <div className="space-y-2">
                          <h5 className="font-semibold text-white flex items-center gap-2 text-xs sm:text-sm">
                            <span className="w-2 h-2 rounded-full bg-[#f48120] shrink-0" />
                            <span>{sub.title}</span>
                          </h5>

                          {sub.description && (
                            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                              {sub.description}
                            </p>
                          )}

                          {/* Points */}
                          {sub.points && sub.points.length > 0 && (
                            <ul className="space-y-1.5 pl-1 text-xs sm:text-sm text-gray-300 pt-1">
                              {sub.points.map((pt, pIdx) => (
                                <li key={pIdx} className="flex items-start gap-2 leading-relaxed">
                                  <span className="text-[#DDC28B] font-bold text-sm leading-none mt-0.5">•</span>
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {/* Steps */}
                          {sub.steps && sub.steps.length > 0 && (
                            <div className="space-y-2 pt-1.5">
                              {sub.steps.map((step, stIdx) => (
                                <div
                                  key={stIdx}
                                  className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed"
                                >
                                  <span className="shrink-0 px-2 py-0.5 rounded bg-white/10 text-[#DDC28B] font-mono text-xs font-semibold border border-white/10">
                                    Step {stIdx + 1}
                                  </span>
                                  <span>{step}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Tags / Module Chips */}
                        {sub.tags && sub.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                            {sub.tags.map((tag, tIdx) => (
                              <span
                                key={tIdx}
                                className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-xs text-gray-300 hover:text-white hover:border-[#f48120]/40 transition-colors"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        })
      )}
    </div>
  )

  return (
    <div
      className={`w-full bg-[#161415] border border-white/10 hover:border-white/20 rounded-xl shadow-xl overflow-hidden flex flex-col transition-all duration-300 ${className}`}
    >
      {/* Container Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-[#201c1e] to-[#161415] border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-[#f48120]/15 text-[#f48120] border border-[#f48120]/30 shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#DDC28B]">
                Documentation
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#f48120]/20 text-[#f48120] font-semibold border border-[#f48120]/30">
                SchoolsOS ERP
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-white tracking-tight mt-0.5">
              SchoolsOS Operations & Guide
            </h3>
          </div>
        </div>

        {/* Search & Actions Bar */}
        <div className="flex items-center gap-2 w-full md:w-auto md:min-w-[360px] lg:min-w-[420px]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search modules, RBAC, attendance, guides..."
              className="w-full pl-9 pr-8 py-2 bg-black/40 border border-white/10 focus:border-[#f48120] rounded-lg text-xs sm:text-sm text-white placeholder-gray-400 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Header Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleAll}
              title="Expand / Collapse All"
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronsUpDown className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              title="Open full view modal"
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-[#f48120] hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable Accordion Area */}
      <div
        className="flex-1 overflow-y-auto p-3.5 sm:p-5 max-h-[460px] sm:max-h-[520px] custom-footer-scroll"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#4a4547 transparent",
        }}
      >
        {renderAccordionList(false)}
      </div>

      {/* Full Screen Modal View for expanded reading */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl max-h-[90vh] bg-[#1a1718] border border-white/20 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 sm:p-6 bg-gradient-to-r from-[#231f20] to-[#181516] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#f48120]/20 text-[#f48120] border border-[#f48120]/40">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#DDC28B]">
                      Official Documentation
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#f48120]/20 text-[#f48120] font-bold">
                      SchoolsOS
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-white">
                    SchoolsOS School ERP Documentation & Operations Guide
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Search */}
            <div className="p-4 bg-black/30 border-b border-white/10">
              <div className="relative w-full">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search across all SchoolsOS modules, step-by-step procedures, and FAQs..."
                  className="w-full pl-9 pr-8 py-2 bg-black/60 border border-white/15 focus:border-[#f48120] rounded-lg text-sm text-white placeholder-gray-400 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Modal Body */}
            <div
              className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4"
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: "#4a4547 transparent",
              }}
            >
              {renderAccordionList(true)}
            </div>

            {/* Modal Bottom CTA */}
            <div className="p-4 bg-[#141213] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-gray-400 text-center sm:text-left">
                Discover how SchoolsOS school ERP software connects academic, operational, and administrative workflows.
              </p>
              <div className="flex items-center gap-3 shrink-0">
                <Link
                  href="/SchoolsOS"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-white/20 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Explore SchoolsOS
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-[#f48120] hover:bg-[#d97018] text-xs font-bold text-white shadow-md transition-colors"
                >
                  Request a Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
