"use client"

import React, { useState } from "react"
import {
  BookOpen,
  Sparkles,
  Clock,
  LayoutDashboard,
  Bot,
  HeartHandshake,
  Users,
  GraduationCap,
  Building2,
  HelpCircle,
  Menu,
  X,
  Compass,
  FileQuestion,
  Layers,
  ArrowRight
} from "lucide-react"

export interface NavItem {
  id: string
  label: string
  icon: React.ElementType
  isPrimary?: boolean
}

export const BLOG_SIDEBAR_NAV: NavItem[] = [
  {
    id: "overview",
    label: "Documentation",
    icon: BookOpen,
    isPrimary: true, // Matches CommandBar's active blue pill
  },
  {
    id: "core-vision",
    label: "Strategic Vision",
    icon: Sparkles,
  },
  {
    id: "morning-challenge",
    label: "Connected Tech",
    icon: Clock,
  },
  {
    id: "core-pillars",
    label: "Everyday Management",
    icon: LayoutDashboard,
  },
  {
    id: "sofisto-ai",
    label: "SOFISTO AI Assistant",
    icon: Bot,
  },
  {
    id: "teacher-support",
    label: "Supporting Educators",
    icon: HeartHandshake,
  },
  {
    id: "stakeholders",
    label: "Stakeholder Ecosystem",
    icon: Users,
  },
  {
    id: "future-ready",
    label: "Future-Ready Schools",
    icon: GraduationCap,
  },
  {
    id: "comparison",
    label: "Traditional vs SchoolsOS",
    icon: Building2,
  },
  {
    id: "faqs",
    label: "Frequently Asked Questions",
    icon: HelpCircle,
  },
]

interface BlogLeftSidebarProps {
  activeId: string
  onSelectSection: (id: string) => void
  isFooterVisible?: boolean
}

export default function BlogLeftSidebar({
  activeId,
  onSelectSection,
  isFooterVisible = false,
}: BlogLeftSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleItemClick = (id: string) => {
    onSelectSection(id)
    setMobileOpen(false)
  }

  const renderNavList = () => (
    <nav className="flex flex-col gap-2.5 w-full" aria-label="Documentation chapters">
      {BLOG_SIDEBAR_NAV.map((item) => {
        const Icon = item.icon
        const isActive = activeId === item.id

        // Top primary item matching School For Schools brand orange theme
        if (item.isPrimary) {
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-sm font-semibold transition-all cursor-pointer shadow-xs mb-3.5 ${
                isActive
                  ? "bg-[#f48120] text-white shadow-orange-500/20"
                  : "bg-orange-50/80 text-[#f48120] hover:bg-orange-100"
              }`}
            >
              <div
                className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
                  isActive ? "bg-white/20 text-white" : "bg-[#f48120] text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <span className="truncate tracking-tight font-bold">{item.label}</span>
            </button>
          )
        }

        // Standard navigation items matching brand orange accents with generous spacing
        return (
          <button
            key={item.id}
            onClick={() => handleItemClick(item.id)}
            className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-all text-left cursor-pointer group ${
              isActive
                ? "bg-orange-50/90 text-[#1B2533] font-bold shadow-2xs"
                : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50"
            }`}
          >
            <Icon
              className={`w-4 h-4 shrink-0 transition-colors ${
                isActive
                  ? "text-[#f48120]"
                  : "text-neutral-400 group-hover:text-neutral-700"
              }`}
            />
            <span className="truncate flex-1">{item.label}</span>
            {isActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#f48120] shrink-0" />
            )}
          </button>
        )
      })}
    </nav>
  )

  return (
    <>
      {/* ===================================================================== */}
      {/* DESKTOP LEFT SIDEBAR (Fixed/Sticky during reading, hides at footer)   */}
      {/* ===================================================================== */}
      <aside
        aria-label="Blog sections navigation"
        className={`hidden lg:flex flex-col w-64 xl:w-72 shrink-0 border-r border-neutral-200/80 bg-white fixed top-16 left-0 h-[calc(100vh-4rem)] overflow-y-auto px-4 py-6 select-none transition-all duration-300 z-30 ${
          isFooterVisible
            ? "opacity-0 pointer-events-none -translate-x-full"
            : "opacity-100 translate-x-0"
        }`}
      >
        {renderNavList()}
      </aside>

      {/* ===================================================================== */}
      {/* MOBILE TRIGGER & DRAWER                                               */}
      {/* ===================================================================== */}
      <div
        className={`lg:hidden sticky top-16 z-30 w-full bg-white/95 backdrop-blur-md border-b border-neutral-200 px-4 py-2.5 flex items-center justify-between shrink-0 transition-all duration-300 ${
          isFooterVisible ? "opacity-0 pointer-events-none -translate-y-full" : "opacity-100 translate-y-0"
        }`}
      >
        <button
          onClick={() => setMobileOpen(true)}
          className="flex items-center gap-2 text-xs font-semibold text-neutral-800 px-3 py-1.5 rounded-lg border border-neutral-200 bg-neutral-50 hover:bg-neutral-100 transition-colors cursor-pointer"
        >
          <Menu className="w-4 h-4 text-[#f48120]" />
          <span>Browse Chapters &amp; Topics</span>
        </button>
        <div className="text-[11px] text-neutral-500 font-medium">
          {BLOG_SIDEBAR_NAV.find((i) => i.id === activeId)?.label || "Documentation"}
        </div>
      </div>

      {/* Mobile Slide-Over Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-neutral-900/50 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileOpen(false)}
          />

          {/* Drawer Sheet */}
          <div className="relative w-72 max-w-[80vw] bg-white h-full shadow-2xl flex flex-col p-4 z-10 overflow-y-auto">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-100">
              <span className="text-xs font-bold text-neutral-900 uppercase tracking-wider">
                Chapters &amp; Sections
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {renderNavList()}
          </div>
        </div>
      )}
    </>
  )
}
