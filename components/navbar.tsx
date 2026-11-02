"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X, Search, ChevronDown } from "lucide-react"
import { ensureHttpsImageUrl } from "@/lib/utils"

interface NavItem {
  label: string
  href: string
  subItems?: NavItem[]
}



function getHref(title: string) {
  const lower = title.toLowerCase();
  if (lower.includes("home")) return "/";
  if (lower.includes("about us") || lower.includes("about")) return "/about-us";
  if (lower.includes("leaders") || lower.includes("our leaders")) return "/our-leaders";
  if (lower.includes("schoolsos")) return "/SchoolsOS";
  if (lower.includes("robotics") || lower.includes("stem") || lower.includes("ai")) return "/robotics-ai-stem";
  if (lower.includes("blog")) return "/blog";
  if (lower.includes("resources")) return "/resources";
  if (lower.includes("contact")) return "/contact";
  if (lower.includes("thank you") || lower.includes("thankyou") || lower.includes("thank")) return "/thank-you";
  
  return `/${title.trim().toLowerCase().replace(/\s+/g, '-')}`;
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "SchoolsOS", href: "/SchoolsOS" },
  { label: "Robotics-AI-STEM", href: "/robotics-ai-stem" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
]

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [logoUrl, setLogoUrl] = useState("/images/logo.png")
  const [navItems, setNavItems] = useState<NavItem[]>(DEFAULT_NAV_ITEMS)

  useEffect(() => {
    const loadNavbar = async () => {
      try {
        const res = await fetch("/api/navbar", {
          headers: { Accept: "application/json" },
        })
        
        if (!res.ok) {
          console.warn(`Navbar API returned ${res.status}, unable to load navbar`)
          return
        }
        
        const json = await res.json()

        if (!json?.data) {
          console.warn("No data from Strapi, unable to load navbar")
          return
        }

        // Handle logo
        const logoData = json?.data?.logo || json?.data?.attributes?.logo?.data || json?.data?.attributes?.logo
        if (logoData) {
          const logo = Array.isArray(logoData) ? logoData[0] : logoData
          const logoObj = logo?.attributes || logo
          const url =
            logoObj?.url ||
            logoObj?.formats?.small?.url ||
            logoObj?.formats?.thumbnail?.url ||
            logoObj?.formats?.medium?.url ||
            logoObj?.formats?.large?.url ||
            ""

          if (url) {
            const baseUrl = process.env.NEXT_PUBLIC_STRAPI_BASE_URL || "https://strapi.schoolforschools.ai"
            const absolute = ensureHttpsImageUrl(url, baseUrl)
            if (absolute) {
              setLogoUrl(absolute)
            }
          }
        }

        // Handle nav items
        const options = json?.data?.Navbar_option || json?.data?.attributes?.Navbar_option
        if (options && Array.isArray(options) && options.length > 0) {
          const fetchedItems: NavItem[] = []
          
          options.forEach((opt: any) => {
            const title = opt.Titel || ""
            if (!title) return
            
            let label = title.trim()
            const href = getHref(label)
            
            const lowerLabel = label.toLowerCase()
            const isOurLeaders = lowerLabel.includes("our leaders") || lowerLabel.includes("leaders")
            const isThankYou = lowerLabel.includes("thank you") || lowerLabel.includes("thankyou") || lowerLabel.includes("thank") || href === "/thank-you"
            
            // User requested to completely remove "Our Leaders" and "Thank You" from the navbar
            if (isOurLeaders || isThankYou) {
              return
            }

            // Update Robotics label to Robotics-AI-STEM
            if (lowerLabel.includes("robotics") || lowerLabel.includes("stem")) {
              label = "Robotics-AI-STEM"
            }
            
            fetchedItems.push({ label, href })
          })

          // Ensure "Blog" is in fetchedItems if not returned by Strapi
          const hasBlog = fetchedItems.some(
            (item) => item.label.toLowerCase() === "blog" || item.href === "/blog"
          )
          if (!hasBlog) {
            const resourcesIdx = fetchedItems.findIndex(
              (i) => i.href === "/resources" || i.label.toLowerCase() === "resources"
            )
            if (resourcesIdx !== -1) {
              fetchedItems.splice(resourcesIdx, 0, { label: "Blog", href: "/blog" })
            } else {
              fetchedItems.push({ label: "Blog", href: "/blog" })
            }
          }
          
          setNavItems(fetchedItems)
        }
      } catch (err) {
        console.warn("Error loading navbar data from Strapi:", err)
      }
    }
    
    loadNavbar()
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-gradient-to-b from-white via-white via-60% to-transparent">
      <div className="w-full pl-8 sm:pl-10 md:pl-12 lg:pl-20 xl:pl-24 pr-4 sm:pr-6 lg:pr-8 max-w-[1800px] mx-auto">
        <div className="flex justify-between items-start pt-3 h-16">
          {/* Logo */}
          {logoUrl ? (
            <Link href="/" className="shrink-0 flex items-center">
              {/* Use regular img tag for external URLs to avoid Next.js Image restrictions */}
              <Image
                src={logoUrl}
                width={200}
                height={40}
                unoptimized
                priority
                alt="School for Schools"
                className="h-7 md:h-10 w-auto object-contain"
                style={{ maxWidth: "200px" }}
                onError={(e) => {
                  const target = e.currentTarget
                  if (!target.src.includes("/images/logo.png")) {
                    target.src = "/images/logo.png"
                  }
                }}
              />
            </Link>
          ) : (
            <Link href="/" className="shrink-0 flex items-center">
              <img
                src="/images/logo.png"
                alt="School for Schools"
                className="h-7 md:h-10 w-auto object-contain"
                style={{ maxWidth: "200px" }}
              />
            </Link>
          )}

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-4 lg:space-x-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.subItems?.some(sub => pathname === sub.href))
              return (
                <div key={item.label} className="group py-4">
                  <div className="relative flex items-center gap-1 cursor-pointer">
                    <Link
                      href={item.href}
                      className={`text-sm font-medium transition-colors duration-200 whitespace-nowrap ${isActive ? "text-[#F48120]" : "text-[#353535] group-hover:text-[#F48120]"
                        }`}
                    >
                      {item.label}
                    </Link>
                    {item.subItems && (
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 group-hover:rotate-180 ${isActive ? "text-[#F48120]" : "text-[#353535] group-hover:text-[#F48120]"}`} />
                    )}
                    {item.subItems && (
                      <div className="absolute -left-2 top-full hidden group-hover:block w-max z-50">
                        <div className="bg-white rounded-b-md shadow-lg border border-gray-100 overflow-hidden">
                          {item.subItems.map((subItem) => (
                            <Link
                              key={subItem.label}
                              href={subItem.href}
                              className="block px-2 py-1.5 text-sm text-left font-medium text-[#353535] hover:bg-orange-50 hover:text-[#F48120] transition-colors"
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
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
              aria-label="Toggle menu"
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
