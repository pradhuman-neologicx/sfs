"use client"

import { useEffect, useState } from "react"
import { ensureHttpsImageUrl } from "@/lib/utils"

interface UpgradeSectionData {
    title: string
    description: string
    section_image: string
}

export default function UpgradeToSfsSection() {
    const [data, setData] = useState<UpgradeSectionData | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("/api/upgrade-sfs-erp-section")
                const json = await response.json()
                if (json?.data) {
                    setData({
                        title: json.data.title,
                        description: json.data.description,
                        section_image: ensureHttpsImageUrl(json.data.section_image)
                    })
                }
            } catch (error) {
                console.error("Failed to fetch Upgrade SFS ERP data:", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchData()
    }, [])

    if (isLoading) {
        return (
            <section className="w-full bg-[#F48120] animate-pulse py-32">
                <div className="w-full max-w-[1400px] mx-auto h-[400px] bg-orange-400/50 rounded-lg"></div>
            </section>
        )
    }

    if (!data) return null

    return (
        <section
            className="w-full bg-[#F48120] flex flex-col items-center justify-start pt-12 sm:pt-16 md:pt-20 lg:pt-24 pb-24 sm:pb-32 md:pb-40 lg:pb-48 relative mb-32 sm:mb-48 md:mb-64 lg:mb-80 xl:mb-96"
            style={{ fontFamily: "'Inter', sans-serif" }}
        >
            <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
                <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-semibold leading-tight mb-4 md:mb-6">
                    {data.title}
                </h2>
                <p className="text-white text-base sm:text-lg md:text-xl lg:text-2xl font-normal leading-relaxed max-w-5xl mx-auto mb-8 md:mb-12">
                    {data.description}
                </p>

                <div className="absolute left-0 right-0 w-full flex justify-center top-[99%] z-10">
                    <div className="relative w-full max-w-[90%] md:max-w-[1280px]">
                        {data.section_image ? (
                            <img
                                src={data.section_image}
                                alt={data.title}
                                className="w-full h-auto drop-shadow-xl relative z-10"
                            />
                        ) : null}
                    </div>
                </div>
            </div>
        </section>
    )
}
