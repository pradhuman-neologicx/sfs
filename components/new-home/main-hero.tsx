"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ensureHttpsImageUrl } from "@/lib/utils"



export default function MainHero({ initialVideoUrl }: { initialVideoUrl?: string | null }) {
  const [videoUrl, setVideoUrl] = useState<string>(initialVideoUrl || "")
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false)

  useEffect(() => {
    if (initialVideoUrl) return // Skip fetch if already provided by server

    const fetchHeroData = async () => {
      try {
        const response = await fetch('/api/main-hero')
        if (!response.ok) throw new Error('Failed to fetch hero data')

        const json = await response.json()

        // Support Strapi v5 (flat) and v4 (nested) structures
        const data = json.data
        const attributes = data?.attributes || data

        // Check for hero_video or invalid casing variants
        const videoField = attributes?.hero_video || attributes?.HeroVideo || attributes?.['hero-section']

        // Extract URL
        let fetchedVideoUrl = null
        if (videoField) {
          // Check if it's a direct file object (v5 or flattened)
          if (videoField.url) {
            fetchedVideoUrl = videoField.url
          }
          // Check if it's a relation/component (v4)
          else if (videoField.data?.attributes?.url) {
            fetchedVideoUrl = videoField.data.attributes.url
          }
        }

        if (fetchedVideoUrl) {
          const fullUrl = ensureHttpsImageUrl(fetchedVideoUrl)
          setVideoUrl(fullUrl)
        }

      } catch (error) {
        console.error("Error loading hero video:", error)
      }
    }

    fetchHeroData()
  }, [initialVideoUrl])

  useEffect(() => {
    if (!videoUrl || !window.matchMedia("(min-width: 768px)").matches) return

    const loadVideo = () => setShouldLoadVideo(true)
    const idleWindow = window as typeof window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number
    }

    const timeoutId = window.setTimeout(() => {
      if (idleWindow.requestIdleCallback) {
        idleWindow.requestIdleCallback(loadVideo, { timeout: 2500 })
      } else {
        loadVideo()
      }
    }, 1200)

    return () => window.clearTimeout(timeoutId)
  }, [videoUrl])

  return (
    <section className="relative w-full flex flex-col">
      {/* Stable, lightweight first paint. Mobile keeps the poster and does not
          download the large desktop background video. */}
      <div className="relative w-full overflow-hidden bg-[radial-gradient(circle_at_70%_30%,#ffd7b5_0%,#fff7ef_32%,#f5f5f5_72%)]" style={{ aspectRatio: "16 / 9" }}>
        <div className="absolute inset-0 flex items-center justify-center bg-black/5">
          <div className="flex flex-col items-center gap-4 px-6 text-center">
            <Image
              src="/images/logo.png"
              width={240}
              height={80}
              alt="School for Schools"
              className="h-10 w-auto sm:h-14"
              priority
            />
            <p className="max-w-xl text-sm font-medium text-[#353535]/75 sm:text-base">
              Combining expertise in education with cutting-edge technology
            </p>
          </div>
        </div>

        {shouldLoadVideo && videoUrl && (
          <video
            key={videoUrl}
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            className="absolute inset-0 h-full w-full object-cover"
            aria-hidden="true"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        )}

        <div className="absolute inset-0 bg-white/10" />
      </div>
    </section>
  )
}
