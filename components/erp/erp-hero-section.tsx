"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import Image from "next/image"
import { ensureHttpsImageUrl } from "@/lib/utils"

export default function ErpHeroSection() {
  const [heroImage, setHeroImage] = useState<string | null>(null)
  const [heroVideo, setHeroVideo] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchHeroData = async () => {
      try {
        const response = await fetch("/api/erp-hero-section")
        const json = await response.json()

        if (json?.data?.heroVideo) {
          setHeroVideo(json.data.heroVideo)
        }
        if (json?.data?.heroimage) {
          setHeroImage(ensureHttpsImageUrl(json.data.heroimage))
        }
      } catch (error) {
        console.error("Failed to fetch ERP hero section data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchHeroData()
  }, [])

  return (
    <section
      className="relative w-full overflow-hidden flex items-center justify-center pt-20 md:pt-24 lg:pt-28"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="w-full mx-auto">
        <div className="relative w-full flex justify-center">
          {/* Main Media Container - Responsive Height */}
          {isLoading ? (
            <div
              className="w-full bg-gray-200 animate-pulse aspect-video h-auto sm:h-[450px] md:h-[600px] lg:h-[706px]"
            />
          ) : heroVideo ? (
            <video
              src={heroVideo}
              autoPlay
              muted
              loop
              playsInline
              className="w-full object-cover aspect-video h-auto sm:h-[450px] md:h-[600px] lg:h-[706px]"
            >
              <track default kind="captions" srcLang="en" label="No audio" />
            </video>
          ) : heroImage ? (
            <Image
              src={heroImage}
              alt="ERP Cover"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full object-cover aspect-video h-auto sm:h-[450px] md:h-[600px] lg:h-[706px]"
            />
          ) : (
            <div
              className="w-full bg-gray-100 flex items-center justify-center text-gray-400 aspect-video h-auto sm:h-[450px] md:h-[600px] lg:h-[706px]"
            >
              No Hero Media found in Strapi
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
