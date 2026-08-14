"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X, Search } from "lucide-react"
import { ensureHttpsImageUrl } from "@/lib/utils"

const navItems = [
  { label: "Home", href: "/" },
  { 
    label: "About Us", 
    href: "/about-us",
    subItems: [
      { label: "Our Leaders", href: "/our-leaders" }
    ]
  },
  { label: "SchoolsOS", href: "/SchoolsOS" },
  { label: "Robotics-AI-STEM", href: "/robotics-ai-stem" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
]

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [logoUrl, setLogoUrl] = useState("/images/logo.png") // Default to local logo

  useEffect(() => {
    const loadLogo = async () => {
      try {
        // Use Next.js API route instead of direct Strapi call
        const res = await fetch("/api/logo", {
          headers: { Accept: "application/json" },
        })
        if (!res.ok) {
          console.warn(`Logo API returned ${res.status}, using local logo`)
          return // Keep default local logo
        }
        const json = await res.json()

        // If no data from Strapi, keep using local logo
        if (!json?.data) {
          console.warn("No logo data from Strapi, using local logo")
          return
        }

        // Handle both Strapi v4 formats: data.logo (direct) or data.attributes.logo.data (nested)
        const logoData = json?.data?.logo || json?.data?.attributes?.logo?.data || json?.data?.attributes?.logo

        if (!logoData) {
          console.warn("No logo data found in response, using local logo")
          return
        }

        const logo = Array.isArray(logoData) ? logoData[0] : logoData

        // Logo object may have attributes or be direct
        const logoObj = logo?.attributes || logo
        const url =
          logoObj?.url ||
          logoObj?.formats?.small?.url ||
          logoObj?.formats?.thumbnail?.url ||
          logoObj?.formats?.medium?.url ||
          logoObj?.formats?.large?.url ||
          ""

        if (url) {
          // Get base URL for constructing absolute URLs if needed
          const baseUrl = process.env.NEXT_PUBLIC_STRAPI_BASE_URL || "http://160.187.167.213"
          // Ensure HTTPS to prevent Mixed Content errors
          const absolute = ensureHttpsImageUrl(url, baseUrl)
          if (absolute) {
            setLogoUrl(absolute)
          }
        }
      } catch (err) {
        console.warn("Error loading logo from Strapi, using local logo:", err)
        // Keep default local logo
      }
    }
    loadLogo()
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-gradient-to-b from-white via-white via-60% to-transparent">
      <div className="w-full pl-8 sm:pl-10 md:pl-12 lg:pl-20 xl:pl-24 pr-4 sm:pr-6 lg:pr-8 max-w-[1800px] mx-auto">
        <div className="flex justify-between items-start pt-3 h-16">
          {/* Logo */}
          {logoUrl ? (
            <Link href="/" className="shrink-0 flex items-center">
              {/* Use regular img tag for external URLs to avoid Next.js Image restrictions */}
              <img
                src={logoUrl}
                alt="School for Schools"
                className="h-7 md:h-10 w-auto object-contain"
                style={{ maxWidth: "200px" }}
                onError={(e) => {
                  // Try to reload after a delay
                  setTimeout(() => {
                    const img = e.currentTarget as HTMLImageElement
                    if (img.src !== logoUrl) {
                      img.src = logoUrl
                    }
                  }, 1000)
                }}
              />
            </Link>
          ) : (
            <Link href="/" className="shrink-0 flex items-center">
              <div className="h-7 md:h-10 w-32 bg-gray-200 animate-pulse rounded" />
            </Link>
          )}

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-4 lg:space-x-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.subItems?.some(sub => pathname === sub.href))
              return (
                <div key={item.label} className="relative group py-4">
                  <Link
                    href={item.href}
                    className={`text-sm font-medium transition-colors duration-200 whitespace-nowrap ${isActive ? "text-[#F48120]" : "text-[#353535] group-hover:text-[#F48120]"
                      }`}
                  >
                    {item.label}
                  </Link>
                  {item.subItems && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-1 hidden group-hover:block min-w-[160px] z-50">
                      <div className="relative bg-[#F48120] rounded-md shadow-xl overflow-hidden border border-[#F48120] mt-1">
                        {/* Upward pointing arrow */}
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[6px] border-b-[#F48120]"></div>
                        {item.subItems.map((subItem) => (
                          <Link
                            key={subItem.label}
                            href={subItem.href}
                            className="block px-4 py-2.5 text-sm text-center font-medium text-white hover:bg-white hover:text-[#F48120] transition-colors"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
            {/* Desktop Search Icon */}
            <button
              onClick={() => {
                // Search functionality can be added here
              }}
              aria-label="Search"
              className="inline-flex items-center justify-center p-2 rounded-md text-[#353535] hover:text-[#F48120] hover:bg-gray-100 transition-colors duration-200"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile: Search icon and menu button */}
          <div className="lg:hidden flex items-center gap-2">
            {/* Mobile Search Icon */}
            <button
              onClick={() => {
                // Search functionality can be added here
              }}
              aria-label="Search"
              className="inline-flex items-center justify-center p-2 rounded-md text-[#353535] hover:text-[#F48120] hover:bg-gray-100 transition-colors duration-200"
            >
              <Search className="h-6 w-6" />
            </button>
            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-[#353535] hover:bg-gray-100"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 animate-in slide-in-from-top duration-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${isActive ? "bg-orange-50 text-[#F48120]" : "text-[#353535] hover:bg-gray-50"
                      }`}
                  >
                    {item.label}
                  </Link>
                  {item.subItems && (
                    <div className="pl-4 space-y-1">
                      {item.subItems.map(subItem => {
                        const isSubActive = pathname === subItem.href
                        return (
                          <Link
                            key={subItem.label}
                            href={subItem.href}
                            onClick={() => setIsOpen(false)}
                            className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${isSubActive ? "bg-orange-50 text-[#F48120]" : "text-[#666666] hover:bg-gray-50 hover:text-[#F48120]"
                              }`}
                          >
                            {subItem.label}
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </nav>
  )
}
