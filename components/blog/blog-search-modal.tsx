"use client"

import React, { useState, useEffect, useMemo } from "react"
import { Search, Sparkles, BookOpen, HelpCircle, ArrowRight, X, Clock, LayoutDashboard } from "lucide-react"

export interface SearchResultItem {
  id: string
  title: string
  category: "Chapter" | "Everyday Function" | "FAQ"
  snippet: string
  targetSectionId: string
}

const SEARCH_INDEX: SearchResultItem[] = [
  {
    id: "core-vision",
    title: "Building Smarter, Connected Schools",
    category: "Chapter",
    snippet: "School For Schools strategic vision, unifying school management with practical technology.",
    targetSectionId: "core-vision",
  },
  {
    id: "morning-challenge",
    title: "Why Modern Schools Need Connected Technology",
    category: "Chapter",
    snippet: "Overcoming fragmented registers, isolated tools, and morning operational friction.",
    targetSectionId: "morning-challenge",
  },
  {
    id: "sofisto-ai",
    title: "How AI is Used in SchoolsOS: Meet SOFISTO",
    category: "Chapter",
    snippet: "Conversational plain-English retrieval across student records, timetables, and attendance.",
    targetSectionId: "sofisto-ai",
  },
  {
    id: "teacher-support",
    title: "Empowering Administrators and Supporting Teachers",
    category: "Chapter",
    snippet: "Reducing routine administrative burden so educators can focus on student relationships.",
    targetSectionId: "teacher-support",
  },
  {
    id: "stakeholders",
    title: "Connected Portals for Parents and Students",
    category: "Chapter",
    snippet: "Unified access to attendance, timetables, homework, notifications, and transport.",
    targetSectionId: "stakeholders",
  },
  {
    id: "future-ready",
    title: "What Makes a School “Future-Ready”?",
    category: "Chapter",
    snippet: "Adopting purposeful technology, AI, Robotics, and STEM without losing human learning.",
    targetSectionId: "future-ready",
  },
  {
    id: "pillar-attendance",
    title: "Attendance Management",
    category: "Everyday Function",
    snippet: "Digitised daily records, organised information flow, and clear attendance summaries.",
    targetSectionId: "core-pillars",
  },
  {
    id: "pillar-timetable",
    title: "Timetable Access",
    category: "Everyday Function",
    snippet: "Readily available schedules eliminating printed copies and schedule confusion.",
    targetSectionId: "core-pillars",
  },
  {
    id: "pillar-homework",
    title: "Homework and Assignments",
    category: "Everyday Function",
    snippet: "Maintaining continuous learning between classroom instruction and home study.",
    targetSectionId: "core-pillars",
  },
  {
    id: "pillar-dashboards",
    title: "Student and Teacher Dashboards",
    category: "Everyday Function",
    snippet: "Role-tailored interfaces for administrators, educators, students, and parents.",
    targetSectionId: "core-pillars",
  },
  {
    id: "pillar-notifications",
    title: "School Notifications and Updates",
    category: "Everyday Function",
    snippet: "Centralised announcements keeping teachers, students, and parents on the same page.",
    targetSectionId: "core-pillars",
  },
  {
    id: "pillar-transport",
    title: "Transport Management",
    category: "Everyday Function",
    snippet: "Seamless bus route and commute tracking integrated directly into the school ecosystem.",
    targetSectionId: "core-pillars",
  },
  {
    id: "faq-what-is-sfs",
    title: "What is School For Schools?",
    category: "FAQ",
    snippet: "EdTech company focused on digital technology for school operations and SchoolsOS.",
    targetSectionId: "faqs",
  },
  {
    id: "faq-what-is-schoolsos",
    title: "What is SchoolsOS?",
    category: "FAQ",
    snippet: "Unified school management platform connecting attendance, timetables, and communication.",
    targetSectionId: "faqs",
  },
  {
    id: "faq-sofisto",
    title: "What is SOFISTO AI chatbot?",
    category: "FAQ",
    snippet: "Built-in conversational assistant that retrieves student details and school records in plain English.",
    targetSectionId: "faqs",
  },
  {
    id: "faq-future-ready",
    title: "What defines a future-ready school?",
    category: "FAQ",
    snippet: "Purposeful technology improving operations while keeping educators and students central.",
    targetSectionId: "faqs",
  },
]

