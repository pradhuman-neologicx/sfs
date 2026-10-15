"use client"

import React, { useState, useEffect } from "react"
import Image from "next/image"

export default function GlobalPreloader({ children }: { children: React.ReactNode }) {
  const [showPreloader, setShowPreloader] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Start fade out shortly after mount
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 150);

    // Completely remove preloader from the DOM
    const removeTimer = setTimeout(() => {
      setShowPreloader(false);
    }, 450);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  return (
    <>
      {showPreloader && (
        <div
          className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-white pointer-events-none transition-opacity duration-300 ${
            fadeOut ? "opacity-0" : "opacity-100"
          }`}
          aria-hidden="true"
        >
          {/* Logo & Glow container */}
          <div className="relative flex flex-col items-center justify-center p-8 text-center">
            {/* Animated glowing background orb */}
            <div className="absolute w-40 h-40 bg-[#F48120]/15 rounded-full blur-2xl animate-pulse"></div>

            <div className="relative mb-8 transform transition-transform duration-500">
              <Image
                src="/images/logo.png"
                width={240}
                height={80}
                alt="School for Schools"
                className="h-12 sm:h-16 md:h-20 w-auto object-contain drop-shadow-sm"
                priority
              />
            </div>

            {/* Simple loading indicator */}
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
