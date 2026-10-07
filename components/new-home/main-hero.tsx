"use client"

import { useState, useEffect } from "react"
import { ensureHttpsImageUrl } from "@/lib/utils"



export default function MainHero({ initialVideoUrl }: { initialVideoUrl?: string | null }) {
  const [videoUrl, setVideoUrl] = useState<string>(initialVideoUrl || "")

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

  return (
    <section className="relative w-full flex flex-col">
      {/* Background Video Layer — Fixed aspect ratio prevents CLS */}
      <div className="relative w-full" style={{ aspectRatio: '16 / 9' }}>
        <video
          key={videoUrl} // Force re-render when URL changes
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/hero-poster.jpg"
          className="w-full h-full object-cover"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        >
          {videoUrl && <source src={videoUrl} type="video/mp4" />}
          <track default kind="captions" srcLang="en" label="No audio" />
        </video>
        {/* Optional overlay */}
        <div className="absolute inset-0 bg-white/10" />
      </div>
    </section>
  )
}