interface BlogSearchModalProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (targetId: string) => void
}

export default function BlogSearchModal({
  isOpen,
  onClose,
  onSelect,
}: BlogSearchModalProps) {
  const [query, setQuery] = useState("")
  const [selectedIndex, setSelectedIndex] = useState(0)

  // Keyboard shortcut listener (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        if (isOpen) {
          onClose()
        }
      } else if (e.key === "Escape" && isOpen) {
        onClose()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose])

  const filteredResults = useMemo(() => {
    if (!query.trim()) return SEARCH_INDEX.slice(0, 6)
    const q = query.toLowerCase()
    return SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.snippet.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    )
  }, [query])

  useEffect(() => {
    setSelectedIndex(0)
  }, [filteredResults])

  if (!isOpen) return null

  const handleSelect = (targetId: string) => {
    onSelect(targetId)
    onClose()
  }

  const handleKeyNav = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setSelectedIndex((prev) => (prev + 1) % filteredResults.length)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setSelectedIndex((prev) => (prev - 1 + filteredResults.length) % filteredResults.length)
    } else if (e.key === "Enter" && filteredResults[selectedIndex]) {
      e.preventDefault()
      handleSelect(filteredResults[selectedIndex].targetSectionId)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 select-none">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-neutral-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div
        className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden z-10 flex flex-col animate-in fade-in zoom-in-95 duration-150"
        onKeyDown={handleKeyNav}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-neutral-100 gap-3">
          <Search className="w-5 h-5 text-neutral-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters, pillars, SOFISTO AI, FAQs..."
            autoFocus
            className="flex-1 bg-transparent text-sm sm:text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-hidden"
          />
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 text-[10px] font-mono text-neutral-400 bg-neutral-100 rounded-md border border-neutral-200">
            ESC
          </kbd>
          <button
            onClick={onClose}
            className="p-1 text-neutral-400 hover:text-neutral-700 rounded-lg hover:bg-neutral-100 transition-colors sm:hidden"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 divide-y divide-neutral-50">
          {filteredResults.length === 0 ? (
            <div className="p-8 text-center text-sm text-neutral-400">
              No matching documentation results found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredResults.map((item, idx) => {
              const isSelected = idx === selectedIndex
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.targetSectionId)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full text-left p-3 rounded-xl transition-all cursor-pointer flex items-start justify-between gap-3 ${
                    isSelected
                      ? "bg-orange-50/80 text-neutral-900"
                      : "text-neutral-700 hover:bg-neutral-50"
                  }`}
                >
                  <div className="flex flex-col gap-1 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          item.category === "Chapter"
                            ? "bg-orange-100 text-[#f48120]"
                            : item.category === "Everyday Function"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {item.category}
                      </span>
                      <h4 className="text-sm font-semibold truncate text-neutral-900">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-xs text-neutral-500 line-clamp-1">
                      {item.snippet}
                    </p>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? "text-[#f48120] translate-x-1" : "text-neutral-300"
                    }`}
                  />
                </button>
              )
            })
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-4 py-2.5 bg-neutral-50 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-400 font-medium">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="font-mono bg-white px-1.5 py-0.5 rounded-sm border border-neutral-200">↑↓</kbd> to navigate
            </span>
            <span>
              <kbd className="font-mono bg-white px-1.5 py-0.5 rounded-sm border border-neutral-200">↵</kbd> to select
            </span>
          </div>
          <span>School For Schools Documentation</span>
        </div>
      </div>
    </div>
  )
}

