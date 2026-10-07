"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { getStrapiMediaUrl } from "@/lib/strapi"

interface SectionData {
  image?: string
}

export default function TraditionalErpVsSchoolOsSection() {
  const [data, setData] = useState<SectionData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/traditional-erp-vs-school")
        const json = await response.json()

        if (json?.data?.image) {
          setData({ image: json.data.image })
        } else {
          // Direct fallback fetch to Strapi endpoint
          const strapiRes = await fetch("https://strapi.schoolforschools.ai/api/traditional-erp-vs-schoolss?populate=*")
          const strapiJson = await strapiRes.json()
          
          if (strapiJson?.data && strapiJson.data.length > 0) {
            const item = strapiJson.data[0]
            const imgPath = item.Image?.url || item.Image?.data?.attributes?.url
            if (imgPath) {
              setData({ image: getStrapiMediaUrl(imgPath) })
            }
          }
        }
      } catch (error) {
        console.error("Failed to fetch Traditional ERP vs School section data from Strapi:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  if (isLoading) {
    return (
      <section className="w-full bg-[#F48120] flex flex-col items-center justify-center py-8 sm:py-12 md:py-14 lg:py-16 xl:py-[60px] min-h-[300px] sm:min-h-[450px] md:min-h-[600px] lg:min-h-[750px] xl:min-h-[847px] animate-pulse">
        <div className="w-full max-w-[1288px] h-[300px] sm:h-[450px] md:h-[600px] xl:h-[727px] bg-orange-400/30 rounded-2xl mx-auto px-4" />
      </section>
    )
  }

  if (!data?.image) {
    return null
  }

  return (
    <section className="w-full bg-[#F48120] flex flex-col items-center justify-center py-8 sm:py-12 md:py-14 lg:py-16 xl:py-[60px] min-h-[300px] sm:min-h-[450px] md:min-h-[600px] lg:min-h-[750px] xl:min-h-[847px] relative overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 flex flex-col items-center justify-center gap-[10px]">
        <Image
          src={data.image}
          alt="Traditional ERP vs School"
          width={1288}
          height={727}
          sizes="(max-width: 1440px) 100vw, 1288px"
          className="w-full max-w-[1288px] h-auto max-h-[727px] object-contain"
          style={{
            width: "100%",
            maxWidth: "1288px",
            height: "auto",
            maxHeight: "727px",
            transform: "rotate(0deg)",
            opacity: 1,
          }}
        />
      </div>
    </section>
  )
}
