"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { ensureHttpsImageUrl } from "@/lib/utils"

interface PartnerSchool {
  id: string
  src: string
  alt: string
}

export default function ErpPartnerSchoolsSection() {
  const [api, setApi] = useState<CarouselApi>()
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [partnerSchools, setPartnerSchools] = useState<PartnerSchool[]>([])
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (!api) {
      return
    }

    const updateScrollButtons = () => {
      setCanScrollPrev(api.canScrollPrev())
      setCanScrollNext(api.canScrollNext())
    }

    api.on("select", updateScrollButtons)
    const frameId = requestAnimationFrame(updateScrollButtons)

    return () => {
      cancelAnimationFrame(frameId)
      api.off("select", updateScrollButtons)
    }
  }, [api])

  // Auto-play carousel
  useEffect(() => {
    if (!api || partnerSchools.length === 0 || isPaused) {
      return
    }

    const interval = setInterval(() => {
      api.scrollNext()
    }, 3000) // Auto-scroll every 3 seconds

    return () => clearInterval(interval)
  }, [api, partnerSchools.length, isPaused])

  useEffect(() => {
    const loadPartnerSchools = async () => {
      try {
        // Use Next.js API route instead of direct Strapi calls
        const res = await fetch("/api/trusted-by", {
          headers: { Accept: "application/json" },
        })

        if (!res.ok) {
          throw new Error(`Trusted-by API status ${res.status}`)
        }

        const data = await res.json()

        if (!data.logos) return

        const json = data.logos
        const entries = Array.isArray(json?.data) ? json.data : []

        // Collect all media URLs from trusted_schools relation
        const collected: PartnerSchool[] = []
        entries.forEach((item: any, idx: number) => {
          const attrs = item?.attributes ?? item ?? {}
          const media =
            attrs?.trusted_schools?.data ||
            attrs?.trusted_schools || // handle array directly (as seen in response)
            attrs?.trusted_school?.data ||
            attrs?.trustedSchools?.data
          const mediaArray = Array.isArray(media) ? media : Array.isArray(media?.data) ? media.data : []

          mediaArray.forEach((m: any, mIdx: number) => {
            const a = m?.attributes ?? m ?? {}
            const url =
              a?.url ||
              a?.formats?.medium?.url ||
              a?.formats?.small?.url ||
              a?.formats?.thumbnail?.url ||
              ""
            if (!url) return
            // Ensure HTTPS to prevent Mixed Content errors
            const absolute = ensureHttpsImageUrl(url)
            collected.push({
              id: `${item?.id ?? idx}-${m?.id ?? mIdx}`,
              src: absolute,
              alt: a?.alternativeText || "Partner school",
            })
          })
        })

        if (collected.length > 0) {
          setPartnerSchools(collected)
        }
        // Don't set fallback - user wants only Strapi images
      } catch (err) {
        console.error("Failed to load partner schools logos:", err)
        // Don't set fallback - user wants only Strapi images
      }
    }

    loadPartnerSchools()
  }, [])

  return (
    <section className="relative w-full bg-white py-8 sm:py-10 md:py-12 lg:py-16 xl:py-20 2xl:py-24 overflow-hidden">
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-12"
        >
          {/* Title */}
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#353535] leading-tight">
              Partner Schools
            </h2>
          </div>

          {/* Carousel */}
          <div 
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <Carousel
              setApi={setApi}
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                {partnerSchools.length > 0 && partnerSchools.map((school) => (
                  <CarouselItem key={school.id} className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
                    <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 md:p-8 h-[200px] sm:h-[220px] md:h-[240px] lg:h-[260px] flex items-center justify-center overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                      <Image
                        src={school.src}
                        alt={school.alt}
                        width={240}
                        height={200}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
            
            {/* Custom Orange Navigation Buttons with Chevrons */}
            <button
              onClick={() => api?.scrollPrev()}
              className="absolute -left-4 sm:-left-4 md:-left-5 lg:-left-20 xl:-left-24 top-1/2 -translate-y-1/2 bg-[#F48120] hover:bg-[#F48120]/90 text-white border-0 rounded-full w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 shadow-lg flex items-center justify-center z-10"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-10 xl:h-10" />
            </button>
            
            <button
              onClick={() => api?.scrollNext()}
              className="absolute -right-4 z-9999 sm:-right-3 md:-right-5 lg:-right-20 xl:-right-24 top-1/2 -translate-y-1/2 bg-[#F48120] hover:bg-[#F48120]/90 text-white border-0 rounded-full w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center z-10"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-10 xl:h-10" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

