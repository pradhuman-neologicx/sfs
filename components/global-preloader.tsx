"use client"

import Image from "next/image"
import { useEffect, useState } from "react"

export default function GlobalPreloader({ children }: { children: React.ReactNode }) {
  const [fadeOut, setFadeOut] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    // Non-blocking: Simply show a brief branding splash, then fade out
    // No waiting for unrelated API calls — let the page render underneath
    const timer = setTimeout(() => {
      setFadeOut(true)
      setTimeout(() => {
        setVisible(false)
      }, 500) // smooth fade out duration
    }, 800) // Brief branding display — much shorter than before

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (visible) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [visible])

  return (
    <>
      {visible && (
        <div
          className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-white transition-opacity duration-500 ease-in-out ${
            fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          aria-hidden="true"
        >
          {/* Logo & Glow container */}
          <div className="relative flex flex-col items-center justify-center p-8 text-center">
            {/* Animated glowing background orb */}
            <div className="absolute w-40 h-40 bg-[#F48120]/15 rounded-full blur-2xl animate-pulse"></div>

            <div className="relative mb-8 transform transition-transform duration-500 hover:scale-105">
              <Image
                src="/images/logo.png"
                width={240}
                height={80}
                alt="School for Schools"
                className="h-12 sm:h-16 md:h-20 w-auto object-contain drop-shadow-sm"
                priority
              />
            </div>

            {/* Simple loading indicator — no fake progress bar */}
            <div className="flex items-center gap-2 mt-2">
              <span className="w-2 h-2 rounded-full bg-[#F48120] animate-ping"></span>
              <p className="text-xs tracking-widest uppercase text-[#555555] font-semibold">
                School For Schools
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Website Body — always rendered, never blocked */}
      <div>
        {children}
      </div>
    </>
  )
}
