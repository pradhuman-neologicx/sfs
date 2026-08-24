"use client"

import { useEffect, useState } from "react"

export default function GlobalPreloader({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // 1. Progress animation increment
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval)
          return 90
        }
        return prev + Math.floor(Math.random() * 15) + 10
      })
    }, 100)

    // 2. Prefetch key Strapi endpoints and static assets in background
    const prefetchData = async () => {
      try {
        await Promise.allSettled([
          fetch("https://strapi.schoolforschools.ai/api/our-leaders-aboutuss?populate[Leader_ProfileCard][populate]=*"),
          fetch("https://strapi.schoolforschools.ai/api/about-uss?populate[HeroSectionAboutus][populate]=*&populate[BuildingSmarterSchools_section][populate]=*"),
          fetch("/api/logo"),
        ])
      } catch (e) {
        console.warn("Preloader prefetch completed with warnings", e)
      } finally {
        setProgress(100)
        setTimeout(() => {
          setFadeOut(true)
          setTimeout(() => {
            setLoading(false)
          }, 600) // smooth fade out duration
        }, 300)
      }
    }

    prefetchData()

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [loading])

  return (
    <>
      {loading && (
        <div
          className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-white transition-opacity duration-700 ease-in-out ${
            fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          {/* Logo & Glow container */}
          <div className="relative flex flex-col items-center justify-center p-8 text-center">
            {/* Animated glowing background orb */}
            <div className="absolute w-40 h-40 bg-[#F48120]/15 rounded-full blur-2xl animate-pulse"></div>

            <div className="relative mb-8 transform transition-transform duration-500 hover:scale-105">
              <img
                src="/images/logo.png"
                alt="School for Schools"
                className="h-12 sm:h-16 md:h-20 w-auto object-contain drop-shadow-sm"
              />
            </div>

            {/* Progress Bar */}
            <div className="w-56 sm:w-72 h-1.5 bg-gray-100 rounded-full overflow-hidden shadow-inner relative">
              <div
                className="h-full bg-gradient-to-r from-[#F37521] via-[#FF6B4A] to-[#F48120] transition-all duration-300 ease-out rounded-full shadow-[0_0_12px_rgba(244,129,32,0.6)]"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            {/* Loading Text */}
            <div className="flex items-center gap-2 mt-5">
              <span className="w-2 h-2 rounded-full bg-[#F48120] animate-ping"></span>
              <p className="text-xs tracking-widest uppercase text-[#555555] font-semibold">
                Initializing School For Schools...
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Website Body */}
      <div>
        {children}
      </div>
    </>
  )
}
